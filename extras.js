// 1. CONTROL DEL MENÚ HAMBURGUESA (3 LÍNEAS)
const hamburgerBtn = document.getElementById('hamburgerBtn');
const dropdownMenu = document.getElementById('dropdownMenu');

hamburgerBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    dropdownMenu.classList.toggle('mostrar');
});

// Cerrar el menú desplegable si se hace clic fuera
document.addEventListener('click', () => {
    dropdownMenu.classList.remove('mostrar');
});

// 2. NAVEGACIÓN ENTRE VISTAS (SPA - Single Page Application)
function mostrarSeccion(idSeccion) {
    const secciones = document.querySelectorAll('.seccion');
    secciones.forEach(sec => sec.classList.remove('activa'));

    const destino = document.getElementById(idSeccion);
    if (destino) {
        destino.classList.add('activa');
    }
    dropdownMenu.classList.remove('mostrar');
}

// 3. MODAL DE REGISTRO
function abrirModalRegistro() {
    document.getElementById('modalRegistro').style.display = 'flex';
}

function cerrarModalRegistro() {
    document.getElementById('modalRegistro').style.display = 'none';
}

function procesarRegistro(event) {
    event.preventDefault();
    alert('¡Registro completado con éxito en CULTUFEST!');
    cerrarModalRegistro();
    event.target.reset();
}

// 4. BANDEJA DE ENTRADA Y SISTEMA DE COMENTARIOS
let expoActual = '';
const comentariosPorExpo = {};

function seleccionarExpo(elemento, nombreExpo) {
    // Quitar selección previa
    document.querySelectorAll('.expo-item').forEach(item => {
        item.classList.remove('seleccionada');
    });
    
    // Marcar la actual
    elemento.classList.add('seleccionada');
    expoActual = nombreExpo;

    // Mostrar formulario de comentarios
    document.getElementById('expoSeleccionadaTexto').innerHTML = `Comentando en: <strong>${nombreExpo}</strong>`;
    document.getElementById('formularioComentario').classList.remove('oculto');
    
    renderizarComentarios();
}

function enviarComentario() {
    const input = document.getElementById('inputComentario');
    const texto = input.value.trim();

    if (!texto || !expoActual) return;

    if (!comentariosPorExpo[expoActual]) {
        comentariosPorExpo[expoActual] = [];
    }

    comentariosPorExpo[expoActual].push(texto);
    input.value = '';
    renderizarComentarios();
}

function renderizarComentarios() {
    const historial = document.getElementById('historialComentarios');
    historial.innerHTML = '';

    const lista = comentariosPorExpo[expoActual] || [];
    lista.forEach(comentario => {
        const div = document.createElement('div');
        div.className = 'comentario-burbuja';
        div.textContent = `Tú: ${comentario}`;
        historial.appendChild(div);
    });
}

// 5. SECCIÓN DE GRUPOS (CREAR Y UNIRSE)
function crearGrupo(event) {
    event.preventDefault();
    
    const nombre = document.getElementById('nombreGrupo').value;
    const expo = document.getElementById('expoGrupo').value;
    const cupos = document.getElementById('cuposGrupo').value;

    const listaGrupos = document.getElementById('listaGruposDisponibles');
    
    const nuevoGrupo = document.createElement('div');
    nuevoGrupo.className = 'grupo-item';
    nuevoGrupo.innerHTML = `
        <div>
            <h4>${nombre}</h4>
            <p>Expo: ${expo}</p>
            <small>Integrantes: 1 / ${cupos}</small>
        </div>
        <button class="btn-secundario" disabled>Creado</button>
    `;

    listaGrupos.prepend(nuevoGrupo);
    event.target.reset();
    alert('¡Grupo creado y publicado!');
}

function unirseGrupo(boton) {
    boton.textContent = 'Unido ✓';
    boton.disabled = true;
}