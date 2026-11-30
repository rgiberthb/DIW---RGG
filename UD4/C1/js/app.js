console.log("app.js conectado");

const header = document.querySelector("header");

const tarjetas = document.querySelectorAll(".tarjeta");
console.log("Número de tarjetas encontradas:", tarjetas.length);

const h1 = document.querySelector("h1");

function cambiarTextoH1() {
  h1.textContent = "Texto cambiado desde JavaScript";
}

document.getElementById("btnCambiarTexto").addEventListener("click", cambiarTextoH1);
function anadirDestacado() {
  if (tarjetas.length > 0) {
    tarjetas[0].classList.add("destacado");
  }
}

document.getElementById("btnAnadirClase").addEventListener("click", anadirDestacado);
function alternarDestacado() {
  if (tarjetas.length > 0) {
    tarjetas[0].classList.toggle("destacado");
  }
}
document.getElementById("btnAlternar").addEventListener("click", alternarDestacado);
