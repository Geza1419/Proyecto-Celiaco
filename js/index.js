import { cargarProductos, mostrarCarrito } from "./ui.js";
import { validarFormulario } from "./contacto.js";
import { vaciarCarrito } from "./funcionesCarrito.js";

document.addEventListener("DOMContentLoaded", () => {

  // Cargar y mostrar productos
  cargarProductos();

  // Mostrar el carrito guardado
  mostrarCarrito();

  // Activar la validación del formulario
  validarFormulario();

  // Botón para vaciar el carrito
  const botonVaciar = document.getElementById("vaciar-carrito");

  if (botonVaciar) {
    botonVaciar.addEventListener("click", () => {
      vaciarCarrito();
      mostrarCarrito();
    });
  }

});