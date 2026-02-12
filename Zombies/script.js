const inputNombre = document.getElementById('input-nombre');
const inputOficio = document.getElementById('input-oficio');

const tablaBody = document.querySelector('#lista-personas tbody');

const btnConfirmar = document.getElementById('btn-confirmar');
const btnCancelar = document.getElementById('btn-cancelar');
const btnBorrar = document.getElementById('btn-borrar');

btnConfirmar.addEventListener('click', () => {
    const nombre = inputNombre.value;
    const oficio = inputOficio.value;
    const estado = inputEstado.value;

    if (nombre === '' || oficio === '') {
        alert('Por favor, llena todos los campos para registrar al superviviente.');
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


const statusButtons = document.querySelectorAll('.btn-status');
let estadoSeleccionado = "Sano"; // Valor por defecto

statusButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        // Quitar clase active de todos
        statusButtons.forEach(b => b.classList.remove('active'));
        // Agregar a este botón
        btn.classList.add('active');
        // Actualizar variable global
        estadoSeleccionado = btn.getAttribute('data-value');
    });
});

document.getElementById('btn-confirmar').addEventListener('click', () => {
    const nombre = document.getElementById('input-nombre').value;
    const oficio = document.getElementById('input-oficio').value;
    const tabla = document.querySelector('#tabla-supervivientes tbody');

    if (nombre && oficio) {
        const nuevaFila = tabla.insertRow();
        
        nuevaFila.insertCell(0).textContent = nombre;
        nuevaFila.insertCell(1).textContent = oficio;
        
        const celdaEstado = nuevaFila.insertCell(2);
        celdaEstado.textContent = estadoSeleccionado;
        celdaEstado.style.fontWeight = "bold";
        celdaEstado.style.color = estadoSeleccionado === "Sano" ? "green" : "orange";

        // Limpiar formulario
        document.getElementById('input-nombre').value = '';
        document.getElementById('input-oficio').value = '';
    }
});

function barraprogreso() {
}
