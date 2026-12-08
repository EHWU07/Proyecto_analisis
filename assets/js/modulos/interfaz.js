import { modulos } from './catalogo.js';
import { estado } from './estadoDemo.js';
import { elemento, boton, campo, tabla, exportarCSV } from './componentes.js';
import { validar, aplicarMovimiento } from './reglasDemo.js';

const modosAlta = new Set(['create','upsert','movement','adjust','sale','backup','group','transfer']);
const modosEdicion = new Set(['edit','upsert','transfer','caseStatus']);

const modosEspeciales = new Set(['login', 'logout', 'password', 'availability']);
const nombresSecciones = {
    'inventario/existencias': 'Existencias', 'inventario/movimientos': 'Movimientos',
    'personas/personas': 'Personas', 'personas/vinculos': 'Información vinculada',
    'productos/productos': 'Catálogo', 'productos/categorias': 'Categorías',
    'ventas/ventas': 'Ventas', 'inicio-sesion/cuentas': 'Cuentas',
    'inicio-sesion/roles': 'Roles', 'alerta-seguimiento/acciones': 'Seguimiento',
    'comunicacion-encargados/mensajes': 'Mensajes', 'analitica/comercial': 'Ventas e inventario'
};
function nombreSeccion(clave) {
    const nombre = nombresSecciones[clave] || clave.split('/').at(-1).replaceAll('-', ' ');
    return nombre[0].toUpperCase() + nombre.slice(1);
}
function agruparOperaciones(acciones) {
    const grupos = new Map();
    for (const accion of acciones) {
        const claves = modosEspeciales.has(accion.mode) ? [`especial:${accion.mode}`] : accion.datasets;
        for (const clave of claves) {
            if (!grupos.has(clave)) grupos.set(clave, { clave, label: modosEspeciales.has(accion.mode) ? accion.label : nombreSeccion(clave), acciones: [] });
            grupos.get(clave).acciones.push(accion);
        }
    }
    return [...grupos.values()];
}
export function iniciarModulo(contenedor) {
    const modulo = contenedor.querySelector('[data-modulo]');
    if (!modulo) return;
    const config = modulos[modulo.dataset.modulo];
    const raiz = modulo.querySelector('[data-interfaz]');
    const acciones = config.actions.filter(
    accion => !['login', 'logout'].includes(accion.mode));
    const grupos = agruparOperaciones(acciones);
    if (modulo.dataset.modulo === 'inventario') grupos.sort((a,b) => Number(b.clave.endsWith('/existencias')) - Number(a.clave.endsWith('/existencias')));
    const descripcion = modulo.querySelector('.view-description');
    if (descripcion) descripcion.textContent = 'Consulte los registros y realice las operaciones desde una misma vista. Datos de demostración.';
    const barra = elemento('div','operaciones');
    const panel = elemento('div','panel-operacion');
    const aviso = elemento('p','aviso'); aviso.setAttribute('role','status'); aviso.setAttribute('aria-live','polite'); aviso.hidden = true;
    raiz.replaceChildren(barra,aviso,panel);
    function mensaje(texto, error = false) { aviso.textContent = texto; aviso.className = `aviso ${error ? 'aviso-error' : 'aviso-ok'}`; aviso.hidden = false; }
    const botones = [];
    function abrir(i) {
        aviso.hidden = true;
        botones.forEach((b,j) => b.setAttribute('aria-pressed',String(i === j)));
        panel.replaceChildren();
        const grupo = grupos[i];
        const a = grupo.acciones[0];
        if (['login','logout','password'].includes(a.mode)) { mostrarSesion(a,panel,mensaje); return; }
        if (a.mode === 'availability') { mostrarDisponibilidad(panel, mensaje); return; }
        mostrarDataset(grupo.acciones,grupo.clave,panel,mensaje);
    }
    if (grupos.length > 3) {
        const selector = campo({label:'Sección',type:'select',options:grupos.map(g=>g.label),required:true},grupos[0].label);
        const select = selector.querySelector('select'); select.remove(0);
        select.addEventListener('change',()=>abrir(select.selectedIndex));
        barra.append(selector);
    } else if (grupos.length > 1) {
        grupos.forEach((grupo,i)=>botones.push(boton(grupo.label,()=>abrir(i),'operacion')));
        barra.append(...botones);
    } else barra.hidden = true;
    abrir(0);
}

