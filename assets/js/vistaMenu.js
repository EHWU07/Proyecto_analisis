export function crearVistaMenu(menu, boton, grupos) {
    const nav = menu.querySelector('nav');

    const nombres = {
        'inicio-sesion': 'Acceso y cuentas', 'personas': 'Personas',
        'alerta-seguimiento': 'Seguimiento estudiantil', 'productos': 'Productos',
        'inventario': 'Inventario', 'ventas': 'Ventas', 'tramites': 'Trámites',
        'instalaciones': 'Instalaciones', 'sitio-web': 'Sitio web',
        'comunicados': 'Comunicados', 'comunicacion-encargados': 'Padres y encargados',
        'informacion': 'Información centralizada', 'respaldos': 'Respaldos',
        'auditoria': 'Auditoría', 'consultas': 'Consultas', 'analitica': 'Analítica'
    };
    const titulos = {'Productos y ventas':'Gestión comercial','Servicios institucionales':'Administración'};
    for (const grupo of grupos) {
        const inicio = grupo.rutas.length === 1 && grupo.rutas[0].id === 'inicio';
        const bloque = document.createElement(inicio ? 'div' : 'details');
        bloque.className = inicio ? 'menu-inicio' : 'menu-grupo';
        if (!inicio) {
            const titulo = document.createElement('summary');
            titulo.textContent = titulos[grupo.titulo] || grupo.titulo;
            bloque.append(titulo);
            bloque.addEventListener('toggle', () => {
                if (bloque.open) nav.querySelectorAll('details.menu-grupo').forEach(otro => { if (otro !== bloque) otro.open = false; });
            });
        }
        for (const ruta of grupo.rutas) {
            const enlace = document.createElement('a');
            enlace.href = `#${ruta.id}`;
            enlace.dataset.route = ruta.id;
            enlace.textContent = nombres[ruta.id] || ruta.nombre;
            bloque.append(enlace);
        }
        nav.append(bloque);
    }

    function establecerAbierto(abierto) {
        menu.classList.toggle('is-open', abierto);
        boton.setAttribute('aria-expanded', String(abierto));
        boton.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
    }

    boton.addEventListener('click', () => {
        establecerAbierto(!menu.classList.contains('is-open'));
    });
    menu.addEventListener('click', evento => {
        if (evento.target.closest('[data-route]')) establecerAbierto(false);
    });

    return {
        seleccionar(id) {
            nav.querySelectorAll('[data-route]').forEach(enlace => {
                if (enlace.dataset.route === id) {
                    enlace.setAttribute('aria-current', 'page');
                    const grupo = enlace.closest('details');
                    nav.querySelectorAll('details.menu-grupo').forEach(otro => { otro.open = otro === grupo; });
                }
                else enlace.removeAttribute('aria-current');
            });
            establecerAbierto(false);
        }
    };
}
