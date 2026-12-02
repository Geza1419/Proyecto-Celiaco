
// ======================================
// INTERFAZ DEL PROYECTO SIN TACC
// ======================================

import { carrito } from "./carrito.js";
import {
  agregarAlCarrito,
  eliminarDelCarrito
} from "./funcionesCarrito.js";

// ======================================
// MOSTRAR PRODUCTOS
// ======================================

export async function cargarProductos() {

  const contenedor = document.getElementById("lista-productos");
  const estado = document.getElementById("estado-productos");

  if (!contenedor) return;

  try {

    if (estado) {
      estado.textContent = "Cargando productos...";
    }

    const respuesta = await fetch("../data/productos.json");

    if (!respuesta.ok) {
      throw new Error("No se pudo cargar productos.json");
    }

    const productos = await respuesta.json();

    contenedor.innerHTML = "";

    productos.forEach(producto => {

      const tarjeta = document.createElement("div");
      tarjeta.classList.add("producto");

      const imagen = document.createElement("img");
      imagen.src = producto.imagen;
      imagen.alt = producto.nombre;

      const nombre = document.createElement("h3");
      nombre.textContent = producto.nombre;

      const precio = document.createElement("p");
      precio.textContent = `Precio: $${producto.precio}`;

      const boton = document.createElement("button");
      boton.textContent = "Agregar al carrito";

      boton.addEventListener("click", () => {
        agregarAlCarrito(producto.nombre, producto.precio);
        mostrarCarrito();
      });

      tarjeta.appendChild(imagen);
      tarjeta.appendChild(nombre);
      tarjeta.appendChild(precio);
      tarjeta.appendChild(boton);

      contenedor.appendChild(tarjeta);

    });

    if (estado) {
      estado.textContent = "Productos cargados correctamente";
    }

  } catch (error) {

    console.error("Error al cargar productos:", error);

    if (estado) {
      estado.textContent = "No se pudieron cargar los productos.";
    }
  }
}


// ======================================
// MOSTRAR CARRITO
// ======================================

export function mostrarCarrito() {

  const listaCarrito = document.getElementById("lista-carrito");
  const totalElemento = document.getElementById("total");

  if (!listaCarrito || !totalElemento) return;

  listaCarrito.innerHTML = "";

  let total = 0;

  carrito.forEach((producto, indice) => {

    const item = document.createElement("li");

    item.textContent =
      `${producto.nombre} - $${producto.precio} x ${producto.cantidad} `;

    const botonEliminar = document.createElement("button");
    botonEliminar.textContent = "Eliminar";

    botonEliminar.addEventListener("click", () => {
      eliminarDelCarrito(indice);
      mostrarCarrito();
    });

    item.appendChild(botonEliminar);
    listaCarrito.appendChild(item);

    total += producto.precio * producto.cantidad;

  });

  totalElemento.textContent = `Total: $${total}`;
}
