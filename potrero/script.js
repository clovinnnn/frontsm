
const boton = document.getElementById("modoInclusivo");

boton.addEventListener("click", function() {

    document.body.classList.toggle("inclusivo");

    if (document.body.classList.contains("inclusivo")) {
        boton.textContent = "Desactivar modo inclusivo";
    } else {
        boton.textContent = "Modo inclusivo";
    }

});

function mostrarCreador() {

    const datos = document.getElementById("datosCreador");

    datos.style.display =
        datos.style.display === "block" ? "none" : "block";

}

function mostrarContacto() {

    const datos = document.getElementById("datosContacto");

    datos.style.display =
        datos.style.display === "block" ? "none" : "block";

}

// MOSTRAR DATOS DEL CREADOR
function mostrarCreador() {

    document.getElementById("tituloVentana").innerText =
        "Información del creador";

    document.getElementById("textoVentana").innerHTML =
        "<b>Desarrollador:</b> Lucas<br><br>" +
        "<b>Proyecto:</b> Sopa Paraguaya<br><br>" +
        "<b>País:</b> Argentina<br><br>" +
        "<b>Web master:</b> lucas3328";

    document.getElementById("fondoModal").style.display = "flex";
}

// MOSTRAR CONTACTO
function mostrarContacto() {

    document.getElementById("tituloVentana").innerText =
        "Contacto del creador";

    document.getElementById("textoVentana").innerHTML =
        "<b>Instagram:</b> lucas3328<br><br>" +
        "<b>Email:</b> tucorreo@gmail.com<br><br>" +
        "¡Gracias por visitar mi página!";

    document.getElementById("fondoModal").style.display = "flex";
}

// CERRAR VENTANA
function cerrarVentana(event) {

    if (event && event.target !== document.getElementById("fondoModal")) {
        return;
    }

    document.getElementById("fondoModal").style.display = "none";
}

function mostrarCreador() {
    document.getElementById("tituloVentana").innerText =
        "👤 Datos del creador";

    document.getElementById("textoVentana").innerHTML =
        "<b>Desarrollador:</b> Mateo Centurion <br><br>" +
        "<b>Proyecto:</b> Sopa Paraguaya<br><br>" +
        "<b>País:</b> Trabajo hecho en Argentina<br><br>" +
        "<b>Web master:</b> cobra234510";

    document.getElementById("fondoModal").style.display = "flex";
}

function mostrarContacto() {
    document.getElementById("tituloVentana").innerText =
        "✉ Contacto";

    document.getElementById("textoVentana").innerHTML =
        "<b>Instagram:</b> sopaparaguaya_ <br><br>" +
        "<b>Email:</b> tusopa76@gmail.com<br><br>" +
        "¡Gracias por visitar nuestra página!";

    document.getElementById("fondoModal").style.display = "flex";
}

function cerrarVentana(event) {
    if (event && event.target !== document.getElementById("fondoModal")) {
        return;
    }

    document.getElementById("fondoModal").style.display = "none";
}
