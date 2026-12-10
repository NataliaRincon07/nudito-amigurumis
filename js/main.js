// Menú en celulares
const menuBoton = document.querySelector('.menu-boton');
const menu = document.querySelector('.menu');
menuBoton.addEventListener('click', () => {
  const abierto = menu.classList.toggle('abierto');
  menuBoton.setAttribute('aria-expanded', abierto);
});
menu.querySelectorAll('a').forEach(enlace =>
  enlace.addEventListener('click', () => menu.classList.remove('abierto'))
);

// Filtros del catálogo
const filtros = document.querySelectorAll('.filtro');
const productos = document.querySelectorAll('.producto');
filtros.forEach(filtro => {
  filtro.addEventListener('click', () => {
    filtros.forEach(f => f.classList.remove('activo'));
    filtro.classList.add('activo');
    const elegido = filtro.dataset.filtro;
    productos.forEach(p => {
      p.classList.toggle('oculto', elegido !== 'todos' && p.dataset.categoria !== elegido);
    });
  });
});

// Aviso de demostración
const aviso = document.getElementById('aviso');
let temporizador;
function mostrarAviso(texto) {
  aviso.innerHTML = texto;
  aviso.classList.add('visible');
  clearTimeout(temporizador);
  temporizador = setTimeout(() => aviso.classList.remove('visible'), 4500);
}

// Botones "Lo quiero": llevan al formulario con el producto escrito
document.querySelectorAll('.boton-pedir').forEach(boton => {
  boton.addEventListener('click', () => {
    const mensaje = document.querySelector('textarea[name="mensaje"]');
    document.getElementById('tipo').selectedIndex = 0;
    mensaje.value = 'Hola, me interesa el ' + boton.dataset.producto + '.';
    document.getElementById('contacto').scrollIntoView();
    mostrarAviso('Elegiste <strong>' + boton.dataset.producto + '</strong>. Completa tus datos para pedirlo 🧶');
  });
});

// Formulario (demostración)
document.getElementById('formulario').addEventListener('submit', evento => {
  evento.preventDefault();
  evento.target.reset();
  mostrarAviso('¡Gracias! 🧶 Este es un <strong>formulario de demostración</strong>: muestra creada por TECHAGORA.');
});

// Año del pie de página
document.getElementById('anio').textContent = new Date().getFullYear();
