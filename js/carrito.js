
// ======================================
// CARRITO Y LOCALSTORAGE
// ======================================

// Recuperar carrito guardado
export let carrito = [];

try {
  const carritoGuardado = localStorage.getItem("carritoSinTacc");

  carrito = carritoGuardado
    ? JSON.parse(carritoGuardado)
    : [];

  if (!Array.isArray(carrito)) {
    carrito = [];
  }

} catch (error) {
  console.error("Error al recuperar el carrito:", error);
  carrito = [];
}

// Guardar carrito
export function guardarCarrito() {
  localStorage.setItem(
    "carritoSinTacc",
    JSON.stringify(carrito)
  );
}
