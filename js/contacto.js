export function validarFormulario() {
  const formulario = document.getElementById("formulario-contacto");

  if (!formulario) return;

  formulario.addEventListener("submit", function (event) {
    const nombre = document.getElementById("nombre");
    const email = document.getElementById("email");
    const mensaje = document.getElementById("mensaje");
    const respuesta = document.getElementById("respuesta-formulario");

    if (!nombre || !email || !mensaje) return;

    if (
      nombre.value.trim() === "" ||
      email.value.trim() === "" ||
      mensaje.value.trim() === ""
    ) {
      event.preventDefault();

      if (respuesta) {
        respuesta.textContent = "Completá todos los campos.";
      }

      return;
    }

    const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formatoEmail.test(email.value.trim())) {
      event.preventDefault();

      if (respuesta) {
        respuesta.textContent = "Ingresá un correo electrónico válido.";
      }
    }
  });
}