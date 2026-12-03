import { datosIniciales } from './catalogo.js';

// No hay persistencia ni datos personales reales. Recargar reinicia la demostración.
const datos = structuredClone(datosIniciales);
let secuencia = 0;
let sesion = false;
function auditar(clave, accion, antes, despues) {
    if (clave === 'auditoria/eventos') return;
    const resumir = valor => valor ? Object.entries(valor).filter(([k])=>k!=='id').map(([k,v])=>`${k}: ${v}`).join(' · ') : '—';
    datos['auditoria/eventos'].rows.push({ id:`evento-${++secuencia}`, Fecha:new Date().toISOString().slice(0,10), Usuario:'Usuario de demostración', Módulo:clave.split('/')[0], Acción:accion, Antes:resumir(antes), Después:resumir(despues) });
}
export const estado = {
    obtener(clave) { return datos[clave]; },
    guardar(clave, valores, id) {
        const filas = datos[clave].rows;
        const existente = filas.find(fila => fila.id === id);
        const antes = existente ? {...existente} : null;
        if (existente) Object.assign(existente, valores);
        else filas.push({ ...valores, id: `nuevo-${++secuencia}` });
        auditar(clave, existente ? 'Actualización' : 'Registro', antes, valores);
    },
    eliminar(clave, id) {
        const antes = datos[clave].rows.find(fila=>fila.id===id);
        datos[clave].rows = datos[clave].rows.filter(fila => fila.id !== id);
        if (antes) auditar(clave,'Eliminación',antes,null);
    },
    iniciarSesion() { sesion = true; },
    cerrarSesion() { sesion = false; },
    tieneSesion() { return sesion; }
};