function mostrarSesion(a,panel,mensaje) {
    panel.append(elemento('p','prototype-note', 'Demostración de interfaz: no autentica, no controla permisos y no guarda contraseñas. Use datos ficticios.'));
    if (a.mode === 'logout') { panel.append(elemento('p','',estado.tieneSesion()?'Sesión de demostración activa.':'No hay sesión de demostración activa.'),boton('Cerrar sesión simulada',()=>{estado.cerrarSesion();mensaje('Sesión de demostración cerrada.');},'button')); return; }
    const defs = [{label:'Correo',type:'email',required:true},{label:'Contraseña',type:'password',required:true}];
    if (a.mode === 'password') defs.push({label:'Nueva contraseña',type:'password',required:true},{label:'Confirmar contraseña',type:'password',required:true});
    const form = elemento('form','form-grid'); defs.forEach(d=>form.append(campo(d))); const submit = elemento('button','button',a.mode==='login'?'Ingresar (demo)':'Actualizar (demo)'); submit.type='submit'; form.append(submit); panel.append(form);
    form.addEventListener('submit',e=>{ e.preventDefault(); const v=Object.fromEntries(new FormData(form)); if(a.mode==='password' && v['Nueva contraseña']!==v['Confirmar contraseña']) {mensaje('Las contraseñas no coinciden.',true);return;} if(a.mode==='login') estado.iniciarSesion(); form.reset(); mensaje(a.mode==='login'?'Acceso visual simulado correctamente.':'Cambio de contraseña simulado; no se guardó ninguna contraseña.'); });
}

