const API_URL = "http://localhost:4000/api/mangas";

const mangaGrid = document.getElementById('mangaGrid');
const mangaModal = document.getElementById('mangaModal');
const detalleModal = document.getElementById('detalleModal');
const btnAddManga = document.getElementById('btnAddManga');
const closeButtons = document.querySelectorAll('.close');
const mangaForm = document.getElementById('mangaForm');
const modalTitle = document.getElementById('modalTitle');

let mangas = [];

// Abrir modal
btnAddManga.addEventListener('click', () => {
    modalTitle.textContent = 'Agregar Manga';
    mangaForm.reset();
    document.getElementById('mangaId').value = '';
    mangaModal.style.display = 'block';
});

// Cerrar modales
closeButtons.forEach(btn => btn.addEventListener('click', () => {
    mangaModal.style.display = 'none';
    detalleModal.style.display = 'none';
}));

// Obtener mangas
const fetchMangas = async () => {
    try {
        const res = await fetch(API_URL);
        const data = await res.json();
        mangas = data.mangas;
        renderMangas();
    } catch (error) {
        console.error('Error al obtener mangas:', error);
    }
};

// Renderizar mangas
const renderMangas = () => {
    mangaGrid.innerHTML = '';
    mangas.forEach(manga => {
        const card = document.createElement('div');
        card.classList.add('manga-card');
        card.innerHTML = `
            <img src="${manga.imagen || 'https://via.placeholder.com/200x250'}" alt="${manga.titulo}">
            <h3>${manga.titulo}</h3>
            <p>${manga.autor}</p>
        `;
        card.addEventListener('click', () => openDetalle(manga));
        mangaGrid.appendChild(card);
    });
};

// Abrir detalle
const openDetalle = (manga) => {
    const detalleContent = document.getElementById('detalleContent');
    detalleContent.innerHTML = `
        <h2>${manga.titulo}</h2>
        <p><strong>Autor:</strong> ${manga.autor}</p>
        <p><strong>Género:</strong> ${manga.genero.join(', ')}</p>
        <p><strong>Volúmenes:</strong> ${manga.volumenes}</p>
        <p><strong>Precio:</strong> $${manga.precio}</p>
        <p><strong>Stock:</strong> ${manga.stock}</p>
        <p><strong>Descripción:</strong> ${manga.descripcion || ''}</p>
        <img src="${manga.imagen || 'https://via.placeholder.com/200x250'}" style="width:100%; border-radius:5px;">
        <button onclick="editManga('${manga._id}')">Editar</button>
        <button onclick="deleteManga('${manga._id}')">Eliminar</button>
    `;
    detalleModal.style.display = 'block';
};

// Editar manga
const editManga = (id) => {
    const manga = mangas.find(m => m._id === id);
    if (!manga) return;
    document.getElementById('mangaId').value = manga._id;
    document.getElementById('titulo').value = manga.titulo;
    document.getElementById('autor').value = manga.autor;
    document.getElementById('genero').value = manga.genero.join(', ');
    document.getElementById('volumenes').value = manga.volumenes;
    document.getElementById('precio').value = manga.precio;
    document.getElementById('stock').value = manga.stock;
    document.getElementById('imagen').value = manga.imagen || '';
    document.getElementById('descripcion').value = manga.descripcion || '';
    modalTitle.textContent = 'Editar Manga';
    detalleModal.style.display = 'none';
    mangaModal.style.display = 'block';
};

// Eliminar manga
const deleteManga = async (id) => {
    if (!confirm('¿Seguro que quieres eliminar este manga?')) return;
    try {
        await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
        mangas = mangas.filter(m => m._id !== id);
        renderMangas();
        detalleModal.style.display = 'none';
    } catch (error) {
        console.error('Error al eliminar manga:', error);
    }
};

// Guardar manga (POST o PUT)
mangaForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = document.getElementById('mangaId').value;
    const mangaData = {
        titulo: document.getElementById('titulo').value,
        autor: document.getElementById('autor').value,
        genero: document.getElementById('genero').value.split(',').map(g => g.trim()),
        volumenes: Number(document.getElementById('volumenes').value),
        precio: Number(document.getElementById('precio').value),
        stock: Number(document.getElementById('stock').value),
        imagen: document.getElementById('imagen').value,
        descripcion: document.getElementById('descripcion').value
    };

    try {
        if (id) {
            // Editar
            await fetch(`${API_URL}/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(mangaData)
            });
        } else {
            // Agregar
            await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(mangaData)
            });
        }
        mangaModal.style.display = 'none';
        fetchMangas();
    } catch (error) {
        console.error('Error al guardar manga:', error);
    }
});

// Inicializar
fetchMangas();
