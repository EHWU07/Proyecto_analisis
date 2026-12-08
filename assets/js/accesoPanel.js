import { tieneSesionDemo, cerrarSesionDemo } from './sesionDemo.js';

function comprobarAcceso() {
    try {
        if (tieneSesionDemo()) return true;
    } catch (error) {
        console.warn('Almacenamiento de sesión no disponible.', error);
    }
    window.location.replace('login.html');
    return false;
}

function configurarSalida() {
    // El encabezado se carga dinámicamente mediante app.js.
    document.addEventListener('click', (evento) => {
        if (!evento.target.closest('[data-cerrar-sesion]')) return;
        evento.preventDefault();
        cerrarSesionDemo();
        window.location.replace('login.html');
    });
    window.addEventListener('pageshow', comprobarAcceso);
}

if (comprobarAcceso()) {
    configurarSalida();
    import('./app.js');
}
