// Configuración de interfaces basada en AN02. Datos de ejemplo, no reales.
export const modulos = {
  "inicio-sesion": {
    "title": "Acceso y cuentas",
    "actions": [
      {
        "label": "Iniciar sesión",
        "mode": "login",
        "datasets": [
          "inicio-sesion/cuentas"
        ],
        "id": "HU-MIS-01",
        "historia": "Como usuario del sistema, quiero iniciar sesión con mis credenciales, para acceder a las funciones del sistema.",
        "criterios": [
          {
            "escenario": "1",
            "criterio": "Inicio de sesión exitoso",
            "contexto": "En caso de que el usuario ingrese sus credenciales válidas",
            "evento": "Cuando se presiona el boton de registrar, o crear .",
            "resultado": "El sistema valida los datos, registrados por el usuario y muestra un mensaje de confirmacion"
          },
          {
            "escenario": "2",
            "criterio": "Credenciales inválidas",
            "contexto": "En caso de que el usuario ingrese un correo o contraseña incorrectos",
            "evento": "cuando presiona el botón \"Iniciar sesión\"",
            "resultado": "el sistema muestra un mensaje de error \"Credenciales inválidas\" y no permite el acceso"
          },
          {
            "escenario": "3",
            "criterio": "Validación de campos obligatorios",
            "contexto": "En caso de que el usuario deje campos vacíos en el formulario de login",
            "evento": "cuando presiona el botón \"Iniciar sesión\"",
            "resultado": "el sistema indica visualmente los campos requeridos"
          }
        ]
      },
      {
        "label": "Cerrar sesión",
        "mode": "logout",
        "datasets": [
          "inicio-sesion/cuentas"
        ],
        "id": "HU-MIS-02",
        "historia": "Como usuario autenticado, quiero cerrar sesión en el sistema, para proteger mi cuenta.",
        "criterios": [
          {
            "escenario": "1",
            "criterio": "Cierre de sesión exitoso",
            "contexto": "En caso de que el usuario tenga una sesión activa en el sistema",
            "evento": "cuando hace clic en la opción \"Cerrar sesión\"",
            "resultado": "el sistema destruye la sesión activa y redirecciona a la pantalla de login"
          },
          {
            "escenario": "2",
            "criterio": "Confirmación de salida",
            "contexto": "En caso de que el usuario presione cerrar sesión",
            "evento": "cuando se despliega el mensaje de confirmación y hace clic en \"Aceptar\"",
            "resultado": "el sistema finaliza la sesión y muestra el mensaje de sesión cerrada correctamente"
          }
        ]
      },
      {
        "label": "Registrar usuarios o roles",
        "mode": "create",
        "datasets": [
          "inicio-sesion/cuentas",
          "inicio-sesion/roles"
        ],
        "id": "HU-MIS-03",
        "historia": "Como usuario quiero realizar el registro de usuarios o roles, para almacenar la información",
        "criterios": [
          {
            "escenario": "1",
            "criterio": "Registro exitoso de usuario",
            "contexto": "En caso de que el usuario ingrese todos los datos obligatorios con un correo no registrado",
            "evento": "cuando presiona el botón \"Registrar\"",
            "resultado": "el sistema guarda el nuevo usuario y muestra un mensaje de confirmación"
          },
          {
            "escenario": "2",
            "criterio": "Validación de correo duplicado",
            "contexto": "En caso de que el usuario intente registrarse con un correo existente",
            "evento": "cuando presiona el botón \"Registrar\"",
            "resultado": "el sistema muestra un mensaje indicando que el correo ya se encuentra registrado"
          },
          {
            "escenario": "3",
            "criterio": "Validación y confirmación de contraseñas",
            "contexto": "En caso de que la contraseña y su confirmación no coincidan",
            "evento": "cuando presiona el botón \"Registrar\"",
            "resultado": "el sistema muestra un mensaje de error indicando la falta de coincidencia"
          }
        ]
      },
      {
        "label": "Asignar roles y permisos",
        "mode": "edit",
        "datasets": [
          "inicio-sesion/cuentas",
          "inicio-sesion/roles"
        ],
        "id": "HU-MIS-04",
        "historia": "Como administrador, quiero asignar roles y permisos a las cuentas de usuario",
        "criterios": [
          {
            "escenario": "1",
            "criterio": "Asignación correcta de rol",
            "contexto": "En caso de que el administrador seleccione un usuario registrado y le asigne un rol específico",
            "evento": "cuando presiona el botón \"Guardar permisos\"",
            "resultado": "el sistema actualiza los privilegios del usuario y aplica las restricciones correspondientes"
          },
          {
            "escenario": "2",
            "criterio": "Edición de permisos por rol",
            "contexto": "En caso de que se modifiquen los módulos accesibles para un rol existente",
            "evento": "cuando se confirman los cambios de configuración",
            "resultado": "el sistema actualiza la matriz de acceso para todos los usuarios"
          },
          {
            "escenario": "3",
            "criterio": "Restricción de acceso sin permisos",
            "contexto": "En caso de que un usuario intente ingresar a una URL o módulo no permitido para su rol",
            "evento": "cuando navega hacia la sección restringida",
            "resultado": "el sistema bloquea el acceso y muestra una pantalla de \"Acceso Denegado\""
          }
        ]
      },
      {
        "label": "Actualizar cuenta y contraseña",
        "mode": "password",
        "datasets": [
          "inicio-sesion/cuentas"
        ],
        "id": "HU-MIS-05",
        "historia": "Como usuario registrado o administrador, quiero actualizar los datos de la cuenta y cambiar la contraseña",
        "criterios": [
          {
            "escenario": "1",
            "criterio": "Actualización exitosa de contraseña",
            "contexto": "En caso de que el usuario ingrese datos válidos y cree nueva contraseña.",
            "evento": "cuando presiona el botón \"Actualizar\" o \"Guardar cambios\"",
            "resultado": "el sistema valida la información y actualiza la base de datos"
          },
          {
            "escenario": "2",
            "criterio": "Error al confirmar la contraseña",
            "contexto": "En caso de que la nueva contraseña ingresada no coincida con la contraseña inicial",
            "evento": "cuando presiona el botón \"Actualizar\"",
            "resultado": "el sistema cancela la operación y muestra un mensaje sobre que las contraseñas no coinciden"
          },
          {
            "escenario": "3",
            "criterio": "Validación de seguridad",
            "contexto": "En caso de que la nueva contraseña no cumpla con los campos requeridos",
            "evento": "cuando presiona el botón \"Guardar cambios\"",
            "resultado": "el sistema detiene la actualización y solicita un cambio hasta cumplir los requisitos de seguridad"
          }
        ]
      }
    ]
  },
  "personas": {
    "title": "Personas institucionales",
    "actions": [
      {
        "label": "Registrar persona",
        "mode": "create",
        "datasets": [
          "personas/personas"
        ],
        "id": "HU-ADMIN-01",
        "historia": "Como administrador de datos, quiero registrar estudiantes, profesores y personal administrativo.",
        "criterios": [
          {
            "escenario": "1",
            "criterio": "Registro exitoso de persona",
            "contexto": "En caso de que el admiinistrador ingrese todos los datos personales, académicos y administrativos obligatorios con una identificación no registrada",
            "evento": "cuando presiona el botón \"Guardar\" o \"Registrar\"",
            "resultado": "el sistema almacena la información de la persona y muestra un mensaje de confirmación"
          },
          {
            "escenario": "2",
            "criterio": "Detección de registro duplicado",
            "contexto": "En caso de que el admiinistrador intente registrar una persona cuya identificación o correo institucional ya existe en la base de datos",
            "evento": "cuando presiona el botón \"Guardar\"",
            "resultado": "el sistema bloquea el registro y muestra un mensaje indicando que la persona ya se encuentra registrada"
          },
          {
            "escenario": "3",
            "criterio": "Validación de tipo de persona",
            "contexto": "En caso de que el admiinistrador no seleccione el rol",
            "evento": "cuando intenta procesar el formulario",
            "resultado": "el sistema resalta el campo obligatorio y detiene el proceso de guardado"
          }
        ]
      },
      {
        "label": "Consultar personas",
        "mode": "list",
        "datasets": [
          "personas/personas"
        ],
        "id": "HU-ADMIN-02",
        "historia": "Como administrador o usuario autorizado, quiero consultar la información de estudiantes, profesores y personal administrativo",
        "criterios": [
          {
            "escenario": "1",
            "criterio": "Búsqueda con resultados exitosos",
            "contexto": "En caso de que el usuario ingrese un criterio válido",
            "evento": "cuando presiona el botón \"Buscar\"",
            "resultado": "el sistema despliega el perfil de la persona con sus datos personales"
          },
          {
            "escenario": "2",
            "criterio": "Búsqueda sin coincidencias",
            "contexto": "En caso de que se consulte un número de identificación o nombre no registrado",
            "evento": "cuando presiona el botón \"Buscar\"",
            "resultado": "el sistema muestra el mensaje \"No se encontraron registros asociados a la búsqueda\""
          }
        ]
      },
      {
        "label": "Modificar información",
        "mode": "edit",
        "datasets": [
          "personas/personas"
        ],
        "id": "HU-ADMIN-03",
        "historia": "Como administrador de datos, quiero modificar la información de personas registradas",
        "criterios": [
          {
            "escenario": "1",
            "criterio": "Actualización correcta de datos",
            "contexto": "En caso de que el admiinistrador edite campos modificables de una persona existente con información válida",
            "evento": "cuando presiona el botón \"Actualizar\" o \"Guardar cambios\"",
            "resultado": "el sistema guarda la información modificada y refresca el expediente unificado de la persona"
          },
          {
            "escenario": "2",
            "criterio": "Cancelación de la edición",
            "contexto": "En caso de que el admiinistrador modifique datos en el formulario pero decida no aplicar los cambios",
            "evento": "cuando presiona el botón \"Cancelar\"",
            "resultado": "el sistema descarta las modificaciones y mantiene los datos originales sin cambios"
          }
        ]
      },
      {
        "label": "Cambiar estado",
        "mode": "edit",
        "datasets": [
          "personas/personas"
        ],
        "id": "HU-ADMIN-04",
        "historia": "Como administrador de datos, quiero cambiar el estado de estudiantes",
        "criterios": [
          {
            "escenario": "1",
            "criterio": "Inactivación exitosa de una persona",
            "contexto": "En caso de que un estudiante  finalice sus funciones en la institución",
            "evento": "cuando el administrador selecciona el perfil y cambia su estado a \"Inactivo\"",
            "resultado": "el sistema actualiza el estado del registro"
          },
          {
            "escenario": "2",
            "criterio": "Validación de confirmación de cambio de estado",
            "contexto": "En caso de que el administrador presione la opción de inactivar un perfil",
            "evento": "cuando el usuario presiona \"Cancelar\"",
            "resultado": "el sistema mantiene el estado actual de la persona sin alteraciones"
          }
        ]
      },
      {
        "label": "Vincular información específica",
        "mode": "upsert",
        "datasets": [
          "personas/vinculos"
        ],
        "id": "HU-ADMIN-05",
        "historia": "Como administrador de datos, quiero vincular y actualizar la información específica según el tipo de persona",
        "criterios": [
          {
            "escenario": "1",
            "criterio": "Asignación correcta de datos específicos",
            "contexto": "En caso de que el administrador seleccione el tipo de persona",
            "evento": "cuando presiona el botón \"Guardar\" o \"Actualizar\"",
            "resultado": "el sistema vincula la información académica"
          },
          {
            "escenario": "2",
            "criterio": "Validación de campos obligatorios",
            "contexto": "En caso de que se seleccione el perfil \"Estudiante\"",
            "evento": "cuando el adminisrador intenta guardar el registro",
            "resultado": "el sistema detiene el guardado y resalta los campos específicos para completarlos"
          }
        ]
      }
    ]
  },
  "asistencia": {
    "title": "Gestión de asistencia",
    "actions": [
      {
        "label": "Registrar matrícula y entradas/salidas",
        "mode": "create",
        "datasets": [
          "asistencia/marcas"
        ],
        "id": "HU-ASIS-EST-01",
        "historia": "Como parte del personal quiero registrar la matrícula y controlar las entradas y salidas de los alumnos y docentes.",
        "criterios": [
          {
            "escenario": "1",
            "criterio": "Que se marque de forma correcta la entrada y la salida.",
            "contexto": "En caso de que el estudiante o miembro del personal registrado pase su carné o valide su ingreso en el horario establecido",
            "evento": "cuando se registra la marca de entrada o salida",
            "resultado": "el sistema guarda la hora exacta del evento y actualiza el estado de asistencia"
          },
          {
            "escenario": "2",
            "criterio": "Matrícula de asistencia inicial",
            "contexto": "En caso de que el usuario autorizado proceda a matricular o vincular al estudiante con el registro",
            "evento": "cuando confirma la matrícula en el módulo de asistencia",
            "resultado": "el sistema asigna al alumno al listado activo de control institucional"
          }
        ]
      },
      {
        "label": "Ausencias, tardías y justificaciones",
        "mode": "upsert",
        "datasets": [
          "asistencia/incidencias"
        ],
        "id": "HU-ASIS-EST-02",
        "historia": "Como parte del personal, quiero registrar ausencias y tardías además de justificaciones",
        "criterios": [
          {
            "escenario": "1",
            "criterio": "Registro automático de llegada tardía o ausencia",
            "contexto": "En caso de que el estudiante ingrese después del límite de tolerancia o no registre entrada",
            "evento": "cuando se cierra el bloque de marcar el periodo",
            "resultado": "el sistema clasifica automáticamente la marca como \"tardía\" o \"Ausencia\""
          },
          {
            "escenario": "2",
            "criterio": "Aplicación de justificaciones",
            "contexto": "En caso de que se presente un comprobante válido para una ausencia",
            "evento": "cuando el encargado adjunta y aprueba la justificación en el sistema",
            "resultado": "el sistema cambia el estado del registro a de ausente a justificado y guarda la actualizacion"
          }
        ]
      },
      {
        "label": "Historial y reportes de asistencia",
        "mode": "report",
        "datasets": [
          "asistencia/marcas",
          "asistencia/incidencias"
        ],
        "id": "HU-ASIS-EST-03",
        "historia": "Como parte del personal, quiero consultar el historial de asistencia y reportes en tiempo real de los estudiantes.",
        "criterios": [
          {
            "escenario": "1",
            "criterio": "Reporte de presencia para emergencias",
            "contexto": "En caso de presentarse una situación de emergencia dentro de la institución",
            "evento": "cuando el personal autorizado presiona el botón \"Generar reporte\"",
            "resultado": "el sistema genera de forma inmediata la lista de estudiantes"
          },
          {
            "escenario": "2",
            "criterio": "Consulta de historial por período",
            "contexto": "En caso de requerir la revisión del récord de un estudiante",
            "evento": "cuando se filtran las fechas y se presiona \"Historial\"",
            "resultado": "el sistema muestra el detalle chronológico de entradas"
          }
        ]
      },
      {
        "label": "Control de asistencia del personal",
        "mode": "create",
        "datasets": [
          "asistencia/marcas"
        ],
        "id": "HU-ASIS-EST-04",
        "historia": "Como parte del personal, quiero registrar y monitorear las entradas, salidas y ausencias del personal docente y administrativo",
        "criterios": [
          {
            "escenario": "1",
            "criterio": "Registro exitoso de entrada y salida del personal",
            "contexto": "En caso de que el estudiante ingrese después del límite de tolerancia o no registre entrada",
            "evento": "cuando valida su identificación en el sistema de asistencia",
            "resultado": "el sistema almacena la marca con fecha y hora exacta"
          },
          {
            "escenario": "2",
            "criterio": "Registro de ausencia o tardanza del personal",
            "contexto": "En caso de que se presente un comprobante válido para una ausencia",
            "evento": "cuando se realiza el corte diario de asistencia",
            "resultado": "el sistema genera la incidencia correspondiente tardanza o ausencia"
          }
        ]
      },
      {
        "label": "Registrar salida anticipada",
        "mode": "create",
        "datasets": [
          "asistencia/salidas"
        ],
        "id": "HU-ASIS-EST-05",
        "historia": "Como parte del personal, quiero registrar las salidas anticipadas de estudiantes con autorización previa",
        "criterios": [
          {
            "escenario": "1",
            "criterio": "Registro exitoso de salida anticipada",
            "contexto": "En caso de que  administrativo registre su ingreso o salida en el horario laboral",
            "evento": "cuando el personal autorizado registra la salida anticipada",
            "resultado": "el sistema actualiza  el estado del estudiante  y guarda el registro en el historial"
          },
          {
            "escenario": "2",
            "criterio": "Validación de motivo y responsable obligatorio",
            "contexto": "En caso de que un administrativo ingrese fuera del horario establecido o no registre entrada en el día",
            "evento": "cuando presiona el botón \"Registrar salida\"",
            "resultado": "el sistema bloquea el registro y solicita rellenarla nuevamente"
          }
        ]
      }
    ]
  },
  "productos": {
    "title": "Catálogo de productos",
    "actions": [
      {
        "label": "Registrar producto",
        "mode": "create",
        "datasets": [
          "productos/productos"
        ],
        "id": "HU-ADMINPROD-01",
        "historia": "Como administrador de catálogo, quiero registrar nuevos productos institucionales con su descripción, precio, estado y categoría.",
        "criterios": [
          {
            "escenario": "1",
            "criterio": "Registro exitoso de producto",
            "contexto": "En caso de que el administrador ingrese todos los datos obligatorios.",
            "evento": "cuando presiona el botón \"Guardar\" o \"Registrar producto\"",
            "resultado": "El sistema almacena el producto en el catálogo institucional"
          },
          {
            "escenario": "2",
            "criterio": "Validación de precio y campos obligatorios",
            "contexto": "En caso de que el administrador deje campos vacíos.",
            "evento": "cuando presiona el botón \"Guardar\"",
            "resultado": "El sistema bloquea el registro, resalta los errores en el formulario"
          },
          {
            "escenario": "3",
            "criterio": "Prevención de productos duplicados",
            "contexto": "En caso de que se intente registrar un producto con un nombre o código idéntico.",
            "evento": "cuando presiona el botón \"Guardar\"",
            "resultado": "El sistema muestra una alerta indicando que el producto."
          }
        ]
      },
      {
        "label": "Modificar producto",
        "mode": "edit",
        "datasets": [
          "productos/productos"
        ],
        "id": "HU-ADMINPROD-02",
        "historia": "Como administrador de catálogo, quiero modificar la información y el estado de los productos existentes.",
        "criterios": [
          {
            "escenario": "1",
            "criterio": "Actualización exitosa de datos del producto",
            "contexto": "En caso de que el administrador modifique el precio.",
            "evento": "cuando presiona el botón \"Actualizar\" o \"Guardar cambios\"",
            "resultado": "El sistema guarda los cambios realizados y actualiza la visualización en el catálogos."
          },
          {
            "escenario": "2",
            "criterio": "Cambio de estado",
            "contexto": "En caso de que un artículo deje de estar disponible temporalmente",
            "evento": "cuando el administrador cambia su estado a \"Inactivo\" o \"Agotado\"",
            "resultado": "el sistema conserva el registro en la base de datos."
          }
        ]
      },
      {
        "label": "Consultar catálogo",
        "mode": "list",
        "datasets": [
          "productos/productos"
        ],
        "id": "HU-ADMINPROD-03",
        "historia": "Como usuario o administrador, quiero consultar y filtrar los productos del catálogo.",
        "criterios": [
          {
            "escenario": "1",
            "criterio": "Consulta exitosa por filtros",
            "contexto": "En caso de que el usuario seleccione una categoría",
            "evento": "cuando ejecuta la búsqueda",
            "resultado": "el sistema despliega el listado de productos coincidentes"
          },
          {
            "escenario": "2",
            "criterio": "Búsqueda sin resultados",
            "contexto": "En caso de que el término buscado no coincida con ningún artículo del catálogo",
            "evento": "cuando ejecuta la búsqueda",
            "resultado": "el sistema muestra el mensaje \"No se encontraron productos de búsqueda\""
          }
        ]
      },
      {
        "label": "Administrar categorías",
        "mode": "upsert",
        "datasets": [
          "productos/categorias"
        ],
        "id": "HU-ADMINPROD-04",
        "historia": "Como administrador, quiero crear, editar y organizar las categorías de los productos institucionales",
        "criterios": [
          {
            "escenario": "1",
            "criterio": "Creación exitosa de nueva categoría",
            "contexto": "En caso de que el administrador ingrese el nombre y descripción de una nueva categoría",
            "evento": "cuando presiona el botón \"Guardar\"",
            "resultado": "el sistema registra la categoría"
          },
          {
            "escenario": "2",
            "criterio": "Validación de categoría duplicada",
            "contexto": "En caso de que el administrador intente registrar una categoría con un nombre que ya existe",
            "evento": "cuando el administrador cambia su estado a \"guardar\"",
            "resultado": "el sistema bloquea el guardado"
          }
        ]
      },
      {
        "label": "Ficha del producto",
        "mode": "detail",
        "datasets": [
          "productos/productos"
        ],
        "id": "HU-ADMINPROD-05",
        "historia": "Como usuario o administrador, quiero visualizar la ficha detallada de un producto institucional",
        "criterios": [
          {
            "escenario": "1",
            "criterio": "Visualización correcta del detalle del producto",
            "contexto": "En caso de que el usuario seleccione un producto desde el listado del catálogo",
            "evento": "cuando el administrador cambia su estado a \"ver detalle\"",
            "resultado": "el sistema despliega una vista con el codigo, nombre y descripcion de la persona"
          },
          {
            "escenario": "2",
            "criterio": "Identificación visual de disponibilidad en el detalle",
            "contexto": "En caso de que el producto consultado se encuentre en estado \"Agotado\" o \"Inactivo\"",
            "evento": "cuando se abre la ficha del producto",
            "resultado": "el sistema muestra una etiqueta señalando que el artículo no está disponible"
          }
        ]
      }
    ]
  },
  "inventario": {
    "title": "Control de inventario",
    "actions": [
      {
        "label": "Registrar entradas y salidas",
        "mode": "movement",
        "datasets": [
          "inventario/movimientos"
        ],
        "id": "HU-CV-01",
        "historia": "Como encargado de inventario, quiero registrar las entradas y salidas de unidades de los productos.",
        "criterios": [
          {
            "escenario": "1",
            "criterio": "Registro exitoso de entrada de inventario",
            "contexto": "en caso de que el encargado seleccione un producto registrado y una cantidad",
            "evento": "cuando presiona el botón \"Registrar entrada\"",
            "resultado": "el sistema suma las unidades al stock disponible"
          },
          {
            "escenario": "2",
            "criterio": "Registro exitoso de salida de inventario",
            "contexto": "En caso de que exista stock suficiente para cubrir la cantidad solicitada",
            "evento": "cuando el encargado registra la salida de unidades",
            "resultado": "el sistema descuenta las unidades de las existencias disponibles"
          },
          {
            "escenario": "3",
            "criterio": "Validación de stock insuficiente en salidas",
            "contexto": "En caso de que la cantidad de salida ingresada supere las existencias disponibles del producto",
            "evento": "cuando el encargado intenta guardar el movimiento de salida",
            "resultado": "el sistema bloquea la operación y muestra un mensaje indicando que no hay unidades suficientes en inventario"
          }
        ]
      },
      {
        "label": "Productos con bajo stock",
        "mode": "low",
        "datasets": [
          "inventario/existencias"
        ],
        "id": "HU-CV-02",
        "historia": "Como encargado de inventario, quiero identificar los productos con bajo nivel de existencias.",
        "criterios": [
          {
            "escenario": "1",
            "criterio": "Notificación automática de stock",
            "contexto": "En caso de que una salida de unidades reduzca las existencias de un producto",
            "evento": "cuando se confirma el movimiento de salida",
            "resultado": "el sistema marca el producto con una alerta visual de \"Bajo stock\""
          },
          {
            "escenario": "2",
            "criterio": "Consulta de productos",
            "contexto": "En caso de que el encargado acceda a la sección",
            "evento": "cuando selecciona la opción \"Productos con bajo nivel de existencias\"",
            "resultado": "el sistema despliega el listado filtrado de artículos que requieren reabastecimiento"
          }
        ]
      },
      {
        "label": "Consultar existencias",
        "mode": "list",
        "datasets": [
          "inventario/existencias"
        ],
        "id": "HU-CV-03",
        "historia": "Como encargado o administrador, quiero consultar las cantidades disponibles.",
        "criterios": [
          {
            "escenario": "1",
            "criterio": "Consulta de cantidades disponibles",
            "contexto": "En caso de que el usuario ingrese al panel general de inventario",
            "evento": "cuando ejecuta la consulta",
            "resultado": "el sistema muestra el stock actual disponible"
          },
          {
            "escenario": "2",
            "criterio": "Filtrado de historial de movimientos",
            "contexto": "cuando aplica los filtros y presiona \"Consultar movimientos\"",
            "evento": "cuando aplica los filtros y presiona \"Consultar movimientos\"",
            "resultado": "el sistema presenta el detalle cronológico por medioo de la cantidad, precio etc"
          }
        ]
      },
      {
        "label": "Configurar stock mínimo",
        "mode": "edit",
        "datasets": [
          "inventario/existencias"
        ],
        "id": "HU-CV-04",
        "historia": "Como encargado actualizar el límite mínimo de existencias para cada producto institucional",
        "criterios": [
          {
            "escenario": "1",
            "criterio": "Configuración exitosa de stock mínimo",
            "contexto": "En caso de que el encargado seleccione un producto del catálogo",
            "evento": "cuando presiona el botón \"Guardar\"",
            "resultado": "el sistema almacena el límite mínimo para ese producto"
          },
          {
            "escenario": "2",
            "criterio": "Validación de valor numérico inválido",
            "contexto": "En caso de que el encargado ingrese un valor negativo",
            "evento": "cuando presiona el botón \"Guardar\"",
            "resultado": "el sistema bloquea la acción y muestra un mensaje sobre que debe ingresar un número entero mayor"
          }
        ]
      },
      {
        "label": "Ajuste manual de existencias",
        "mode": "adjust",
        "datasets": [
          "inventario/movimientos"
        ],
        "id": "HU-CV-05",
        "historia": "Como encargado quiero realizar ajustes manuales en las cantidades disponibles justificando el motivo",
        "criterios": [
          {
            "escenario": "1",
            "criterio": "Ajuste exitoso de inventario con justificación",
            "contexto": "En caso de que el encargado seleccione un producto registrado y una cantidad",
            "evento": "cuando presiona el botón \"Confirmar\"",
            "resultado": "el sistema actualiza el saldo disponible al valor real"
          },
          {
            "escenario": "2",
            "criterio": "Validación de justificación obligatoria",
            "contexto": "En caso de que el encargado intente modificar las existencias",
            "evento": "cuando presiona el botón \"Confirmar\"",
            "resultado": "el sistema detiene el proceso y exige ingresar una justificación válida"
          }
        ]
      }
    ]
  },
  "ventas": {
    "title": "Ventas y transacciones",
    "actions": [
      {
        "label": "Registrar venta",
        "mode": "sale",
        "datasets": [
          "ventas/ventas"
        ],
        "id": "HU-GV-01 Gestión de ventas y transacciones",
        "historia": "Como encargado de ventas, quiero registrar y consultar las ventas de productos institucionales, para controlar las transacciones, generar comprobantes y mantener actualizado el inventario.",
        "criterios": [
          {
            "escenario": "1",
            "criterio": "Registro correcto de la venta",
            "contexto": "En caso de que el usuario seleccione productos disponibles e indique cantidades válidas",
            "evento": "Cuando presione el botón Registrar venta",
            "resultado": "El sistema calcula el monto total, registra la transacción, actualiza las existencias y muestra una confirmación."
          },
          {
            "escenario": "2",
            "criterio": "Validación de existencias",
            "contexto": "En caso de que la cantidad solicitada sea mayor que las existencias disponibles",
            "evento": "Cuando el usuario intente registrar la venta",
            "resultado": "El sistema impide la transacción e informa cuáles productos no tienen existencias suficientes."
          },
          {
            "escenario": "3",
            "criterio": "Generación de comprobante",
            "contexto": "En caso de que la venta se haya registrado correctamente",
            "evento": "Cuando el usuario seleccione Generar Comprobante",
            "resultado": "El sistema muestra un comprobante con número de transacción, fecha, productos, cantidades y monto total."
          }
        ]
      },
      {
        "label": "Historial y comprobantes",
        "mode": "detail",
        "datasets": [
          "ventas/ventas"
        ],
        "id": "HU-GV-02 Consulta del historial de ventas",
        "historia": "Como encargado de ventas, quiero consultar el historial de transacciones, para verificar las ventas realizadas y localizar comprobantes anteriores.",
        "criterios": [
          {
            "escenario": "1",
            "criterio": "Consulta general de ventas",
            "contexto": "En caso de que existan ventas registradas",
            "evento": "Cuando el usuario ingrese al historial de ventas",
            "resultado": "El sistema muestra las transacciones con número, fecha, productos, monto y usuario responsable."
          },
          {
            "escenario": "2",
            "criterio": "Búsqueda por número de transacción",
            "contexto": "En caso de que el usuario conozca el número de una venta",
            "evento": "Cuando ingrese el número y presione Buscar",
            "resultado": "El sistema muestra la información detallada de la transacción correspondiente."
          },
          {
            "escenario": "3",
            "criterio": "Filtrado del historial",
            "contexto": "En caso de que existan múltiples ventas registradas",
            "evento": "Cuando el usuario filtre por fecha, producto o responsable",
            "resultado": "El sistema muestra únicamente las ventas que cumplen los criterios seleccionados."
          }
        ]
      },
      {
        "label": "Reporte de ventas",
        "mode": "report",
        "datasets": [
          "ventas/ventas"
        ],
        "id": "HU-GV-03 Generación de reportes de ventas",
        "historia": "Como administrador, quiero generar reportes de ventas, para analizar las transacciones y apoyar la toma de decisiones de la institución.",
        "criterios": [
          {
            "escenario": "1",
            "criterio": "Reporte por periodo",
            "contexto": "En caso de que existan ventas dentro del periodo seleccionado",
            "evento": "Cuando el usuario indique las fechas y presione Generar reporte",
            "resultado": "El sistema muestra las ventas del periodo y calcula el monto total recaudado."
          },
          {
            "escenario": "2",
            "criterio": "Reporte por producto",
            "contexto": "En caso de que el usuario necesite analizar un producto específico",
            "evento": "Cuando seleccione el producto y genere el reporte",
            "resultado": "El sistema muestra la cantidad de unidades vendidas y los ingresos generados por ese producto."
          },
          {
            "escenario": "3",
            "criterio": "Periodo sin ventas",
            "contexto": "En caso de que no existan transacciones en las fechas seleccionadas",
            "evento": "Cuando el usuario intente generar el reporte",
            "resultado": "El sistema informa que no se encontraron ventas para el periodo indicado."
          }
        ]
      }
    ]
  },
  "sitio-web": {
    "title": "Sitio web institucional",
    "actions": [
      {
        "label": "Gestionar contenido",
        "mode": "upsert",
        "datasets": [
          "sitio-web/contenido"
        ],
        "id": "HU-SW-01 Gestión del sitio web institucional",
        "historia": "Como administrador del sitio web, quiero gestionar el contenido institucional, para mantener actualizada y organizada la información presentada a la comunidad educativa.",
        "criterios": [
          {
            "escenario": "1",
            "criterio": "Publicación de contenido",
            "contexto": "En caso de que el administrador complete la información obligatoria de una sección",
            "evento": "Cuando presione Publicar",
            "resultado": "El sistema guarda el contenido y lo muestra en la sección correspondiente del sitio web."
          },
          {
            "escenario": "2",
            "criterio": "Actualización de contenido",
            "contexto": "En caso de que exista información institucional publicada",
            "evento": "Cuando el administrador modifique el contenido y guarde los cambios",
            "resultado": "El sistema actualiza la información y muestra un mensaje de confirmación"
          },
          {
            "escenario": "3",
            "criterio": "Visualización adaptable",
            "contexto": "En caso de que un visitante acceda al sitio web",
            "evento": "Cuando utilice una computadora o dispositivo móvil",
            "resultado": "El sistema adapta el contenido al tamaño de la pantalla y permite visualizarlo correctamente."
          }
        ]
      },
      {
        "label": "Organizar secciones",
        "mode": "upsert",
        "datasets": [
          "sitio-web/secciones"
        ],
        "id": "HU-SW-02 Consulta del historial de ventas",
        "historia": "Como administrador del sitio web, quiero crear y organizar las secciones institucionales, para que los visitantes encuentren fácilmente la información.",
        "criterios": [
          {
            "escenario": "1",
            "criterio": "Creación de sección",
            "contexto": "En caso de que el administrador complete el nombre y el contenido obligatorio",
            "evento": "Cuando presione el botón Crear sección",
            "resultado": "El sistema registra la sección y muestra un mensaje de confirmación"
          },
          {
            "escenario": "2",
            "criterio": "Modificación de sección",
            "contexto": "En caso de que exista una sección registrada",
            "evento": "Cuando el administrador modifique la información y guarde los cambios",
            "resultado": "El sistema actualiza la sección y muestra el contenido modificado"
          },
          {
            "escenario": "3",
            "criterio": "Organización de secciones",
            "contexto": "En caso de que existan varias secciones registradas",
            "evento": "Cuando el administrador cambie su orden",
            "resultado": "El sistema guarda el nuevo orden y reorganiza el menú del sitio"
          }
        ]
      },
      {
        "label": "Servicios y contacto",
        "mode": "upsert",
        "datasets": [
          "sitio-web/servicios"
        ],
        "id": "HU-SW-03 Gestión de servicios y contacto",
        "historia": "Como administrador del sitio web, quiero actualizar los servicios y los datos de contacto, para mantener informada a la comunidad educativa",
        "criterios": [
          {
            "escenario": "1",
            "criterio": "Registro de servicio",
            "contexto": "En caso de que el administrador complete el nombre y la descripción del servicio",
            "evento": "Cuando presione el botón Guardar servicio",
            "resultado": "El sistema registra el servicio y lo muestra en la sección correspondiente"
          },
          {
            "escenario": "2",
            "criterio": "Actualización de datos de contacto",
            "contexto": "En caso de que existan datos de contacto registrados",
            "evento": "Cuando el administrador modifique el teléfono, el correo electrónico o la dirección",
            "resultado": "El sistema actualiza los datos y muestra un mensaje de confirmación"
          },
          {
            "escenario": "3",
            "criterio": "Validación de información",
            "contexto": "En caso de que el correo electrónico o el teléfono tenga un formato incorrecto",
            "evento": "Cuando el administrador intente guardar los datos",
            "resultado": "El sistema impide el registro e indica cuáles campos deben corregirse"
          }
        ]
      }
    ]
  },
  "comunicados": {
    "title": "Comunicados institucionales",
    "actions": [
      {
        "label": "Crear, editar y publicar comunicados",
        "mode": "upsert",
        "datasets": [
          "comunicados/comunicados"
        ],
        "id": "HU-COM-01 Gestión de comunicados institucionales",
        "historia": "Como encargado de comunicaciones, quiero crear, editar y publicar comunicados institucionales, para mantener informada a la comunidad educativa.",
        "criterios": [
          {
            "escenario": "1",
            "criterio": "Publicación de comunicado",
            "contexto": "En caso de que el usuario ingrese el título, contenido y fecha del comunicado",
            "evento": "Cuando presione Publicar comunicado",
            "resultado": "El sistema registra el comunicado y lo muestra en el sitio institucional."
          },
          {
            "escenario": "2",
            "criterio": "Edición de comunicado",
            "contexto": "En caso de que exista un comunicado previamente registrado",
            "evento": "Cuando el usuario modifique la información y guarde los cambios",
            "resultado": "El sistema actualiza el comunicado y confirma que la modificación fue realizada."
          },
          {
            "escenario": "3",
            "criterio": "Validación de información",
            "contexto": "En caso de que falte el título, contenido u otro dato obligatorio",
            "evento": "Cuando el usuario intente publicar el comunicado",
            "resultado": "El sistema impide la publicación e indica los campos que deben completarse."
          }
        ]
      },
      {
        "label": "Gestionar secciones",
        "mode": "upsert",
        "datasets": [
          "sitio-web/secciones"
        ],
        "id": "HU-COM-02 Gestión de secciones",
        "historia": "Como administrador del sitio web, quiero crear y organizar las secciones institucionales, para que los visitantes encuentren fácilmente la información.",
        "criterios": [
          {
            "escenario": "1",
            "criterio": "Creación de sección",
            "contexto": "En caso de que el administrador complete el nombre y el contenido obligatorio",
            "evento": "Cuando presione Crear sección",
            "resultado": "El sistema registra la sección y muestra un mensaje de confirmación."
          },
          {
            "escenario": "2",
            "criterio": "Modificación de sección",
            "contexto": "En caso de que exista una sección registrada",
            "evento": "Cuando el administrador modifique la información y guarde los cambios",
            "resultado": "El sistema actualiza la sección y muestra el contenido modificado."
          },
          {
            "escenario": "3",
            "criterio": "Organización de secciones",
            "contexto": "En caso de que existan varias secciones registradas",
            "evento": "Cuando el administrador cambie su orden",
            "resultado": "El sistema guarda el nuevo orden y reorganiza el menú del sitio."
          }
        ]
      },
      {
        "label": "Servicios y contacto",
        "mode": "upsert",
        "datasets": [
          "sitio-web/servicios"
        ],
        "id": "HU-COM-03 Gestión de servicios y contacto",
        "historia": "Como administrador del sitio web, quiero actualizar los servicios y los datos de contacto, para mantener informada a la comunidad educativa.",
        "criterios": [
          {
            "escenario": "1",
            "criterio": "Registro de servicio",
            "contexto": "En caso de que el administrador complete el nombre y la descripción del servicio",
            "evento": "Cuando presione Guardar servicio",
            "resultado": "El sistema registra el servicio y lo muestra en la sección correspondiente."
          },
          {
            "escenario": "2",
            "criterio": "Actualización de datos de contacto",
            "contexto": "En caso de que existan datos de contacto registrados",
            "evento": "Cuando el administrador modifique el teléfono, el correo electrónico o la dirección",
            "resultado": "El sistema actualiza los datos y muestra un mensaje de confirmación."
          },
          {
            "escenario": "3",
            "criterio": "Validación de información",
            "contexto": "En caso de que el correo electrónico o el teléfono tenga un formato incorrecto",
            "evento": "Cuando el administrador intente guardar los datos",
            "resultado": "El sistema impide el registro e indica cuáles campos deben corregirse."
          }
        ]
      }
    ]
  },
  "informacion": {
    "title": "Centralización de información",
    "actions": [
      {
        "label": "Repositorio institucional",
        "mode": "list",
        "datasets": [
          "informacion/registros"
        ],
        "id": "HU-INFOINS-01 Centralización de información institucional",
        "historia": "Como usuario autorizado, quiero consultar información académica y administrativa desde un repositorio centralizado, para acceder a datos organizados y consistentes.",
        "criterios": [
          {
            "escenario": "1",
            "criterio": "Almacenamiento centralizado",
            "contexto": "En caso de que un módulo genere o actualice información",
            "evento": "Cuando la operación sea confirmada",
            "resultado": "El sistema almacena los datos en el repositorio institucional común."
          },
          {
            "escenario": "2",
            "criterio": "Consulta integrada",
            "contexto": "En caso de que el usuario tenga permisos para consultar información",
            "evento": "Cuando seleccione una categoría o módulo",
            "resultado": "El sistema presenta la información consolidada correspondiente."
          },
          {
            "escenario": "3",
            "criterio": "Consistencia de información",
            "contexto": "En caso de que un dato sea actualizado desde un módulo autorizado",
            "evento": "Cuando otro módulo consulte ese mismo dato",
            "resultado": "El sistema muestra la versión actualizada y evita registros duplicados o inconsistentes."
          }
        ]
      },
      {
        "label": "Simular sincronización",
        "mode": "upsert",
        "datasets": [
          "informacion/sincronizaciones"
        ],
        "id": "HU-INFOINS-02 Sincronización de información",
        "historia": "Como administrador del sistema, quiero sincronizar la información generada por los diferentes módulos, para mantener actualizados los datos institucionales.",
        "criterios": [
          {
            "escenario": "1",
            "criterio": "Sincronización correcta",
            "contexto": "En caso de que un módulo registre o actualice información",
            "evento": "Cuando la operación sea confirmada",
            "resultado": "El sistema sincroniza los datos con el repositorio central y muestra una confirmación."
          },
          {
            "escenario": "2",
            "criterio": "Detección de información duplicada",
            "contexto": "En caso de que el repositorio contenga un registro con la misma identificación",
            "evento": "Cuando un módulo intente guardar nuevamente la información",
            "resultado": "El sistema evita la duplicación y notifica que el registro ya existe."
          },
          {
            "escenario": "3",
            "criterio": "Error de sincronización",
            "contexto": "En caso de que ocurra un fallo durante la transferencia de información",
            "evento": "Cuando el sistema intente sincronizar los datos",
            "resultado": "El sistema conserva la información original, registra el error e informa que la sincronización no fue completada."
          }
        ]
      },
      {
        "label": "Buscar y clasificar información",
        "mode": "upsert",
        "datasets": [
          "informacion/registros"
        ],
        "id": "HU-INFOINS-03 Organización de información institucional",
        "historia": "Como usuario autorizado, quiero buscar y clasificar la información institucional, para localizar rápidamente los datos académicos y administrativos.",
        "criterios": [
          {
            "escenario": "1",
            "criterio": "Clasificación de información",
            "contexto": "En caso de que existan registros provenientes de diferentes módulos",
            "evento": "Cuando el sistema almacene la información",
            "resultado": "El sistema organiza los registros según su categoría, módulo de origen y tipo de información."
          },
          {
            "escenario": "2",
            "criterio": "Búsqueda mediante filtros",
            "contexto": "En caso de que exista información almacenada en el repositorio",
            "evento": "Cuando el usuario aplique filtros de búsqueda",
            "resultado": "El sistema muestra únicamente los registros que coincidan con los criterios seleccionados."
          },
          {
            "escenario": "3",
            "criterio": "Búsqueda sin resultados",
            "contexto": "En caso de que no existan registros que coincidan con los filtros",
            "evento": "Cuando el usuario realice la búsqueda",
            "resultado": "El sistema informa que no se encontraron resultados y permite modificar los criterios."
          }
        ]
      }
    ]
  },
  "respaldos": {
    "title": "Respaldo y recuperación",
    "actions": [
      {
        "label": "Crear o restaurar copia",
        "mode": "backup",
        "datasets": [
          "respaldos/copias"
        ],
        "id": "HU-RES-01 Respaldo y recuperación de información",
        "historia": "Como administrador del sistema, quiero crear y restaurar copias de seguridad, para proteger la información institucional ante errores, pérdidas o fallos",
        "criterios": [
          {
            "escenario": "1",
            "criterio": "Creación de respaldo",
            "contexto": "En caso de que el administrador tenga permisos y exista información almacenada",
            "evento": "Cuando seleccione Crear respaldo",
            "resultado": "El sistema genera una copia de seguridad, registra la fecha y confirma su creación."
          },
          {
            "escenario": "2",
            "criterio": "Restauración de información",
            "contexto": "En caso de que exista una copia de seguridad válida",
            "evento": "Cuando el administrador seleccione el respaldo y confirme la restauración",
            "resultado": "El sistema recupera la información y muestra un mensaje de finalización."
          },
          {
            "escenario": "3",
            "criterio": "Validación del respaldo",
            "contexto": "En caso de que el archivo seleccionado esté dañado o no sea válido",
            "evento": "Cuando el administrador intente restaurarlo",
            "resultado": "El sistema cancela la restauración, conserva la información actual y muestra el error."
          }
        ]
      },
      {
        "label": "Programar respaldos",
        "mode": "upsert",
        "datasets": [
          "respaldos/programacion"
        ],
        "id": "HU-RES-02 Programación de respaldos",
        "historia": "Como administrador del sistema, quiero programar respaldos automáticos, para proteger periódicamente la información sin realizar el proceso manualmente.",
        "criterios": [
          {
            "escenario": "1",
            "criterio": "Creación de programación",
            "contexto": "En caso de que el administrador tenga los permisos correspondientes",
            "evento": "Cuando seleccione la frecuencia, hora y ubicación del respaldo y presione Guardar",
            "resultado": "El sistema registra la programación y muestra un mensaje de confirmación."
          },
          {
            "escenario": "2",
            "criterio": "Ejecución automática",
            "contexto": "En caso de que exista una programación activa",
            "evento": "Cuando llegue la fecha y hora establecidas",
            "resultado": "El sistema crea automáticamente la copia de seguridad y registra su fecha, hora y estado."
          },
          {
            "escenario": "3",
            "criterio": "Fallo del respaldo automático",
            "contexto": "En caso de que ocurra un error de almacenamiento o conexión",
            "evento": "Cuando el sistema intente ejecutar el respaldo programado",
            "resultado": "El sistema registra el error, conserva la información actual y notifica al administrador."
          }
        ]
      },
      {
        "label": "Administrar copias",
        "mode": "manage",
        "datasets": [
          "respaldos/copias"
        ],
        "id": "HU-RES-03 Administración de copias de seguridad",
        "historia": "Como administrador del sistema, quiero consultar y administrar las copias de seguridad disponibles, para controlar su conservación y seleccionar el respaldo adecuado cuando sea necesario.",
        "criterios": [
          {
            "escenario": "1",
            "criterio": "Consulta de respaldos",
            "contexto": "En caso de que existan copias de seguridad almacenadas",
            "evento": "Cuando el administrador ingrese al historial de respaldos",
            "resultado": "El sistema muestra la fecha, hora, tamaño, ubicación y estado de cada copia."
          },
          {
            "escenario": "2",
            "criterio": "Verificación de integridad",
            "contexto": "En caso de que el administrador seleccione una copia de seguridad",
            "evento": "Cuando presione Verificar respaldo",
            "resultado": "El sistema comprueba la integridad del archivo e informa si puede utilizarse para una restauración."
          },
          {
            "escenario": "3",
            "criterio": "Eliminación de respaldo",
            "contexto": "En caso de que exista una copia antigua que ya no sea necesaria",
            "evento": "Cuando el administrador seleccione Eliminar y confirme la operación",
            "resultado": "El sistema elimina la copia seleccionada y registra la acción realizada."
          }
        ]
      }
    ]
  },
  "auditoria": {
    "title": "Auditoría y actividades",
    "actions": [
      {
        "label": "Consultar actividades",
        "mode": "list",
        "datasets": [
          "auditoria/eventos"
        ],
        "id": "HU-AUD-01 Auditoría y registro de actividades",
        "historia": "Como administrador o auditor, quiero consultar las acciones realizadas por los usuarios, para dar seguimiento a los cambios e identificar al responsable de cada operación.",
        "criterios": [
          {
            "escenario": "1",
            "criterio": "Registro automático de actividad",
            "contexto": "En caso de que un usuario realice una modificación, actualización o eliminación",
            "evento": "Cuando la operación sea confirmada",
            "resultado": "El sistema registra el usuario, la acción, la fecha, la hora y el elemento afectado."
          },
          {
            "escenario": "2",
            "criterio": "Consulta de actividades",
            "contexto": "En caso de que el administrador tenga permisos de auditoría",
            "evento": "Cuando ingrese al registro de actividades",
            "resultado": "El sistema presenta las acciones registradas en orden cronológico."
          },
          {
            "escenario": "3",
            "criterio": "Filtrado de registros",
            "contexto": "En caso de que existan múltiples actividades almacenadas",
            "evento": "Cuando el administrador filtre por usuario, fecha o tipo de acción",
            "resultado": "El sistema muestra únicamente los registros que coincidan con los criterios indicados."
          }
        ]
      },
      {
        "label": "Detalle de cambios",
        "mode": "detail",
        "datasets": [
          "auditoria/eventos"
        ],
        "id": "HU-AUD-02 Consulta detallada de cambios",
        "historia": "Como administrador o auditor, quiero consultar el detalle de los cambios realizados en el sistema, para conocer qué información fue modificada y quién realizó la operación.",
        "criterios": [
          {
            "escenario": "1",
            "criterio": "Visualización del cambio",
            "contexto": "En caso de que exista una actividad registrada",
            "evento": "Cuando el auditor seleccione Ver detalle",
            "resultado": "El sistema muestra el usuario, la fecha, la hora, la acción realizada y el elemento afectado."
          },
          {
            "escenario": "2",
            "criterio": "Comparación de información",
            "contexto": "En caso de que el registro corresponda a una modificación",
            "evento": "Cuando el auditor consulte el detalle de la actividad",
            "resultado": "El sistema muestra los valores anteriores y los nuevos valores registrados."
          },
          {
            "escenario": "3",
            "criterio": "Actividad no disponible",
            "contexto": "En caso de que el registro solicitado no exista o haya sido eliminado",
            "evento": "Cuando el auditor intente consultar el detalle",
            "resultado": "El sistema informa que la actividad no está disponible y conserva la lista de registros."
          }
        ]
      },
      {
        "label": "Reporte de auditoría",
        "mode": "report",
        "datasets": [
          "auditoria/eventos"
        ],
        "id": "HU-AUD-03 Generación de reportes de auditoría",
        "historia": "Como administrador o auditor, quiero generar reportes de las actividades registradas, para analizar las operaciones realizadas dentro del sistema.",
        "criterios": [
          {
            "escenario": "1",
            "criterio": "Generación por periodo",
            "contexto": "En caso de que existan actividades dentro de las fechas seleccionadas",
            "evento": "Cuando el auditor indique el periodo y presione Generar reporte",
            "resultado": "El sistema muestra las actividades correspondientes en orden cronológico."
          },
          {
            "escenario": "2",
            "criterio": "Exportación del reporte",
            "contexto": "En caso de que el reporte haya sido generado correctamente",
            "evento": "Cuando el auditor seleccione Exportar",
            "resultado": "El sistema genera un archivo con el usuario, la acción, la fecha, la hora y el elemento afectado."
          },
          {
            "escenario": "3",
            "criterio": "Reporte sin resultados",
            "contexto": "En caso de que no existan actividades para los criterios seleccionados",
            "evento": "Cuando el auditor intente generar el reporte",
            "resultado": "El sistema informa que no se encontraron registros y permite modificar los filtros."
          }
        ]
      }
    ]
  },
  "consultas": {
    "title": "Consulta de información",
    "actions": [
      {
        "label": "Consulta consolidada por rol",
        "mode": "list",
        "datasets": [
          "consultas/consultas"
        ],
        "id": "HU-CONS-01 Consulta de información institucional",
        "historia": "Como usuario autorizado, quiero consultar información institucional consolidada, para acceder a los datos necesarios según mi rol y nivel de permiso",
        "criterios": [
          {
            "escenario": "1",
            "criterio": "Consulta según permisos",
            "contexto": "En caso de que el usuario haya iniciado sesión y posea permisos de consulta",
            "evento": "Cuando ingrese al módulo y seleccione un tipo de información",
            "resultado": "El sistema muestra únicamente los datos autorizados para su rol."
          },
          {
            "escenario": "2",
            "criterio": "Búsqueda de información",
            "contexto": "En caso de que existan registros académicos o administrativos",
            "evento": "Cuando el usuario aplique filtros de búsqueda",
            "resultado": "El sistema presenta los registros que coincidan con los filtros seleccionados."
          },
          {
            "escenario": "3",
            "criterio": "Restricción de acceso",
            "contexto": "En caso de que el usuario no tenga permiso para consultar determinada información",
            "evento": "Cuando intente acceder a ella",
            "resultado": "El sistema bloquea la consulta y muestra un mensaje de acceso no autorizado."
          }
        ]
      },
      {
        "label": "Detalle de cambios",
        "mode": "detail",
        "datasets": [
          "auditoria/eventos"
        ],
        "id": "HU-CONS-02 Consulta detallada de cambios",
        "historia": "Como administrador o auditor, quiero consultar el detalle de los cambios realizados en el sistema, para conocer qué información fue modificada y quién realizó la operación.",
        "criterios": [
          {
            "escenario": "1",
            "criterio": "Visualización del cambio",
            "contexto": "En caso de que exista una actividad registrada",
            "evento": "Cuando el auditor seleccione Ver detalle",
            "resultado": "El sistema muestra el usuario, la fecha, la hora, la acción realizada y el elemento afectado."
          },
          {
            "escenario": "2",
            "criterio": "Comparación de información",
            "contexto": "En caso de que el registro corresponda a una modificación",
            "evento": "Cuando el auditor consulte el detalle de la actividad",
            "resultado": "El sistema muestra los valores anteriores y los nuevos valores registrados."
          },
          {
            "escenario": "3",
            "criterio": "Actividad no disponible",
            "contexto": "En caso de que el registro solicitado no exista o haya sido eliminado",
            "evento": "Cuando el auditor intente consultar el detalle",
            "resultado": "El sistema informa que la actividad no está disponible y conserva la lista de registros."
          }
        ]
      },
      {
        "label": "Reportes de auditoría",
        "mode": "report",
        "datasets": [
          "auditoria/eventos"
        ],
        "id": "HU-CONS-03 Generación de reportes de auditoría",
        "historia": "Como administrador o auditor, quiero generar reportes de las actividades registradas, para analizar las operaciones realizadas dentro del sistema.",
        "criterios": [
          {
            "escenario": "1",
            "criterio": "Generación por periodo",
            "contexto": "En caso de que existan actividades dentro de las fechas seleccionadas",
            "evento": "Cuando el auditor indique el periodo y presione Generar reporte",
            "resultado": "El sistema muestra las actividades correspondientes en orden cronológico."
          },
          {
            "escenario": "2",
            "criterio": "Exportación del reporte",
            "contexto": "En caso de que el reporte haya sido generado correctamente",
            "evento": "Cuando el auditor seleccione Exportar",
            "resultado": "El sistema genera un archivo con el usuario, la acción, la fecha, la hora y el elemento afectado."
          },
          {
            "escenario": "3",
            "criterio": "Reporte sin resultados",
            "contexto": "En caso de que no existan actividades para los criterios seleccionados",
            "evento": "Cuando el auditor intente generar el reporte",
            "resultado": "El sistema informa que no se encontraron registros y permite modificar los filtros."
          }
        ]
      }
    ]
  },
  "tramites": {
    "title": "Trámites institucionales",
    "actions": [
      {
        "label": "Registrar y consultar trámite",
        "mode": "upsert",
        "datasets": [
          "tramites/solicitudes"
        ],
        "id": "HU-TRAM-01 Gestión de trámites institucionales",
        "historia": "Como estudiante, padre de familia o encargado, quiero registrar y consultar trámites institucionales, para dar seguimiento a mis solicitudes y obtener los documentos requeridos.",
        "criterios": [
          {
            "escenario": "1",
            "criterio": "Registro de solicitud",
            "contexto": "En caso de que el usuario seleccione el tipo de trámite y complete los datos requeridos",
            "evento": "Cuando presione Enviar solicitud",
            "resultado": "El sistema registra el trámite, asigna un número de seguimiento y muestra su estado inicial."
          },
          {
            "escenario": "2",
            "criterio": "Actualización del trámite",
            "contexto": "En caso de que exista una solicitud pendiente",
            "evento": "Cuando el funcionario registre una resolución o cambie su estado",
            "resultado": "El sistema actualiza el trámite y conserva el historial de cambios."
          },
          {
            "escenario": "3",
            "criterio": "Consulta del estado",
            "contexto": "En caso de que el usuario tenga un trámite registrado",
            "evento": "Cuando ingrese el número de seguimiento",
            "resultado": "El sistema muestra el tipo de trámite, fecha, estado, observaciones y resolución disponible."
          }
        ]
      },
      {
        "label": "Consultar detalle",
        "mode": "detail",
        "datasets": [
          "tramites/solicitudes"
        ],
        "id": "HU-TRAM-02 Consulta detallada de registros",
        "historia": "Como usuario autorizado, quiero consultar el detalle de un registro institucional, para conocer toda la información relacionada sin ingresar a diferentes módulos.",
        "criterios": [
          {
            "escenario": "1",
            "criterio": "Visualización del detalle",
            "contexto": "En caso de que el registro exista y el usuario tenga permisos de consulta",
            "evento": "Cuando seleccione Ver detalle",
            "resultado": "El sistema muestra la información completa del registro seleccionado."
          },
          {
            "escenario": "2",
            "criterio": "Consulta de información relacionada",
            "contexto": "En caso de que el registro tenga datos relacionados en otros módulos",
            "evento": "Cuando el usuario acceda a la información vinculada",
            "resultado": "El sistema muestra los datos relacionados permitidos para su rol."
          },
          {
            "escenario": "3",
            "criterio": "Registro no disponible",
            "contexto": "En caso de que el registro haya sido eliminado o no exista",
            "evento": "Cuando el usuario intente consultar su detalle",
            "resultado": "El sistema informa que el registro no está disponible y permite regresar a los resultados."
          }
        ]
      },
      {
        "label": "Exportar consultas",
        "mode": "report",
        "datasets": [
          "tramites/solicitudes"
        ],
        "id": "HU-TRAM-03 Exportación de consultas",
        "historia": "Como usuario autorizado, quiero exportar los resultados de una consulta institucional, para utilizar la información en reportes y procesos administrativos.",
        "criterios": [
          {
            "escenario": "1",
            "criterio": "Exportación correcta",
            "contexto": "En caso de que la consulta contenga resultados",
            "evento": "Cuando el usuario seleccione Exportar",
            "resultado": "El sistema genera un archivo con los registros mostrados en la consulta."
          },
          {
            "escenario": "2",
            "criterio": "Exportación con filtros",
            "contexto": "En caso de que el usuario haya aplicado filtros de búsqueda",
            "evento": "Cuando seleccione Exportar resultados",
            "resultado": "El sistema genera un archivo que contiene únicamente los registros filtrados."
          },
          {
            "escenario": "3",
            "criterio": "Consulta sin resultados",
            "contexto": "En caso de que la búsqueda no contenga registros",
            "evento": "Cuando el usuario intente exportar la consulta",
            "resultado": "El sistema impide la exportación e informa que no existen datos disponibles."
          }
        ]
      }
    ]
  },
  "instalaciones": {
    "title": "Instalaciones institucionales",
    "actions": [
      {
        "label": "Administrar reservas",
        "mode": "upsert",
        "datasets": [
          "instalaciones/reservas"
        ],
        "id": "HU-INS-01 Gestión de instalaciones institucionales",
        "historia": "Como encargado de instalaciones, quiero registrar y administrar las reservas de espacios institucionales, para evitar conflictos y organizar el uso de aulas y otros recursos.",
        "criterios": [
          {
            "escenario": "1",
            "criterio": "Registro de reserva",
            "contexto": "En caso de que el espacio esté disponible en la fecha y horario seleccionados",
            "evento": "Cuando el usuario confirme la reserva",
            "resultado": "El sistema registra la solicitud y marca el espacio como reservado."
          },
          {
            "escenario": "2",
            "criterio": "Prevención de reservas duplicadas",
            "contexto": "En caso de que el espacio ya esté reservado para la misma fecha y horario",
            "evento": "Cuando otro usuario intente reservarlo",
            "resultado": "El sistema impide la reserva e informa que el espacio no está disponible."
          },
          {
            "escenario": "3",
            "criterio": "Cancelación de reserva",
            "contexto": "En caso de que exista una reserva activa",
            "evento": "Cuando el usuario autorizado seleccione Cancelar reserva",
            "resultado": "El sistema cambia el estado de la reserva y libera el espacio para nuevas solicitudes."
          }
        ]
      },
      {
        "label": "Consultar disponibilidad",
        "mode": "availability",
        "datasets": [
          "instalaciones/reservas"
        ],
        "id": "HU-INS-02 Consulta de disponibilidad de instalaciones",
        "historia": "Como usuario autorizado, quiero consultar la disponibilidad de aulas y espacios institucionales, para seleccionar un lugar libre antes de realizar una reserva.",
        "criterios": [
          {
            "escenario": "1",
            "criterio": "Consulta por fecha y horario",
            "contexto": "En caso de que existan espacios registrados",
            "evento": "Cuando el usuario seleccione una fecha y un horario",
            "resultado": "El sistema muestra los espacios disponibles para el periodo seleccionado."
          },
          {
            "escenario": "2",
            "criterio": "Consulta de detalles del espacio",
            "contexto": "En caso de que el usuario encuentre un espacio disponible",
            "evento": "Cuando seleccione Ver detalles",
            "resultado": "El sistema muestra la ubicación, capacidad, recursos disponibles y estado del espacio."
          },
          {
            "escenario": "3",
            "criterio": "Espacios no disponibles",
            "contexto": "En caso de que todos los espacios estén reservados en el periodo seleccionado",
            "evento": "Cuando el usuario realice la consulta",
            "resultado": "El sistema informa que no existen espacios disponibles y permite seleccionar otra fecha u horario."
          }
        ]
      },
      {
        "label": "Administrar espacios",
        "mode": "upsert",
        "datasets": [
          "instalaciones/espacios"
        ],
        "id": "HU-INS-03 Administración de espacios institucionales",
        "historia": "Como encargado de instalaciones, quiero registrar y actualizar las aulas y espacios físicos, para mantener disponible información correcta sobre los recursos de la institución.",
        "criterios": [
          {
            "escenario": "1",
            "criterio": "Registro de espacio",
            "contexto": "En caso de que el encargado complete el nombre, ubicación, capacidad y recursos disponibles",
            "evento": "Cuando presione Registrar espacio",
            "resultado": "El sistema guarda la información y muestra un mensaje de confirmación."
          },
          {
            "escenario": "2",
            "criterio": "Actualización de espacio",
            "contexto": "En caso de que exista un aula o espacio registrado",
            "evento": "Cuando el encargado modifique la capacidad, ubicación o recursos y guarde los cambios",
            "resultado": "El sistema actualiza la información del espacio seleccionado."
          },
          {
            "escenario": "3",
            "criterio": "Espacio fuera de servicio",
            "contexto": "En caso de que un espacio no pueda utilizarse por mantenimiento, daño u otra situación",
            "evento": "Cuando el encargado cambie su estado a No disponible",
            "resultado": "El sistema bloquea nuevas reservas e informa que el espacio se encuentra fuera de servicio."
          }
        ]
      }
    ]
  },
  "mantenimiento": {
    "title": "Gestión de mantenimiento",
    "actions": [
      {
        "label": "Registrar mantenimiento",
        "mode": "upsert",
        "datasets": [
          "mantenimiento/solicitudes"
        ],
        "id": "HU-MANT-01 Gestión de mantenimiento",
        "historia": "Como encargado de mantenimiento, quiero registrar y controlar las labores de mantenimiento de la infraestructura, para dar seguimiento a daños, reparaciones y nuevas instalaciones.",
        "criterios": [
          {
            "escenario": "1",
            "criterio": "Registro de mantenimiento",
            "contexto": "En caso de que se detecte un daño o una necesidad de mantenimiento",
            "evento": "Cuando el usuario complete la información y registre la solicitud",
            "resultado": "El sistema genera el caso con fecha, descripción, ubicación y estado pendiente."
          },
          {
            "escenario": "2",
            "criterio": "Seguimiento de labores",
            "contexto": "En caso de que exista una solicitud de mantenimiento activa",
            "evento": "Cuando el encargado actualice el responsable, las observaciones o el estado",
            "resultado": "El sistema guarda los cambios y actualiza el historial de seguimiento."
          },
          {
            "escenario": "3",
            "criterio": "Cierre de mantenimiento",
            "contexto": "En caso de que la reparación o instalación haya finalizado",
            "evento": "Cuando el encargado registre el resultado y seleccione Finalizado",
            "resultado": "El sistema cierra el caso, registra la fecha de finalización y conserva la evidencia del trabajo realizado."
          }
        ]
      },
      {
        "label": "Asignar y priorizar solicitudes",
        "mode": "edit",
        "datasets": [
          "mantenimiento/solicitudes"
        ],
        "id": "HU-MANT-02 Asignación y priorización de mantenimiento",
        "historia": "Como encargado de mantenimiento, quiero clasificar y asignar las solicitudes de reparación, para atender primero los daños más importantes de la infraestructura.",
        "criterios": [
          {
            "escenario": "1",
            "criterio": "Clasificación de prioridad",
            "contexto": "En caso de que exista una nueva solicitud de mantenimiento",
            "evento": "Cuando el encargado seleccione el nivel de prioridad",
            "resultado": "El sistema clasifica la solicitud como baja, media, alta o urgente."
          },
          {
            "escenario": "2",
            "criterio": "Asignación de responsable",
            "contexto": "En caso de que la solicitud esté pendiente y exista personal disponible",
            "evento": "Cuando el encargado seleccione un responsable",
            "resultado": "El sistema asigna la labor, cambia su estado a Asignada y registra la fecha."
          },
          {
            "escenario": "3",
            "criterio": "Reasignación de la labor",
            "contexto": "En caso de que el responsable original no pueda atender la solicitud",
            "evento": "Cuando el encargado seleccione un nuevo responsable",
            "resultado": "El sistema actualiza la asignación y conserva el historial de responsables."
          }
        ]
      },
      {
        "label": "Programar mantenimiento preventivo",
        "mode": "upsert",
        "datasets": [
          "mantenimiento/programacion"
        ],
        "id": "HU-MANT-03 Programación de mantenimiento preventivo",
        "historia": "Como encargado de mantenimiento, quiero programar labores preventivas, para reducir daños y conservar en buenas condiciones las instalaciones institucionales.",
        "criterios": [
          {
            "escenario": "1",
            "criterio": "Creación de programación",
            "contexto": "En caso de que el encargado seleccione una instalación e indique la fecha y la actividad requerida",
            "evento": "Cuando presione Programar mantenimiento",
            "resultado": "El sistema registra la labor preventiva y muestra un mensaje de confirmación."
          },
          {
            "escenario": "2",
            "criterio": "Recordatorio de mantenimiento",
            "contexto": "En caso de que exista una labor preventiva próxima a realizarse",
            "evento": "Cuando se acerque la fecha programada",
            "resultado": "El sistema notifica al encargado y al responsable asignado."
          },
          {
            "escenario": "3",
            "criterio": "Reprogramación de mantenimiento",
            "contexto": "En caso de que la labor no pueda realizarse en la fecha establecida",
            "evento": "Cuando el encargado seleccione una nueva fecha",
            "resultado": "El sistema actualiza la programación y conserva el registro de la fecha anterior."
          }
        ]
      }
    ]
  },
  "alerta-seguimiento": {
    "title": "Alerta y seguimiento estudiantil",
    "actions": [
      {
        "label": "Abrir caso estudiantil",
        "mode": "create",
        "datasets": [
          "alerta-seguimiento/casos"
        ],
        "id": "HU-AS-01",
        "historia": "Como orientador, deseo iniciar casos de atención estudiantil relacionados con un alumno y su razón, para registrar situaciones académicas, de asistencia o especiales",
        "criterios": [
          {
            "escenario": "1",
            "criterio": "Registro de caso",
            "contexto": "Si el estudiante está presente y el orientador proporciona la razón, la clase y los detalles del caso",
            "evento": "Al elegir Guardar caso",
            "resultado": "El sistema genera un identificador de caso, lo vincula al estudiante y lo establece en estado Abierto"
          },
          {
            "escenario": "2",
            "criterio": "Campos obligatorios",
            "contexto": "Si no se selecciona al estudiante o se registra la razón adecuada",
            "evento": "Al intentar guardar el caso",
            "resultado": "El sistema no registra el caso y señala los campos que faltan"
          },
          {
            "escenario": "3",
            "criterio": "Consulta posterior",
            "contexto": "En caso de que el expediente haya sido almacenado adecuadamente",
            "evento": "Al momento en que el orientador acceda al expediente del estudiante",
            "resultado": "El sistema presenta el caso anotado junto con su fecha, razón y estado vigente"
          }
        ]
      },
      {
        "label": "Asignar responsable",
        "mode": "edit",
        "datasets": [
          "alerta-seguimiento/casos"
        ],
        "id": "HU-AS-02",
        "historia": "Como coordinador de orientación, deseo asignar y modificar al encargado de cada caso, para garantizar que haya una persona responsable de atenderlo",
        "criterios": [
          {
            "escenario": "1",
            "criterio": "Asignación de responsable",
            "contexto": "En caso de que haya un caso activo y un representante competente disponible.",
            "evento": "Al elegir al encargado y guardar la asignación",
            "resultado": "El sistema conecta al funcionario con el caso y exhibe su nombre en el seguimiento"
          },
          {
            "escenario": "2",
            "criterio": "Responsable no válido",
            "contexto": "En el caso de que no se elija un encargado adecuado",
            "evento": "Al intentar verificar la asignación",
            "resultado": "El sistema niega el cambio e indica que debe elegir a un funcionario habilitado"
          },
          {
            "escenario": "3",
            "criterio": "Reasignación",
            "contexto": "Si un caso ya cuenta con un responsable y se requiere reemplazarlo",
            "evento": "Almacene la reasignación y su razón",
            "resultado": "El sistema modifica al responsable y guarda la variación en el registro del caso"
          }
        ]
      },
      {
        "label": "Registrar acción y seguimiento",
        "mode": "create",
        "datasets": [
          "alerta-seguimiento/acciones"
        ],
        "id": "HU-AS-03",
        "historia": "Como orientador comprometido, deseo anotar acciones, observaciones y fechas de seguimiento, para dejar constancia de la asistencia proporcionada y los pasos a seguir",
        "criterios": [
          {
            "escenario": "1",
            "criterio": "Registro de acción",
            "contexto": "Si hay un caso abierto y se especifica la acción realizada, la fecha y la observación",
            "evento": "Al elegir Agregar seguimiento",
            "resultado": "El sistema agrega el seguimiento al caso sin borrar las acciones anteriores."
          },
          {
            "escenario": "2",
            "criterio": "Seguimiento incompleto",
            "contexto": "En caso de que la descripción de la actividad esté vacía",
            "evento": "Al intentar guardar el seguimiento",
            "resultado": "El sistema impide guardarlo y solicita completar la acción realizada."
          },
          {
            "escenario": "3",
            "criterio": "Historial cronológico",
            "contexto": "Si el caso cuenta con dos o más seguimientos registrados",
            "evento": "Cuando el consejero revise el historial",
            "resultado": "El sistema muestra cada acción con fecha, observación y funcionario responsable, ordenada cronológicamente."
          }
        ]
      },
      {
        "label": "Consultar casos pendientes",
        "mode": "pending",
        "datasets": [
          "alerta-seguimiento/casos"
        ],
        "id": "HU-AS-04",
        "historia": "Como orientador, deseo revisar y seleccionar los casos que necesitan atención, para priorizar tareas y ofrecer seguimiento adecuado a los alumnos",
        "criterios": [
          {
            "escenario": "1",
            "criterio": "Consulta de pendientes",
            "contexto": "Si hay casos con estado Abierto o En seguimiento",
            "evento": "Al abrir la lista de casos por resolver",
            "resultado": "El sistema añade el seguimiento al caso sin eliminar las acciones previas"
          },
          {
            "escenario": "2",
            "criterio": "Filtros de búsqueda",
            "contexto": "En caso de que existan situaciones de diferentes estados, fechas o razones",
            "evento": "Al aplicar uno o varios filtros",
            "resultado": "El sistema no permite almacenarlo y pide finalizar la acción realizada"
          },
          {
            "escenario": "3",
            "criterio": "Sin coincidencias",
            "contexto": "Si ningún caso satisface los filtros",
            "evento": "Al realizar la búsqueda",
            "resultado": "El sistema presenta cada acción con la fecha, la observación y el funcionario encargado, organizadas de forma cronológica"
          }
        ]
      },
      {
        "label": "Cerrar o reabrir caso",
        "mode": "caseStatus",
        "datasets": [
          "alerta-seguimiento/casos"
        ],
        "id": "HU-AS-05",
        "historia": "Como orientador encargado, deseo cerrar o reabrir casos con una justificación, para mantener su estado actualizado y preservar la trazabilidad del proceso",
        "criterios": [
          {
            "escenario": "1",
            "criterio": "Cierre de caso",
            "contexto": "Si un caso está en curso y se documenta un cierre de la atención",
            "evento": "Al optar por Cerrar caso",
            "resultado": "El sistema actualiza el estado a Cerrado y documenta la fecha y la conclusión"
          },
          {
            "escenario": "2",
            "criterio": "Conclusión obligatoria",
            "contexto": "Si se intenta finalizar un caso sin documentar su resultado",
            "evento": "Al elegir Confirmar cierre",
            "resultado": "El sistema conserva el caso en curso y pide finalizar la conclusión"
          },
          {
            "escenario": "3",
            "criterio": "Reapertura justificada",
            "contexto": "Si un caso cerrado requiere una nueva intervención",
            "evento": "Al momento en que un usuario permitido registre el motivo y elija Reabrir",
            "resultado": "El sistema altera el estado a En seguimiento y mantiene el historial anterior"
          }
        ]
      }
    ]
  },
  "comunicacion-encargados": {
    "title": "Comunicación con encargados",
    "actions": [
      {
        "label": "Mensaje privado",
        "mode": "create",
        "datasets": [
          "comunicacion-encargados/mensajes"
        ],
        "id": "HU-CE-01",
        "historia": "Como funcionario autorizado, quiero enviar mensajes privados al padre o encargado vinculado con un estudiante, para comunicar situaciones que requieren atención individual.",
        "criterios": [
          {
            "escenario": "1",
            "criterio": "Envío individual",
            "contexto": "En caso de que el estudiante tenga un encargado vinculado y el mensaje tenga asunto y contenido",
            "evento": "Cuando seleccione Enviar mensaje",
            "resultado": "El sistema registra el envío y dirige el mensaje únicamente al encargado seleccionado."
          },
          {
            "escenario": "2",
            "criterio": "Datos faltantes",
            "contexto": "En caso de que falte el destinatario, asunto o contenido del mensaje",
            "evento": "Cuando intente enviarlo",
            "resultado": "El sistema impide el envío e identifica la información requerida."
          },
          {
            "escenario": "3",
            "criterio": "Confidencialidad",
            "contexto": "En caso de que un encargado consulte sus mensajes y existan comunicaciones de otros estudiantes",
            "evento": "Cuando abra su bandeja",
            "resultado": "El sistema muestra solo las comunicaciones de estudiantes asociados a su cuenta."
          }
        ]
      },
      {
        "label": "Aviso por grupo",
        "mode": "group",
        "datasets": [
          "comunicacion-encargados/mensajes"
        ],
        "id": "HU-CE-02",
        "historia": "Como personal administrativo, quiero dirigir avisos a los encargados de una sección o grupo específico, para comunicar información pertinente sin enviarla a toda la institución.",
        "criterios": [
          {
            "escenario": "1",
            "criterio": "Selección de grupo",
            "contexto": "En caso de que exista una sección con estudiantes y encargados vinculados",
            "evento": "Cuando seleccione la sección, redacte el aviso y confirme el envío",
            "resultado": "El sistema envía el aviso a los encargados asociados a esa sección."
          },
          {
            "escenario": "2",
            "criterio": "Vista previa de destinatarios",
            "contexto": "En caso de que se haya elegido un grupo antes de enviar el aviso",
            "evento": "Cuando seleccione Revisar destinatarios",
            "resultado": "El sistema muestra la cantidad de destinatarios y el grupo seleccionado para verificar el alcance."
          },
          {
            "escenario": "3",
            "criterio": "Grupo sin destinatarios",
            "contexto": "En caso de que el grupo seleccionado no tenga encargados vinculados",
            "evento": "Cuando intente confirmar el envío",
            "resultado": "El sistema informa que no hay destinatarios válidos y no realiza el envío."
          }
        ]
      },
      {
        "label": "Convocar o modificar reunión",
        "mode": "upsert",
        "datasets": [
          "comunicacion-encargados/reuniones"
        ],
        "id": "HU-CE-03",
        "historia": "Como docente u orientador, quiero convocar reuniones con encargados indicando motivo, fecha, hora y lugar, para coordinar su participación en asuntos estudiantiles.",
        "criterios": [
          {
            "escenario": "1",
            "criterio": "Convocatoria correcta",
            "contexto": "En caso de que se seleccione al encargado y se complete la fecha, hora, lugar y motivo",
            "evento": "Cuando seleccione Enviar convocatoria",
            "resultado": "El sistema registra y comunica los datos de la reunión al destinatario."
          },
          {
            "escenario": "2",
            "criterio": "Validación de reunión",
            "contexto": "En caso de que falten la fecha o la hora de la reunión",
            "evento": "Cuando intente enviar la convocatoria",
            "resultado": "El sistema impide el envío y solicita completar la información."
          },
          {
            "escenario": "3",
            "criterio": "Cambio de convocatoria",
            "contexto": "En caso de que exista una convocatoria y se requiera cambiar su fecha u hora",
            "evento": "Cuando el funcionario autorizado guarde la modificación",
            "resultado": "El sistema actualiza la convocatoria y comunica los nuevos datos a sus destinatarios."
          }
        ]
      },
      {
        "label": "Bandeja de mensajes",
        "mode": "detail",
        "datasets": [
          "comunicacion-encargados/mensajes"
        ],
        "id": "HU-CE-04",
        "historia": "Como padre o encargado legal, quiero consultar los mensajes dirigidos a mí y a los estudiantes bajo mi responsabilidad, para mantenerme informado de las comunicaciones de la institución.",
        "criterios": [
          {
            "escenario": "1",
            "criterio": "Consulta de bandeja",
            "contexto": "En caso de que el encargado haya iniciado sesión y tenga mensajes asignados",
            "evento": "Cuando ingrese a Comunicaciones",
            "resultado": "El sistema muestra asunto, remitente, fecha y contenido de sus mensajes."
          },
          {
            "escenario": "2",
            "criterio": "Filtrado de mensajes",
            "contexto": "En caso de que el encargado tenga varios mensajes recibidos",
            "evento": "Cuando filtre por fecha o asunto",
            "resultado": "El sistema presenta únicamente las comunicaciones que coinciden con los filtros."
          },
          {
            "escenario": "3",
            "criterio": "Bandeja vacía",
            "contexto": "En caso de que el encargado todavía no tenga comunicaciones",
            "evento": "Cuando abra la bandeja",
            "resultado": "El sistema indica que no existen mensajes disponibles sin mostrar datos de otros usuarios."
          }
        ]
      },
      {
        "label": "Historial de comunicaciones",
        "mode": "report",
        "datasets": [
          "comunicacion-encargados/mensajes",
          "comunicacion-encargados/reuniones"
        ],
        "id": "HU-CE-05",
        "historia": "Como funcionario autorizado, quiero consultar el historial de comunicaciones enviadas y sus destinatarios, para verificar qué información se remitió y cuándo.",
        "criterios": [
          {
            "escenario": "1",
            "criterio": "Historial de envíos",
            "contexto": "En caso de que el funcionario haya enviado comunicaciones previamente",
            "evento": "Cuando abra el historial de envíos",
            "resultado": "El sistema muestra cada comunicación con fecha, asunto, destinatario y estado registrado."
          },
          {
            "escenario": "2",
            "criterio": "Consulta por destinatario",
            "contexto": "En caso de que existan varios envíos a distintos encargados",
            "evento": "Cuando filtre el historial por estudiante o destinatario",
            "resultado": "El sistema muestra solo las comunicaciones relacionadas con la búsqueda y permitidas al usuario."
          },
          {
            "escenario": "3",
            "criterio": "Acceso restringido",
            "contexto": "En caso de que un usuario sin permisos intente revisar comunicaciones de otro funcionario",
            "evento": "Cuando solicite abrir ese historial",
            "resultado": "El sistema deniega la consulta y no expone el contenido de los mensajes."
          }
        ]
      }
    ]
  },
  "analitica": {
    "title": "Analítica institucional",
    "actions": [
      {
        "label": "Panel consolidado de indicadores",
        "mode": "report",
        "datasets": [
          "analitica/indicadores"
        ],
        "id": "HU-AI-01",
        "historia": "Como director, deseo observar indicadores consolidados de asistencia, ventas, inventario y seguimiento escolar, para tener una visión general de la institución",
        "criterios": [
          {
            "escenario": "1",
            "criterio": "Panel de indicadores",
            "contexto": "Si hay antecedentes en los diferentes módulos y el director tiene autorizaciones",
            "evento": "Al abrir el panel de análisis",
            "resultado": "El sistema muestra indicadores resumidos por sector y el tiempo solicitado"
          },
          {
            "escenario": "2",
            "criterio": "Actualización de período",
            "contexto": "Si el director modifica el plazo de consulta",
            "evento": "Al implementar el nuevo intervalo de fechas",
            "resultado": "El sistema vuelve a calcular los indicadores usando solamente los registros del período"
          },
          {
            "escenario": "3",
            "criterio": "Área sin registros",
            "contexto": "Si alguna de las áreas carece de información en el período",
            "evento": "Al cargar el panel",
            "resultado": "El sistema clasifica esa zona como Sin datos, sin mostrar cifras inventadas"
          }
        ]
      },
      {
        "label": "Análisis de asistencia",
        "mode": "report",
        "datasets": [
          "analitica/asistencia"
        ],
        "id": "HU-AI-02",
        "historia": "Como responsable, deseo examinar los índices y patrones de asistencia por período y sección, con el fin de detectar variaciones que requieran una revisión académica",
        "criterios": [
          {
            "escenario": "1",
            "criterio": "Resumen de asistencia",
            "contexto": "En caso de que haya registros de asistencia por sección y período",
            "evento": "Al elegir Generar análisis de asistencia",
            "resultado": "El sistema muestra totales y porcentajes de asistencias, faltas y retrasos por sección"
          },
          {
            "escenario": "2",
            "criterio": "Comparación de períodos",
            "contexto": "Si hay información de dos períodos elegidos",
            "evento": "Al elegir Generar análisis de asistencia",
            "resultado": "El sistema presenta las variaciones en los indicadores de asistencia entre los dos grupos"
          },
          {
            "escenario": "3",
            "criterio": "Rango inválido",
            "contexto": "Si la fecha de inicio es después de la fecha de conclusión",
            "evento": "Al solicitar el análisis",
            "resultado": "El sistema no acepta el rango y señala que es necesario ajustar las fechas"
          }
        ]
      },
      {
        "label": "Análisis de ventas e inventario",
        "mode": "report",
        "datasets": [
          "analitica/comercial"
        ],
        "id": "HU-AI-03",
        "historia": "Como gestor, deseo examinar datos consolidados de ventas y variaciones de inventario, para respaldar decisiones de aprovisionamiento institucional",
        "criterios": [
          {
            "escenario": "1",
            "criterio": "Resumen comercial",
            "contexto": "Si hay ventas y movimientos de inventario documentados",
            "evento": "Cuando seleccione el reporte comercial y el período",
            "resultado": "El sistema muestra los totales de ventas y los productos más vendidos del periodo"
          },
          {
            "escenario": "2",
            "criterio": "Filtro por categoría",
            "contexto": "Si hay productos de diferentes categorías",
            "evento": "Cuando aplique una categoría al reporte",
            "resultado": "El sistema vuelve a calcular los resultados teniendo en cuenta únicamente los artículos de esa categoría"
          },
          {
            "escenario": "3",
            "criterio": "Datos insuficientes",
            "contexto": "En caso de que no haya transacciones para la selección",
            "evento": "Cuando genere el reporte",
            "resultado": "El sistema muestra \"Sin datos disponibles\" y no considera la falta de registros como ventas efectuadas"
          }
        ]
      },
      {
        "label": "Análisis de casos estudiantiles",
        "mode": "report",
        "datasets": [
          "analitica/casos"
        ],
        "id": "HU-AI-04",
        "historia": "Como director o asesor autorizado, deseo examinar la cantidad de casos estudiantiles según motivo, estado y periodo, con el fin de valorar la carga de atención institucional",
        "criterios": [
          {
            "escenario": "1",
            "criterio": "Distribución de casos",
            "contexto": "En caso de que haya registros de seguimiento académico de estudiantes",
            "evento": "Al realizar el análisis de casos",
            "resultado": "El sistema presenta los conteos organizados según motivo y estado"
          },
          {
            "escenario": "2",
            "criterio": "Filtros analíticos",
            "contexto": "Si el usuario escoge un período o estado particular",
            "evento": "Al aplicar los filtros al informe",
            "resultado": "El sistema renueva los indicadores con los casos que se ajustan a los criterios"
          },
          {
            "escenario": "3",
            "criterio": "Protección de información",
            "contexto": "Si el usuario no cuenta con autorización para acceder a información personal de casos",
            "evento": "Al ingresar al informe consolidado",
            "resultado": "El sistema restringe la visualización a los indicadores permitidos y oculta la información personal"
          }
        ]
      },
      {
        "label": "Comparación de períodos",
        "mode": "compare",
        "datasets": [
          "analitica/indicadores"
        ],
        "id": "HU-AI-05",
        "historia": "Como director, deseo analizar indicadores institucionales a través de diferentes períodos y observar tendencias históricas, para respaldar decisiones y identificar variaciones",
        "criterios": [
          {
            "escenario": "1",
            "criterio": "Comparación temporal",
            "contexto": "Si hay datos comparables para dos intervalos",
            "evento": "Al elegir el indicador y los intervalos a comparar",
            "resultado": "El sistema presenta los dos resultados y la diferencia calculada entre éstos"
          },
          {
            "escenario": "2",
            "criterio": "Tendencia histórica",
            "contexto": "Si existen registros de distintos períodos para un indicador",
            "evento": "Al elegir el indicador y los intervalos a comparar",
            "resultado": "El sistema muestra la evolución histórica del indicador y delimita de manera precisa los períodos revisados"
          },
          {
            "escenario": "3",
            "criterio": "Historial insuficiente",
            "contexto": "Si el indicador solo cuenta con datos de un período",
            "evento": "Al intentar revisar una tendencia",
            "resultado": "El sistema señala que no existen suficientes períodos para realizar comparaciones y se abstiene de presentar conclusiones sin apoyo"
          }
        ]
      }
    ]
  },
  "grupos-horarios": {
    "title": "Grupos y horarios",
    "actions": [
      {
        "label": "Administrar estructura académica",
        "mode": "upsert",
        "datasets": [
          "grupos-horarios/estructura"
        ],
        "id": "HU-GH-01",
        "historia": "Como administrador académico, deseo manejar niveles, secciones, materias, grupos y períodos para conservar ordenada la estructura académica del liceo",
        "criterios": [
          {
            "escenario": "1",
            "criterio": "Registro de estructura",
            "contexto": "Si se llenan los datos requeridos de un nivel, sección, materia, grupo o período",
            "evento": "Cuando seleccione Guardar",
            "resultado": "El sistema documenta el componente y lo presenta en la organización académica"
          },
          {
            "escenario": "2",
            "criterio": "Datos obligatorios",
            "contexto": "Si se deja de lado el nombre o intervalo necesario",
            "evento": "Cuando intente guardar el registro",
            "resultado": "El sistema no retiene la información y señala los datos ausentes"
          },
          {
            "escenario": "3",
            "criterio": "Evitar duplicados",
            "contexto": "Si ya hay una sección con el mismo identificador en el mismo nivel y período",
            "evento": "Cuando intente crearla nuevamente",
            "resultado": "El sistema indica la duplicidad y no genera una segunda sección idéntica"
          }
        ]
      },
      {
        "label": "Asignar docentes",
        "mode": "upsert",
        "datasets": [
          "grupos-horarios/asignaciones"
        ],
        "id": "HU-GH-02",
        "historia": "Como administrador académico, deseo asignar profesores a materias y grupos en cada ciclo, para estructurar quién enseña cada asignatura",
        "criterios": [
          {
            "escenario": "1",
            "criterio": "Asignación de docente",
            "contexto": "Si se llenan los datos requeridos de un nivel, sección, materia, grupo o período",
            "evento": "Cuando confirme la asignación",
            "resultado": "El sistema vincula al profesor con la asignatura, el grupo y el período elegidos"
          },
          {
            "escenario": "2",
            "criterio": "Datos incompletos",
            "contexto": "Si se deja de lado el nombre o intervalo necesario",
            "evento": "Cuando intente guardar la asignación",
            "resultado": "El sistema pide la información que falta y no establece la relación"
          },
          {
            "escenario": "3",
            "criterio": "Cambio de docente",
            "contexto": "Si ya hay una sección con el mismo identificador en el mismo nivel y período",
            "evento": "Cuando guarde el nuevo responsable",
            "resultado": "El sistema actualiza la asignación sin repetir la misma materia y el mismo grupo en el período"
          }
        ]
      },
      {
        "label": "Asignar y trasladar estudiantes",
        "mode": "transfer",
        "datasets": [
          "grupos-horarios/estudiantes"
        ],
        "id": "HU-GH-03",
        "historia": "Como gestor académico, deseo asignar y mover estudiantes entre secciones por periodo, para actualizar la composición de los grupos",
        "criterios": [
          {
            "escenario": "1",
            "criterio": "Asignación de estudiante",
            "contexto": "Si el alumno está matriculado y hay una sección activa disponible",
            "evento": "Cuando confirme la asignación al período",
            "resultado": "El sistema conecta al estudiante con la sección elegida"
          },
          {
            "escenario": "2",
            "criterio": "Duplicidad de sección",
            "contexto": "Si el estudiante ya está colocado en una sección del mismo período",
            "evento": "Cuando intente asignarlo a otra sin realizar un traslado",
            "resultado": "El sistema previene una asignación incompatible a la vez e indica que se debe utilizar la opción Trasladar"
          },
          {
            "escenario": "3",
            "criterio": "Traslado de sección",
            "contexto": "Si un alumno requiere trasladarse de sección durante un lapso",
            "evento": "Cuando el administrador confirme el traslado",
            "resultado": "El sistema renueva su sección actual y mantiene la información de la sección previa"
          }
        ]
      },
      {
        "label": "Administrar horarios",
        "mode": "upsert",
        "datasets": [
          "grupos-horarios/horarios"
        ],
        "id": "HU-GH-04",
        "historia": "Como administrador académico, deseo registrar y modificar horarios de clase por grupo, profesor y materia, con el fin de organizar las lecciones y prevenir conflictos de horario",
        "criterios": [
          {
            "escenario": "1",
            "criterio": "Asignación de horario",
            "contexto": "Si se opta por un grupo, asignatura, profesor, día y horario disponibles",
            "evento": "Cuando seleccione Guardar horario",
            "resultado": "El sistema anota la clase en el horario del grupo pertinente"
          },
          {
            "escenario": "2",
            "criterio": "Choque de horarios",
            "contexto": "Si el profesor o grupo ya cuenta con una lección programada en el mismo horario",
            "evento": "Cuando intente guardar el horario",
            "resultado": "El sistema evita la asignación y indica el conflicto encontrado"
          },
          {
            "escenario": "3",
            "criterio": "Reprogramación",
            "contexto": "Si hay una lección y se escoge un nuevo intervalo sin conflictos",
            "evento": "Cuando confirme el cambio de horario",
            "resultado": "El sistema renueva la lección y presenta el horario actual del grupo"
          }
        ]
      },
      {
        "label": "Consultar asignaciones y horarios",
        "mode": "list",
        "datasets": [
          "grupos-horarios/horarios",
          "grupos-horarios/asignaciones"
        ],
        "id": "HU-GH-05",
        "historia": "Como profesor o administrador educativo, deseo revisar la distribución de clases, materias y horarios por periodo, con el fin de conocer las asignaciones actuales",
        "criterios": [
          {
            "escenario": "1",
            "criterio": "Consulta de asignaciones",
            "contexto": "Si hay grupos y profesores asignados al período académico",
            "evento": "Cuando el usuario abra la consulta correspondiente",
            "resultado": "El sistema presenta las asignaturas y grupos designados de acuerdo a sus permisos"
          },
          {
            "escenario": "2",
            "criterio": "Filtros académicos",
            "contexto": "Si hay múltiples grupos o intervalos",
            "evento": "Cuando aplique filtros por docente, sección o período",
            "resultado": "El sistema exhibe solamente las asignaciones que coinciden"
          },
          {
            "escenario": "3",
            "criterio": "Sin asignaciones",
            "contexto": "Si no hay resultados para los filtros elegidos",
            "evento": "Cuando realice la consulta",
            "resultado": "El sistema exhibe solamente las asignaciones que coinciden"
          }
        ]
      }
    ]
  }
};
export const datosIniciales = {
  "inicio-sesion/cuentas": {
    "fields": [
      {
        "label": "Usuario",
        "type": "email",
        "required": true
      },
      {
        "label": "Nombre",
        "type": "text",
        "required": true
      },
      {
        "label": "Rol",
        "type": "select",
        "required": true,
        "options": [
          "Administrador",
          "Docente",
          "Encargado"
        ]
      },
      {
        "label": "Estado",
        "type": "select",
        "required": true,
        "options": [
          "Activo",
          "Inactivo"
        ]
      }
    ],
    "rows": [
      {
        "id": "demo-1",
        "Usuario": "demo@ejemplo.test",
        "Nombre": "Cuenta de ejemplo",
        "Rol": "Administrador",
        "Estado": "Activo"
      }
    ]
  },
  "inicio-sesion/roles": {
    "fields": [
      {
        "label": "Rol",
        "type": "text",
        "required": true
      },
      {
        "label": "Permisos",
        "type": "textarea",
        "required": true
      }
    ],
    "rows": [
      {
        "id": "demo-1",
        "Rol": "Docente",
        "Permisos": "Consulta de asistencia"
      }
    ]
  },
  "personas/personas": {
    "fields": [
      {
        "label": "Identificación",
        "type": "text",
        "required": true
      },
      {
        "label": "Nombre",
        "type": "text",
        "required": true
      },
      {
        "label": "Tipo",
        "type": "select",
        "required": true,
        "options": [
          "Estudiante",
          "Docente",
          "Administrativo"
        ]
      },
      {
        "label": "Correo",
        "type": "email",
        "required": true
      },
      {
        "label": "Sección o puesto",
        "type": "text",
        "required": true
      },
      {
        "label": "Estado",
        "type": "select",
        "required": true,
        "options": [
          "Activo",
          "Inactivo"
        ]
      }
    ],
    "rows": [
      {
        "id": "demo-1",
        "Identificación": "DEMO-01",
        "Nombre": "Estudiante de ejemplo",
        "Tipo": "Estudiante",
        "Correo": "estudiante@ejemplo.test",
        "Sección o puesto": "7-A",
        "Estado": "Activo"
      }
    ]
  },
  "personas/vinculos": {
    "fields": [
      {
        "label": "Persona",
        "type": "text",
        "required": true
      },
      {
        "label": "Tipo",
        "type": "select",
        "required": true,
        "options": [
          "Estudiante",
          "Docente",
          "Administrativo"
        ]
      },
      {
        "label": "Encargado o departamento",
        "type": "text",
        "required": true
      },
      {
        "label": "Información adicional",
        "type": "textarea",
        "required": true
      }
    ],
    "rows": [
      {
        "id": "demo-1",
        "Persona": "DEMO-01",
        "Tipo": "Estudiante",
        "Encargado o departamento": "Encargado de ejemplo",
        "Información adicional": "Sección 7-A"
      }
    ]
  },
  "asistencia/marcas": {
    "fields": [
      {
        "label": "Persona",
        "type": "text",
        "required": true
      },
      {
        "label": "Tipo",
        "type": "select",
        "required": true,
        "options": [
          "Estudiante",
          "Docente",
          "Administrativo"
        ]
      },
      {
        "label": "Fecha",
        "type": "date",
        "required": true
      },
      {
        "label": "Hora",
        "type": "time",
        "required": true
      },
      {
        "label": "Movimiento",
        "type": "select",
        "required": true,
        "options": [
          "Entrada",
          "Salida"
        ]
      },
      {
        "label": "Sección o puesto",
        "type": "text",
        "required": true
      }
    ],
    "rows": [
      {
        "id": "demo-1",
        "Persona": "Estudiante de ejemplo",
        "Tipo": "Estudiante",
        "Fecha": "2026-12-01",
        "Hora": "07:00",
        "Movimiento": "Entrada",
        "Sección o puesto": "7-A"
      }
    ]
  },
  "asistencia/incidencias": {
    "fields": [
      {
        "label": "Persona",
        "type": "text",
        "required": true
      },
      {
        "label": "Fecha",
        "type": "date",
        "required": true
      },
      {
        "label": "Tipo",
        "type": "select",
        "required": true,
        "options": [
          "Ausencia",
          "Tardía"
        ]
      },
      {
        "label": "Justificación",
        "type": "textarea",
        "required": true
      },
      {
        "label": "Estado",
        "type": "select",
        "required": true,
        "options": [
          "Pendiente",
          "Justificada"
        ]
      }
    ],
    "rows": [
      {
        "id": "demo-1",
        "Persona": "Estudiante de ejemplo",
        "Fecha": "2026-12-01",
        "Tipo": "Tardía",
        "Justificación": "Transporte",
        "Estado": "Justificada"
      }
    ]
  },
  "asistencia/salidas": {
    "fields": [
      {
        "label": "Estudiante",
        "type": "text",
        "required": true
      },
      {
        "label": "Fecha",
        "type": "date",
        "required": true
      },
      {
        "label": "Hora",
        "type": "time",
        "required": true
      },
      {
        "label": "Motivo",
        "type": "textarea",
        "required": true
      },
      {
        "label": "Autorizado por",
        "type": "text",
        "required": true
      }
    ],
    "rows": [
      {
        "id": "demo-1",
        "Estudiante": "Estudiante de ejemplo",
        "Fecha": "2026-12-01",
        "Hora": "11:00",
        "Motivo": "Cita",
        "Autorizado por": "Encargado de ejemplo"
      }
    ]
  },
  "productos/productos": {
    "fields": [
      {
        "label": "Código",
        "type": "text",
        "required": true
      },
      {
        "label": "Nombre",
        "type": "text",
        "required": true
      },
      {
        "label": "Descripción",
        "type": "textarea",
        "required": true
      },
      {
        "label": "Precio",
        "type": "number",
        "required": true
      },
      {
        "label": "Categoría",
        "type": "text",
        "required": true
      },
      {
        "label": "Estado",
        "type": "select",
        "required": true,
        "options": [
          "Activo",
          "Inactivo"
        ]
      }
    ],
    "rows": [
      {
        "id": "demo-1",
        "Código": "P-001",
        "Nombre": "Cuaderno",
        "Descripción": "Cuaderno de ejemplo",
        "Precio": "1200",
        "Categoría": "Útiles",
        "Estado": "Activo"
      }
    ]
  },
  "productos/categorias": {
    "fields": [
      {
        "label": "Nombre",
        "type": "text",
        "required": true
      },
      {
        "label": "Descripción",
        "type": "textarea",
        "required": true
      }
    ],
    "rows": [
      {
        "id": "demo-1",
        "Nombre": "Útiles",
        "Descripción": "Material escolar"
      }
    ]
  },
  "inventario/existencias": {
    "fields": [
      {
        "label": "Producto",
        "type": "text",
        "required": true
      },
      {
        "label": "Cantidad",
        "type": "number",
        "required": true
      },
      {
        "label": "Mínimo",
        "type": "number",
        "required": true
      }
    ],
    "rows": [
      {
        "id": "demo-1",
        "Producto": "Cuaderno",
        "Cantidad": "25",
        "Mínimo": "10"
      },
      {
        "id": "demo-2",
        "Producto": "Lápiz",
        "Cantidad": "4",
        "Mínimo": "10"
      }
    ]
  },
  "inventario/movimientos": {
    "fields": [
      {
        "label": "Producto",
        "type": "text",
        "required": true
      },
      {
        "label": "Fecha",
        "type": "date",
        "required": true
      },
      {
        "label": "Tipo",
        "type": "select",
        "required": true,
        "options": [
          "Entrada",
          "Salida",
          "Ajuste"
        ]
      },
      {
        "label": "Unidades",
        "type": "number",
        "required": true
      },
      {
        "label": "Motivo",
        "type": "textarea",
        "required": true
      }
    ],
    "rows": [
      {
        "id": "demo-1",
        "Producto": "Cuaderno",
        "Fecha": "2026-12-01",
        "Tipo": "Entrada",
        "Unidades": "25",
        "Motivo": "Carga de ejemplo"
      }
    ]
  },
  "ventas/ventas": {
    "fields": [
      {
        "label": "Comprobante",
        "type": "text",
        "required": true
      },
      {
        "label": "Fecha",
        "type": "date",
        "required": true
      },
      {
        "label": "Producto",
        "type": "text",
        "required": true
      },
      {
        "label": "Cantidad",
        "type": "number",
        "required": true
      },
      {
        "label": "Precio unitario",
        "type": "number",
        "required": true
      },
      {
        "label": "Total",
        "type": "number",
        "required": true
      },
      {
        "label": "Estado",
        "type": "select",
        "required": true,
        "options": [
          "Registrada",
          "Anulada"
        ]
      }
    ],
    "rows": [
      {
        "id": "demo-1",
        "Comprobante": "V-001",
        "Fecha": "2026-12-01",
        "Producto": "Cuaderno",
        "Cantidad": "2",
        "Precio unitario": "1200",
        "Total": "2400",
        "Estado": "Registrada"
      }
    ]
  },
  "sitio-web/contenido": {
    "fields": [
      {
        "label": "Título",
        "type": "text",
        "required": true
      },
      {
        "label": "Sección",
        "type": "text",
        "required": true
      },
      {
        "label": "Contenido",
        "type": "textarea",
        "required": true
      },
      {
        "label": "Estado",
        "type": "select",
        "required": true,
        "options": [
          "Borrador",
          "Publicado"
        ]
      }
    ],
    "rows": [
      {
        "id": "demo-1",
        "Título": "Bienvenida",
        "Sección": "Inicio",
        "Contenido": "Información de ejemplo",
        "Estado": "Publicado"
      }
    ]
  },
  "sitio-web/secciones": {
    "fields": [
      {
        "label": "Nombre",
        "type": "text",
        "required": true
      },
      {
        "label": "Orden",
        "type": "number",
        "required": true
      },
      {
        "label": "Estado",
        "type": "select",
        "required": true,
        "options": [
          "Visible",
          "Oculta"
        ]
      }
    ],
    "rows": [
      {
        "id": "demo-1",
        "Nombre": "Inicio",
        "Orden": "1",
        "Estado": "Visible"
      }
    ]
  },
  "sitio-web/servicios": {
    "fields": [
      {
        "label": "Servicio",
        "type": "text",
        "required": true
      },
      {
        "label": "Descripción",
        "type": "textarea",
        "required": true
      },
      {
        "label": "Correo",
        "type": "email",
        "required": true
      },
      {
        "label": "Teléfono",
        "type": "tel",
        "required": true
      }
    ],
    "rows": [
      {
        "id": "demo-1",
        "Servicio": "Secretaría",
        "Descripción": "Atención al público",
        "Correo": "secretaria@ejemplo.test",
        "Teléfono": "0000-0000"
      }
    ]
  },
  "comunicados/comunicados": {
    "fields": [
      {
        "label": "Título",
        "type": "text",
        "required": true
      },
      {
        "label": "Fecha",
        "type": "date",
        "required": true
      },
      {
        "label": "Audiencia",
        "type": "select",
        "required": true,
        "options": [
          "Comunidad",
          "Estudiantes",
          "Personal",
          "Encargados"
        ]
      },
      {
        "label": "Mensaje",
        "type": "textarea",
        "required": true
      },
      {
        "label": "Estado",
        "type": "select",
        "required": true,
        "options": [
          "Borrador",
          "Publicado"
        ]
      }
    ],
    "rows": [
      {
        "id": "demo-1",
        "Título": "Reunión informativa",
        "Fecha": "2026-12-01",
        "Audiencia": "Comunidad",
        "Mensaje": "Comunicado de demostración",
        "Estado": "Borrador"
      }
    ]
  },
  "informacion/registros": {
    "fields": [
      {
        "label": "Título",
        "type": "text",
        "required": true
      },
      {
        "label": "Área",
        "type": "select",
        "required": true,
        "options": [
          "Académica",
          "Administrativa"
        ]
      },
      {
        "label": "Origen",
        "type": "text",
        "required": true
      },
      {
        "label": "Fecha",
        "type": "date",
        "required": true
      },
      {
        "label": "Descripción",
        "type": "textarea",
        "required": true
      }
    ],
    "rows": [
      {
        "id": "demo-1",
        "Título": "Resumen de matrícula",
        "Área": "Académica",
        "Origen": "Personas",
        "Fecha": "2026-12-01",
        "Descripción": "Registro ficticio"
      }
    ]
  },
  "informacion/sincronizaciones": {
    "fields": [
      {
        "label": "Módulo",
        "type": "text",
        "required": true
      },
      {
        "label": "Fecha",
        "type": "date",
        "required": true
      },
      {
        "label": "Estado",
        "type": "select",
        "required": true,
        "options": [
          "Completada",
          "Pendiente",
          "Error"
        ]
      }
    ],
    "rows": [
      {
        "id": "demo-1",
        "Módulo": "Personas",
        "Fecha": "2026-12-01",
        "Estado": "Completada"
      }
    ]
  },
  "respaldos/copias": {
    "fields": [
      {
        "label": "Nombre",
        "type": "text",
        "required": true
      },
      {
        "label": "Fecha",
        "type": "date",
        "required": true
      },
      {
        "label": "Alcance",
        "type": "select",
        "required": true,
        "options": [
          "Completo",
          "Académico",
          "Administrativo"
        ]
      },
      {
        "label": "Estado",
        "type": "select",
        "required": true,
        "options": [
          "Disponible",
          "Verificado",
          "Restaurado"
        ]
      }
    ],
    "rows": [
      {
        "id": "demo-1",
        "Nombre": "Copia de ejemplo",
        "Fecha": "2026-12-01",
        "Alcance": "Completo",
        "Estado": "Disponible"
      }
    ]
  },
  "respaldos/programacion": {
    "fields": [
      {
        "label": "Nombre",
        "type": "text",
        "required": true
      },
      {
        "label": "Frecuencia",
        "type": "select",
        "required": true,
        "options": [
          "Diaria",
          "Semanal",
          "Mensual"
        ]
      },
      {
        "label": "Hora",
        "type": "time",
        "required": true
      },
      {
        "label": "Estado",
        "type": "select",
        "required": true,
        "options": [
          "Activa",
          "Inactiva"
        ]
      }
    ],
    "rows": [
      {
        "id": "demo-1",
        "Nombre": "Respaldo semanal",
        "Frecuencia": "Semanal",
        "Hora": "18:00",
        "Estado": "Activa"
      }
    ]
  },
  "auditoria/eventos": {
    "fields": [
      {
        "label": "Fecha",
        "type": "date",
        "required": true
      },
      {
        "label": "Usuario",
        "type": "text",
        "required": true
      },
      {
        "label": "Módulo",
        "type": "text",
        "required": true
      },
      {
        "label": "Acción",
        "type": "text",
        "required": true
      },
      {
        "label": "Antes",
        "type": "textarea",
        "required": true
      },
      {
        "label": "Después",
        "type": "textarea",
        "required": true
      }
    ],
    "rows": [
      {
        "id": "demo-1",
        "Fecha": "2026-12-01",
        "Usuario": "Usuario de ejemplo",
        "Módulo": "Personas",
        "Acción": "Actualización",
        "Antes": "Activo",
        "Después": "Inactivo"
      }
    ]
  },
  "consultas/consultas": {
    "fields": [
      {
        "label": "Registro",
        "type": "text",
        "required": true
      },
      {
        "label": "Área",
        "type": "select",
        "required": true,
        "options": [
          "Académica",
          "Administrativa"
        ]
      },
      {
        "label": "Rol",
        "type": "select",
        "required": true,
        "options": [
          "Administrador",
          "Docente",
          "Encargado"
        ]
      },
      {
        "label": "Detalle",
        "type": "textarea",
        "required": true
      }
    ],
    "rows": [
      {
        "id": "demo-1",
        "Registro": "Matrícula de ejemplo",
        "Área": "Académica",
        "Rol": "Administrador",
        "Detalle": "Datos ficticios"
      }
    ]
  },
  "tramites/solicitudes": {
    "fields": [
      {
        "label": "Solicitante",
        "type": "text",
        "required": true
      },
      {
        "label": "Tipo",
        "type": "select",
        "required": true,
        "options": [
          "Constancia",
          "Certificación",
          "Otro"
        ]
      },
      {
        "label": "Fecha",
        "type": "date",
        "required": true
      },
      {
        "label": "Descripción",
        "type": "textarea",
        "required": true
      },
      {
        "label": "Estado",
        "type": "select",
        "required": true,
        "options": [
          "Pendiente",
          "En revisión",
          "Resuelto"
        ]
      }
    ],
    "rows": [
      {
        "id": "demo-1",
        "Solicitante": "Solicitante de ejemplo",
        "Tipo": "Constancia",
        "Fecha": "2026-12-01",
        "Descripción": "Solicitud ficticia",
        "Estado": "Pendiente"
      }
    ]
  },
  "instalaciones/reservas": {
    "fields": [
      {
        "label": "Espacio",
        "type": "text",
        "required": true
      },
      {
        "label": "Responsable",
        "type": "text",
        "required": true
      },
      {
        "label": "Fecha",
        "type": "date",
        "required": true
      },
      {
        "label": "Inicio",
        "type": "time",
        "required": true
      },
      {
        "label": "Fin",
        "type": "time",
        "required": true
      },
      {
        "label": "Estado",
        "type": "select",
        "required": true,
        "options": [
          "Reservada",
          "Cancelada"
        ]
      }
    ],
    "rows": [
      {
        "id": "demo-1",
        "Espacio": "Aula 01",
        "Responsable": "Docente de ejemplo",
        "Fecha": "2026-12-01",
        "Inicio": "09:00",
        "Fin": "10:00",
        "Estado": "Reservada"
      }
    ]
  },
  "instalaciones/espacios": {
    "fields": [
      {
        "label": "Nombre",
        "type": "text",
        "required": true
      },
      {
        "label": "Capacidad",
        "type": "number",
        "required": true
      },
      {
        "label": "Tipo",
        "type": "select",
        "required": true,
        "options": [
          "Aula",
          "Laboratorio",
          "Auditorio",
          "Otro"
        ]
      },
      {
        "label": "Estado",
        "type": "select",
        "required": true,
        "options": [
          "Disponible",
          "Inactivo"
        ]
      }
    ],
    "rows": [
      {
        "id": "demo-1",
        "Nombre": "Aula 01",
        "Capacidad": "30",
        "Tipo": "Aula",
        "Estado": "Disponible"
      }
    ]
  },
  "mantenimiento/solicitudes": {
    "fields": [
      {
        "label": "Espacio",
        "type": "text",
        "required": true
      },
      {
        "label": "Descripción",
        "type": "textarea",
        "required": true
      },
      {
        "label": "Fecha",
        "type": "date",
        "required": true
      },
      {
        "label": "Responsable",
        "type": "text",
        "required": true
      },
      {
        "label": "Prioridad",
        "type": "select",
        "required": true,
        "options": [
          "Baja",
          "Media",
          "Alta"
        ]
      },
      {
        "label": "Estado",
        "type": "select",
        "required": true,
        "options": [
          "Pendiente",
          "En proceso",
          "Resuelto"
        ]
      }
    ],
    "rows": [
      {
        "id": "demo-1",
        "Espacio": "Aula 01",
        "Descripción": "Revisión de iluminación",
        "Fecha": "2026-12-01",
        "Responsable": "Técnico de ejemplo",
        "Prioridad": "Media",
        "Estado": "Pendiente"
      }
    ]
  },
  "mantenimiento/programacion": {
    "fields": [
      {
        "label": "Actividad",
        "type": "text",
        "required": true
      },
      {
        "label": "Espacio",
        "type": "text",
        "required": true
      },
      {
        "label": "Fecha",
        "type": "date",
        "required": true
      },
      {
        "label": "Responsable",
        "type": "text",
        "required": true
      },
      {
        "label": "Frecuencia",
        "type": "select",
        "required": true,
        "options": [
          "Mensual",
          "Trimestral",
          "Anual"
        ]
      },
      {
        "label": "Estado",
        "type": "select",
        "required": true,
        "options": [
          "Programada",
          "Completada"
        ]
      }
    ],
    "rows": [
      {
        "id": "demo-1",
        "Actividad": "Revisión preventiva",
        "Espacio": "Aula 01",
        "Fecha": "2026-12-15",
        "Responsable": "Técnico de ejemplo",
        "Frecuencia": "Mensual",
        "Estado": "Programada"
      }
    ]
  },
  "alerta-seguimiento/casos": {
    "fields": [
      {
        "label": "Código",
        "type": "text",
        "required": true
      },
      {
        "label": "Estudiante",
        "type": "text",
        "required": true
      },
      {
        "label": "Motivo",
        "type": "select",
        "required": true,
        "options": [
          "Académico",
          "Asistencia",
          "Especial"
        ]
      },
      {
        "label": "Responsable",
        "type": "text",
        "required": true
      },
      {
        "label": "Fecha",
        "type": "date",
        "required": true
      },
      {
        "label": "Estado",
        "type": "select",
        "required": true,
        "options": [
          "Abierto",
          "En seguimiento",
          "Cerrado"
        ]
      },
      {
        "label": "Justificación",
        "type": "textarea",
        "required": false
      }
    ],
    "rows": [
      {
        "id": "demo-1",
        "Código": "CAS-001",
        "Estudiante": "Estudiante de ejemplo",
        "Motivo": "Asistencia",
        "Responsable": "Orientador de ejemplo",
        "Fecha": "2026-12-01",
        "Estado": "Abierto",
        "Justificación": ""
      }
    ]
  },
  "alerta-seguimiento/acciones": {
    "fields": [
      {
        "label": "Caso",
        "type": "text",
        "required": true
      },
      {
        "label": "Fecha",
        "type": "date",
        "required": true
      },
      {
        "label": "Acción",
        "type": "text",
        "required": true
      },
      {
        "label": "Observaciones",
        "type": "textarea",
        "required": true
      },
      {
        "label": "Próxima fecha",
        "type": "date",
        "required": true
      }
    ],
    "rows": [
      {
        "id": "demo-1",
        "Caso": "CAS-001",
        "Fecha": "2026-12-01",
        "Acción": "Entrevista",
        "Observaciones": "Seguimiento ficticio",
        "Próxima fecha": "2026-12-10"
      }
    ]
  },
  "comunicacion-encargados/mensajes": {
    "fields": [
      {
        "label": "Destinatario",
        "type": "text",
        "required": true
      },
      {
        "label": "Estudiante o grupo",
        "type": "text",
        "required": true
      },
      {
        "label": "Asunto",
        "type": "text",
        "required": true
      },
      {
        "label": "Contenido",
        "type": "textarea",
        "required": true
      },
      {
        "label": "Fecha",
        "type": "date",
        "required": true
      },
      {
        "label": "Estado",
        "type": "select",
        "required": true,
        "options": [
          "Borrador",
          "Enviado",
          "Leído"
        ]
      }
    ],
    "rows": [
      {
        "id": "demo-1",
        "Destinatario": "Encargado de ejemplo",
        "Estudiante o grupo": "7-A",
        "Asunto": "Aviso de ejemplo",
        "Contenido": "Contenido ficticio",
        "Fecha": "2026-12-01",
        "Estado": "Enviado"
      }
    ]
  },
  "comunicacion-encargados/reuniones": {
    "fields": [
      {
        "label": "Encargado",
        "type": "text",
        "required": true
      },
      {
        "label": "Motivo",
        "type": "textarea",
        "required": true
      },
      {
        "label": "Fecha",
        "type": "date",
        "required": true
      },
      {
        "label": "Hora",
        "type": "time",
        "required": true
      },
      {
        "label": "Lugar",
        "type": "text",
        "required": true
      },
      {
        "label": "Estado",
        "type": "select",
        "required": true,
        "options": [
          "Programada",
          "Modificada",
          "Cancelada"
        ]
      }
    ],
    "rows": [
      {
        "id": "demo-1",
        "Encargado": "Encargado de ejemplo",
        "Motivo": "Seguimiento",
        "Fecha": "2026-12-10",
        "Hora": "09:00",
        "Lugar": "Orientación",
        "Estado": "Programada"
      }
    ]
  },
  "analitica/indicadores": {
    "fields": [
      {
        "label": "Área",
        "type": "select",
        "required": true,
        "options": [
          "Asistencia",
          "Ventas",
          "Inventario",
          "Seguimiento"
        ]
      },
      {
        "label": "Indicador",
        "type": "text",
        "required": true
      },
      {
        "label": "Período",
        "type": "month",
        "required": true
      },
      {
        "label": "Valor",
        "type": "number",
        "required": true
      }
    ],
    "rows": [
      {
        "id": "demo-1",
        "Área": "Asistencia",
        "Indicador": "Asistencias",
        "Período": "2026-11",
        "Valor": "90"
      },
      {
        "id": "demo-2",
        "Área": "Ventas",
        "Indicador": "Ventas de ejemplo",
        "Período": "2026-11",
        "Valor": "12"
      },
      {
        "id": "demo-3",
        "Área": "Inventario",
        "Indicador": "Productos",
        "Período": "2026-11",
        "Valor": "25"
      },
      {
        "id": "demo-4",
        "Área": "Seguimiento",
        "Indicador": "Casos",
        "Período": "2026-11",
        "Valor": "3"
      },
      {
        "id": "demo-5",
        "Área": "Asistencia",
        "Indicador": "Asistencias",
        "Período": "2026-12",
        "Valor": "95"
      }
    ]
  },
  "analitica/asistencia": {
    "fields": [
      {
        "label": "Sección",
        "type": "text",
        "required": true
      },
      {
        "label": "Fecha",
        "type": "date",
        "required": true
      },
      {
        "label": "Asistencias",
        "type": "number",
        "required": true
      },
      {
        "label": "Faltas",
        "type": "number",
        "required": true
      },
      {
        "label": "Tardías",
        "type": "number",
        "required": true
      }
    ],
    "rows": [
      {
        "id": "demo-1",
        "Sección": "7-A",
        "Fecha": "2026-11-01",
        "Asistencias": "25",
        "Faltas": "3",
        "Tardías": "2"
      },
      {
        "id": "demo-2",
        "Sección": "7-A",
        "Fecha": "2026-12-01",
        "Asistencias": "27",
        "Faltas": "2",
        "Tardías": "1"
      }
    ]
  },
  "analitica/comercial": {
    "fields": [
      {
        "label": "Producto",
        "type": "text",
        "required": true
      },
      {
        "label": "Categoría",
        "type": "text",
        "required": true
      },
      {
        "label": "Fecha",
        "type": "date",
        "required": true
      },
      {
        "label": "Ventas",
        "type": "number",
        "required": true
      },
      {
        "label": "Movimientos",
        "type": "number",
        "required": true
      }
    ],
    "rows": [
      {
        "id": "demo-1",
        "Producto": "Cuaderno",
        "Categoría": "Útiles",
        "Fecha": "2026-12-01",
        "Ventas": "12",
        "Movimientos": "25"
      }
    ]
  },
  "analitica/casos": {
    "fields": [
      {
        "label": "Motivo",
        "type": "select",
        "required": true,
        "options": [
          "Académico",
          "Asistencia",
          "Especial"
        ]
      },
      {
        "label": "Estado",
        "type": "select",
        "required": true,
        "options": [
          "Abierto",
          "En seguimiento",
          "Cerrado"
        ]
      },
      {
        "label": "Fecha",
        "type": "date",
        "required": true
      },
      {
        "label": "Cantidad",
        "type": "number",
        "required": true
      }
    ],
    "rows": [
      {
        "id": "demo-1",
        "Motivo": "Asistencia",
        "Estado": "Abierto",
        "Fecha": "2026-12-01",
        "Cantidad": "3"
      }
    ]
  },
  "grupos-horarios/estructura": {
    "fields": [
      {
        "label": "Tipo",
        "type": "select",
        "required": true,
        "options": [
          "Nivel",
          "Sección",
          "Materia",
          "Grupo",
          "Período"
        ]
      },
      {
        "label": "Nombre",
        "type": "text",
        "required": true
      },
      {
        "label": "Nivel",
        "type": "text",
        "required": true
      },
      {
        "label": "Período",
        "type": "text",
        "required": true
      }
    ],
    "rows": [
      {
        "id": "demo-1",
        "Tipo": "Sección",
        "Nombre": "7-A",
        "Nivel": "Séptimo",
        "Período": "2026"
      }
    ]
  },
  "grupos-horarios/asignaciones": {
    "fields": [
      {
        "label": "Docente",
        "type": "text",
        "required": true
      },
      {
        "label": "Materia",
        "type": "text",
        "required": true
      },
      {
        "label": "Grupo",
        "type": "text",
        "required": true
      },
      {
        "label": "Período",
        "type": "text",
        "required": true
      }
    ],
    "rows": [
      {
        "id": "demo-1",
        "Docente": "Docente de ejemplo",
        "Materia": "Matemáticas",
        "Grupo": "7-A",
        "Período": "2026"
      }
    ]
  },
  "grupos-horarios/estudiantes": {
    "fields": [
      {
        "label": "Estudiante",
        "type": "text",
        "required": true
      },
      {
        "label": "Sección",
        "type": "text",
        "required": true
      },
      {
        "label": "Período",
        "type": "text",
        "required": true
      },
      {
        "label": "Sección anterior",
        "type": "text",
        "required": false
      }
    ],
    "rows": [
      {
        "id": "demo-1",
        "Estudiante": "Estudiante de ejemplo",
        "Sección": "7-A",
        "Período": "2026",
        "Sección anterior": ""
      }
    ]
  },
  "grupos-horarios/horarios": {
    "fields": [
      {
        "label": "Grupo",
        "type": "text",
        "required": true
      },
      {
        "label": "Materia",
        "type": "text",
        "required": true
      },
      {
        "label": "Docente",
        "type": "text",
        "required": true
      },
      {
        "label": "Día",
        "type": "select",
        "required": true,
        "options": [
          "Lunes",
          "Martes",
          "Miércoles",
          "Jueves",
          "Viernes"
        ]
      },
      {
        "label": "Inicio",
        "type": "time",
        "required": true
      },
      {
        "label": "Fin",
        "type": "time",
        "required": true
      },
      {
        "label": "Período",
        "type": "text",
        "required": true
      }
    ],
    "rows": [
      {
        "id": "demo-1",
        "Grupo": "7-A",
        "Materia": "Matemáticas",
        "Docente": "Docente de ejemplo",
        "Día": "Lunes",
        "Inicio": "07:00",
        "Fin": "08:00",
        "Período": "2026"
      }
    ]
  }
};
