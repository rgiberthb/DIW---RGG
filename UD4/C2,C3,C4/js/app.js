const btnAccion = document.getElementById("btnAccion");
const titulo = document.getElementById("titulo");
const textoHover = document.getElementById("textoHover");
const btnMenu = document.getElementById("btnMenu");
const navPrincipal = document.getElementById("navPrincipal");
const detalles = document.querySelectorAll("details");

function manejarClic() {
  console.log("Botón pulsado");
  titulo.textContent = "Texto cambiado al hacer clic";
  titulo.classList.toggle("resaltado");
}

btnAccion.addEventListener("click", manejarClic);

function manejarMouseover() {
  textoHover.classList.add("resaltado");
}

function manejarMouseout() {
  textoHover.classList.remove("resaltado");
}

textoHover.addEventListener("mouseover", manejarMouseover);
textoHover.addEventListener("mouseout", manejarMouseout);

function alternarMenu() {
  navPrincipal.classList.toggle("abierto");
}

btnMenu.addEventListener("click", alternarMenu);

function cerrarOtros(evento) {
  if (evento.currentTarget.open) {
    detalles.forEach(function (detalle) {
      if (detalle !== evento.currentTarget) {
        detalle.removeAttribute("open");
      }
    });
  }
}

detalles.forEach(function (detalle) {
  detalle.addEventListener("toggle", cerrarOtros);
});
