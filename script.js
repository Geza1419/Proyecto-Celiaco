console.log("JavaScript conectado correctamente");

// ======================================
// 1. CARRITO DE COMPRAS Y LOCALSTORAGE
// ======================================

let carrito = [];

try {
  carrito = JSON.parse(localStorage.getItem("carritoSinTacc")) || [];
} catch (error) {
  carrito = [];
}

// Guardar carrito en LocalStorage
function guardarCarrito() {
  localStorage.setItem("carritoSinTacc", JSON.stringify(carrito));
}

// Mostrar productos del carrito
function mostrarCarrito() {
  const listaCarrito = document.getElementById("lista-carrito");
  const totalElemento = document.getElementById("total");

  if (!listaCarrito || !totalElemento) return;

  listaCarrito.innerHTML = "";

  let total = 0;

  carrito.forEach((producto, indice) => {
    const item = document.createElement("li");

    item.textContent =
      `${producto.nombre} - $${producto.precio} x ${producto.cantidad}`;

    const botonEliminar = document.createElement("button");
    botonEliminar.textContent = "Eliminar";

    botonEliminar.addEventListener("click", () => {
      carrito.splice(indice, 1);
      guardarCarrito();
      mostrarCarrito();
    });

    item.appendChild(botonEliminar);
    listaCarrito.appendChild(item);

    total += producto.precio * producto.cantidad;
  });

  totalElemento.textContent = `Total: $${total}`;
}

// Agregar productos al carrito
function agregarAlCarrito(nombre, precio) {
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
  mostrarCarrito();
}

// Vaciar carrito
function vaciarCarrito() {
  carrito = [];
  guardarCarrito();
  mostrarCarrito();
}


// ======================================
// 2. CARGAR PRODUCTOS DESDE productos.json
// ======================================

async function cargarProductos() {
  const contenedor = document.getElementById("lista-productos");
  const estado = document.getElementById("estado-productos");

  if (!contenedor) return;

  try {
    if (estado) {
      estado.textContent = "Cargando productos...";
    }

    const respuesta = await fetch("data/productos.json");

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

      imagen.onerror = () => {
        imagen.alt = "Imagen no disponible";
        imagen.style.display = "none";
      };

      const nombre = document.createElement("h3");
      nombre.textContent = producto.nombre;

      const precio = document.createElement("p");
      precio.textContent = `Precio: $${producto.precio}`;

      const boton = document.createElement("button");
      boton.textContent = "Agregar al carrito";

      boton.addEventListener("click", () => {
        agregarAlCarrito(producto.nombre, producto.precio);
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
// 3. FORMULARIO DE CONTACTO
// ======================================

function validarFormulario() {
  const formulario = document.getElementById("formulario-contacto");

  if (!formulario) return;

  formulario.addEventListener("submit", function(event) {
    const nombre = document.getElementById("nombre").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensaje = document.getElementById("mensaje").value.trim();
    const respuesta = document.getElementById("respuesta-formulario");

    const expresionEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!nombre || !email || !mensaje) {
      event.preventDefault();

      if (respuesta) {
        respuesta.textContent = "Completá todos los campos.";
      }

      return;
    }

    if (!expresionEmail.test(email)) {
      event.preventDefault();

      if (respuesta) {
        respuesta.textContent = "Ingresá un correo electrónico válido.";
      }

      return;
    }

    if (respuesta) {
      respuesta.textContent = "Datos correctos. Enviando formulario...";
    }
  });
}


// ======================================
// 4. INICIALIZAR FUNCIONES
// ======================================

document.addEventListener("DOMContentLoaded", function() {

  mostrarCarrito();

  cargarProductos();

  validarFormulario();

  const botonVaciar = document.getElementById("vaciar-carrito");

  if (botonVaciar) {
    botonVaciar.addEventListener("click", vaciarCarrito);
  }

});


