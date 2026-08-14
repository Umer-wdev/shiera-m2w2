const movies = [
    { title: "Inception", year: 2010, rating: 8.8, genre: "Sci-Fi" },
    { title: "The Dark Knight", year: 2008, rating: 9.0, genre: "Action" },
    { title: "Interstellar", year: 2014, rating: 8.7, genre: "Sci-Fi" },
    { title: "The Godfather", year: 1972, rating: 9.2, genre: "Crime" },
    { title: "Pulp Fiction", year: 1994, rating: 8.9, genre: "Crime" },
    { title: "Forrest Gump", year: 1994, rating: 8.8, genre: "Drama" },
    { title: "The Matrix", year: 1999, rating: 8.7, genre: "Sci-Fi" },
    { title: "Gladiator", year: 2000, rating: 8.5, genre: "Action" },
    { title: "Titanic", year: 1997, rating: 7.9, genre: "Romance" },
    { title: "Avatar", year: 2009, rating: 7.8, genre: "Sci-Fi" },
    { title: "Joker", year: 2019, rating: 8.3, genre: "Drama" },
    { title: "Parasite", year: 2019, rating: 8.5, genre: "Thriller" },
    { title: "Avengers: Endgame", year: 2019, rating: 8.4, genre: "Action" },
    { title: "The Lion King", year: 1994, rating: 8.5, genre: "Animation" },
    { title: "Toy Story", year: 1995, rating: 8.3, genre: "Animation" },
    { title: "Coco", year: 2017, rating: 8.4, genre: "Animation" },
    { title: "The Shawshank Redemption", year: 1994, rating: 9.3, genre: "Drama" },
    { title: "Fight Club", year: 1999, rating: 8.8, genre: "Drama" },
    { title: "Whiplash", year: 2014, rating: 8.5, genre: "Drama" },
    { title: "The Silence of the Lambs", year: 1991, rating: 8.6, genre: "Thriller" },
    { title: "Get Out", year: 2017, rating: 7.8, genre: "Horror" },
    { title: "A Quiet Place", year: 2018, rating: 7.5, genre: "Horror" }
];

const movieList = document.getElementById("movie-list");
const searchInput = document.getElementById("search");
const genreFilter = document.getElementById("genre-filter");
const topRatedButton = document.getElementById("top-rated");
const movieCount = document.getElementById("movie-count");
const averageRating = document.getElementById("average-rating");

function getGenres() {
    const genres = movies.map(function(movie) {
        return movie.genre;
    });

    return [...new Set(genres)];
}

function createGenreOptions() {
    const genres = getGenres();

    genres.forEach(function(genre) {
        const option = document.createElement("option");

        option.value = genre;
        option.textContent = genre;

        genreFilter.appendChild(option);
    });
}

function renderMovies(movieArray) {

    if (movieArray.length === 0) {
        movieList.innerHTML =
            `<li class="no-results">No movies found.</li>`;

        movieCount.textContent = "0 movie(s) found";
        averageRating.textContent = "⭐ Average Rating: 0.0";

        return;
    }

    movieList.innerHTML = movieArray.map(function(movie) {

        return `
            <li class="movie-card">
                <div>
                    <h2>${movie.title}</h2>
                    <p>${movie.genre} • ${movie.year}</p>
                </div>

                <span class="rating">
                    ⭐ ${movie.rating}
                </span>
            </li>
        `;

    }).join("");

    movieCount.textContent =
        `${movieArray.length} movie(s) found`;

    const totalRating = movieArray.reduce(
        function(total, movie) {
            return total + movie.rating;
        },
        0
    );

    const average =
        totalRating / movieArray.length;

    averageRating.textContent =
        `⭐ Average Rating: ${average.toFixed(1)}`;
}

function filterMovies() {

    const searchText =
        searchInput.value.toLowerCase().trim();

    const selectedGenre =
        genreFilter.value;

    const filteredMovies = movies.filter(
        function(movie) {

            const matchesSearch =
                movie.title
                    .toLowerCase()
                    .includes(searchText);

            const matchesGenre =
                selectedGenre === "all" ||
                movie.genre === selectedGenre;

            return matchesSearch && matchesGenre;
        }
    );

    renderMovies(filteredMovies);
}

function showTopRated() {

    const sortedMovies = [...movies].sort(
        function(a, b) {
            return b.rating - a.rating;
        }
    );

    renderMovies(sortedMovies);
}

searchInput.addEventListener(
    "input",
    filterMovies
);

genreFilter.addEventListener(
    "change",
    filterMovies
);

topRatedButton.addEventListener(
    "click",
    showTopRated
);

createGenreOptions();
renderMovies(movies);