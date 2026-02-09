const movies = [
  {
    title: "Inception",
    year: 2010,
    genres: ["Action", "Sci-Fi"],
    poster: "inception.jpg",
    description: "Giấc mơ trong giấc mơ.",
    director: "Christopher Nolan",
    actors: "Leonardo DiCaprio"
  },
  {
    title: "Titanic",
    year: 1997,
    genres: ["Drama", "Romance"],
    poster: "titannic.jpg",
    description: "Chuyện tình trên tàu Titanic.",
    director: "James Cameron",
    actors: "Leonardo DiCaprio"
  },
  {
    title: "The Batman",
    year: 2022,
    genres: ["Action", "Crime"],
    poster: "batman.jpg",
    description: "Hiệp sĩ bóng đêm.",
    director: "Matt Reeves",
    actors: "Robert Pattinson"
  },
  {
    title: "Avengers",
    year: 2012,
    genres: ["Action", "Sci-Fi"],
    poster: "avengers.jpg",
    description: "Biệt đội siêu anh hùng.",
    director: "Joss Whedon",
    actors: "Robert Downey Jr."
  }
];

const movieList = document.getElementById("movieList");
const genreFilters = document.getElementById("genreFilters");
const searchInput = document.getElementById("searchInput");

let selectedGenres = [];
let searchText = "";

/* ===== RENDER MOVIES ===== */
function renderMovies() {
  movieList.innerHTML = "";

  const filtered = movies.filter(m =>
    (selectedGenres.length === 0 ||
      selectedGenres.some(g => m.genres.includes(g))) &&
    m.title.toLowerCase().includes(searchText)
  );

  filtered.forEach(movie => {
    const card = document.createElement("div");
    card.className = "movie-card";
    card.innerHTML = `
      <img src="${movie.poster}">
      <h4>${movie.title}</h4>
      <p>${movie.year}</p>
    `;
    card.onclick = () => openModal(movie);
    movieList.appendChild(card);
  });
}

/* ===== GENRES ===== */
function renderGenres() {
  const genres = [...new Set(movies.flatMap(m => m.genres))];
  genres.forEach(g => {
    const label = document.createElement("label");
    label.innerHTML = `
      <input type="checkbox" value="${g}"> ${g}
    `;
    label.querySelector("input").onchange = e => {
      if (e.target.checked) selectedGenres.push(g);
      else selectedGenres = selectedGenres.filter(x => x !== g);
      renderMovies();
    };
    genreFilters.appendChild(label);
    genreFilters.appendChild(document.createElement("br"));
  });
}

/* ===== DEBOUNCE SEARCH ===== */
let timer;
searchInput.oninput = e => {
  clearTimeout(timer);
  timer = setTimeout(() => {
    searchText = e.target.value.toLowerCase();
    renderMovies();
  }, 400);
};

/* ===== MODAL ===== */
const modal = document.getElementById("movieModal");
const modalPoster = document.getElementById("modalPoster");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const modalDirector = document.getElementById("modalDirector");
const modalActors = document.getElementById("modalActors");

function openModal(movie) {
  modal.style.display = "block";
  modalPoster.src = movie.poster;
  modalTitle.innerText = movie.title;
  modalDesc.innerText = movie.description;
  modalDirector.innerText = movie.director;
  modalActors.innerText = movie.actors;
}

document.querySelector(".close").onclick = () => {
  modal.style.display = "none";
};

/* ===== DARK MODE ===== */
const toggle = document.getElementById("themeToggle");

if (localStorage.theme === "dark") {
  document.body.classList.add("dark");
  toggle.checked = true;
}

toggle.onchange = () => {
  document.body.classList.toggle("dark");
  localStorage.theme = document.body.classList.contains("dark")
    ? "dark"
    : "light";
};

/* INIT */
renderGenres();
renderMovies();

