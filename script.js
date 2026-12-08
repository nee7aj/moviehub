// API = "https://www.omdbapi.com/?apikey=__API_KEY__&s=avenger"

const movieForm = document.querySelector("#movieForm");
const movieInput = document.querySelector("#movieInput");
const movieHub = document.querySelector("#movieHub");
const resultsHeader = document.querySelector("#resultsHeader");
const resultsTitle = document.querySelector("#resultsTitle");
const resultsCount = document.querySelector("#resultsCount");
const hamburger = document.querySelector("#hamburger");
const options = document.querySelector("#options");

const FALLBACK_POSTER =
    "data:image/svg+xml;charset=UTF-8," +
    encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="450" viewBox="0 0 300 450">
            <rect width="300" height="450" fill="#18181b"/>
            <text x="50%" y="48%" fill="#71717a" font-family="system-ui, sans-serif" font-size="16" text-anchor="middle">No Poster</text>
            <text x="50%" y="54%" fill="#52525b" font-family="system-ui, sans-serif" font-size="13" text-anchor="middle">Available</text>
        </svg>`
    );

movieForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const query = movieInput.value.trim();

    if (!query) {
        return;
    }

    searchMovies(query);
});

// Press "/" anywhere to focus the search input
document.addEventListener("keydown", (e) => {
    if (e.key === "/" && document.activeElement !== movieInput && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        movieInput.focus();
    }
});

// Quick search buttons in navbar
document.querySelectorAll("[data-quick-search]").forEach((btn) => {
    btn.addEventListener("click", () => {
        const query = btn.dataset.quickSearch;
        movieInput.value = query;
        options.classList.add("hidden");
        searchMovies(query);
    });
});

async function searchMovies(movieName) {
    resultsHeader.classList.remove("hidden");
    resultsHeader.classList.add("flex");
    resultsTitle.textContent = `Search Results for "${movieName}"`;
    resultsCount.textContent = "Searching...";

    movieHub.innerHTML = `
        <div class="col-span-full flex flex-col items-center justify-center py-16">
            <div class="loader"></div>
        </div>
    `;

    try {
        const response = await fetch(
            `https://www.omdbapi.com/?apikey=__API_KEY__&s=${encodeURIComponent(movieName)}`
        );
        const data = await response.json();

        if (data.Response === "True") {
            resultsCount.textContent = `${data.Search.length} results`;
            displayMovies(data.Search);
        } else {
            resultsCount.textContent = "0 results";
            movieHub.innerHTML = `
                <div class="col-span-full rounded-2xl border border-red-500/20 bg-red-500/5 px-6 py-12 text-center">
                    <p class="text-base font-medium text-red-400">${data.Error}</p>
                    <p class="mt-1 text-sm text-zinc-400">Try a different title or check your spelling.</p>
                </div>
            `;
        }
    } catch (error) {
        resultsCount.textContent = "Error";
        movieHub.innerHTML = `
            <div class="col-span-full rounded-2xl border border-red-500/20 bg-red-500/5 px-6 py-12 text-center">
                <p class="text-base font-medium text-red-400">Unable to fetch movies right now.</p>
                <p class="mt-1 text-sm text-zinc-400">Please check your connection and try again.</p>
            </div>
        `;
    }
}

function displayMovies(data) {
    movieHub.innerHTML = "";

    data.forEach((movie) => {
        const div = document.createElement("div");
        const posterSrc = movie.Poster && movie.Poster !== "N/A" ? movie.Poster : FALLBACK_POSTER;

        div.dataset.imdbID = movie.imdbID;
        div.className =
            "movie-card group cursor-pointer rounded-2xl border border-white/10 bg-zinc-900/60 p-3.5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-red-500/70 hover:bg-zinc-900/90 hover:shadow-[0_0_28px_rgba(239,68,68,0.28)]";

        div.innerHTML = `
            <div class="aspect-[2/3] w-full overflow-hidden rounded-xl bg-zinc-800/80">
                <img
                    src="${posterSrc}"
                    alt="${movie.Title}"
                    loading="lazy"
                    onerror="this.onerror=null;this.src='${FALLBACK_POSTER}'"
                    class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                >
            </div>

            <div class="mt-3.5 px-0.5">
                <h3 class="truncate text-base font-semibold text-zinc-100 transition group-hover:text-white" title="${movie.Title}">
                    ${movie.Title}
                </h3>
                <p class="mt-0.5 text-sm text-zinc-400">${movie.Year}</p>
            </div>
        `;

        movieHub.append(div);
    });
}

movieHub.addEventListener("click", (e) => {
    const movieCard = e.target.closest(".movie-card");
    if (!movieCard) return;

    const imdbID = movieCard.dataset.imdbID;
    location.href = `movie-details.html?id=${imdbID}`;
});

hamburger.addEventListener("click", (e) => {
    e.stopPropagation();
    options.classList.toggle("hidden");
});
