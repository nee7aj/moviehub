const movieDetail = document.querySelector("#movie-detail");
const params = new URLSearchParams(location.search);
const imdbID = params.get("id");

const FALLBACK_POSTER =
    "data:image/svg+xml;charset=UTF-8," +
    encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="450" viewBox="0 0 300 450">
            <rect width="300" height="450" fill="#18181b"/>
            <text x="50%" y="50%" fill="#71717a" font-family="system-ui, sans-serif" font-size="16" text-anchor="middle">No Poster Available</text>
        </svg>`
    );

if (imdbID) {
    searchMovies(imdbID.trim());
} else {
    movieDetail.innerHTML = `
        <div class="rounded-2xl border border-white/10 bg-zinc-900/60 p-10 text-center">
            <p class="text-zinc-300">No movie selected.</p>
            <a href="index.html" class="mt-4 inline-block rounded-full bg-red-600 px-5 py-2 text-sm font-semibold text-white hover:bg-red-500">Go to Search</a>
        </div>
    `;
}

async function searchMovies(imdbID) {
    try {
        const response = await fetch(`https://www.omdbapi.com/?apikey=__API_KEY__&i=${encodeURIComponent(imdbID)}&plot=full`);
        const data = await response.json();

        if (data.Response === "True") {
            document.title = `${data.Title} (${data.Year}) — MovieHub`;
            displayMovies(data);
        } else {
            movieDetail.innerHTML = `
                <div class="rounded-2xl border border-red-500/20 bg-red-500/5 p-10 text-center">
                    <p class="text-red-400 font-medium">${data.Error}</p>
                </div>
            `;
        }
    } catch (err) {
        movieDetail.innerHTML = `
            <div class="rounded-2xl border border-red-500/20 bg-red-500/5 p-10 text-center">
                <p class="text-red-400 font-medium">Failed to load movie details.</p>
            </div>
        `;
    }
}

function displayMovies(data) {
    const posterSrc = data.Poster && data.Poster !== "N/A" ? data.Poster : FALLBACK_POSTER;

    movieDetail.innerHTML = `
        <div class="grid gap-8 rounded-3xl border border-white/10 bg-zinc-900/60 p-6 shadow-2xl backdrop-blur-xl md:grid-cols-[280px_1fr] md:p-8">
            <div class="mx-auto w-full max-w-[280px]">
                <div class="aspect-[2/3] overflow-hidden rounded-2xl border border-white/10 bg-zinc-800 shadow-lg">
                    <img
                        src="${posterSrc}"
                        alt="${data.Title}"
                        onerror="this.onerror=null;this.src='${FALLBACK_POSTER}'"
                        class="h-full w-full object-cover"
                    >
                </div>
            </div>

            <div class="flex flex-col justify-between">
                <div>
                    <h1 class="text-2xl font-bold tracking-tight text-white sm:text-4xl">${data.Title}</h1>

                    <section class="mt-4 flex flex-wrap items-center gap-2 text-xs font-medium">
                        <span class="rounded-full border border-red-500/40 bg-red-500/15 px-3 py-1 text-red-300">
                            IMDb ${data.imdbRating} / 10
                        </span>
                        <span class="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-zinc-300">${data.Released}</span>
                        <span class="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-zinc-300">${data.Rated}</span>
                        <span class="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-zinc-300">${data.Runtime}</span>
                        <span class="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-zinc-300">${data.Genre}</span>
                    </section>

                    <div class="mt-6">
                        <p class="text-xs font-semibold uppercase tracking-wider text-zinc-400">Plot Overview</p>
                        <p class="mt-2 leading-relaxed text-zinc-200">${data.Plot}</p>
                    </div>

                    <div class="mt-6 grid gap-4 border-t border-white/10 pt-6 sm:grid-cols-2">
                        <div>
                            <p class="text-xs font-semibold uppercase tracking-wider text-zinc-400">Director</p>
                            <p class="mt-1 text-sm text-zinc-100">${data.Director}</p>
                        </div>
                        <div>
                            <p class="text-xs font-semibold uppercase tracking-wider text-zinc-400">Writer</p>
                            <p class="mt-1 text-sm text-zinc-100">${data.Writer}</p>
                        </div>
                        <div class="sm:col-span-2">
                            <p class="text-xs font-semibold uppercase tracking-wider text-zinc-400">Actors</p>
                            <p class="mt-1 text-sm text-zinc-100">${data.Actors}</p>
                        </div>
                        <div>
                            <p class="text-xs font-semibold uppercase tracking-wider text-zinc-400">Language</p>
                            <p class="mt-1 text-sm text-zinc-100">${data.Language}</p>
                        </div>
                        <div>
                            <p class="text-xs font-semibold uppercase tracking-wider text-zinc-400">Country</p>
                            <p class="mt-1 text-sm text-zinc-100">${data.Country}</p>
                        </div>
                    </div>
                </div>

                <div class="mt-8">
                    <a href="https://www.imdb.com/title/${data.imdbID}" target="_blank" rel="noopener noreferrer"
                        class="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-red-600 to-rose-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-red-600/25 transition hover:from-red-500 hover:to-rose-500 active:scale-95">
                        <span>View on IMDb</span>
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.2">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M7 17L17 7M17 7H8M17 7v9" />
                        </svg>
                    </a>
                </div>
            </div>
        </div>
    `;
}
