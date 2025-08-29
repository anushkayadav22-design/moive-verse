# CineVerse - Movie Collection Website

A beautiful, responsive static website to display a collection of 8 movies with filtering and detailed views.

## Features

- **Home Page (index.html)**: Displays movie cards in a responsive grid layout
- **Movie Cards**: Each card shows poster, title, year, rating, description, and genres
- **Genre Filtering**: Dynamic filtering by genre (Action, Drama, Sci-Fi, Comedy, etc.)
- **Detail Pages**: Click on any movie to view full details
- **Responsive Design**: Works perfectly on desktop and mobile devices
- **Modern UI**: Clean, card-based design with hover effects

## Setup Instructions

1. **Download/Clone** this repository to your local machine
2. **Add Movie Poster Images**: Place 8 movie poster images in the `images/` folder:
   - `inception.jpg`
   - `shawshank.jpg`
   - `dark-knight.jpg`
   - `la-la-land.jpg`
   - `interstellar.jpg`
   - `grand-budapest.jpg`
   - `mad-max.jpg`
   - `eternal-sunshine.jpg`
3. **Add Placeholder Image**: Include a `placeholder.jpg` image for missing posters
4. **Open in Browser**: Double-click `index.html` or open it in your web browser

## File Structure

```
cineverse/
├── index.html          # Home page with movie grid
├── movie.html          # Movie detail page
├── styles.css          # All styling and responsive design
├── script.js           # JavaScript functionality
├── images/             # Movie poster images folder
│   ├── placeholder.jpg # Fallback image
│   ├── inception.jpg   # Movie posters...
│   └── ...
└── README.md           # This file
```

## Movie Collection

The website includes 8 popular movies:

1. **Inception** (2010) - Sci-Fi/Action/Thriller
2. **The Shawshank Redemption** (1994) - Drama
3. **The Dark Knight** (2008) - Action/Crime/Drama/Thriller
4. **La La Land** (2016) - Comedy/Drama/Romance/Musical
5. **Interstellar** (2014) - Adventure/Drama/Sci-Fi
6. **The Grand Budapest Hotel** (2014) - Adventure/Comedy/Crime
7. **Mad Max: Fury Road** (2015) - Action/Adventure/Sci-Fi/Thriller
8. **Eternal Sunshine of the Spotless Mind** (2004) - Drama/Romance/Sci-Fi

## How to Use

1. **Browse Movies**: View all movies on the home page
2. **Filter by Genre**: Click genre buttons to filter movies
3. **View Details**: Click on any movie card to see full information
4. **Navigate Back**: Use the back button to return to the home page

## Technical Details

- **Pure HTML/CSS/JavaScript**: No external dependencies required
- **Responsive Grid**: CSS Grid with flexbox fallbacks
- **Dynamic Rendering**: JavaScript generates content based on movie data
- **URL Parameters**: Movie detail pages use URL parameters for navigation
- **Image Fallbacks**: Graceful handling of missing poster images

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers

## Customization

To add more movies or modify existing ones:
1. Edit the `movies` array in `script.js`
2. Add corresponding poster images to the `images/` folder
3. Update genre filters if needed

## License

This project is open source and available under the MIT License.
