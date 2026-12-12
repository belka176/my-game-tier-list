const games = [
  [1245620, 'Elden Ring', 'RPG', 2022, 'FromSoftware', '9.7'],
  [292030, 'The Witcher 3: Wild Hunt', 'RPG', 2015, 'CD Projekt RED', '9.8'],
  [1091500, 'Cyberpunk 2077', 'RPG', 2020, 'CD Projekt RED', '9.0'],
  [1086940, "Baldur’s Gate 3", 'RPG', 2023, 'Larian Studios', '9.8'],
  [1174180, 'Red Dead Redemption 2', 'Экшен', 2019, 'Rockstar Games', '9.8'],
  [367520, 'Hollow Knight', 'Инди', 2017, 'Team Cherry', '9.6'],
  [1145360, 'Hades', 'Инди', 2020, 'Supergiant Games', '9.5'],
  [413150, 'Stardew Valley', 'Симуляторы', 2016, 'ConcernedApe', '9.7'],
  [1593500, 'God of War', 'Экшен', 2022, 'Santa Monica Studio', '9.6'],
  [814380, 'Sekiro: Shadows Die Twice', 'Экшен', 2019, 'FromSoftware', '9.4'],
  [504230, 'Celeste', 'Инди', 2018, 'Maddy Makes Games', '9.5'],
  [620, 'Portal 2', 'Головоломки', 2011, 'Valve', '9.8'],
  [108600, 'Project Zomboid', 'Симуляторы', 2013, 'The Indie Stone', '9.2'],
  [105600, 'Terraria', 'Инди', 2011, 'Re-Logic', '9.7'],
  [1151640, 'Horizon Zero Dawn', 'Экшен', 2020, 'Guerrilla', '9.0'],
  [883710, 'Resident Evil 2', 'Хоррор', 2019, 'Capcom', '9.4'],
  [239140, 'Dying Light', 'Хоррор', 2015, 'Techland', '9.1'],
  [638970, 'Yakuza 0', 'Экшен', 2018, 'Ryu Ga Gotoku Studio', '9.5'],
  [220, 'Half-Life 2', 'Шутеры', 2004, 'Valve', '9.7'],
  [730, 'Counter-Strike 2', 'Шутеры', 2023, 'Valve', '8.5'],
  [440, 'Team Fortress 2', 'Шутеры', 2007, 'Valve', '9.2'],
  [550, 'Left 4 Dead 2', 'Кооператив', 2009, 'Valve', '9.6'],
  [377160, 'Fallout 4', 'RPG', 2015, 'Bethesda', '8.8'],
  [489830, 'The Elder Scrolls V: Skyrim', 'RPG', 2016, 'Bethesda', '9.6'],
  [782330, 'DOOM Eternal', 'Шутеры', 2020, 'id Software', '9.3'],
  [379720, 'DOOM', 'Шутеры', 2016, 'id Software', '9.2'],
  [381210, 'Dead by Daylight', 'Хоррор', 2016, 'Behaviour Interactive', '8.3'],
  [242760, 'The Forest', 'Хоррор', 2018, 'Endnight Games', '8.7'],
  [1326470, 'Sons of the Forest', 'Хоррор', 2024, 'Endnight Games', '8.5'],
  [322330, "Don't Starve Together", 'Кооператив', 2016, 'Klei Entertainment', '9.1'],
  [548430, 'Deep Rock Galactic', 'Кооператив', 2020, 'Ghost Ship Games', '9.5'],
  [4000, "Garry's Mod", 'Песочницы', 2006, 'Facepunch Studios', '9.4'],
  [252490, 'Rust', 'Песочницы', 2018, 'Facepunch Studios', '8.6'],
  [648800, 'Raft', 'Кооператив', 2022, 'Redbeet Interactive', '8.8'],
  [892970, 'Valheim', 'Песочницы', 2021, 'Iron Gate', '9.0'],
  [526870, 'Satisfactory', 'Симуляторы', 2024, 'Coffee Stain Studios', '9.4'],
  [427520, 'Factorio', 'Стратегии', 2020, 'Wube Software', '9.8'],
  [294100, 'RimWorld', 'Стратегии', 2018, 'Ludeon Studios', '9.7'],
  [281990, 'Stellaris', 'Стратегии', 2016, 'Paradox Development Studio', '8.9'],
  [394360, 'Hearts of Iron IV', 'Стратегии', 2016, 'Paradox Development Studio', '9.0'],
  [255710, 'Cities: Skylines', 'Симуляторы', 2015, 'Colossal Order', '9.1'],
  [601150, 'Devil May Cry 5', 'Экшен', 2019, 'Capcom', '9.3'],
  [1184370, 'Pathfinder: Wrath of the Righteous', 'RPG', 2021, 'Owlcat Games', '9.0'],
  [435150, 'Divinity: Original Sin 2', 'RPG', 2017, 'Larian Studios', '9.6'],
  [1794680, 'Vampire Survivors', 'Инди', 2022, 'poncle', '9.4'],
  [646570, 'Slay the Spire', 'Инди', 2019, 'Mega Crit', '9.6'],
  [238460, 'BattleBlock Theater', 'Кооператив', 2014, 'The Behemoth', '9.0'],
  [477160, 'Human: Fall Flat', 'Кооператив', 2016, 'No Brakes Games', '8.8'],
  [1222670, 'The Sims 4', 'Симуляторы', 2014, 'Maxis', '8.4'],
  [960090, 'Bloons TD 6', 'Стратегии', 2018, 'Ninja Kiwi', '9.4'],
  [945360, 'Among Us', 'Кооператив', 2018, 'Innersloth', '8.6'],
  [578080, 'PUBG: Battlegrounds', 'Шутеры', 2017, 'KRAFTON', '8.1'],
  [1144200, 'Ready or Not', 'Шутеры', 2023, 'VOID Interactive', '8.8'],
  [1238810, 'Battlefield V', 'Шутеры', 2018, 'DICE', '8.5']
].map(([id, name, genre, year, studio, rating]) => ({
  id,
  name,
  genre,
  year,
  studio,
  rating
}));
catalogGames.forEach((game, index) => {
  game.popularityRank = index;
  game.catalogSource = 'main'
});
games.splice(0, games.length, ...catalogGames);
const dlcParents = {
  'Cities: Skylines': 255710,
  'Stellaris': 281990,
  'The Witcher 3': 292030,
  'Hearts of Iron IV': 394360,
  'Sid Meier': 289070,
  'ELDEN RING': 1245620
};
for (const game of games)
  if (game.genre === 'Дополнения') {
    const parent = Object.entries(dlcParents).find(([name]) => game.name.includes(name) || game.studio.includes(name));
    if (parent) game.parentId = parent[1]
  }
const featuredGames = [{
  id: 'official-pragmata',
  name: 'PRAGMATA',
  genre: 'Приключения',
  year: 2026,
  studio: 'Capcom',
  rating: 0,
  releaseDate: '17.04.2026',
  cover: 'https://us-store.captown.capcom.com/cdn/shop/files/PRAGMATA_Key_art_US_6294400f-d48e-4fb0-9e46-9c0d2f3ef8ef.jpg?v=1775403170',
  source: 'capcom'
}];
for (const game of featuredGames)
  if (!games.some(existing => existing.name.trim().toLowerCase() === game.name.trim().toLowerCase())) games.push({
    ...game,
    curated: true,
    popularityRank: -100
  });
