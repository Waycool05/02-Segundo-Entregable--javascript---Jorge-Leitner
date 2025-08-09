
const datosReserva = {
    fecha: '',
    hora: '',
    personas: '',
    nombre: ''
};

const formulario = document.getElementById('formulario-reserva');
const fechaInput = document.getElementById('fecha');
const horaSelect = document.getElementById('hora');
const personasSelect = document.getElementById('personas');
const nombreInput = document.getElementById('nombre');
const mensajeDiv = document.getElementById('mensaje');
const listaReservasDiv = document.getElementById('lista-reservas');


function validarFormulario() {
    if (datosReserva.fecha === '' || datosReserva.hora === '' || 
        datosReserva.personas === '' || datosReserva.nombre === '') {
        return false;
    }
    return true;
}

fechaInput.addEventListener('change', actualizarDatos);
horaSelect.addEventListener('change', actualizarDatos);
personasSelect.addEventListener('change', actualizarDatos);
nombreInput.addEventListener('input', actualizarDatos);

formulario.addEventListener('submit', function(eFormulario) {
    eFormulario.preventDefault();
    actualizarDatos();
    
    if (validarFormulario()) {
        guardarReserva();
        mostrarReservas();
        mostrarMensaje('Reserva guardada', 'success');
        formulario.reset();
        datosReserva.fecha = '';
        datosReserva.hora = '';
        datosReserva.personas = '';
        datosReserva.nombre = '';
    } else {
        mostrarMensaje('Complete todos los campos', 'error');
    }
});

document.addEventListener('DOMContentLoaded', function() {
    generarHoras();
    mostrarReservas();
});