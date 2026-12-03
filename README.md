# Liceo Magallanes — prototipo frontend

Sistema integral de gestión académica y administrativa. Escenario 2, avance exclusivamente frontend. Basado en la versión azul de Persona 1 y el Excel `AN02 Historias de UsuarioV02(3)(1).xlsx` contenido en el ZIP del 25-11-2026.

## Ejecutar
1. Descomprimir y abrir esta carpeta en Visual Studio Code.
2. Instalar Live Server (si no está instalado).
3. Abrir el `index.html` de la raíz con **Open with Live Server**. No abrir las vistas parciales directamente.
4. Navegar por el menú y elegir una operación de cada módulo.

No requiere npm, PHP, MongoDB ni bibliotecas externas. Las modificaciones se guardan exclusivamente en memoria durante la sesión de la página; recargar restaura los datos ficticios. No ingresar datos reales ni contraseñas reales. El acceso, los mensajes, los respaldos y los permisos son demostraciones visuales, no servicios reales.

## Organización
- `index.html`, `views/layout/`, `assets/css/layout.css`: estructura de Persona 1.
- `views/modules/`: vistas parciales con nombres descriptivos; `assets/js/rutas.js` centraliza las rutas actualizadas.
- `assets/css/componentes.css`: tarjetas, botones, formularios, tablas, filtros y mensajes (Persona 2).
- `assets/js/modulos/catalogo.js`: configuración declarativa de las 75 opciones, historias y criterios del Excel, y datos ficticios (Personas 2 y 3).
- `assets/js/modulos/componentes.js`: funciones de presentación y exportación CSV.
- `assets/js/modulos/interfaz.js`: coordinación de eventos, selección de operaciones, formularios y consultas.
- `assets/js/modulos/estadoDemo.js`: estado temporal y auditoría simulada.
- `assets/js/modulos/reglasDemo.js`: validaciones de interfaz para duplicados, existencias y horarios.
- `assets/css/responsive.css`: adaptación de diseño (Persona 4).
- `docs/trazabilidad.md` y `docs/pruebas.md`: relación con HU, verificación y límites.

## Clean Code y SOLID
Se separan responsabilidades de navegación, configuración, estado, presentación y validación. Se reutilizan componentes y se centraliza la configuración de rutas. Es posible extender el catálogo sin duplicar la navegación; nuevas reglas especializadas pueden requerir cambios de lógica. No se presenta como MVC backend completo ni como cumplimiento integral de los cinco principios SOLID.

## Alcance
Las 75 historias tienen una opción visual identificable y los criterios se pueden desplegar. Se implementan interacciones representativas y algunas reglas locales, no todos los criterios de aceptación. Algunos módulos comparten datos de demostración (ventas/inventario, sitio/comunicados, consultas/auditoría). Los indicadores analíticos son ejemplos independientes y no se recalculan automáticamente a partir de todos los demás módulos. Los textos repetidos del Excel se conservaron en la trazabilidad en lugar de corregir requisitos sin autorización.
