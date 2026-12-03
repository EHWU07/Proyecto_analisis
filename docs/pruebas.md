# Revisión del frontend (Persona 4)

## Verificado durante la preparación
- Sintaxis de todos los archivos JavaScript: correcta (Node, modo módulo).
- Chromium: panel inicial, navegación a 19 módulos y selección de las 75 operaciones, sin excepciones JavaScript detectadas.
- Personas: alta, búsqueda y modificación de un registro ficticio.
- Inventario: filtrado de productos por existencias bajo el mínimo.
- Vista de 390 × 844: menú móvil, cierre del menú al seleccionar una ruta y ausencia de desbordamiento horizontal del documento en la pantalla comprobada. Las tablas disponen de desplazamiento interno.
- Vista de 1440 × 900: inspección visual de respaldos.

Limitación: el entorno bloqueó la navegación HTTP a localhost y a un origen de prueba. La prueba de Chromium usó el mismo contenido HTML, CSS y JS, ensamblado temporalmente y con fetch simulado. No se verificó Live Server real ni todos los escenarios de aceptación. No se certifica el cumplimiento de las 75 HU.

## Pruebas manuales recomendadas en VS Code / Live Server
| Prueba | Resultado esperado |
|---|---|
| Abrir index.html de raíz | Panel principal, menú, encabezado y pie |
| Recorrer los 19 módulos | Cada ruta carga su pantalla; se conserva el layout |
| Elegir operaciones y abrir detalles HU | Se muestran historia y criterios del Excel |
| Personas: nuevo registro con campos vacíos | El navegador exige los campos obligatorios |
| Personas: repetir identificación | Se informa duplicidad |
| Personas: guardar y editar | Tabla actualizada dentro de la sesión |
| Inventario: registrar salida superior al stock | Mensaje de error; no cambia stock |
| Ventas: registrar una venta válida de Cuaderno | Total calculado y stock reducido |
| Instalaciones: consultar Aula 01 el 2026-12-01 de 09:30 a 10:30 | Ocupado |
| Instalaciones: consultar Aula 01 el mismo día de 10:00 a 11:00 | Disponible |
| Grupos y horarios: solapar un horario de docente o grupo | Mensaje de conflicto |
| Analítica: rango desde posterior a hasta | Mensaje de error |
| Respaldos: restaurar o verificar | Confirmación y estado de copia ficticia actualizado |
| Exportar un reporte | Descarga CSV con resultados filtrados |
| Recargar navegador | Se restablecen datos iniciales |
| Probar 360, 390, 768, 1024 y 1440 px | Revisar legibilidad, menú y scroll de tablas |

## Pendiente para fases futuras
Autenticación/autorización real, API PHP, MongoDB, validaciones del servidor, persistencia, envíos y sincronización reales, respaldos programados, integración de datos analíticos y verificación exhaustiva de escenarios.