if (typeof openCatalogGames !== 'undefined')
  for (const [index, game] of openCatalogGames.entries())
    if (!games.some(existing => existing.name.trim().toLowerCase() === game.name.trim().toLowerCase())) games.push({
      ...game,
      openPopularityRank: index,
      catalogSource: 'open'
    });
if (typeof userLibraryGames !== 'undefined')
  for (const game of userLibraryGames)
    if (!games.some(existing => existing.name.trim().toLowerCase() === game.name.trim().toLowerCase())) games.push({
      ...game,
      curated: true,
      popularityRank: -50
    });
if (typeof steamImportedGames !== 'undefined')
  for (const game of steamImportedGames)
    if (!games.some(existing =>
      (game.steamAppId && String(existing.steamAppId || existing.id) === String(game.steamAppId)) ||
      existing.name.trim().toLowerCase() === game.name.trim().toLowerCase()
    )) games.push(game);

function readStored(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key) || '[]');
    return Array.isArray(value) ? value : []
  } catch {
    return []
  }
}

function readObject(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key) || '{}');
    return value && typeof value === 'object' && !Array.isArray(value) ? value : {}
  } catch {
    return {}
  }
}
const customGames = readStored('gametier-custom-games');
for (const game of customGames)
  if (!games.some(existing => existing.name.toLowerCase() === game.name.toLowerCase())) {
    game.curated = true;
    game.catalogSource = 'custom';
    games.push(game)
  }
const steamRankById = new Map(steamMostPlayed.map((appId, index) => [String(appId), index + 1]));
for (const game of games) {
  const mappedId = steamAppIds[game.name],
    appId = mappedId || (/^\d+$/.test(String(game.id)) ? Number(game.id) : null);
  if (!appId) continue;
  game.steamAppId = appId;
  game.steamRank = steamRankById.get(String(appId)) || null;
  // Keep a supplied cover (for example PRAGMATA's official Capcom artwork).
}
const preferredSteamGames = new Map();
for (const game of games)
  if (game.steamAppId) {
    const current = preferredSteamGames.get(game.steamAppId);
    if (!current || game.source === 'user-list' || game.source === 'capcom') preferredSteamGames.set(game.steamAppId, game)
  } games.splice(0, games.length, ...games.filter(game => !game.steamAppId || preferredSteamGames.get(game.steamAppId) === game));
const defaultRankConfig = [{
  id: 'S',
  name: 'S',
  label: 'Легендарно',
  color: '#ff969b'
}, {
  id: 'A',
  name: 'A',
  label: 'Отлично',
  color: '#ffc48c'
}, {
  id: 'B',
  name: 'B',
  label: 'Хорошо',
  color: '#ffe694'
}, {
  id: 'C',
  name: 'C',
  label: 'Неплохо',
  color: '#a3e4ad'
}, {
  id: 'D',
  name: 'D',
  label: 'На любителя',
  color: '#8cd9ef'
}, {
  id: 'F',
  name: 'F',
  label: 'Не моё',
  color: '#b6a1f3'
}];
const freshRanks = () => structuredClone(defaultRankConfig);
const emptyTiers = config => Object.fromEntries(config.map(rank => [rank.id, []]));

function ranksFromSaved(item) {
  if (Array.isArray(item.ranks) && item.ranks.length) return structuredClone(item.ranks);
  return Object.keys(item.tiers || {}).map(id => {
    const preset = defaultRankConfig.find(rank => rank.id === id);
    return preset ? structuredClone(preset) : {
      id,
      name: id,
      label: '',
      color: '#d9d7cd'
    }
  })
}
const $ = s => document.querySelector(s);
let view = 'home',
  filter = 'Все игры',
  activeId = null,
  currentId = null,
  currentPage = 1;
const pageSize = 48;
let rankConfig = freshRanks(),
  tiers = emptyTiers(rankConfig);
let tierLabelWidth = null;
let saved = [];
try {
  saved = JSON.parse(localStorage.getItem('gametier-lists') || '[]');
  if (!Array.isArray(saved)) saved = [];
  if (localStorage.getItem('gametier-theme') === 'dark') document.body.classList.add('dark')
} catch {}
const publicCover = g => g.cover && !/^(?:covers\/|fortnite-cover\.)/i.test(g.cover) ? g.cover : '';
const cover = g => {
  const publicImage = publicCover(g);
  if (publicImage) return publicImage;
  if (g.steamAppId) return `https://cdn.cloudflare.steamstatic.com/steam/apps/${g.steamAppId}/library_600x900.jpg`;
  if (g.genre === 'Дополнения') return `https://cdn.cloudflare.steamstatic.com/steam/apps/${g.id}/header.jpg`;
  if (!g.source) return `https://cdn.cloudflare.steamstatic.com/steam/apps/${g.id}/library_600x900.jpg`;

  const initials = g.name.split(/\s+/).slice(0, 2).map(word => word[0]).join('').toUpperCase();
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="800">
    <rect width="600" height="800" fill="#29302b"/>
    <circle cx="485" cy="120" r="150" fill="#507663"/>
    <path d="M0 590L600 290V800H0Z" fill="#202521"/>
    <text x="45" y="680" fill="white" font-family="Arial" font-size="76" font-weight="700">${initials}</text>
  </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
};
const coverFallback = g => g.genre === 'Дополнения' && g.parentId ? `https://cdn.cloudflare.steamstatic.com/steam/apps/${g.parentId}/library_600x900.jpg` : '';

function fallbackCover(img) {
  const id = img.dataset.game || img.closest('[data-game]')?.dataset.game;
  const game = games.find(item => String(item.id) === String(id)) ||
    games.find(item => item.name === img.alt);
  const candidates = [img.dataset.fallback];
  if (game?.steamAppId) {
    candidates.push(`https://cdn.cloudflare.steamstatic.com/steam/apps/${game.steamAppId}/library_600x900.jpg`);
    candidates.push(`https://cdn.cloudflare.steamstatic.com/steam/apps/${game.steamAppId}/header.jpg`);
  }
  if (game?.parentId) {
    candidates.push(`https://cdn.cloudflare.steamstatic.com/steam/apps/${game.parentId}/library_600x900.jpg`);
    candidates.push(`https://cdn.cloudflare.steamstatic.com/steam/apps/${game.parentId}/header.jpg`);
  }
  const tried = (img.dataset.triedCovers || '').split('|').filter(Boolean);
  tried.push(img.getAttribute('src'));
  img.dataset.triedCovers = tried.join('|');
  const next = candidates.find(url => url && !tried.includes(url));
  if (next) {
    img.src = next;
    return;
  }
  img.closest('.cover')?.classList.add('cover-missing');
  img.remove()
}
let profileData = {
  name: 'Player one',
  avatar: ''
};
try {
  profileData = {
    ...profileData,
    ...JSON.parse(localStorage.getItem('gametier-profile') || '{}')
  }
} catch {}
const legacySaved = [...saved];
let accounts = readStored('gametier-accounts');
let sessionId = localStorage.getItem('gametier-session') || '';
let completedGames = [];
let gameStatuses = {};
let statusFilter = 'all';
const statusLabels = {
  wishlist: 'Хочу пройти',
  playing: 'Играю',
  completed: 'Пройдено',
  shelved: 'Отложено',
  abandoned: 'Брошено'
};

