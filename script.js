// Movie data array
const movies = [
    {
        id: 1,
        title: "Inception",
        poster: "https://moive-anushka.s3.ap-south-1.amazonaws.com/inception.jpg",
        year: 2010,
        rating: 8.8,
        description: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
        type: "movie",
        genres: ["Sci-Fi", "Action", "Thriller"]
    },
    {
        id: 2,
        title: "The Shawshank Redemption",
        poster: "https://moive-anushka.s3.ap-south-1.amazonaws.com/shwanshank.jpg",
        year: 1994,
        rating: 9.3,
        description: "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.",
        type: "movie",
        genres: ["Drama"]
    },
    {
        id: 3,
        title: "The Dark Knight",
        poster: "https://moive-anushka.s3.ap-south-1.amazonaws.com/The_Dark_Knight_(2008_film).jpg",
        year: 2008,
        rating: 9.0,
        description: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
        type: "movie",
        genres: ["Action", "Crime", "Drama", "Thriller"]
    },
    {
        id: 4,
        title: "La La Land",
        poster: "https://moive-anushka.s3.ap-south-1.amazonaws.com/lalaland.jpg",
        year: 2016,
        rating: 8.0,
        description: "While navigating their careers in Los Angeles, a pianist and an actress fall in love while attempting to reconcile their aspirations for the future.",
        type: "movie",
        genres: ["Comedy", "Drama", "Romance", "Musical"]
    },
    {
        id: 5,
        title: "Interstellar",
        poster: "https://moive-anushka.s3.ap-south-1.amazonaws.com/intersteller.jpg",
        year: 2014,
        rating: 8.6,
        description: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
        type: "movie",
        genres: ["Adventure", "Drama", "Sci-Fi"]
    },
    {
        id: 6,
        title: "The Grand Budapest Hotel",
        poster: "https://moive-anushka.s3.ap-south-1.amazonaws.com/the+grand+budapest.jpg",
        year: 2014,
        rating: 8.1,
        description: "A writer encounters the owner of an aging high-class hotel, who tells him of his early years serving as a lobby boy in the hotel's glorious years under an exceptional concierge.",
        type: "movie",
        genres: ["Adventure", "Comedy", "Crime"]
    },
    {
        id: 7,
        title: "Mad Max: Fury Road",
        poster: "https://moive-anushka.s3.ap-south-1.amazonaws.com/mad+max.jpg",
        year: 2015,
        rating: 8.1,
        description: "In a post-apocalyptic wasteland, a woman rebels against a tyrannical ruler in search for her homeland with the aid of a group of female prisoners, a psychotic worshiper, and a drifter named Max.",
        type: "movie",
        genres: ["Action", "Adventure", "Sci-Fi", "Thriller"]
    },
    {
        id: 8,
        title: "Eternal Sunshine of the Spotless Mind",
        poster: "https://moive-anushka.s3.ap-south-1.amazonaws.com/Eternal_Sunshine_of_the_Spotless_Mind.png",
        year: 2004,
        rating: 8.3,
        description: "When their relationship turns sour, a couple undergoes a medical procedure to have each other erased from their memories.",
        type: "movie",
        genres: ["Drama", "Romance", "Sci-Fi"]
    }
];

// Get all unique genres from movies
const allGenres = [...new Set(movies.flatMap(movie => movie.genres))];

// Current filter state
let currentFilter = 'all';

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    // Get DOM elements after DOM is loaded
    const moviesGrid = document.getElementById('moviesGrid');
    const genreButtons = document.querySelectorAll('.genre-btn');
    const movieDetail = document.getElementById('movieDetail');
    
    if (moviesGrid) {
        // Home page - render movies and setup filters
        renderMovies(movies, moviesGrid);
        setupGenreFilters(genreButtons, moviesGrid);
    } else if (movieDetail) {
        // Movie detail page - render movie details
        renderMovieDetail(movieDetail);
    }
});

// Render movies based on current filter
function renderMovies(moviesToRender, moviesGridElement) {
    if (!moviesGridElement) return;
    
    // Show loading state
    moviesGridElement.innerHTML = '<div class="loading">Loading movies...</div>';
    
    // Small delay to ensure smooth transition
    setTimeout(() => {
        const filteredMovies = currentFilter === 'all' 
            ? moviesToRender 
            : moviesToRender.filter(movie => movie.genres.includes(currentFilter));
        
        moviesGridElement.innerHTML = filteredMovies.map(movie => `
            <div class="movie-card" onclick="navigateToMovie(${movie.id})">
                <img src="${movie.poster}" alt="${movie.title}" class="movie-poster" 
                     onerror="this.src='images/placeholder.jpg'">
                <div class="movie-info">
                    <h3 class="movie-title">${movie.title}</h3>
                    <div class="movie-meta">
                        <span class="movie-year">${movie.year}</span>
                        <span class="movie-rating">★ ${movie.rating}</span>
                    </div>
                    <p class="movie-description">${movie.description}</p>
                    <div class="movie-genres">
                        ${movie.genres.map(genre => `<span class="genre-tag">${genre}</span>`).join('')}
                    </div>
                </div>
            </div>
        `).join('');
        
        // Add loaded class for fade-in effect
        moviesGridElement.classList.add('loaded');
    }, 100);
}

// Setup genre filter functionality
function setupGenreFilters(genreButtons, moviesGridElement) {
    genreButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            genreButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Update filter and re-render
            currentFilter = this.dataset.genre;
            renderMovies(movies, moviesGridElement);
        });
    });
}

// Navigate to movie detail page
function navigateToMovie(movieId) {
    window.location.href = `movie.html?id=${movieId}`;
}

// Render movie detail page
function renderMovieDetail(movieDetailElement) {
    if (!movieDetailElement) return;
    
    // Show loading state
    movieDetailElement.innerHTML = '<div class="loading">Loading movie details...</div>';
    
    // Get movie ID from URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    const movieId = parseInt(urlParams.get('id'));
    
    // Find the movie
    const movie = movies.find(m => m.id === movieId);
    
    if (!movie) {
        movieDetailElement.innerHTML = `
            <div class="error-message">
                <h2>Movie not found</h2>
                <p>The requested movie could not be found.</p>
                <a href="index.html" class="btn-back">← Back to Movies</a>
            </div>
        `;
        movieDetailElement.classList.add('loaded');
        return;
    }
    
    // Small delay to ensure smooth transition
    setTimeout(() => {
        // Render movie details
        movieDetailElement.innerHTML = `
            <div class="movie-detail-content">
                <div class="movie-detail-poster-container">
                    <img src="${movie.poster}" alt="${movie.title}" class="movie-detail-poster"
                         onerror="this.src='images/placeholder.jpg'">
                </div>
                <div class="movie-detail-info">
                    <h1>${movie.title}</h1>
                    <div class="movie-detail-meta">
                        <span class="movie-detail-year">${movie.year}</span>
                        <span class="movie-detail-rating">★ ${movie.rating}</span>
                    </div>
                    <p class="movie-detail-description">${movie.description}</p>
                    <div class="movie-detail-genres">
                        ${movie.genres.map(genre => `<span class="movie-detail-genre-tag">${genre}</span>`).join('')}
                    </div>
                </div>
            </div>
        `;
        
        // Add loaded class for fade-in effect
        movieDetailElement.classList.add('loaded');
    }, 100);
}

// Add placeholder image fallback for missing posters
function handleImageError(img) {
    img.src = 'images/placeholder.jpg';
    img.alt = 'Poster not available';
}

// Add smooth scrolling for better UX
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});
