// --- Configuración ---
const API_KEY = "192e0b9821564f26f52949758ea3c473"; // ⚠️ reemplaza con tu API key de TMDb
const BASE_URL = "https://api.themoviedb.org/3";
const IMG_URL = "https://image.tmdb.org/t/p/w500";

let currentPage = 1;
let currentCategory = "popular";

// Elementos
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const movieResults = document.getElementById("movieResults");
const mainMovies = document.getElementById("mainMovies");

// const mainSection = document.querySelector("section:first-of-type"); 
// const searchSection = document.querySelector("section:nth-of-type(2)");

// --- Fetch genérico ---
async function fetchData(endpoint) {
  try {
    const url = `${BASE_URL}${endpoint}${endpoint.includes("?") ? "&" : "?"}api_key=${API_KEY}&language=es-ES`;
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Error ${response.status}`);
    return await response.json();
  } catch (err) {
    console.error("Error al cargar datos:", err);
    return null;
  }
}

// --- Renderizado ---
function renderMovies(movies, container) {
  container.innerHTML = "";
  if (!movies || movies.length === 0) {
    container.innerHTML = "<p style='color:white;'>No se encontraron resultados 😕</p>";
    return;
  }

  movies.forEach(movie => {
    const movieCard = document.createElement("div");
    movieCard.classList.add("movie-card");
    movieCard.innerHTML = `
      <img src="${movie.poster_path ? IMG_URL + movie.poster_path : 'https://via.placeholder.com/500x750?text=Sin+Imagen'}" alt="${movie.title}">
      <div class="movie-info">
        <h3>${movie.title}</h3>
        <p>⭐ ${movie.vote_average.toFixed(1)}</p>
      </div>
    `;
    movieCard.addEventListener("click", () => openModal(movie));
    container.appendChild(movieCard);
  });
}

// --- Cargar populares ---
async function loadMovies(page = 1, category = currentCategory) {
  const data = await fetchData(`/movie/${category}?page=${page}`);
  if (data) renderMovies(data.results, mainMovies);
}

// --- Buscar y mostrar en modal ---
// async function searchAndOpenModal(query) {
//   const data = await fetchData(`/search/movie?query=${encodeURIComponent(query)}`);
//   if (data && data.results.length > 0) {
//     const firstMovie = data.results[0];
//     openModal(firstMovie); // abre modal con la primera coincidencia
//   } else {
//     alert("No se encontró ninguna película 😕");
//   }
// }

// // --- Buscar y mostrar en modal ---
// async function searchAndOpenModal(query) {
//   const data = await fetchData(`/search/movie?query=${encodeURIComponent(query)}`);
//   const trailerContainer = document.getElementById("modalTrailer");

//   if (data && data.results.length > 0) {
//     const firstMovie = data.results[0];
//     openModal(firstMovie); // abre modal con la primera coincidencia
//   } else {
//     // Mostrar modal vacío con mensaje de "sin resultados"
//     document.getElementById("modalPoster").src = "https://via.placeholder.com/500x750?text=Sin+Imagen";
//     document.getElementById("modalTitle").textContent = "Sin resultados 😕";
//     document.getElementById("modalOverview").textContent = "No encontramos ninguna película que coincida con tu búsqueda.";
//     document.getElementById("modalDate").textContent = "-";
//     document.getElementById("modalRating").textContent = "-";
//     trailerContainer.innerHTML = "<p>No hay tráiler disponible.</p>";

//     modal.style.display = "block";
//     setTimeout(() => modal.classList.add("show"), 10);
//   }
// }

// --- Buscar y mostrar en modal ---
async function searchAndOpenModal(query) {
  const data = await fetchData(`/search/movie?query=${encodeURIComponent(query)}`);
  const trailerContainer = document.getElementById("modalTrailer");

  if (data && data.results.length > 0) {
    const firstMovie = data.results[0];
    openModal(firstMovie); // abre modal con la primera coincidencia
	// }else {
	// // --- Modal especial para "sin resultados"
	// document.getElementById("modalPoster").src = "https://via.placeholder.com/500x750?text=😕";
	// document.getElementById("modalTitle").textContent = "Sin resultados";
	// document.getElementById("modalOverview").textContent = "No encontramos ninguna película que coincida con tu búsqueda. Intenta con otro nombre 🎬";
	// document.getElementById("modalDate").textContent = "-";
	// document.getElementById("modalRating").textContent = "-";

	// trailerContainer.innerHTML = "<p style='color:#ccc; text-align:center;'>No hay tráiler disponible</p>";

	// modal.classList.add("no-results");
	// modal.style.display = "block";
	// setTimeout(() => modal.classList.add("show"), 10);

	// // --- Vibrar el buscador ---
	// const searchBox = document.querySelector(".search-container");
	// searchBox.classList.add("shake");
	// setTimeout(() => searchBox.classList.remove("shake"), 400); // quitar después de la animación
	// }


  } else {
    // --- Modal especial para "sin resultados"
    document.getElementById("modalPoster").src = "https://via.placeholder.com/500x750?text=😕";
    document.getElementById("modalTitle").textContent = "Sin resultados";
    document.getElementById("modalOverview").textContent = "No encontramos ninguna película que coincida con tu búsqueda. Intenta con otro nombre 🎬";
    document.getElementById("modalDate").textContent = "-";
    document.getElementById("modalRating").textContent = "-";

    trailerContainer.innerHTML = "<p style='color:#ccc; text-align:center;'>No hay tráiler disponible</p>";

    // Agregar clase especial para diferenciar el estilo
    modal.classList.add("no-results");
    modal.style.display = "block";
    setTimeout(() => modal.classList.add("show"), 10);

	// --- Vibrar el buscador ---
	const searchBox = document.querySelector(".search-container");
	searchBox.classList.add("shake");
	setTimeout(() => searchBox.classList.remove("shake"), 400); // quitar después de la animación

	// --- Vibrar la card del modal ---
	const modalCard = document.querySelector(".modal-content");
	modalCard.classList.add("no-results-card", "shake");
	setTimeout(() => modalCard.classList.remove("shake"), 400);
	}
  }

// --- Evento al hacer clic en el botón 🔍 ---
searchBtn.addEventListener("click", () => {
  const query = searchInput.value.trim();
  if (query) {
    searchAndOpenModal(query);
  }
});

// --- Evento al presionar Enter ---
searchInput.addEventListener("keyup", (e) => {
  if (e.key === "Enter") {
    const query = searchInput.value.trim();
    if (query) {
      searchAndOpenModal(query);
    }
  }
});


// --- Modal ---
const modal = document.getElementById("movieModal");
const closeModal = document.getElementById("closeModal");

function openModal(movie) {
  modal.style.display = "block";
  setTimeout(() => modal.classList.add("show"), 10);

  document.getElementById("modalPoster").src = movie.poster_path ? IMG_URL + movie.poster_path : "https://via.placeholder.com/500x750?text=Sin+Imagen";
  document.getElementById("modalTitle").textContent = movie.title;
  document.getElementById("modalOverview").textContent = movie.overview || "Sin descripción disponible.";
  document.getElementById("modalDate").textContent = movie.release_date || "Desconocida";
  document.getElementById("modalRating").textContent = movie.vote_average.toFixed(1);

  // tráiler
  fetchData(`/movie/${movie.id}/videos`).then(data => {
    const trailerContainer = document.getElementById("modalTrailer");
    trailerContainer.innerHTML = "";
    const trailer = data.results.find(v => v.site === "YouTube" && v.type === "Trailer");
    if (trailer) {
      trailerContainer.innerHTML = `
        <h3>🎥 Tráiler oficial</h3>
        <iframe src="https://www.youtube.com/embed/${trailer.key}" allowfullscreen></iframe>
      `;
    } else {
      trailerContainer.innerHTML = "<p>No hay tráiler disponible 😕</p>";
    }
  });
}

function closeWithAnimation() {
  modal.classList.remove("show", "no-results"); // quitar estilos de error también
  document.getElementById("modalTrailer").innerHTML = ""; // detener tráiler
  setTimeout(() => {
    modal.style.display = "none";
  }, 300);
}


closeModal.onclick = () => closeWithAnimation();
window.onclick = e => { if (e.target === modal) closeWithAnimation(); };

// --- Paginación ---
document.getElementById("next").addEventListener("click", () => {
  currentPage++;
  loadMovies(currentPage);
});

document.getElementById("prev").addEventListener("click", () => {
  if (currentPage > 1) {
    currentPage--;
    loadMovies(currentPage);
  }
});

// --- Inicio ---
loadMovies();





