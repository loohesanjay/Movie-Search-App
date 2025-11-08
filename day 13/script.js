// ** IMPORTANT: Replace 'YOUR_API_KEY' with your actual OMDb API key **
const OMDb_API_KEY = 'YOUR_API_KEY';
const API_URL = `https://www.omdbapi.com/?apikey=${OMDb_API_KEY}&`;

const titleInput = document.getElementById('movie-title-input');
const searchButton = document.getElementById('search-button');
const detailsContainer = document.getElementById('movie-details-container');

// Function to fetch movie data from the API
async function fetchMovieDetails(title) {
    // 1. Construct the full API request URL
    const searchUrl = API_URL + `t=${encodeURIComponent(title)}`;
    
    detailsContainer.innerHTML = '<p>Loading...</p>';

    try {
        // 2. Fetch movie details using async/await
        const response = await fetch(searchUrl);
        
        // Check if the network response was successful
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        
        // 3. Display the movie information
        displayMovie(data);
        
    } catch (error) {
        console.error("Fetch failed:", error);
        detailsContainer.innerHTML = `<p class="error-message">Error fetching data. Check console for details.</p>`;
    }
}

// Function to display the fetched movie data
function displayMovie(movie) {
    // Clear previous details
    detailsContainer.innerHTML = '';

    if (movie.Response === 'False') {
        detailsContainer.innerHTML = `<p class="not-found">Movie not found: ${movie.Error}</p>`;
        return;
    }

    // Dynamic display of required details: Title, Year, Plot, Poster
    const posterUrl = movie.Poster && movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450?text=No+Poster';

    detailsContainer.innerHTML = `
        <div class="movie-card">
            <h2>${movie.Title} (${movie.Year})</h2>
            <img src="${posterUrl}" alt="Poster for ${movie.Title}" class="movie-poster">
            <p><strong>Plot:</strong> ${movie.Plot}</p>
            <p><strong>Director:</strong> ${movie.Director}</p>
            <p><strong>Genre:</strong> ${movie.Genre}</p>
        </div>
    `;
}

// Event Listener for the Search button
searchButton.addEventListener('click', () => {
    const movieTitle = titleInput.value.trim();
    if (movieTitle) {
        fetchMovieDetails(movieTitle);
    } else {
        detailsContainer.innerHTML = '<p class="warning">Please enter a movie title.</p>';
    }
});

// Optional: Allow search on Enter key press
titleInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchButton.click();
    }
});