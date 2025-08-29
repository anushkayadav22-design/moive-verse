// Use movies from movies.js (loaded before this script)
// Fallback to [] if not present to avoid runtime errors
const initialItems = (typeof movies !== 'undefined' && Array.isArray(movies)) ? movies : [];

const state = {
  items: [...initialItems],
  query: '',
  genre: 'all',
  type: 'all',
  minRating: 0,
  yearRange: null,
  sort: 'rating-desc',
  userRatings: loadRatings(),
};

function loadRatings() {
  try {
    const raw = localStorage.getItem('cineverse:ratings');
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveRatings() {
  localStorage.setItem('cineverse:ratings', JSON.stringify(state.userRatings));
}

function uniqueGenres(items) {
  const set = new Set();
  items.forEach(i => i.genres.forEach(g => set.add(g)));
  return Array.from(set).sort((a, b) => a.localeCompare(b));
}

function applyFilters(items) {
  const q = state.query.trim().toLowerCase();
  let results = items.filter(i => {
    const matchesQuery = !q || i.title.toLowerCase().includes(q);
    const matchesGenre = state.genre === 'all' || i.genres.includes(state.genre);
    const matchesType = state.type === 'all' || i.type === state.type;
    const matchesRating = i.rating >= state.minRating;
    const matchesYear = !state.yearRange || (i.year >= state.yearRange[0] && i.year <= state.yearRange[1]);
    return matchesQuery && matchesGenre && matchesType && matchesRating && matchesYear;
  });

  const getTitle = i => i.title.toLowerCase();
  const sorters = {
    'rating-desc': (a, b) => b.rating - a.rating,
    'rating-asc': (a, b) => a.rating - b.rating,
    'year-desc': (a, b) => b.year - a.year,
    'year-asc': (a, b) => a.year - b.year,
    'title-asc': (a, b) => getTitle(a).localeCompare(getTitle(b)),
    'title-desc': (a, b) => getTitle(b).localeCompare(getTitle(a)),
  };
  results.sort(sorters[state.sort]);
  return results;
}

function starMarkup(score, id) {
  const userScore = state.userRatings[id] ?? 0;
  const filled = userScore || Math.round(score / 2);
  let stars = '';
  for (let s = 1; s <= 5; s++) {
    const isFilled = s <= filled;
    stars += `<span class="star ${isFilled ? 'filled' : ''}" data-id="${id}" data-star="${s}" aria-label="Rate ${s} out of 5">★</span>`;
  }
  return `<div class="stars" role="group" aria-label="Your rating">${stars}</div>`;
}

function cardTemplate(item) {
  const genres = (item.genres || []).map(g => `<span class="genre">${g}</span>`).join('');
  const score = `<span class="score" title="Average score">${item.rating.toFixed(1)}</span>`;
  const stars = starMarkup(item.rating, item.id);
  const safePoster = (item.poster && item.poster.trim()) ? item.poster : (typeof PLACEHOLDER_POSTER !== 'undefined' ? PLACEHOLDER_POSTER : '');
  return `
  <a class="card-link" href="movie.html?id=${encodeURIComponent(item.id)}" aria-label="Open details for ${item.title}">
    <article class="card" data-id="${item.id}" data-type="${item.type}">
      <img class="poster" src="${safePoster}" alt="${item.title} poster" onerror="this.onerror=null;this.src='${typeof PLACEHOLDER_POSTER !== 'undefined' ? PLACEHOLDER_POSTER : ''}';" />
      <div class="card-body">
        <h3 class="title">${item.title}</h3>
        <div class="meta">${(item.type || 'movie').toUpperCase()} • ${item.year}</div>
        <div class="genres">${genres}</div>
        <div class="rating-row">
          ${stars}
          ${score}
        </div>
      </div>
    </article>
  </a>`;
}

function render() {
  const list = applyFilters(state.items);
  const cards = document.getElementById('cards');
  const empty = document.getElementById('emptyState');
  cards.innerHTML = list.map(cardTemplate).join('');
  empty.classList.toggle('hidden', list.length > 0);
}

function populateGenres() {
  const select = document.getElementById('genreSelect');
  const genres = uniqueGenres(state.items);
  for (const g of genres) {
    const opt = document.createElement('option');
    opt.value = g; opt.textContent = g; select.appendChild(opt);
  }
}

function handleControls() {
  const search = document.getElementById('searchInput');
  const genre = document.getElementById('genreSelect');
  const sort = document.getElementById('sortSelect');
  const chips = document.getElementById('quickFilters');

  search.addEventListener('input', () => { state.query = search.value; render(); });
  genre.addEventListener('change', () => { state.genre = genre.value; render(); });
  sort.addEventListener('change', () => { state.sort = sort.value; render(); });

  chips.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-filter]');
    if (!btn) return;
    const value = btn.getAttribute('data-filter');
    if (value === 'clear') {
      state.type = 'all'; state.minRating = 0; state.yearRange = null; render(); return;
    }
    if (value.startsWith('type:')) state.type = value.split(':')[1];
    if (value.startsWith('rating:')) state.minRating = parseInt(value.split(':')[1]) || 0;
    if (value.startsWith('year:') && value.includes('2020s')) state.yearRange = [2020, 2029];
    render();
  });

  document.getElementById('cards').addEventListener('click', (e) => {
    const star = e.target.closest('.star');
    if (!star) return;
    // prevent navigation when rating inside anchor
    e.preventDefault();
    const id = star.getAttribute('data-id');
    const val = parseInt(star.getAttribute('data-star'));
    state.userRatings[id] = val;
    saveRatings();
    render();
  });
}

function init() {
  populateGenres();
  render();
  handleControls();
}

document.addEventListener('DOMContentLoaded', init);

