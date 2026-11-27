

function mostrarMensaje() {

    document.getElementById("resultado").innerHTML = `
        <h3>¡Una sorpresa dulce!</h3>
        <p>En Dulce Tentación tenemos
        los mejores sabores para vos.</p>
        <p>¡Gracias por visitarnos! ❤️</p>
    `;

}



document.getElementById("formulario").addEventListener("submit", function(event) {

    event.preventDefault();

    let nombre = document.getElementById("nombre").value;

    document.getElementById("respuesta").textContent =
        "¡Gracias por tu mensaje, " + nombre + "!";

    document.getElementById("formulario").reset();

});
