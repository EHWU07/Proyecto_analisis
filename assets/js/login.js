import { iniciarSesionDemo, tieneSesionDemo } from './sesionDemo.js';

const CREDENCIALES_DEMO = { correo: 'demo@example.com', contrasena: 'Demo2026' };
const form = document.getElementById('login-form');
const correo = document.getElementById('correo');
const contrasena = document.getElementById('contrasena');
const error = document.getElementById('login-error');
const mostrar = document.getElementById('mostrar-contrasena');

function abrirPanel() {
    window.location.replace('index.html#inicio');
}

function mostrarError(mensaje) {
    error.textContent = mensaje;
    error.hidden = false;
}

function validarCredencialesDemo() {
    return correo.value.trim().toLowerCase() === CREDENCIALES_DEMO.correo
        && contrasena.value === CREDENCIALES_DEMO.contrasena;
}

function ingresar(evento) {
    evento.preventDefault();
    if (!validarCredencialesDemo()) {
        mostrarError('Utilice el correo y la contraseña de demostración indicados.');
        return;
    }
    try {
        iniciarSesionDemo();
        form.reset();
        abrirPanel();
    } catch {
        mostrarError('El navegador no permite guardar la sesión de demostración.');
    }
}

mostrar.addEventListener('click', () => {
    const visible = contrasena.type === 'password';
    contrasena.type = visible ? 'text' : 'password';
    mostrar.textContent = visible ? 'Ocultar' : 'Mostrar';
    mostrar.setAttribute('aria-pressed', String(visible));
});
form.addEventListener('input', () => { error.hidden = true; });
form.addEventListener('submit', ingresar);
window.addEventListener('pageshow', () => {
    try {
        if (tieneSesionDemo()) abrirPanel();
    } catch {
        mostrarError('Habilite el almacenamiento de sesión en el navegador.');
    }
});
