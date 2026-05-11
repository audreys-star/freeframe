const movies = [
  {
    title: "Romance movie night",
    description: "Start with a licensed free streamer and look for romantic comedies, love stories, and comfort-watch date-night picks.",
    genre: "Romance",
    provider: "Tubi",
    cost: "Free with ads",
    url: "https://tubitv.com/welcome",
    colors: ["#ffd8ef", "#aee7ff"]
  },
  {
    title: "Drama shelf",
    description: "Browse a rotating ad-supported library for heartfelt dramas, family stories, and character-led films.",
    genre: "Drama",
    provider: "Tubi",
    cost: "Free with ads",
    url: "https://tubitv.com/welcome",
    colors: ["#ffe5f5", "#d8c5ff"]
  },
  {
    title: "Asian romance and K-drama",
    description: "Find Korean, Chinese, Japanese, Thai, and other Asian romance/drama titles with subtitle support.",
    genre: "Romance",
    provider: "Rakuten Viki",
    cost: "Some free with ads",
    url: "https://www.viki.com/movies",
    colors: ["#ffe0f2", "#bdefff"]
  },
  {
    title: "Pan-Asian drama picks",
    description: "Browse licensed Korean, Japanese, Chinese, Thai, and broader Asian entertainment where free ad-supported viewing is available.",
    genre: "Drama",
    provider: "AsianCrush",
    cost: "Free with ads",
    url: "https://www.asiancrush.com/",
    colors: ["#f7dcff", "#ffd1e8"]
  },
  {
    title: "BL drama finder",
    description: "Browse boys' love and queer Asian romance where free ad-supported episodes or movies are available.",
    genre: "BL / GL",
    provider: "Rakuten Viki",
    cost: "Some free with ads",
    url: "https://www.viki.com/categories/country/all/genre/bl",
    colors: ["#f8d8ff", "#89d7ff"]
  },
  {
    title: "GL and sapphic stories",
    description: "Use a queer-focused streaming catalog to look for girls' love, lesbian, and sapphic drama and romance titles.",
    genre: "BL / GL",
    provider: "GagaOOLala",
    cost: "Some free titles",
    url: "https://www.gagaoolala.com/en/home",
    colors: ["#ffe4f3", "#c7b7ff"]
  },
  {
    title: "Free BL/GL guide",
    description: "Search a specific BL or GL title and check which legal service has a free, ad-supported, or library option.",
    genre: "BL / GL",
    provider: "JustWatch",
    cost: "Free guide",
    url: "https://www.justwatch.com/us",
    colors: ["#ffd8ec", "#a9e7ff"]
  },
  {
    title: "Comedy night",
    description: "A quick jump to lighter comedies and romantic comfort watches from a licensed platform.",
    genre: "Comedy",
    provider: "Tubi",
    cost: "Free with ads",
    url: "https://tubitv.com/welcome",
    colors: ["#fff1c7", "#ffb8df"]
  },
  {
    title: "Classic melodrama",
    description: "Public-domain and archive-era films are a good place for older romances, family dramas, and big-feeling classics.",
    genre: "Drama",
    provider: "Internet Archive",
    cost: "Free archive",
    url: "https://archive.org/details/feature_films",
    colors: ["#ffe0f2", "#e8d8ff"]
  },
  {
    title: "Live feel-good channels",
    description: "Lean-back movie channels and on-demand films from a free streaming service with official apps.",
    genre: "Drama",
    provider: "Pluto TV",
    cost: "Free with ads",
    url: "https://www.pluto.tv/",
    colors: ["#d9f3ff", "#ffd5ec"]
  },
  {
    title: "K-drama and Asian drama hub",
    description: "Find Asian dramas and movies with community subtitles; some titles are free with ads while premium titles need Viki Pass.",
    genre: "Asian",
    provider: "Rakuten Viki",
    cost: "Some free with ads",
    url: "https://www.viki.com/movies",
    colors: ["#f5dcff", "#bfefff"]
  },
  {
    title: "Classic Korean cinema",
    description: "Official Korean Film Archive classics on YouTube, including restored romances, dramas, and English-subtitled selections.",
    genre: "Drama",
    provider: "Korean Film Archive",
    cost: "Free archive",
    url: "https://www.youtube.com/user/KoreanFilm",
    colors: ["#ffe9f7", "#d4c2ff"]
  },
  {
    title: "Drama discoveries",
    description: "Use Plex's free library and discovery tools to look for emotional dramas and relationship-centered films.",
    genre: "Drama",
    provider: "Plex",
    cost: "Free with ads",
    url: "https://www.plex.tv/watch-free/",
    colors: ["#ffd5ec", "#b9e9ff"]
  },
  {
    title: "Find a specific romance",
    description: "Search a movie title, then filter results by free, ads, or library-card availability.",
    genre: "Romance",
    provider: "JustWatch",
    cost: "Free guide",
    url: "https://www.justwatch.com/us",
    colors: ["#ffd8ef", "#ff9fd4"]
  },
  {
    title: "Documentary shelf",
    description: "Free documentaries from archive collections and public media uploads, best for a thoughtful night.",
    genre: "Documentary",
    provider: "Internet Archive",
    cost: "Free archive",
    url: "https://archive.org/details/documentary_films",
    colors: ["#e8f8ff", "#ffd5ec"]
  },
  {
    title: "Free movie guide",
    description: "Use this for any title you already love and check where it is legally free or ad-supported.",
    genre: "Search",
    provider: "JustWatch",
    cost: "Free guide",
    url: "https://www.justwatch.com/us",
    colors: ["#fff2cc", "#ffc9e7"]
  },
  {
    title: "Public-domain classics",
    description: "A fast route into legally uploaded classics, silent films, documentaries, and early studio-era drama.",
    genre: "Classics",
    provider: "Internet Archive",
    cost: "Free archive",
    url: "https://archive.org/details/feature_films",
    colors: ["#efe1ff", "#ffcde8"]
  }
];