function currentAccount() {
  return accounts.find(account => account.id === sessionId) || null
}

function accountListsKey(id) {
  return `gametier-lists:${id}`
}

function completedKey(id) {
  return `gametier-completed:${id}`
}

function statusesKey(id) {
  return `gametier-statuses:${id}`
}

function saveAccounts() {
  localStorage.setItem('gametier-accounts', JSON.stringify(accounts))
}

function loadSession() {
  const account = currentAccount();
  if (account) {
    saved = readStored(accountListsKey(account.id));
    completedGames = readStored(completedKey(account.id));
    gameStatuses = readObject(statusesKey(account.id));
    profileData = {
      name: account.name || 'Player one',
      avatar: account.avatar || ''
    }
  } else {
    sessionId = '';
    localStorage.removeItem('gametier-session');
    saved = [];
    completedGames = [];
    gameStatuses = {};
    profileData = {
      name: 'Войти',
      avatar: ''
    }
  }
  $('#list-count').textContent = saved.length;
  applyProfile()
}
async function hashPassword(password) {
  try {
    const bytes = new TextEncoder().encode(password);
    const digest = await crypto.subtle.digest('SHA-256', bytes);
    return [...new Uint8Array(digest)].map(byte => byte.toString(16).padStart(2, '0')).join('')
  } catch {
    let hash = 2166136261;
    for (const char of password) {
      hash ^= char.charCodeAt(0);
      hash = Math.imul(hash, 16777619)
    }
    return `local-${(hash>>>0).toString(16)}`
  }
}

function toast(msg) {
  $('#toast').textContent = msg;
  $('#toast').classList.add('visible');
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => $('#toast').classList.remove('visible'), 3000)
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  } [c]))
}

function resolveGameId(rawId) {
  const game = games.find(item => String(item.id) === String(rawId));
  return game ? game.id : null
}

function changeView(next) {
  if (next === 'mine' && !currentAccount()) next = 'profile';
  view = next;
  $('#home').hidden = next !== 'home';
  $('#editor').hidden = next !== 'editor';
  $('#mine').hidden = next !== 'mine';
  $('#profile').hidden = next !== 'profile';
  $('#calendar').hidden = next !== 'calendar';
  $('#catalog').hidden = next === 'mine' || next === 'profile' || next === 'calendar';
  $('#breadcrumb').textContent = ({
    home: 'Главная',
    catalog: 'Каталог игр',
    mine: 'Мои тир-листы',
    editor: 'Редактор тир-листа',
    calendar: 'Игровой календарь',
    profile: 'Профиль'
  })[next];
  document.querySelectorAll('nav button').forEach(b => b.classList.toggle('active', b.dataset.view === next));
  $('#catalog-heading').firstChild.textContent = next === 'editor' ? 'Библиотека игр ' : next === 'catalog' ? 'Все игры ' : 'Популярные игры ';
  if (next === 'mine') renderSaved();
  if (next === 'profile') renderProfile();
  if (next === 'calendar') renderCalendar();
  renderFilters();
  renderGames();
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  })
}

function create(genre = 'Все игры') {
  currentId = null;
  currentPage = 1;
  rankConfig = freshRanks();
  tiers = emptyTiers(rankConfig);
  tierLabelWidth = null;
  $('#list-title').value = genre === 'Все игры' ? 'Мой тир-лист игр' : `Лучшие ${genre}`;
  filter = genre;
  renderFilters();
  renderTiers();
  changeView('editor')
}

function personalGameIds() {
  return new Set([
    ...Object.keys(gameStatuses),
    ...completedGames.map(item => String(item.gameId)),
    ...Object.values(tiers).flat().map(String),
    ...saved.flatMap(item => Object.values(item.tiers || {}).flat().map(String))
  ]);
}

function isPopularGame(game, personal = personalGameIds()) {
  if (game.genre === 'Дополнения') return false;
  if (game.steamRank || game.curated || game.catalogSource === 'custom' || personal.has(String(game.id))) return true;
  if (game.catalogSource === 'steam-import') return Number(game.popularity) >= 5000;
  if (game.catalogSource === 'main') return Number(game.popularityRank) < 500;
  if (game.catalogSource === 'open') return Number(game.openPopularityRank) < 100;
  return false
}

function popularityOrder(game) {
  if (game.steamRank) return game.steamRank;
  if (game.catalogSource === 'custom') return 1000;
  if (game.source === 'capcom') return 1100;
  if (game.source === 'user-list') return 1200;
  if (game.catalogSource === 'steam-import') return 1300 - Math.min(99, Math.log10(Math.max(1, Number(game.popularity) || 1)) * 15);
  if (game.catalogSource === 'main') return 2000 + Number(game.popularityRank);
  if (game.catalogSource === 'open') return 3000 + Number(game.openPopularityRank);
  return 9999
}

function renderFilters() {
  const personal = personalGameIds(),
    fullLibrary = view === 'catalog' || view === 'editor',
    visible = fullLibrary ? games : games.filter(game => isPopularGame(game, personal));
  const preferred = [
    'Дополнения', 'RPG', 'Экшен', 'Приключения', 'Инди', 'Шутеры', 'Стратегии',
    'Кооператив', 'Симуляторы', 'Хоррор', 'Песочницы', 'Головоломки', 'Гонки',
    'Спорт', 'Казуальные', 'Онлайн'
  ];
  const available = new Set(visible.map(game => game.genre));
  if (games.some(game => game.genre === 'Дополнения')) available.add('Дополнения');
  const genres = [
    'Все игры',
    ...preferred.filter(genre => available.has(genre)),
    ...[...available].filter(genre => !preferred.includes(genre) && genre !== 'Все игры').sort().slice(0, 6)
  ];
  $('#filters').innerHTML = genres.map(g => `<button class="${filter===g?'selected':''}" data-filter="${g}">${g}</button>`).join('')
}

