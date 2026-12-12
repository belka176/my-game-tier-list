const calendarContent = document.querySelector('#calendar-content');
const calendarToday = new Date();
let calendarMonth = new Date(calendarToday.getFullYear(), calendarToday.getMonth(), 1);
let calendarSelected = localDate(calendarToday);

function localDate(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

function calendarKey() {
  return `gametier-calendar:${currentAccount().id}`;
}

function calendarPlans() {
  return currentAccount() ? readStored(calendarKey()) : [];
}

function calendarDateLabel(value) {
  const [year, month, day] = value.split('-').map(Number);
  return new Intl.DateTimeFormat('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }).format(new Date(year, month - 1, day));
}

function calendarGame(plan) {
  return games.find(game => String(game.id) === String(plan.gameId));
}

function renderCalendar() {
  if (!currentAccount()) {
    calendarContent.innerHTML = `
      <div class="calendar-login">
        <h2>Планы для твоих игр</h2>
        <p>Войди в локальный профиль, чтобы составить расписание прохождения и возвращаться к нему позже.</p>
        <button class="primary" data-view="profile">Войти в профиль</button>
      </div>`;
    return;
  }

  const plans = calendarPlans();
  const year = calendarMonth.getFullYear();
  const month = calendarMonth.getMonth();
  const firstOffset = (new Date(year, month, 1).getDay() + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const totalCells = Math.ceil((firstOffset + daysInMonth) / 7) * 7;
  const monthLabel = new Intl.DateTimeFormat('ru-RU', {
    month: 'long',
    year: 'numeric'
  }).format(calendarMonth);
  const selectedPlans = plans.filter(plan => plan.date === calendarSelected);
  const upcoming = plans
    .filter(plan => plan.date >= localDate(new Date()))
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 5);
  const options = [...new Set(games.filter(game => game.genre !== 'Дополнения').map(game => game.name))]
    .sort((a, b) => a.localeCompare(b, 'ru'))
    .map(name => `<option value="${escapeHtml(name)}"></option>`).join('');
  const cells = Array.from({ length: totalCells }, (_, index) => {
    const day = index - firstOffset + 1;
    if (day < 1 || day > daysInMonth) {
      return '<span class="calendar-cell calendar-cell-empty" aria-hidden="true"></span>';
    }
    const date = localDate(new Date(year, month, day));
    const count = plans.filter(plan => plan.date === date).length;
    const classes = [
      'calendar-cell',
      date === calendarSelected ? 'selected' : '',
      date === localDate(new Date()) ? 'today' : ''
    ].filter(Boolean).join(' ');
    return `
      <button type="button" class="${classes}" data-calendar-date="${date}"
        aria-label="${calendarDateLabel(date)}: ${count} запланировано"
        aria-pressed="${date === calendarSelected}">
        <span>${day}</span>
        ${count ? `<small>${count} ${count === 1 ? 'игра' : 'игр'}</small>` : ''}
      </button>`;
  }).join('');

  calendarContent.innerHTML = `
    <div class="calendar-layout">
      <div class="calendar-main">
        <div class="calendar-panel">
          <div class="calendar-toolbar">
            <div><span class="kicker">МОЙ ПЛАН</span><h2>${escapeHtml(monthLabel)}</h2></div>
            <div class="calendar-toolbar-actions">
              <button type="button" data-calendar-today>Сегодня</button>
              <button type="button" data-calendar-move="-1" aria-label="Предыдущий месяц">←</button>
              <button type="button" data-calendar-move="1" aria-label="Следующий месяц">→</button>
            </div>
          </div>
          <div class="calendar-grid">
            ${['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс']
              .map(day => `<span class="calendar-weekday">${day}</span>`).join('')}
            ${cells}
          </div>
        </div>
        <div class="calendar-panel calendar-day-panel">
          <div class="calendar-panel-title">
            <span class="kicker">ВЫБРАННЫЙ ДЕНЬ</span>
            <h2>${calendarDateLabel(calendarSelected)}</h2>
          </div>
          <div class="calendar-plan-list">
            ${selectedPlans.length
              ? selectedPlans.map(calendarPlanCard).join('')
              : '<p class="calendar-empty">На этот день пока нет планов.</p>'}
          </div>
        </div>
      </div>
      <aside class="calendar-side">
        <div class="calendar-panel">
          <span class="kicker">ДОБАВИТЬ В ПЛАН</span><h2>Во что играть?</h2>
          <form id="calendar-form" class="calendar-form">
            <label>Игра
              <input name="game" list="calendar-game-options"
                placeholder="Начни вводить название" autocomplete="off" required>
            </label>
            <datalist id="calendar-game-options">${options}</datalist>
            <label>Дата<input name="date" type="date" value="${calendarSelected}" required></label>
            <button class="primary" type="submit">Запланировать</button>
          </form>
        </div>
        <div class="calendar-panel">
          <span class="kicker">СКОРО</span><h2>Ближайшие игры</h2>
          <div class="calendar-upcoming">
            ${upcoming.length ? upcoming.map(plan => `
              <button type="button" data-calendar-jump="${plan.date}">
                <strong>${escapeHtml(calendarGame(plan)?.name || plan.name)}</strong>
                <span>${calendarDateLabel(plan.date)}</span>
              </button>`).join('') : '<p class="calendar-empty">Новых планов пока нет.</p>'}
          </div>
        </div>
      </aside>
    </div>`;
}

function calendarPlanCard(plan) {
  const game = calendarGame(plan);
  return `
    <article class="calendar-plan">
      <div class="calendar-plan-cover">
        ${game ? `<img src="${cover(game)}" alt="" loading="lazy" onerror="this.remove()">` : ''}
      </div>
      <div>
        <strong>${escapeHtml(game?.name || plan.name)}</strong>
        <span>${escapeHtml(game?.genre || 'Игра из каталога')}</span>
      </div>
      <button type="button" data-calendar-delete="${escapeHtml(plan.id)}"
        aria-label="Убрать ${escapeHtml(game?.name || plan.name)} из календаря">×</button>
    </article>`;
}

calendarContent.addEventListener('click', event => {
  const dateButton = event.target.closest('[data-calendar-date]');
  if (dateButton) {
    calendarSelected = dateButton.dataset.calendarDate;
    renderCalendar();
    return;
  }
  const move = event.target.closest('[data-calendar-move]');
  if (move) {
    calendarMonth = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() + Number(move.dataset.calendarMove), 1);
    calendarSelected = localDate(calendarMonth);
    renderCalendar();
    return;
  }
  if (event.target.closest('[data-calendar-today]')) {
    calendarMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
    calendarSelected = localDate(new Date());
    renderCalendar();
    return;
  }
  const jump = event.target.closest('[data-calendar-jump]');
  if (jump) {
    calendarSelected = jump.dataset.calendarJump;
    const [year, month] = calendarSelected.split('-').map(Number);
    calendarMonth = new Date(year, month - 1, 1);
    renderCalendar();
    return;
  }
  const remove = event.target.closest('[data-calendar-delete]');
  if (remove && currentAccount()) {
    const updated = calendarPlans().filter(plan => plan.id !== remove.dataset.calendarDelete);
    if (saveGameCollection(calendarKey(), updated)) {
      renderCalendar();
      toast('Игра убрана из календаря');
    }
  }
});

calendarContent.addEventListener('submit', event => {
  if (event.target.id !== 'calendar-form') return;
  event.preventDefault();
  if (!currentAccount()) return changeView('profile');
  const data = new FormData(event.target);
  const name = String(data.get('game')).trim();
  const date = String(data.get('date'));
  const game = games.find(item => item.genre !== 'Дополнения' && item.name.toLocaleLowerCase() === name.toLocaleLowerCase());
  if (!game) return toast('Выбери игру из каталога');
  const [year, month, day] = date.split('-').map(Number);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || localDate(new Date(year, month - 1, day)) !== date) return toast('Выбери дату');
  const plans = calendarPlans();
  if (plans.some(plan => String(plan.gameId) === String(game.id) && plan.date === date)) return toast('Эта игра уже запланирована на выбранный день');
  const updated = [...plans, {
    id: globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random()}`,
    gameId: game.id,
    name: game.name,
    date
  }];
  if (!saveGameCollection(calendarKey(), updated)) return;
  calendarSelected = date;
  calendarMonth = new Date(year, month - 1, 1);
  renderCalendar();
  toast('Игра добавлена в календарь');
});
