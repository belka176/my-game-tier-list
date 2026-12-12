"""Import established Steam games into the static GameTier catalog."""

import argparse
import json
import os
import re
import sys
import time
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent
OUTPUT = ROOT / "steam-imported-games.js"
STATE = ROOT / ".steam-import-state.json"
LIST_URL = "https://api.steampowered.com/IStoreService/GetAppList/v1/"
DETAILS_URL = "https://store.steampowered.com/api/appdetails"
HEADERS = {"User-Agent": "GameTierSteamImporter/1.0"}
GENRES = {
    "Action": "Экшен", "Adventure": "Приключения", "Indie": "Инди",
    "RPG": "RPG", "Strategy": "Стратегии", "Simulation": "Симуляторы",
    "Racing": "Гонки", "Sports": "Спорт", "Casual": "Казуальные",
    "Massively Multiplayer": "Онлайн", "Free To Play": "Онлайн",
}
NON_GAME_NAME = re.compile(
    r"(?:^|[\s:–—-])(?:demo|prologue|playtest|soundtrack|dedicated server|"
    r"benchmark|editor|test server)(?:$|[\s:–—-])", re.IGNORECASE,
)


def clean_title(value):
    # Some Steam titles contain a replacement character where a trademark was lost.
    title = re.sub(r"\s+", " ", str(value).replace("\ufffd", "")).strip()
    return re.sub(r"\s+([:!?,])", r"\1", title)


def load_env():
    path = ROOT / ".env"
    if path.exists():
        for raw in path.read_text(encoding="utf-8").splitlines():
            line = raw.strip()
            if line and not line.startswith("#") and "=" in line:
                name, value = line.split("=", 1)
                os.environ.setdefault(name.strip(), value.strip().strip('"').strip("'"))


def request_json(url, params):
    request = urllib.request.Request(
        url + "?" + urllib.parse.urlencode(params), headers=HEADERS,
    )
    with urllib.request.urlopen(request, timeout=60) as response:
        return json.load(response)


def app_list(key, limit, cursor):
    response = request_json(LIST_URL, {
        "key": key, "include_games": 1, "include_dlc": 0,
        "include_software": 0, "include_videos": 0, "include_hardware": 0,
        "max_results": limit, "last_appid": cursor,
    }).get("response", {})
    return (response.get("apps", []), bool(response.get("have_more_results")),
            int(response.get("last_appid", cursor)))


def details(appid):
    for country in ("ru", "us"):
        item = request_json(DETAILS_URL, {
            "appids": appid, "l": "russian", "cc": country,
        }).get(str(appid), {})
        if item.get("success") and isinstance(item.get("data"), dict):
            return item["data"]
    return None


def load_games():
    if not OUTPUT.exists():
        return []
    source = OUTPUT.read_text(encoding="utf-8-sig").strip()
    match = re.fullmatch(
        r"const\s+steamImportedGames\s*=\s*(\[.*\])\s*;?", source, re.DOTALL,
    )
    if not match:
        raise ValueError(f"Cannot read {OUTPUT.name}; refusing to overwrite it")
    games = json.loads(match.group(1))
    if not isinstance(games, list):
        raise ValueError(f"Invalid catalog in {OUTPUT.name}")
    return games


def load_state():
    try:
        return json.loads(STATE.read_text(encoding="utf-8"))
    except (FileNotFoundError, json.JSONDecodeError):
        return {"lastAppId": 0, "failed": []}