function renderGames() {
  const q = $('#search').value.trim().toLowerCase(),
    personal = personalGameIds(),
    popular = games.filter(game => isPopularGame(game, personal)),
    placed = Object.values(tiers).flat(),
    fullLibrary = view === 'catalog' || view === 'editor';
  let list = games.filter(g => {
    const allowed = filter === 'Дополнения'
      ? g.genre === 'Дополнения'
      : (fullLibrary || isPopularGame(g, personal)) && g.genre !== 'Дополнения' &&
        (filter === 'Все игры' || g.genre === filter);
    return allowed && (g.name.toLowerCase().includes(q) || g.studio.toLowerCase().includes(q)) && (view !== 'editor' || !placed.includes(g.id))
  });
  if ($('#sort').value === 'popular') {
    list.sort((a, b) => popularityOrder(a) - popularityOrder(b) ||
      Number(b.popularity || 0) - Number(a.popularity || 0) ||
      Number(b.rating) - Number(a.rating));
  }
  if ($('#sort').value === 'name') list.sort((a, b) => a.name.localeCompare(b.name));
  const totalPages = Math.max(1, Math.ceil(list.length / pageSize));
  currentPage = Math.min(Math.max(1, currentPage), totalPages);
  const pageItems = list.slice((currentPage - 1) * pageSize, currentPage * pageSize);
  $('#game-count').textContent = fullLibrary ? `${games.filter(game=>game.genre!=='Дополнения').length} игр` : `${popular.length} популярных`;
  $('#results-label').textContent = `Найдено: ${list.length} · страница ${currentPage} из ${totalPages}`;
  $('#empty').hidden = list.length > 0;
  $('#games').innerHTML = pageItems.map(g => `
    <button class="game-card" data-game="${g.id}" draggable="true"
      aria-label="${escapeHtml(g.name)} — подробности и добавление">
      <div class="cover">
        <img src="${cover(g)}" alt="${escapeHtml(g.name)}" loading="lazy"
          onerror="fallbackCover(this)">
        <span class="rating">${g.steamRank ? `TOP ${g.steamRank}` : (Number(g.rating) > 0 ? g.rating : '—')}</span>
        <span class="add">＋</span>
      </div>
      <h3>${escapeHtml(g.name)}</h3>
      <div class="game-meta"><span>${g.genre}</span><span>${g.year || g.studio}</span></div>
    </button>`).join('');
  const visiblePages = [];
  for (let page = Math.max(1, currentPage - 2); page <= Math.min(totalPages, currentPage + 2); page++) visiblePages.push(page);
  $('#pagination').hidden = totalPages <= 1;
  $('#pagination').innerHTML = `
    <button data-page="${currentPage - 1}" ${currentPage === 1 ? 'disabled' : ''}
      aria-label="Предыдущая страница">←</button>
    ${visiblePages.map(page => `<button data-page="${page}"
      class="${page === currentPage ? 'active' : ''}">${page}</button>`).join('')}
    <span>${currentPage} / ${totalPages}</span>
    <button data-page="${currentPage + 1}" ${currentPage === totalPages ? 'disabled' : ''}
      aria-label="Следующая страница">→</button>`;
}

function renderTiers() {
  $('#tiers').style.setProperty('--tier-label-width', tierLabelWidth ? `${tierLabelWidth}px` : '');
  $('#tiers').innerHTML = rankConfig.map(rank => `
    <div class="tier" data-rank="${escapeHtml(rank.id)}">
      <div class="tier-label" style="background:${rank.color}">
        <strong>${escapeHtml(rank.name)}</strong><small>${escapeHtml(rank.label)}</small>
        <span class="tier-label-resize" role="separator" tabindex="0"
          aria-label="Ширина цветной колонки рангов" aria-orientation="vertical"
          aria-valuemin="48" aria-valuemax="320"
          aria-valuenow="${tierLabelWidth || 78}" title="Потяни, чтобы изменить ширину"></span>
      </div>
      <div class="tier-content">
        ${(tiers[rank.id] || []).map(id => {
          const g = games.find(game => game.id === id);
          return g ? `<img class="tier-game" src="${cover(g)}"
            data-fallback="${coverFallback(g)}" onerror="fallbackCover(this)"
            draggable="true" data-game="${id}" alt="${escapeHtml(g.name)}"
            title="${escapeHtml(g.name)} — открыть действия" tabindex="0" role="button">` : '';
        }).join('')}
      </div>
    </div>`).join('');
  const width = Math.round($('#tiers').querySelector('.tier-label')?.getBoundingClientRect().width || 78);
  $('#tiers').querySelectorAll('.tier-label-resize').forEach(handle => {
    handle.setAttribute('aria-valuenow', width);
  });
}

function setTierLabelWidth(value) {
  const max = Math.min(320, Math.max(48, Math.floor($('#tiers').clientWidth * 0.6)));
  tierLabelWidth = Math.max(48, Math.min(max, Math.round(value)));
  $('#tiers').style.setProperty('--tier-label-width', `${tierLabelWidth}px`);
  $('#tiers').querySelectorAll('.tier-label-resize').forEach(handle => {
    handle.setAttribute('aria-valuenow', tierLabelWidth);
  });
}

let resizingTierLabel = null;
$('#tiers').addEventListener('pointerdown', event => {
  const handle = event.target.closest('.tier-label-resize');
  if (!handle) return;
  event.preventDefault();
  resizingTierLabel = {
    pointerId: event.pointerId,
    startX: event.clientX,
    startWidth: handle.closest('.tier-label').getBoundingClientRect().width,
  };
  handle.setPointerCapture(event.pointerId);
});
$('#tiers').addEventListener('pointermove', event => {
  if (!resizingTierLabel || resizingTierLabel.pointerId !== event.pointerId) return;
  setTierLabelWidth(resizingTierLabel.startWidth + event.clientX - resizingTierLabel.startX);
});
for (const name of ['pointerup', 'pointercancel']) {
  $('#tiers').addEventListener(name, event => {
    if (resizingTierLabel?.pointerId === event.pointerId) resizingTierLabel = null;
  });
}
$('#tiers').addEventListener('keydown', event => {
  if (!event.target.classList.contains('tier-label-resize')) return;
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  event.preventDefault();
  const width = event.target.closest('.tier-label').getBoundingClientRect().width;
  setTierLabelWidth(width + (event.key === 'ArrowRight' ? 1 : -1) * (event.shiftKey ? 25 : 10));
});

function put(id, rank) {
  for (const r of Object.keys(tiers)) tiers[r] = tiers[r].filter(x => x !== id);
  if (rank) tiers[rank].push(id);
  renderTiers();
  renderGames()
}

function detail(id, fromTier = false) {
  const g = games.find(game => game.id === id);
  if (!g) return toast('Не удалось открыть игру');
  activeId = id;
  const currentStatus = gameStatuses[String(g.id)] || '',
    pickerRanks = view === 'editor' ? rankConfig : defaultRankConfig,
    popularity = g.steamRank ? `TOP ${g.steamRank} в Steam Most Played` : (Number(g.rating) > 0 ? `оценка ${g.rating} / 10` : 'без оценки');
  const action = fromTier ? `
    <div class="tier-remove-panel">
      <button class="tier-remove-action" data-remove-tier="${escapeHtml(g.id)}">Удалить из тир-листа</button>
    </div>` : `
    <p style="clear:both">В какой тир добавить игру?</p>
    <div class="tier-picker">${pickerRanks.map(rank => `
      <button style="background:${rank.color}" data-pick="${escapeHtml(rank.id)}"
        title="${escapeHtml(rank.label)}">${escapeHtml(rank.name)}</button>`).join('')}
    </div>`;
  $('#game-detail').innerHTML = `
    <img src="${cover(g)}" data-fallback="${coverFallback(g)}"
      onerror="fallbackCover(this)" alt="${escapeHtml(g.name)}">
    <span class="kicker">${g.genre}</span>
    <h2>${escapeHtml(g.name)}</h2>
    <p>${g.studio}<br>${g.year} · ${popularity}</p>
    <label class="game-status-control">Статус в моей библиотеке
      <select data-game-status="${escapeHtml(g.id)}" ${currentAccount() ? '' : 'disabled'}>
        <option value="">Без статуса</option>
        ${Object.entries(statusLabels).map(([value, label]) => `
          <option value="${value}" ${currentStatus === value ? 'selected' : ''}>${label}</option>`).join('')}
      </select>
    </label>
    ${currentAccount() ? '' : '<small class="status-login-note">Войди в профиль, чтобы сохранять статусы.</small>'}
    ${action}`;
  $('#game-dialog').showModal()
}

