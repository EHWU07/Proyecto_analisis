// Estado exclusivamente visual, no es un mecanismo de seguridad.
const CLAVE_SESION = 'liceo-magallanes-sesion-demo';

export function iniciarSesionDemo() {
    sessionStorage.setItem(CLAVE_SESION, 'activa');
}

export function tieneSesionDemo() {
    return sessionStorage.getItem(CLAVE_SESION) === 'activa';
}

export function cerrarSesionDemo() {
    sessionStorage.removeItem(CLAVE_SESION);
}
