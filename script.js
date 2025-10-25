// Hace que tarjetas e imágenes aparezcan suavemente al hacer scroll
const revealables = document.querySelectorAll('.card, .gallery img, .contact-form');

function revealOnScroll() {
  const trigger = window.innerHeight * 0.85; // 85% de la altura de la ventana
  revealables.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < trigger) {
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }
  });
}
function enviarMensaje(event) {
  event.preventDefault();

  const nombre = document.getElementById("nombre").value.trim();
  const correo = document.getElementById("correo").value.trim();
  const mensaje = document.getElementById("mensaje").value.trim();
  const estado = document.getElementById("estado-envio");

  // Validar campos
  if (!nombre || !correo || !mensaje) {
    estado.textContent = "Por favor, completa todos los campos.";
    estado.style.color = "red";
    return false;
  }

  // Simular envío
  estado.textContent = "Enviando mensaje...";
  estado.style.color = "#0b3b8c";

  // Animar envío (espera de 2 segundos)
  setTimeout(() => {
    estado.textContent = `¡Gracias, ${nombre}! Tu mensaje fue enviado correctamente.`;
    estado.style.color = "green";

    // Limpia el formulario
    document.querySelector(".contact-form").reset();
  }, 2000);

  return false;
}

// Ejecuta al cargar y al desplazar
window.addEventListener('load', revealOnScroll);
window.addEventListener('scroll', revealOnScroll);