function saveGameCollection(key, items) {
  try {
    localStorage.setItem(key, JSON.stringify(items));
    return true
  } catch {
    toast('Не хватило места в хранилище браузера');
    return false
  }
}

function prepareCover(file) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type.startsWith('image/')) return reject(new Error('Выбери изображение'));
    if (file.size > 1.5 * 1024 * 1024) return reject(new Error('Обложка больше 1.5 МБ'));
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Не удалось прочитать файл'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Файл не похож на изображение'));
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const targetRatio = 3 / 4;
        let sx = 0,
          sy = 0,
          sw = img.width,
          sh = img.height;
        if (sw / sh > targetRatio) {
          sw = sh * targetRatio;
          sx = (img.width - sw) / 2
        } else {
          sh = sw / targetRatio;
          sy = (img.height - sh) / 2
        }
        canvas.width = 600;
        canvas.height = 800;
        canvas.getContext('2d').drawImage(img, sx, sy, sw, sh, 0, 0, 600, 800);
        resolve(canvas.toDataURL('image/webp', .78))
      };
      img.src = reader.result
    };
    reader.readAsDataURL(file)
  })
}
document.addEventListener('click', e => {
  const nav = e.target.closest('[data-view]');
  if (nav) changeView(nav.dataset.view);
  const f = e.target.closest('[data-filter]');
  if (f) {
    filter = f.dataset.filter;
    renderFilters();
    renderGames()
  }
  const t = e.target.closest('[data-template]');
  if (t) create(t.dataset.template === 'all' ? 'Все игры' : t.dataset.template);
  const g = e.target.closest('[data-game]');
  if (g) {
    const id = resolveGameId(g.dataset.game);
    if (id !== null) detail(id, g.classList.contains('tier-game'))
  }
  const remove = e.target.closest('[data-remove-tier]');
  if (remove) {
    const id = resolveGameId(remove.dataset.removeTier);
    if (id !== null) {
      put(id, null);
      $('#game-dialog').close();
      toast('Игра удалена из тир-листа')
    }
  }
  const p = e.target.closest('[data-pick]');
  if (p) {
    const id = activeId;
    if (view !== 'editor') create();
    put(id, p.dataset.pick);
    $('#game-dialog').close();
    toast('Игра добавлена в тир ' + p.dataset.pick)
  }
  const open = e.target.closest('[data-open]');
  if (open) {
    const item = saved.find(s => s.id === open.dataset.open);
    currentId = item.id;
    rankConfig = ranksFromSaved(item);
    tierLabelWidth = Number.isFinite(Number(item.tierLabelWidth)) && Number(item.tierLabelWidth) >= 48
      ? Number(item.tierLabelWidth) : null;
    tiers = structuredClone(item.tiers);
    for (const rank of rankConfig) tiers[rank.id] ??= [];
    $('#list-title').value = item.title;
    renderTiers();
    changeView('editor')
  }
  const del = e.target.closest('[data-delete]');
  if (del) {
    saved = saved.filter(s => s.id !== del.dataset.delete);
    persist();
    renderSaved();
    toast('Тир-лист удалён')
  }
});
for (const id of ['create', 'side-create', 'mine-create']) $('#' + id).onclick = () => create();
$('#browse').onclick = () => {
  currentPage = 1;
  changeView('catalog')
};
$('#search').oninput = () => {
  $('#global-search').value = $('#search').value;
  currentPage = 1;
  renderGames()
};
$('#sort').options[0].textContent = 'По популярности';
$('#sort').onchange = () => {
  currentPage = 1;
  renderGames()
};
$('#global-search').oninput = event => {
  $('#search').value = event.target.value;
  currentPage = 1;
  if (view !== 'catalog') changeView('catalog');
  else renderGames()
};
$('#global-search').onkeydown = event => {
  if (event.key === 'Escape') {
    event.target.value = '';
    $('#search').value = '';
    currentPage = 1;
    renderGames();
    event.target.blur()
  }
};
document.addEventListener('keydown', event => {
  if (event.key === '/' && !event.ctrlKey && !event.metaKey && !event.altKey && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) {
    event.preventDefault();
    $('#global-search').focus()
  }
});
document.addEventListener('click', event => {
  const pageButton = event.target.closest('[data-page]');
  if (pageButton && !pageButton.disabled) {
    currentPage = Number(pageButton.dataset.page);
    renderGames()
  }
  if (event.target.closest('[data-filter]')) {
    currentPage = 1;
    renderGames()
  }
});

function persist() {
  if (!currentAccount()) {
    toast('Войди в профиль, чтобы сохранить тир-лист');
    changeView('profile');
    return false
  }
  try {
    localStorage.setItem(accountListsKey(sessionId), JSON.stringify(saved));
    $('#list-count').textContent = saved.length;
    return true
  } catch {
    toast('Не удалось сохранить: хранилище браузера недоступно');
    return false
  }
}

function saveTier(status) {
  const title = $('#list-title').value.trim() || 'Мой тир-лист игр';
  const item = {
    id: currentId || String(Date.now()),
    title,
    ranks: structuredClone(rankConfig),
    tierLabelWidth,
    tiers: structuredClone(tiers),
    date: new Date().toLocaleDateString('ru-RU'),
    status
  };
  const index = saved.findIndex(s => s.id === item.id);
  if (index >= 0) saved[index] = item;
  else saved.unshift(item);
  currentId = item.id;
  if (persist()) toast(status === 'draft' ? 'Черновик сохранён' : 'Тир-лист отмечен как готовый')
}
$('#save').onclick = () => saveTier('ready');
$('#save-draft').onclick = () => saveTier('draft');
$('#reset').onclick = () => {
  if (!Object.values(tiers).flat().length) return;
  const previous = structuredClone(tiers);
  tiers = emptyTiers(rankConfig);
  renderTiers();
  renderGames();
  toast('Список очищен. Ctrl+Z — отменить');
  const undo = e => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'z') {
      e.preventDefault();
      tiers = previous;
      renderTiers();
      renderGames();
      window.removeEventListener('keydown', undo)
    }
  };
  window.addEventListener('keydown', undo)
};
$('#export').onclick = () => {
  const text = $('#list-title').value + '\n\n' + rankConfig.map(rank =>
    `${rank.name} — ${rank.label}\n${(tiers[rank.id] || [])
      .map(id => games.find(g => g.id === id)?.name).join('\n') || '—'}`
  ).join('\n\n');
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([text], {
    type: 'text/plain;charset=utf-8'
  }));
  link.download = 'gametier.txt';
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  toast('Тир-лист экспортирован')
};

