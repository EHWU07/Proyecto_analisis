// Componentes reutilizables. Los datos ingresados se insertan como texto, nunca como HTML.
export function elemento(tag, clase, texto) {
    const nodo = document.createElement(tag);
    if (clase) nodo.className = clase;
    if (texto !== undefined) nodo.textContent = texto;
    return nodo;
}
export function boton(texto, accion, clase = 'button button-secondary') {
    const nodo = elemento('button', clase, texto);
    nodo.type = 'button';
    nodo.addEventListener('click', accion);
    return nodo;
}
export function campo(def, valor = '') {
    const etiqueta = elemento('label', 'campo');
    etiqueta.append(elemento('span', '', def.label + (def.required ? ' *' : '')));
    const input = elemento(def.type === 'select' ? 'select' : def.type === 'textarea' ? 'textarea' : 'input');
    if (def.type === 'select') {
        const vacio = elemento('option', '', 'Seleccione…'); vacio.value = ''; input.append(vacio);
        for (const opcion of def.options) { const item = elemento('option', '', opcion); item.value = opcion; input.append(item); }
    } else if (def.type !== 'textarea') input.type = def.type;
    input.name = def.label; input.required = !!def.required; input.value = valor ?? '';
    if (def.type === 'number') { input.min = '0'; input.step = 'any'; }
    if (def.type === 'password') input.autocomplete = 'new-password';
    etiqueta.append(input);
    return etiqueta;
}
export function tabla(fields, filas, acciones = []) {
    const contenedor = elemento('div', 'table-scroll');
    const table = elemento('table', 'data-table');
    const caption = elemento('caption', 'sr-only', 'Registros de demostración'); table.append(caption);
    const head = table.createTHead().insertRow();
    for (const texto of [...fields.map(f => f.label), ...(acciones.length ? ['Acciones'] : [])]) {
        const th = elemento('th', '', texto); th.scope = 'col'; head.append(th);
    }
    const body = table.createTBody();
    if (!filas.length) { const celda = body.insertRow().insertCell(); celda.colSpan = head.cells.length; celda.textContent = 'Sin datos disponibles.'; }
    for (const fila of filas) {
        const tr = body.insertRow();
        for (const f of fields) tr.insertCell().textContent = fila[f.label] || '—';
        if (acciones.length) {
            const celda = tr.insertCell(); const grupo = elemento('div', 'acciones-fila');
            if (acciones.length > 2) {
                const selector = elemento('select','acciones-selector');
                selector.setAttribute('aria-label','Acciones del registro');
                const inicial = elemento('option','','Acciones…'); inicial.value=''; selector.append(inicial);
                acciones.forEach((a,i)=>{const opcion=elemento('option','',a.label); opcion.value=String(i); selector.append(opcion);});
                selector.addEventListener('change',()=>{const i=selector.value; selector.value=''; if(i!=='') acciones[Number(i)].run(fila);});
                grupo.append(selector);
            } else for (const a of acciones) grupo.append(boton(a.label, () => a.run(fila), 'button button-small button-secondary'));
            celda.append(grupo);
        }
    }
    contenedor.append(table); return contenedor;
}
export function exportarCSV(fields, filas) {
    const csvCell = val => '"' + String(val ?? '').replace(/^[=+\-@\t\r]/, "'$&").replaceAll('"', '""') + '"';
    const csv = [fields.map(f => csvCell(f.label)), ...filas.map(fila => fields.map(f => csvCell(fila[f.label])))].map(row => row.join(',')).join('\r\n');
    const url = URL.createObjectURL(new Blob(['\ufeff', csv], { type: 'text/csv;charset=utf-8' }));
    const a = elemento('a'); a.href = url; a.download = 'reporte-demostracion.csv'; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
}
