const imagen = document.getElementById('imagenInfo');
const modal = document.getElementById('miModal');
const cerrar = document.getElementById('cerrarModal');

// Mostrar modal al hacer clic
imagen.addEventListener('click', () => {
  modal.style.display = 'block';
});

// Cerrar modal al hacer clic en botón
cerrar.addEventListener('click', () => {
  modal.style.display = 'none';
});

// Cerrar modal al hacer clic fuera del contenido
window.addEventListener('click', (e) => {
  if (e.target === modal) {
    modal.style.display = 'none';
  }
});
