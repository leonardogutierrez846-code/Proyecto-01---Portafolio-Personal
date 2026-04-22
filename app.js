// Seleccionamos el formulario por su ID
const formulario = document.querySelector('form');

formulario.addEventListener('submit', function(event) {
    // Prevenimos el envío automático
    event.preventDefault();

    // Obtenemos los valores de los campos
    const nombre = document.getElementById('nombre').value.trim();
    const email = document.getElementById('email').value.trim();
    const mensaje = document.getElementById('mensaje').value.trim();

    // Validación básica: campos obligatorios
    if (nombre === "" || email === "" || mensaje === "") {
        alert("Por favor, completa todos los campos del formulario.");
        return;
    }

    // Validación de formato de email simple
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert("Por favor, ingresa un correo electrónico válido.");
        return;
    }

    // Si todo está correcto
    alert("¡Muchas gracias, " + nombre + "! Tu mensaje ha sido validado correctamente (Simulación).");
    
    // Opcional: Limpiar el formulario después de "enviar"
    formulario.reset();
});