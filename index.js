// ==========================
// VARIABLES
// ==========================
let carrito = [];
let total = 0;

// ==========================
// AGREGAR SERVICIO
// ==========================
function agregarCarrito(nombre, precio) {
    carrito.push({ nombre, precio });
    total += precio;

    actualizarCarrito();

    // Feedback
    alert("Servicio agregado para la cita ");
}

// ==========================
// ACTUALIZAR PANEL
// ==========================
function actualizarCarrito() {
    let lista = document.getElementById("lista");
    let totalHTML = document.getElementById("total");
    let contador = document.getElementById("contador");

    lista.innerHTML = "";

    carrito.forEach((item, index) => {
        let li = document.createElement("li");

        li.innerHTML = `
            ${item.nombre} - S/ ${item.precio}
            <button onclick="eliminarProducto(${index})">X</button>
        `;

        lista.appendChild(li);
    });

    totalHTML.textContent = total;
    contador.textContent = carrito.length;
}

// ==========================
// ELIMINAR SERVICIO
// ==========================
function eliminarProducto(index) {
    total -= carrito[index].precio;
    carrito.splice(index, 1);

    actualizarCarrito();
}

// ==========================
// VACIAR
// ==========================
function vaciarCarrito() {
    carrito = [];
    total = 0;

    actualizarCarrito();
}

// ==========================
// ABRIR / CERRAR PANEL
// ==========================
function abrirCarrito() {
    document.getElementById("carrito").classList.add("activo");
    document.getElementById("overlay").style.display = "block";
}

function cerrarCarrito() {
    document.getElementById("carrito").classList.remove("activo");
    document.getElementById("overlay").style.display = "none";
}

// ==========================
// ENVIAR CITA POR WHATSAPP
// ==========================
function comprarWhatsApp() {
    let fecha = document.getElementById("fecha").value;
    let hora = document.getElementById("hora").value;

    let nombre = document.getElementById("nombre").value.trim();
    let direccion = document.getElementById("direccion").value.trim();
    let observaciones = document.getElementById("observaciones").value.trim();

    // ==========================
    // VALIDACIONES
    // ==========================

    if (carrito.length === 0) {
        alert("Selecciona al menos un servicio");
        return;
    }

    if (!nombre || !direccion) {
        alert("Completa los datos del paciente");
        return;
    }

    if (!fecha || !hora) {
        alert("Selecciona fecha y hora de la cita");
        return;
    }

    //  VALIDAR FECHA (no pasado)
    let hoy = new Date();
    let fechaSeleccionada = new Date(fecha);

    hoy.setHours(0,0,0,0);

    if (fechaSeleccionada < hoy) {
        alert("No puedes seleccionar una fecha pasada");
        return;
    }

    //  VALIDAR HORARIO (8am - 8pm)
    let horaSeleccionada = hora.split(":")[0];

    if (horaSeleccionada < 8 || horaSeleccionada >= 20) {
        alert("Horario permitido: 8:00 AM - 8:00 PM");
        return;
    }

    // ==========================
    // MENSAJE
    // ==========================
    let numero = "51951193399";

    let mensaje = "CITA ODONTOLÓGICA - CLÍNICA DENTAL LALODENT\n\n";
    mensaje += "Servicios solicitados:\n\n";

    carrito.forEach((item, index) => {
        mensaje += `${index + 1}. ${item.nombre} - S/ ${item.precio}\n`;
    });

    mensaje += `\nFecha: ${fecha}`;
    mensaje += `\nHora: ${hora}`;
    mensaje += `\nTotal: S/ ${total}`;

    mensaje += `\n\nDatos del paciente:`;
    mensaje += `\n- Nombre: ${nombre}`;
    mensaje += `\n- Dirección: ${direccion}`;
    mensaje += `\n- Observaciones: ${observaciones || "Ninguna"}`;

    let url = `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`;

    window.open(url, "_blank");
    window.onload = function () {
    let fechaInput = document.getElementById("fecha");

    let hoy = new Date().toISOString().split("T")[0];
    fechaInput.setAttribute("min", hoy);
};
}