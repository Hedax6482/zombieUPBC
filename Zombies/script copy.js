const inputNombre = document.getElementById('input-nombre');
const inputOficio = document.getElementById('input-oficio');
const tablaBody = document.querySelector('#lista-personas tbody');

const btnConfirmar = document.getElementById('btn-confirmar');
const btnCancelar = document.getElementById('btn-cancelar');
const btnBorrar = document.getElementById('btn-borrar');

btnConfirmar.addEventListener('click', () => {
    const nombre = inputNombre.value;
    const oficio = inputOficio.value;

    if (nombre === '' || oficio === '') {
        alert('Por favor, llena ambos campos para registrar al superviviente.');
        return;
    }

    const nuevaFila = document.createElement('tr');

    const celdaNombre = document.createElement('td');
    celdaNombre.textContent = nombre;

    const celdaOficio = document.createElement('td');
    celdaOficio.textContent = oficio;

    nuevaFila.appendChild(celdaNombre);
    nuevaFila.appendChild(celdaOficio);

    tablaBody.appendChild(nuevaFila);

    limpiarInputs();
});

btnCancelar.addEventListener('click', limpiarInputs);

function limpiarInputs() {
    inputNombre.value = '';
    inputOficio.value = '';
}

btnBorrar.addEventListener('click', () => {
    const filas = tablaBody.getElementsByTagName('tr');
    
    if (filas.length > 0) {
        tablaBody.removeChild(filas[filas.length - 1]);
    } else {
        alert('No hay supervivientes para borrar.');
    }

});