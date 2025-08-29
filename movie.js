function getQueryParam(name) {
  const params = new URLSearchParams(window.location.search);
  return params.get(name);
}

function renderDetails(movie) {
  const container = document.getElementById('details');
  if (!movie) {
    container.innerHTML = '<div class="empty">Movie not found. <a href="index.html">Back to Movies</a></div>';
    return;
  }
  const poster = (movie.poster && movie.poster.trim()) ? movie.poster : (typeof PLACEHOLDER_POSTER !== 'undefined' ? PLACEHOLDER_POSTER : '');
  container.innerHTML = `
    <div class="detail-wrap">
      <div class="detail-media">
        <img class="poster" src="${poster}" alt="${movie.title} poster" onerror="this.onerror=null;this.src='${typeof PLACEHOLDER_POSTER !== 'undefined' ? PLACEHOLDER_POSTER : ''}';" />
      </div>
      <div class="detail-body">
        <h2 class="title">${movie.title}</h2>
        <div class="meta">${(movie.type || 'movie').toUpperCase()} • ${movie.year} • ⭐ ${movie.rating.toFixed(1)}</div>
        <p class="description">${movie.description || ''}</p>
        <div class="genres">${(movie.genres || []).map(g => `<span class="genre">${g}</span>`).join('')}</div>
        <p style="margin-top:16px;"><a class="chip" href="index.html">← Back to Movies</a></p>
      </div>
    </div>
  `;
}

document.addEventListener('DOMContentLoaded', () => {
  const id = getQueryParam('id');
  const list = (typeof movies !== 'undefined' && Array.isArray(movies)) ? movies : [];
  const movie = list.find(m => m.id === id);
  renderDetails(movie);
});


