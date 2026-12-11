(() => {
  const root = document.documentElement;
  const favorites = new Set(JSON.parse(localStorage.getItem('game-shelf-favorites') || '[]'));
  const theme = localStorage.getItem('game-shelf-theme') || 'light';
  root.dataset.theme = theme;
  const themeButton = document.querySelector('#theme-toggle');
  if (themeButton) {
    const label = () => { themeButton.textContent = root.dataset.theme === 'dark' ? 'Light mode' : 'Dark mode'; };
    label();
    themeButton.addEventListener('click', () => {
      root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
      localStorage.setItem('game-shelf-theme', root.dataset.theme); label();
    });
  }
  document.querySelectorAll('[data-favorite]').forEach(button => {
    const id = button.dataset.favorite;
    const update = () => {
      const saved = favorites.has(id);
      button.textContent = saved ? '★' : '☆';
      button.setAttribute('aria-pressed', String(saved));
      button.setAttribute('aria-label', `${saved ? 'Remove' : 'Add'} ${id === 'memory' ? 'Memory Match' : id} ${saved ? 'from' : 'to'} favourites`);
    };
    update();
    button.addEventListener('click', () => {
      favorites.has(id) ? favorites.delete(id) : favorites.add(id);
      localStorage.setItem('game-shelf-favorites', JSON.stringify([...favorites])); update(); filterCards();
    });
  });
  const search = document.querySelector('#search');
  const category = document.querySelector('#category');
  const favoriteFilter = document.querySelector('#favorites-filter');
  const cards = [...document.querySelectorAll('.game-card')];
  function filterCards() {
    const query = (search?.value || '').trim().toLowerCase();
    const cat = category?.value || 'all';
    const onlyFavorites = favoriteFilter?.getAttribute('aria-pressed') === 'true';
    let shown = 0;
    cards.forEach(card => {
      const id = card.querySelector('[data-favorite]').dataset.favorite;
      const match = card.dataset.title.toLowerCase().includes(query) && (cat === 'all' || card.dataset.category === cat) && (!onlyFavorites || favorites.has(id));
      card.hidden = !match; if (match) shown++;
    });
    const empty = document.querySelector('#empty-state'); if (empty) empty.hidden = shown !== 0;
  }
  search?.addEventListener('input', filterCards);
  category?.addEventListener('change', filterCards);
  favoriteFilter?.addEventListener('click', () => {
    const pressed = favoriteFilter.getAttribute('aria-pressed') !== 'true';
    favoriteFilter.setAttribute('aria-pressed', String(pressed));
    favoriteFilter.classList.toggle('active', pressed); filterCards();
  });
  filterCards();
})();
