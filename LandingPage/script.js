// =========================================
// VALIDACIÓN DEL CORREO (formulario "Crear cuenta")
// Si el correo es válido, continúa al registro de cliente.
// =========================================
const formCrearCuenta = document.getElementById("FormCrearCuenta");
const entradaEmail = document.getElementById("EntradaEmail");
const errorEmail = document.getElementById("ErrorEmail");

// nombre@dominio.ext  (sin espacios, con @ y un punto después)
const FORMATO_CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function mostrarError(mensaje) {
    errorEmail.textContent = mensaje;
    entradaEmail.setAttribute("aria-invalid", "true");
    entradaEmail.focus();
}

entradaEmail.addEventListener("input", () => {
    errorEmail.textContent = "";
    entradaEmail.removeAttribute("aria-invalid");
});

formCrearCuenta.addEventListener("submit", (evento) => {
    evento.preventDefault();
    const correo = entradaEmail.value.trim();

    if (correo === "") {
        mostrarError("Ingresa tu correo electrónico.");
        return;
    }

    if (!FORMATO_CORREO.test(correo)) {
        mostrarError("Ingresa un correo válido (ej. nombre@correo.com).");
        return;
    }

    window.location.href =
        "../Plataforma/auth/CrearCuentaCliente.html?correo=" + encodeURIComponent(correo);
});

const menuToggle = document.getElementById("MenuToggle");
const navLink = document.getElementById("NavLink");
const menuBoton = document.querySelector(".MenuBoton");

function actualizarMenu() {
    const abierto = menuToggle.checked;
    menuToggle.setAttribute("aria-expanded", String(abierto));
    menuBoton.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
}

function cerrarMenu() {
    menuToggle.checked = false;
    actualizarMenu();
}

menuToggle.addEventListener("change", actualizarMenu);

navLink.querySelectorAll("a").forEach((enlace) => {
    enlace.addEventListener("click", cerrarMenu);
});

document.addEventListener("click", (evento) => {
    if (menuToggle.checked && !evento.target.closest(".NavegarLink, .MenuBoton, .MenuToggle")) {
        cerrarMenu();
    }
});

document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape" && menuToggle.checked) {
        cerrarMenu();
        menuToggle.focus();
    }
});

window.matchMedia("(min-width: 1024px)").addEventListener("change", (evento) => {
    if (evento.matches) cerrarMenu();
});

actualizarMenu();