def save(games, state):
    payload = json.dumps(games, ensure_ascii=False, indent=2)
    OUTPUT.write_text(f"const steamImportedGames = {payload};\n", encoding="utf-8")
    STATE.write_text(json.dumps(state, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def year(data):
    date = str(data.get("release_date", {}).get("date", ""))
    match = re.search(r"\b(?:19|20)\d{2}\b", date)
    return int(match.group()) if match else 0


def cover_url(appid, data):
    portrait = f"https://cdn.cloudflare.steamstatic.com/steam/apps/{appid}/library_600x900.jpg"
    try:
        request = urllib.request.Request(portrait, method="HEAD", headers=HEADERS)
        with urllib.request.urlopen(request, timeout=10) as response:
            if response.headers.get("Content-Type", "").lower().startswith("image/"):
                return portrait
    except Exception:
        pass
    return data.get("header_image") or f"https://cdn.cloudflare.steamstatic.com/steam/apps/{appid}/header.jpg"


def convert(app, data, minimum):
    if data.get("type") != "game":
        return None, "not a game"
    name = clean_title(data.get("name") or app.get("name") or "")
    if not name or NON_GAME_NAME.search(name):
        return None, "demo, test or non-game content"
    if data.get("release_date", {}).get("coming_soon"):
        return None, "not released"
    popularity = int((data.get("recommendations") or {}).get("total") or 0)
    if popularity < minimum:
        return None, f"only {popularity} recommendations"
    appid = int(app["appid"])
    source_genres = [item.get("description", "") for item in data.get("genres") or []]
    genre = next((GENRES[item] for item in source_genres if item in GENRES), "Другое")
    score = (data.get("metacritic") or {}).get("score")
    return {
        "id": appid, "name": name, "genre": genre, "year": year(data),
        "studio": ", ".join(data.get("developers") or []) or "Неизвестная студия",
        "rating": round(float(score) / 10, 1) if score else 0,
        "popularity": popularity,
        "cover": cover_url(appid, data),
        "source": "steam-import", "catalogSource": "steam-import", "steamAppId": appid,
    }, "added"


def main():
    sys.stdout.reconfigure(errors="replace")
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--limit", type=int, default=500)
    parser.add_argument("--delay-ms", type=int, default=1500)
    parser.add_argument("--last-appid", type=int)
    parser.add_argument("--min-recommendations", type=int, default=1000)
    parser.add_argument("--retry-failed", action="store_true")
    args = parser.parse_args()
    if args.limit < 1 or args.delay_ms < 0 or args.min_recommendations < 0:
        parser.error("limit must be positive; delay and minimum must be nonnegative")

    stored = load_games()  # Fail before any write if the old catalog cannot be read.
    for game in stored:
        game["name"] = clean_title(game["name"])
    by_id = {int(game["steamAppId"]): game for game in stored if game.get("steamAppId")}
    state = load_state()
    load_env()
    key = os.environ.get("STEAM_API_KEY", "").strip()
    if not key:
        raise SystemExit("STEAM_API_KEY is missing. Put it in the local .env file.")

    if args.retry_failed and state.get("failed"):
        apps = [{"appid": appid} for appid in state["failed"]]
        more = bool(state.get("hasMore", True))
        cursor = int(state.get("lastAppId", 0))
    else:
        start = args.last_appid if args.last_appid is not None else int(state.get("lastAppId", 0))
        apps, more, cursor = app_list(key, args.limit, start)

    failed = [] if args.retry_failed else list(state.get("failed", []))
    for index, app in enumerate(apps):
        appid = int(app["appid"])
        if appid in by_id:
            print(f"{appid}: already imported")
            continue
        try:
            data = details(appid)
            if not data:
                raise RuntimeError("appdetails unavailable")
            game, result = convert(app, data, args.min_recommendations)
            if game:
                by_id[appid] = game
            print(f"{appid}: {data.get('name') or app.get('name')} - {result}")
        except Exception as error:
            if appid not in failed:
                failed.append(appid)
            print(f"{appid}: error - {error}")
        if index + 1 < len(apps):
            time.sleep(args.delay_ms / 1000)

        if not args.retry_failed and (index + 1) % 25 == 0:
            checkpoint = sorted(by_id.values(), key=lambda item: (
                -int(item.get("popularity", 0)), item["name"].casefold(),
            ))
            save(checkpoint, {
                "lastAppId": appid, "failed": failed, "hasMore": more,
                "updatedAt": time.strftime("%Y-%m-%dT%H:%M:%S"),
            })

    games = sorted(by_id.values(), key=lambda item: (
        -int(item.get("popularity", 0)), item["name"].casefold(),
    ))
    save(games, {
        "lastAppId": cursor, "failed": failed, "hasMore": more,
        "updatedAt": time.strftime("%Y-%m-%dT%H:%M:%S"),
    })
    print(f"Done: {len(games)} Steam games; {len(failed)} errors; cursor {cursor}.")


if __name__ == "__main__":
    main()