function listCard(s) {
  const isDraft = s.status === 'draft';
  return `<article class="saved-card">
    <span class="kicker">${escapeHtml(s.date)}
      <b class="status-badge ${isDraft ? 'draft' : ''}">${isDraft ? 'В РАБОТЕ' : 'ГОТОВО'}</b>
    </span>
    <h3>${escapeHtml(s.title)}</h3>
    <p>${Object.values(s.tiers).flat().length} игр · сохранено локально</p>
    <button class="primary" data-open="${escapeHtml(s.id)}">Открыть</button>
    <button class="secondary" data-delete="${escapeHtml(s.id)}">Удалить</button>
  </article>`;
}

function renderSaved() {
  $('#saved-lists').innerHTML = saved.length ? saved.map(listCard).join('') : '<div class="empty">Здесь пока пусто. Создай и сохрани первый тир-лист.</div>'
}

function applyProfile() {
  const account = currentAccount();
  const name = account?.name || 'Войти';
  profileData = {
    name,
    avatar: account?.avatar || ''
  };
  $('#profile-name').value = name;
  $('#profile-email').textContent = account ? `${account.email} · данные хранятся в этом браузере` : 'Данные хранятся только в этом браузере.';
  $('#sidebar-name').textContent = name;
  for (const id of ['profile-avatar', 'sidebar-avatar']) {
    const element = $('#' + id);
    element.textContent = profileData.avatar ? '' : name.charAt(0).toUpperCase();
    element.style.backgroundImage = profileData.avatar ? `url(${profileData.avatar})` : ''
  }
}

function installStatusUI() {
  $('#profile-content').insertAdjacentHTML('beforeend', `
    <section class="status-panel">
      <div class="completion-head status-head">
        <div>
          <span class="kicker">МОЯ КОЛЛЕКЦИЯ</span>
          <h2>Статусы игр</h2>
          <p>Отмечай, что хочешь пройти, во что играешь и что уже завершено.</p>
        </div>
        <strong id="status-count">0</strong>
      </div>
      <div class="status-filters">
        <button class="active" data-status-filter="all">Все</button>
        ${Object.entries(statusLabels).map(([value, label]) =>
          `<button data-status-filter="${value}">${label}</button>`).join('')}
      </div>
      <div id="status-library" class="status-library"></div>
      <div id="status-empty" class="profile-empty">
        В коллекции пока нет игр. Открой карточку игры и выбери статус.
      </div>
    </section>`);
}

function persistStatuses() {
  const account = currentAccount();
  if (!account) return false;
  return saveGameCollection(statusesKey(account.id), gameStatuses)
}

function setGameStatus(id, status) {
  if (!currentAccount()) {
    toast('Войди в профиль, чтобы сохранить статус');
    return false
  }
  const key = String(id);
  if (status) gameStatuses[key] = status;
  else delete gameStatuses[key];
  if (!persistStatuses()) return false;
  renderStatusCollection();
  return true
}

function renderStatusCollection() {
  const library = $('#status-library');
  if (!library) return;
  const entries = Object.entries(gameStatuses).map(([id, status]) => ({
    game: games.find(item => String(item.id) === id),
    status
  })).filter(item => item.game && statusLabels[item.status]);
  const visible = statusFilter === 'all' ? entries : entries.filter(item => item.status === statusFilter);
  $('#status-count').textContent = entries.length;
  $('#status-empty').hidden = Boolean(visible.length);
  library.innerHTML = visible.map(({ game, status }) => `
    <article class="status-card">
      <img src="${cover(game)}" alt="${escapeHtml(game.name)}" onerror="fallbackCover(this)">
      <div>
        <strong>${escapeHtml(game.name)}</strong>
        <span>${escapeHtml(game.genre)} · ${game.year || 'год не указан'}</span>
        <b class="game-status-badge status-${status}">${statusLabels[status]}</b>
      </div>
      <button data-status-remove="${escapeHtml(game.id)}"
        aria-label="Убрать ${escapeHtml(game.name)} из коллекции">×</button>
    </article>`).join('');
}

function installCompletionUI() {
  const stats = $('.profile-stats');
  stats.insertAdjacentHTML('beforeend', '<div><strong id="stat-completed">0</strong><span>пройдено</span></div>');
  $('#profile-content').insertAdjacentHTML('beforeend', `
    <section class="completion-panel">
      <div class="completion-head"><div>
        <span class="kicker">ИГРОВОЙ ДНЕВНИК</span>
        <h2>Пройденные игры</h2>
        <p>Записывай, во что играл и когда дошёл до финала.</p>
      </div></div>
      <form id="completion-form" class="completion-form">
        <label>Игра
          <input id="completed-game" name="game" list="game-options" required autocomplete="off"
            placeholder="Начни вводить название">
        </label>
        <datalist id="game-options"></datalist>
        <label>Дата прохождения<input id="completed-date" name="date" type="date" required></label>
        <button class="primary" type="submit">Добавить</button>
      </form>
      <div class="completion-table-wrap">
        <table id="completed-table" class="completion-table">
          <thead><tr><th>Игра</th><th>Жанр</th><th>Дата</th><th></th></tr></thead>
          <tbody id="completed-body"></tbody>
        </table>
        <div id="completed-empty" class="profile-empty">
          Дневник пока пуст. Добавь первую пройденную игру.
        </div>
      </div>
    </section>`);
  const names = [...new Set(games.filter(game => game.genre !== 'Дополнения').map(game => game.name))].sort((a, b) => a.localeCompare(b));
  $('#game-options').innerHTML = names.map(name => `<option value="${escapeHtml(name)}"></option>`).join('');
  const now = new Date();
  now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
  $('#completed-date').value = now.toISOString().slice(0, 10)
}

function persistCompleted() {
  const account = currentAccount();
  if (!account) return false;
  return saveGameCollection(completedKey(account.id), completedGames)
}

function renderCompleted() {
  const body = $('#completed-body');
  if (!body) return;
  const rows = [...completedGames].sort((a, b) => String(b.date).localeCompare(String(a.date)));
  $('#stat-completed').textContent = rows.length;
  $('#completed-table').hidden = !rows.length;
  $('#completed-empty').hidden = Boolean(rows.length);
  body.innerHTML = rows.map(item => {
    const game = games.find(entry => String(entry.id) === String(item.gameId));
    const genre = item.genre || game?.genre || 'Другое';
    const date = item.date ? new Date(`${item.date}T12:00:00`).toLocaleDateString('ru-RU') : '—';
    return `<tr>
      <td><strong>${escapeHtml(item.name)}</strong></td>
      <td>${escapeHtml(genre)}</td>
      <td>${escapeHtml(date)}</td>
      <td><button class="completion-delete" data-completed-delete="${escapeHtml(item.id)}"
        aria-label="Удалить ${escapeHtml(item.name)}">×</button></td>
    </tr>`;
  }).join('')
}

