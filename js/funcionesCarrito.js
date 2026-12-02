
// ======================================
// FUNCIONES DEL CARRITO
// ======================================

import { carrito, guardarCarrito } from "./carrito.js";

// Agregar productos
export function agregarAlCarrito(nombre, precio) {

  const productoExistente = carrito.find(
    producto => producto.nombre === nombre
  );

  if (productoExistente) {
    productoExistente.cantidad++;

  } else {
    carrito.push({
      nombre: nombre,
      precio: Number(precio),
      cantidad: 1
    });
  }

  guardarCarrito();
}

// Eliminar un producto
export function eliminarDelCarrito(indice) {
  carrito.splice(indice, 1);
  guardarCarrito();
}

// Vaciar carrito
export function vaciarCarrito() {
  carrito.splice(0, carrito.length);
  guardarCarrito();
}
