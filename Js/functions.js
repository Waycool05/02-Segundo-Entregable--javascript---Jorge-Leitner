function generarHoras() {
    const horaSelect = document.getElementById('hora');
    horaSelect.innerHTML = '';
    const opcionDefault = document.createElement('option');
    opcionDefault.value = '';
    opcionDefault.textContent = '-- Seleccionar hora --';
    horaSelect.appendChild(opcionDefault);
    const horas = [
        '20:00', '20:30', '21:00', '21:30', 
        '22:00', '22:30', '23:00', '23:30'
    ];
    horas.forEach(function(hora) {
        const option = document.createElement('option');
        option.value = hora;
        option.textContent = convertirA12Horas(hora);
        horaSelect.appendChild(option);
    });
}

function convertirA12Horas(hora24) {
    const [hora, minuto] = hora24.split(':');
    const horaNum = parseInt(hora);
    const periodo = horaNum >= 12 ? 'PM' : 'AM';
    const hora12 = horaNum % 12 || 12;
    return `${hora12}:${minuto} ${periodo}`;
}

function mostrarMensaje(texto, tipo) {
    mensajeDiv.textContent = texto;
    mensajeDiv.className = tipo;
}

function actualizarDatos() {
    datosReserva.fecha = fechaInput.value;
    datosReserva.hora = horaSelect.value;
    datosReserva.personas = personasSelect.value;
    datosReserva.nombre = nombreInput.value;
}

function guardarReserva() {
    const reservas = obtenerReservas();
    const nuevaReserva = {
        id: Date.now(),
        fecha: datosReserva.fecha,
        hora: datosReserva.hora,
        personas: datosReserva.personas,
        nombre: datosReserva.nombre
    };
    reservas.push(nuevaReserva);
    localStorage.setItem('reservas', JSON.stringify(reservas));
}

function obtenerReservas() {
    const reservas = localStorage.getItem('reservas');
    if (reservas) {
        return JSON.parse(reservas);
    }
    return [];
}

function mostrarReservas() {
    const reservas = obtenerReservas();
    
    if (reservas.length === 0) {
        listaReservasDiv.innerHTML = '<p>No hay reservas</p>';
        return;
    }
    
    let html = '';
    reservas.forEach(function(reserva) {
        html += `
            <div class="reserva-item">
                <h3>${reserva.nombre}</h3>
                <p>Fecha: ${reserva.fecha}</p>
                <p>Hora: ${convertirA12Horas(reserva.hora)}</p>
                <p>Personas: ${reserva.personas}</p>
                <button class="eliminar" onclick="eliminarReserva(${reserva.id})">Eliminar</button>
            </div>
        `;
    });
    
    listaReservasDiv.innerHTML = html;
}

function eliminarReserva(id) {
    const reservas = obtenerReservas();
    const nuevasReservas = [];
    
    reservas.forEach(function(reserva) {
        if (reserva.id !== id) {
            nuevasReservas.push(reserva);
        }
    });
    
    localStorage.setItem('reservas', JSON.stringify(nuevasReservas));
    mostrarReservas();
    mostrarMensaje('Reserva eliminada', 'success');
}

