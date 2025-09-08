document.addEventListener('DOMContentLoaded', () => {
    const userDisplayName = document.getElementById('user-display-name');
    const logoutBtn = document.getElementById('logout-btn');
    const moviesListContainer = document.getElementById('movies-list');
    const locationSelect = document.getElementById('location-select');
    const timeSelect = document.getElementById('time-select');
    const movieSearchInput = document.getElementById('movie-search-input');

    // Check authentication on home page load
    const loggedInUser = localStorage.getItem('loggedInUser');
    if (!loggedInUser) {
        window.location.href = 'index.html'; // Redirect to login if not authenticated
        return; // Stop execution
    }
    userDisplayName.textContent = loggedInUser.split('@')[0]; // Display username

    logoutBtn.addEventListener('click', (e) => {
        e.preventDefault();
        localStorage.removeItem('loggedInUser');
        window.location.href = 'index.html';
    });

    // Populate locations dropdown
    function populateLocations() {
        let optionsHtml = '<option value="">Select a location</option>';
        locations.forEach(loc => {
            optionsHtml += `<option value="${loc.id}">${loc.name}</option>`;
        });
        locationSelect.innerHTML = optionsHtml;
    }

    // Render movies based on filters
    function renderMovies(filteredMovies) {
        moviesListContainer.innerHTML = ''; // Clear previous movies
        if (filteredMovies.length === 0) {
            moviesListContainer.innerHTML = '<p class="text-center col-12">No movies found for the selected criteria.</p>';
            return;
        }

        filteredMovies.forEach(movie => {
            const movieCard = `
                <div class="col-md-3 col-sm-6 mb-4">
                    <div class="movie-poster" data-movie-id="${movie.id}">
                        <img src="${movie.poster}" alt="${movie.title} poster" class="img-fluid">
                        <div class="p-2">
                            <h5 class="text-center">${movie.title}</h5>
                        </div>
                    </div>
                </div>
            `;
            moviesListContainer.innerHTML += movieCard;
        });

        // Add click event listeners to movie posters
        document.querySelectorAll('.movie-poster').forEach(poster => {
            poster.addEventListener('click', (e) => {
                const movieId = e.currentTarget.dataset.movieId;
                window.location.href = `movie_details.html?id=${movieId}`;
            });
        });
    }

    // Apply filters and render movies
    function applyFilters() {
        const selectedLocationId = locationSelect.value;
        const selectedTime = timeSelect.value;
        const searchQuery = movieSearchInput.value.toLowerCase();

        let filtered = movies;

        // Filter by location (simplified: just show all movies if location selected)
        // In a real app, you'd filter showtimes by location and then movies
        if (selectedLocationId) {
            // For demo, assume all movies are available in selected location
            // You'd typically check movie.showtimes.some(st => st.locationId === selectedLocationId)
        }

        // Filter by time (simplified: no actual time logic, just a placeholder)
        if (selectedTime) {
            // Implement actual time-based filtering here
        }

        // Filter by search query
        if (searchQuery) {
            filtered = filtered.filter(movie =>
                movie.title.toLowerCase().includes(searchQuery) ||
                movie.genre.toLowerCase().includes(searchQuery) ||
                movie.cast.some(actor => actor.toLowerCase().includes(searchQuery))
            );
        }

        renderMovies(filtered);
    }

    // Event listeners for filters
    locationSelect.addEventListener('change', applyFilters);
    timeSelect.addEventListener('change', applyFilters);
    movieSearchInput.addEventListener('input', applyFilters); // Live search

    // Initial load
    populateLocations();
    applyFilters(); // Render all movies initially
});