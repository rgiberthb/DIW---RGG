
const imagenes = ["source/1.jpg", "source/2.jpg", "source/3.jpg"];
let indiceActual = 0;

const visor = document.getElementById("imagenCarrusel");

function mostrarImagen(indice) {
  visor.src = imagenes[indice];
}

document.querySelector("#btnSiguiente").addEventListener("click", function () {
  indiceActual = (indiceActual + 1) % imagenes.length;
  mostrarImagen(indiceActual);
});

document.querySelector("#btnAnterior").addEventListener("click", function () {
  indiceActual = (indiceActual - 1 + imagenes.length) % imagenes.length;
  mostrarImagen(indiceActual);
});
