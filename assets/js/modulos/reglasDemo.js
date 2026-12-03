// Validaciones de interfaz; no reemplazan validaciones del servidor.
export function validar(clave, valores, id, estado) {
    const filas = estado.obtener(clave).rows.filter(f => f.id !== id);
    if (Object.values(valores).some(v => typeof v === 'string' && v.trim() !== v)) return 'Quite los espacios al inicio o al final.';
    if (valores.Inicio && valores.Fin && valores.Inicio >= valores.Fin) return 'La hora final debe ser posterior a la inicial.';
    const coincide = campos => filas.some(f => campos.every(c => f[c]?.toLowerCase() === valores[c]?.toLowerCase()));
    if (clave.endsWith('/reservas') && valores.Estado !== 'Cancelada' && filas.some(f => f.Estado !== 'Cancelada' && f.Espacio === valores.Espacio && f.Fecha === valores.Fecha && f.Inicio < valores.Fin && valores.Inicio < f.Fin)) return 'El espacio ya tiene una reserva en ese horario.';
    if (clave.endsWith('/horarios') && filas.some(f => f.Día === valores.Día && f.Período === valores.Período && (f.Grupo === valores.Grupo || f.Docente === valores.Docente) && f.Inicio < valores.Fin && valores.Inicio < f.Fin)) return 'Existe un conflicto de horario de grupo o docente.';
    const unicos = {'personas/personas':['Identificación'],'productos/productos':['Código'],'inicio-sesion/cuentas':['Usuario'],'grupos-horarios/estructura':['Tipo','Nombre','Nivel','Período'],'grupos-horarios/asignaciones':['Materia','Grupo','Período'],'grupos-horarios/estudiantes':['Estudiante','Período'],'alerta-seguimiento/casos':['Código'],'ventas/ventas':['Comprobante']};
    if (unicos[clave] && coincide(unicos[clave])) return 'Ya existe un registro con esa identificación o combinación.';
    return '';
}
export function aplicarMovimiento(valores, estado) {
    const clave = 'inventario/existencias';
    const producto = estado.obtener(clave).rows.find(f => f.Producto.toLowerCase() === valores.Producto.toLowerCase());
    if (!producto) return 'Seleccione un producto existente (por ejemplo, Cuaderno o Lápiz).';
    const unidades = Number(valores.Unidades);
    const cantidad = valores.Tipo === 'Ajuste' ? unidades : Number(producto.Cantidad) + (valores.Tipo === 'Salida' ? -unidades : unidades);
    if (!Number.isInteger(unidades) || cantidad < 0 || (valores.Tipo !== 'Ajuste' && unidades <= 0)) return 'Cantidad inválida o existencias insuficientes.';
    estado.guardar(clave, { Cantidad: String(cantidad) }, producto.id); return '';
}