function mostrarDataset(operaciones,clave,panel,mensaje) {
    const tiene = modo => operaciones.some(a => a.mode === modo);
    const reportable = tiene('report') || tiene('compare');
    let mostrarResumen = clave.startsWith('analitica/');
    const { fields } = estado.obtener(clave);
    const seccion = elemento('section','dataset');
    const toolbar = elemento('div','toolbar'); toolbar.append(elemento('h3','',nombreSeccion(clave)));
    const formHost = elemento('div','form-host'); const tablaHost = elemento('div');
    const busqueda = campo({label:'Buscar o filtrar',type:'search',required:false}); const search = busqueda.querySelector('input'); search.placeholder='Escriba para filtrar…'; toolbar.append(busqueda);
    const filtroFecha = reportable && fields.some(f=>['date','month'].includes(f.type));
    let filtroEspecial;
    if (tiene('low') || tiene('pending')) {
        const filtro = elemento('label','campo filtro-simple'); filtroEspecial = elemento('input'); filtroEspecial.type='checkbox';
        filtro.append(filtroEspecial,elemento('span','',tiene('low')?'Solo bajo stock':'Solo casos pendientes')); toolbar.append(filtro);
        filtroEspecial.addEventListener('change',render);
    }
    let desde,hasta;
    if (filtroFecha) { const tipo = fields.find(f=>['date','month'].includes(f.type)).type; const d=campo({label:'Desde',type:tipo}); const h=campo({label:'Hasta',type:tipo}); desde=d.querySelector('input'); hasta=h.querySelector('input'); toolbar.append(d,h); }
    seccion.append(toolbar,formHost,tablaHost);panel.append(seccion);
    function filasFiltradas() {
        let filas = estado.obtener(clave).rows;
        if (tiene('low') && filtroEspecial.checked) filas=filas.filter(f=>Number(f.Cantidad)<Number(f.Mínimo));
        if (tiene('pending') && filtroEspecial.checked) filas=filas.filter(f=>f.Estado!=='Cerrado');
        const texto=search.value.toLocaleLowerCase().trim();
        filas=filas.filter(f=>fields.some(c=>String(f[c.label]??'').toLocaleLowerCase().includes(texto)));
        if (desde) { const k=fields.find(f=>['date','month'].includes(f.type)).label; filas=filas.filter(f=>(!desde.value||f[k]>=desde.value)&&(!hasta.value||f[k]<=hasta.value)); }
        return filas;
    }
    function ver(fila) { formHost.replaceChildren(elemento('h3','','Detalle del registro')); const dl=elemento('dl','ficha'); for(const f of fields) dl.append(elemento('dt','',f.label),elemento('dd','',fila[f.label]||'—'));formHost.append(dl,boton('Cerrar detalle',()=>formHost.replaceChildren())); }
    function cambiarCopia(fila, estadoNuevo) { if (!window.confirm(`¿Simular ${estadoNuevo.toLowerCase()} de esta copia?`)) return; estado.guardar(clave,{Estado:estadoNuevo},fila.id);render();mensaje('Operación de respaldo simulada. No se modificaron archivos.'); }
    function render() {
        if(desde && desde.value && hasta.value && desde.value>hasta.value){tablaHost.replaceChildren(elemento('p','aviso aviso-error','El inicio no puede ser posterior al fin.'));return;}
        const filas=filasFiltradas(); const acciones=[{label:'Ver',run:ver}];
        for (const a of operaciones.filter(a=>modosEdicion.has(a.mode))) {
            const label = a.mode==='transfer'?'Trasladar':a.mode==='caseStatus'?'Cerrar / reabrir':({'HU-AS-02':'Asignar responsable','HU-ADMIN-04':'Cambiar estado','HU-CV-04':'Configurar mínimo'}[a.id] || 'Editar');
            if(!acciones.some(op=>op.label===label)) acciones.push({label,run:f=>formulario(a,f)});
        }
        if(tiene('backup')||tiene('manage')) acciones.push({label:'Restaurar',run:f=>cambiarCopia(f,'Restaurado')},{label:'Verificar',run:f=>cambiarCopia(f,'Verificado')});
        if(tiene('manage')) acciones.push({label:'Eliminar',run:f=>{if(window.confirm('¿Eliminar esta copia ficticia?')){estado.eliminar(clave,f.id);formHost.replaceChildren();render();mensaje('Copia ficticia eliminada.');}}});
        const resumen=elemento('div','resumen'); resumen.append(elemento('span','',`${filas.length} registro(s) de demostración`));
        if(reportable) {
            if(!clave.startsWith('analitica/')) resumen.append(boton(mostrarResumen?'Ocultar resumen':'Ver resumen',()=>{mostrarResumen=!mostrarResumen;render();}));
            resumen.append(boton('Exportar CSV',()=>exportarCSV(fields,filas)));
        }
        tablaHost.replaceChildren(resumen);
        if(reportable && mostrarResumen && filas.length) mostrarIndicadores(clave, fields, filas, tablaHost);
        tablaHost.append(tabla(fields,filas,acciones));
    }
    function formulario(a,fila) {
        formHost.replaceChildren(elemento('h3','',fila?'Modificar registro':'Nuevo registro'));
        let defs=fields.filter(f=>!(a.mode==='sale'&&f.label==='Total'));
        if(a.mode==='caseStatus') defs=defs.filter(f=>['Estado','Justificación'].includes(f.label)).map(f=>({...f,required:true}));
        if(a.mode==='transfer'&&fila) defs=defs.filter(f=>f.label==='Sección');
        if(a.id==='HU-AS-02'&&fila) defs=defs.filter(f=>f.label==='Responsable');
        if(a.id==='HU-ADMIN-04'&&fila) defs=defs.filter(f=>f.label==='Estado');
        if(a.id==='HU-CV-04'&&fila) defs=defs.filter(f=>f.label==='Mínimo');
        if(a.mode==='adjust'||a.mode==='movement') defs=defs.filter(f=>f.label!=='Tipo'||a.mode==='movement').map(f=>f.label==='Tipo'?{...f,options:['Entrada','Salida']}:f);
        const form=elemento('form','form-grid'); defs.forEach(f=>form.append(campo(f,fila?.[f.label]??'')));
        const acciones=elemento('div','form-actions'); const guardar=elemento('button','button','Guardar simulación'); guardar.type='submit'; acciones.append(guardar,boton('Cancelar',()=>formHost.replaceChildren()));form.append(acciones);formHost.append(form);
        form.addEventListener('submit',e=>{e.preventDefault();const valores={...(fila||{}),...Object.fromEntries(new FormData(form))};delete valores.id;
            if(a.mode==='adjust') valores.Tipo='Ajuste';
            if(a.mode==='transfer'&&fila) valores['Sección anterior']=fila.Sección;
            if(a.mode==='sale') valores.Total=String(Number(valores.Cantidad)*Number(valores['Precio unitario']));
            const error=validar(clave,valores,fila?.id,estado);if(error){mensaje(error,true);return;}
            if(a.mode==='movement'||a.mode==='adjust'){const err=aplicarMovimiento(valores,estado);if(err){mensaje(err,true);return;}}
            if(a.mode==='sale'&&valores.Estado==='Registrada'){const err=aplicarMovimiento({Producto:valores.Producto,Unidades:valores.Cantidad,Tipo:'Salida'},estado);if(err){mensaje(err,true);return;}}
            if(a.mode==='group'&&!window.confirm(`¿Simular aviso al grupo ${valores['Estudiante o grupo']}? No se enviarán mensajes.`))return;
            estado.guardar(clave,valores,fila?.id);formHost.replaceChildren();render();mensaje('Registro actualizado en la demostración. Los cambios se reinician al recargar.');
        });
    }
    const etiquetasAlta = { backup:'Crear respaldo', movement:'Registrar movimiento', adjust:'Ajustar existencias', sale:'Registrar venta', group:'Redactar aviso', transfer:'Asignar estudiante' };
    const altas = operaciones.filter((a,i,lista)=>modosAlta.has(a.mode) && !(clave==='asistencia/marcas' && lista.slice(0,i).some(otra=>otra.mode===a.mode))); 
    for (const [i,a] of altas.entries()) {
        const label = etiquetasAlta[a.mode] || (clave==='asistencia/marcas'?'Registrar asistencia':altas.length>1?a.label:'Nuevo registro');
        toolbar.append(boton(label,()=>formulario(a),i===0?'button':'button button-secondary'));
    }
    search.addEventListener('input',render);if(desde){desde.addEventListener('change',render);hasta.addEventListener('change',render);}render();
}