function renderProfile() {
  const account = currentAccount();
  $('#auth-view').hidden = Boolean(account);
  $('#profile-content').hidden = !account;
  if (!account) {
    applyProfile();
    return
  }
  const ready = saved.filter(item => item.status !== 'draft');
  const drafts = saved.filter(item => item.status === 'draft');
  const rated = new Set(saved.flatMap(item => Object.values(item.tiers || {}).flat()));
  $('#stat-ready').textContent = ready.length;
  $('#stat-drafts').textContent = drafts.length;
  $('#stat-games').textContent = rated.size;
  $('#ready-count').textContent = ready.length;
  $('#draft-count').textContent = drafts.length;
  $('#profile-ready').innerHTML = ready.length ? ready.map(listCard).join('') : '<div class="profile-empty">Готовых тир-листов пока нет.</div>';
  $('#profile-drafts').innerHTML = drafts.length ? drafts.map(listCard).join('') : '<div class="profile-empty">Нет незавершённых списков.</div>';
  renderStatusCollection();
  renderCompleted();
  applyProfile()
}

function installRankEditor() {
  const button = document.createElement('button');
  button.className = 'secondary';
  button.id = 'rank-settings';
  button.textContent = 'Настроить ранги';
  $('.editor-actions').prepend(button);
  document.body.insertAdjacentHTML('beforeend', `
    <dialog id="rank-dialog" class="form-dialog rank-dialog">
      <button class="dialog-close icon-button" data-close="rank-dialog" aria-label="Закрыть">×</button>
      <span class="kicker">ШАБЛОН ТИР-ЛИСТА</span>
      <h2>Настроить ранги</h2>
      <p>Меняй названия, подписи и цвета. Игры из удалённого ряда вернутся в библиотеку.</p>
      <form id="rank-form">
        <div id="rank-rows"></div>
        <div class="rank-dialog-actions">
          <button type="button" class="secondary" id="rank-defaults">По умолчанию</button>
          <button type="button" class="secondary" id="rank-add">＋ Добавить ряд</button>
          <button type="submit" class="primary">Применить</button>
        </div>
      </form>
    </dialog>`);
}

function rankRow(rank) {
  return `<div class="rank-edit-row" data-rank-id="${escapeHtml(rank.id)}">
    <input class="rank-color" type="color" value="${escapeHtml(rank.color)}" aria-label="Цвет ранга">
    <label>Название
      <input class="rank-name" maxlength="8" required value="${escapeHtml(rank.name)}" placeholder="S">
    </label>
    <label>Подпись
      <input class="rank-label-input" maxlength="32" value="${escapeHtml(rank.label)}" placeholder="Легендарно">
    </label>
    <div class="rank-order">
      <button type="button" data-rank-up aria-label="Поднять ряд">↑</button>
      <button type="button" data-rank-down aria-label="Опустить ряд">↓</button>
      <button type="button" data-rank-remove aria-label="Удалить ряд">×</button>
    </div>
  </div>`;
}

function renderRankEditor(config = rankConfig) {
  $('#rank-rows').innerHTML = config.map(rankRow).join('')
}

function rankConfigFromForm() {
  return [...document.querySelectorAll('.rank-edit-row')].map(row => ({
    id: row.dataset.rankId,
    name: row.querySelector('.rank-name').value.trim(),
    label: row.querySelector('.rank-label-input').value.trim(),
    color: row.querySelector('.rank-color').value
  }))
}

