const boton = document.getElementById("botonColor");
function cambiarColor() {
    const colores = ["lightblue", "lightpink", "lightgreen", "lavender", "beige", "lightyellow"];
    const colorAleatorio = colores[Math.floor(Math.random() * colores.length)];
    document.body.style.backgroundColor = colorAleatorio;
}
boton.addEventListener("click", cambiarColor);