function mostrarIndicadores(clave, fields, filas, host) {
    const cards = elemento('div','indicadores');
    const agregar = (nombre, valor) => { const card=elemento('div','indicador'); card.append(elemento('span','',nombre),elemento('strong','',valor));cards.append(card); };
    if (clave === 'analitica/indicadores') {
        // No se suman indicadores de unidades distintas: se muestran por área y período.
        for (const area of ['Asistencia','Ventas','Inventario','Seguimiento']) {
            const registros=filas.filter(f=>f.Área===area);
            if(!registros.length) agregar(area,'Sin datos');
            for(const f of registros) agregar(`${f.Área} · ${f.Indicador} · ${f.Período}`,f.Valor);
        }
    } else {
        const sum = label => filas.reduce((t,r)=>t+Number(r[label]||0),0);
        const nums=fields.filter(f=>f.type==='number' && f.label!=='Precio unitario');
        for(const f of nums) agregar(`Total · ${f.label}`,sum(f.label).toLocaleString('es-CR'));
        if(clave==='analitica/asistencia') { const total=sum('Asistencias')+sum('Faltas')+sum('Tardías'); for(const label of ['Asistencias','Faltas','Tardías']) agregar(`% ${label}`,total?(100*sum(label)/total).toFixed(1)+'%':'Sin datos'); }
    }
    if(cards.childElementCount) host.append(cards);
}

function mostrarDisponibilidad(panel, mensaje) {
    const seccion=elemento('section','dataset'); const form=elemento('form','form-grid');
    const defs=[{label:'Fecha',type:'date',required:true},{label:'Inicio',type:'time',required:true},{label:'Fin',type:'time',required:true}];
    defs.forEach(d=>form.append(campo(d)));const submit=elemento('button','button','Consultar disponibilidad');submit.type='submit';form.append(submit);
    const resultado=elemento('div');seccion.append(form,resultado);panel.append(seccion);
    form.addEventListener('submit',e=>{e.preventDefault();const v=Object.fromEntries(new FormData(form));if(v.Inicio>=v.Fin){mensaje('La hora final debe ser posterior a la inicial.',true);resultado.replaceChildren();return;}
        const espacios=estado.obtener('instalaciones/espacios').rows.filter(f=>f.Estado==='Disponible');const reservas=estado.obtener('instalaciones/reservas').rows;
        const filas=espacios.map(f=>({Espacio:f.Nombre,Capacidad:f.Capacidad,Disponibilidad:reservas.some(r=>r.Estado!=='Cancelada'&&r.Espacio===f.Nombre&&r.Fecha===v.Fecha&&r.Inicio<v.Fin&&v.Inicio<r.Fin)?'Ocupado':'Disponible'}));
        resultado.replaceChildren(tabla([{label:'Espacio'},{label:'Capacidad'},{label:'Disponibilidad'}],filas));mensaje('Disponibilidad calculada con las reservas ficticias de esta sesión.');
    });
}