function themeLabel() {
  $('#theme span').textContent = document.body.classList.contains('dark') ? 'Светлая тема' : 'Тёмная тема'
}
$('#theme').onclick = () => {
  document.body.classList.toggle('dark');
  try {
    localStorage.setItem('gametier-theme', document.body.classList.contains('dark') ? 'dark' : 'light')
  } catch {}
  themeLabel()
};
$('.dialog-close').onclick = () => $('#game-dialog').close();
$('#game-dialog').onclick = e => {
  if (e.target === $('#game-dialog')) $('#game-dialog').close()
};
installRankEditor();
$('#rank-settings').onclick = () => {
  renderRankEditor();
  $('#rank-dialog').showModal()
};
$('#rank-add').onclick = () => {
  if (document.querySelectorAll('.rank-edit-row').length >= 12) return toast('Можно добавить не больше 12 рядов');
  const id = `rank-${Date.now()}-${Math.random().toString(36).slice(2,6)}`;
  $('#rank-rows').insertAdjacentHTML('beforeend', rankRow({
    id,
    name: 'Новый',
    label: 'Описание',
    color: '#d9d7cd'
  }))
};
$('#rank-defaults').onclick = () => renderRankEditor(freshRanks());
$('#rank-rows').onclick = event => {
  const row = event.target.closest('.rank-edit-row');
  if (!row) return;
  if (event.target.closest('[data-rank-remove]')) {
    if (document.querySelectorAll('.rank-edit-row').length === 1) return toast('Должен остаться хотя бы один ряд');
    row.remove()
  }
  if (event.target.closest('[data-rank-up]') && row.previousElementSibling) row.parentElement.insertBefore(row, row.previousElementSibling);
  if (event.target.closest('[data-rank-down]') && row.nextElementSibling) row.parentElement.insertBefore(row.nextElementSibling, row)
};
$('#rank-form').onsubmit = event => {
  event.preventDefault();
  const next = rankConfigFromForm();
  if (!next.length || next.some(rank => !rank.name)) return toast('У каждого ранга должно быть название');
  const nextTiers = {};
  for (const rank of next) nextTiers[rank.id] = tiers[rank.id] || [];
  rankConfig = next;
  tiers = nextTiers;
  renderTiers();
  renderGames();
  $('#rank-dialog').close();
  toast('Шаблон тир-листа обновлён')
};
$('#rank-dialog').onclick = event => {
  if (event.target === $('#rank-dialog')) $('#rank-dialog').close()
};
$('#custom-open').onclick = () => $('#custom-dialog').showModal();
document.querySelectorAll('[data-close]').forEach(button => button.onclick = () => $('#' + button.dataset.close).close());
$('#cover-file').onchange = e => {
  $('#cover-file-name').textContent = e.target.files[0]?.name || 'PNG, JPG или WebP · до 1.5 МБ'
};
$('#custom-form').onsubmit = async event => {
  event.preventDefault();
  const form = event.currentTarget;
  const submit = form.querySelector('button[type="submit"]');
  submit.disabled = true;
  submit.textContent = 'Обработка…';
  try {
    const data = new FormData(form);
    const image = await prepareCover(data.get('cover'));
    const game = {
      id: -Date.now(),
      name: String(data.get('name')).trim(),
      genre: String(data.get('genre')),
      year: Number(data.get('year')),
      studio: String(data.get('studio')).trim() || 'Пользовательская игра',
      rating: Number(data.get('rating')).toFixed(1),
      cover: image,
      curated: true,
      catalogSource: 'custom'
    };
    if (games.some(item => item.name.toLowerCase() === game.name.toLowerCase())) throw new Error('Игра с таким названием уже есть');
    const next = [...customGames, game];
    if (!saveGameCollection('gametier-custom-games', next)) return;
    customGames.push(game);
    games.push(game);
    filter = 'Все игры';
    renderFilters();
    renderGames();
    form.reset();
    $('#cover-file-name').textContent = 'PNG, JPG или WebP · до 1.5 МБ';
    $('#custom-dialog').close();
    toast('Игра добавлена в каталог')
  } catch (error) {
    toast(error.message || 'Не удалось добавить игру')
  } finally {
    submit.disabled = false;
    submit.textContent = 'Добавить игру'
  }
};
$('#custom-dialog').onclick = event => {
  if (event.target === $('#custom-dialog')) $('#custom-dialog').close()
};
installStatusUI();
installCompletionUI();
document.addEventListener('change', event => {
  const select = event.target.closest('[data-game-status]');
  if (!select) return;
  const id = resolveGameId(select.dataset.gameStatus);
  if (id !== null && setGameStatus(id, select.value)) toast(select.value ? `Статус: ${statusLabels[select.value]}` : 'Статус удалён')
});
document.addEventListener('click', event => {
  const filterButton = event.target.closest('[data-status-filter]');
  if (filterButton) {
    statusFilter = filterButton.dataset.statusFilter;
    document.querySelectorAll('[data-status-filter]').forEach(button => button.classList.toggle('active', button === filterButton));
    renderStatusCollection()
  }
  const removeButton = event.target.closest('[data-status-remove]');
  if (removeButton) {
    const id = resolveGameId(removeButton.dataset.statusRemove);
    if (id !== null && setGameStatus(id, '')) toast('Игра удалена из коллекции')
  }
});
$('#completion-form').onsubmit = event => {
  event.preventDefault();
  if (!currentAccount()) return toast('Сначала войди в профиль');
  const data = new FormData(event.currentTarget);
  const name = String(data.get('game')).trim();
  const game = games.find(item => item.genre !== 'Дополнения' && item.name.toLowerCase() === name.toLowerCase());
  if (!game) return toast('Выбери игру из каталога');
  if (completedGames.some(item => String(item.gameId) === String(game.id))) return toast('Эта игра уже есть в дневнике');
  const date = String(data.get('date'));
  completedGames.unshift({
    id: String(Date.now()),
    gameId: game.id,
    name: game.name,
    genre: game.genre,
    date
  });
  gameStatuses[String(game.id)] = 'completed';
  persistStatuses();
  if (persistCompleted()) {
    renderStatusCollection();
    renderCompleted();
    event.currentTarget.reset();
    const now = new Date();
    now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
    $('#completed-date').value = now.toISOString().slice(0, 10);
    toast('Игра добавлена в дневник')
  }
};
document.addEventListener('click', event => {
  const button = event.target.closest('[data-completed-delete]');
  if (!button) return;
  completedGames = completedGames.filter(item => item.id !== button.dataset.completedDelete);
  if (persistCompleted()) {
    renderCompleted();
    toast('Запись удалена')
  }
});
document.querySelectorAll('[data-auth-tab]').forEach(button => button.onclick = () => {
  document.querySelectorAll('[data-auth-tab]').forEach(tab => tab.classList.toggle('active', tab === button));
  $('#login-form').hidden = button.dataset.authTab !== 'login';
  $('#register-form').hidden = button.dataset.authTab !== 'register'
});
$('#register-form').onsubmit = async event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const email = String(data.get('email')).trim().toLowerCase();
  const name = String(data.get('name')).trim();
  const password = String(data.get('password'));
  if (password.length < 6) return toast('Пароль должен содержать минимум 6 символов');
  if (accounts.some(account => account.email === email)) return toast('Аккаунт с таким email уже существует');
  const account = {
    id: String(Date.now()),
    email,
    name,
    passwordHash: await hashPassword(password),
    avatar: ''
  };
  accounts.push(account);
  saveAccounts();
  sessionId = account.id;
  localStorage.setItem('gametier-session', sessionId);
  const oldProfile = JSON.parse(localStorage.getItem('gametier-profile') || '{}');
  if (oldProfile.avatar) {
    account.avatar = oldProfile.avatar;
    saveAccounts()
  }
  const migrated = legacySaved.length ? legacySaved : [];
  localStorage.setItem(accountListsKey(sessionId), JSON.stringify(migrated));
  localStorage.removeItem('gametier-lists');
  saved = [...migrated];
  profileData = {
    name: account.name,
    avatar: account.avatar
  };
  event.currentTarget.reset();
  renderProfile();
  $('#list-count').textContent = saved.length;
  toast('Аккаунт создан')
};
$('#login-form').onsubmit = async event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const email = String(data.get('email')).trim().toLowerCase();
  const account = accounts.find(item => item.email === email);
  if (!account || account.passwordHash !== await hashPassword(String(data.get('password')))) return toast('Неверный email или пароль');
  sessionId = account.id;
  localStorage.setItem('gametier-session', sessionId);
  saved = readStored(accountListsKey(sessionId));
  completedGames = readStored(completedKey(sessionId));
  gameStatuses = readObject(statusesKey(sessionId));
  profileData = {
    name: account.name,
    avatar: account.avatar || ''
  };
  event.currentTarget.reset();
  renderProfile();
  $('#list-count').textContent = saved.length;
  toast('Вход выполнен')
};
$('#logout').onclick = () => {
  localStorage.removeItem('gametier-session');
  sessionId = '';
  saved = [];
  completedGames = [];
  gameStatuses = {};
  profileData = {
    name: 'Войти',
    avatar: ''
  };
  renderProfile();
  $('#list-count').textContent = '0';
  toast('Ты вышел из аккаунта')
};
$('#profile-name').onchange = event => {
  const account = currentAccount();
  if (!account) return;
  account.name = event.target.value.trim() || 'Player one';
  saveAccounts();
  profileData.name = account.name;
  applyProfile();
  toast('Имя профиля сохранено')
};
$('#avatar-file').onchange = async event => {
  const file = event.target.files[0],
    account = currentAccount();
  if (!file || !account) return;
  try {
    account.avatar = await prepareCover(file);
    saveAccounts();
    profileData.avatar = account.avatar;
    applyProfile();
    toast('Аватар обновлён')
  } catch (error) {
    toast(error.message || 'Не удалось загрузить аватар')
  } finally {
    event.target.value = ''
  }
};
document.addEventListener('click', event => {
  if (event.target.closest('[data-delete]') && view === 'profile') renderProfile()
});
document.addEventListener('dragstart', e => {
  const g = e.target.closest('[data-game]');
  if (g) e.dataTransfer.setData('text/plain', g.dataset.game)
});
document.addEventListener('dragover', e => {
  const r = e.target.closest('[data-rank]');
  if (r) {
    e.preventDefault();
    r.classList.add('drag-over')
  }
});
document.addEventListener('dragleave', e => {
  const r = e.target.closest('[data-rank]');
  if (r && !r.contains(e.relatedTarget)) r.classList.remove('drag-over')
});
document.addEventListener('drop', e => {
  const r = e.target.closest('[data-rank]');
  if (r) {
    e.preventDefault();
    const id = resolveGameId(e.dataTransfer.getData('text/plain'));
    if (id !== null) put(id, r.dataset.rank);
    r.classList.remove('drag-over')
  }
});
document.addEventListener('keydown', e => {
  if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('tier-game')) {
    e.preventDefault();
    const id = resolveGameId(e.target.dataset.game);
    if (id !== null) detail(id, true)
  }
});
themeLabel();
loadSession();
renderFilters();
renderGames();
renderTiers();