const sources = [
  {
    name: "Tubi",
    initial: "T",
    description: "Licensed movies and shows with ads, no subscription required.",
    url: "https://tubitv.com/welcome",
    accent: "#ff1493"
  },
  {
    name: "Pluto TV",
    initial: "P",
    description: "Free live channels plus on-demand movies from an official streamer.",
    url: "https://www.pluto.tv/",
    accent: "#ff74c9"
  },
  {
    name: "Plex",
    initial: "P",
    description: "Free ad-supported movies, shows, live TV, and watchlist tools.",
    url: "https://www.plex.tv/watch-free/",
    accent: "#ff3eb5"
  },
  {
    name: "Internet Archive",
    initial: "A",
    description: "Public-domain and openly shared films, shorts, and documentaries.",
    url: "https://archive.org/details/feature_films",
    accent: "#ff8bd2"
  },
  {
    name: "AsianCrush",
    initial: "AC",
    description: "Licensed pan-Asian entertainment, available in the US and Canada with free ad-supported options.",
    url: "https://www.asiancrush.com/",
    accent: "#ff1493"
  },
  {
    name: "Rakuten Viki",
    initial: "V",
    description: "Asian dramas and films with subtitles; some titles are free with ads and some require a pass.",
    url: "https://www.viki.com/movies",
    accent: "#ff74c9"
  },
  {
    name: "GagaOOLala",
    initial: "G",
    description: "Queer-focused Asian streaming service for LGBTQ+, BL, GL, and related romance/drama titles.",
    url: "https://www.gagaoolala.com/en/home",
    accent: "#b99cff"
  },
  {
    name: "Korean Film Archive",
    initial: "KF",
    description: "Official classic Korean films on YouTube, including restored and subtitled archive selections.",
    url: "https://www.youtube.com/user/KoreanFilm",
    accent: "#ff8bd2"
  },
  {
    name: "JustWatch",
    initial: "J",
    description: "A legal streaming guide that can filter by free options.",
    url: "https://www.justwatch.com/us",
    accent: "#ff3eb5"
  }
];

const grid = document.querySelector("#movieGrid");
const sourceGrid = document.querySelector("#sourceGrid");
const genreFilters = document.querySelector("#genreFilters");
const providerFilter = document.querySelector("#providerFilter");
const searchInput = document.querySelector("#movieSearch");
const resultCount = document.querySelector("#resultCount");
const heroSearch = document.querySelector("#heroSearch");

let activeGenre = "All";

function unique(values) {
  return [...new Set(values)];
}

function createGenreFilters() {
  const genres = ["All", ...unique(movies.map((movie) => movie.genre))];
  genreFilters.innerHTML = genres.map((genre) => {
    const activeClass = genre === activeGenre ? " is-active" : "";
    return `<button class="filter-chip${activeClass}" type="button" data-genre="${genre}">${genre}</button>`;
  }).join("");
}

function createProviderOptions() {
  const providers = unique(movies.map((movie) => movie.provider)).sort();
  providerFilter.insertAdjacentHTML(
    "beforeend",
    providers.map((provider) => `<option value="${provider}">${provider}</option>`).join("")
  );
}

function renderMovies() {
  const query = searchInput.value.trim().toLowerCase();
  const provider = providerFilter.value;
  const filtered = movies.filter((movie) => {
    const matchesGenre = activeGenre === "All" || movie.genre === activeGenre;
    const matchesProvider = provider === "all" || movie.provider === provider;
    const searchable = `${movie.title} ${movie.description} ${movie.genre} ${movie.provider}`.toLowerCase();
    return matchesGenre && matchesProvider && searchable.includes(query);
  });

  resultCount.textContent = `${filtered.length} ${filtered.length === 1 ? "route" : "routes"} found`;
  grid.innerHTML = filtered.map((movie) => {
    const [a, b] = movie.colors;
    return `
      <article class="movie-card" style="--poster-a: ${a}; --poster-b: ${b};">
        <div class="poster"><span>${movie.provider}</span></div>
        <div class="movie-card-body">
          <h3>${movie.title}</h3>
          <p>${movie.description}</p>
          <div class="meta-row">
            <span>${movie.genre}</span>
            <span>${movie.cost}</span>
          </div>
          <a href="${movie.url}" target="_blank" rel="noreferrer">Open source</a>
        </div>
      </article>
    `;
  }).join("");
}

function renderSources() {
  sourceGrid.innerHTML = sources.map((source) => `
    <article class="source-card" style="--accent: ${source.accent};">
      <div class="source-icon" aria-hidden="true">${source.initial}</div>
      <h3>${source.name}</h3>
      <p>${source.description}</p>
      <a href="${source.url}" target="_blank" rel="noreferrer">Visit</a>
    </article>
  `).join("");
}

genreFilters.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-genre]");
  if (!button) return;
  activeGenre = button.dataset.genre;
  createGenreFilters();
  renderMovies();
});

providerFilter.addEventListener("change", renderMovies);
searchInput.addEventListener("input", renderMovies);
heroSearch.addEventListener("submit", (event) => {
  event.preventDefault();
  document.querySelector("#browse").scrollIntoView({ behavior: "smooth", block: "start" });
});

createGenreFilters();
createProviderOptions();
renderMovies();
renderSources();
