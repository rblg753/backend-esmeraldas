const API_URL = "http://localhost:4000/api/mangas";
const carrusel = document.getElementById("carrusel");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

let mangas = [];
let index = 0;

// Cargar los mangas desde tu API
async function cargarMangas() {
    try {
        const res = await fetch(API_URL);
        const data = await res.json();
        mangas = data.mangas; 
        mostrarManga();
    } catch (error) {
        console.error("Error al cargar mangas:", error);
    }
}

// Mostrar solo un manga a la vez
function mostrarManga() {
    carrusel.innerHTML = "";

    if (mangas.length === 0) return;

    const m = mangas[index];

    const card = document.createElement("div");
    card.classList.add("card", "active");

    card.innerHTML = `
    <div class="manga-card">
        <img class="manga-img" src="${m.imagen || 'https://via.placeholder.com/500x420'}" alt="${m.titulo}">
        <h2 class="manga-title">${m.titulo}</h2>

        <div class="manga-info">
            <p><strong>Autor:</strong> ${m.autor}</p>
            <p><strong>Género:</strong> ${m.genero.join(", ")}</p>
            <p><strong>Volúmenes:</strong> ${m.volumenes}</p>
            <p><strong>Precio:</strong> <span class="precio">$${m.precio}</span></p>
            <p><strong>Stock:</strong> ${m.stock}</p>
        </div>
    </div>
`;


    carrusel.appendChild(card);
}

// Navegación
prevBtn.addEventListener("click", () => {
    index = (index - 1 + mangas.length) % mangas.length;
    mostrarManga();
});

nextBtn.addEventListener("click", () => {
    index = (index + 1) % mangas.length;
    mostrarManga();
});

cargarMangas();
