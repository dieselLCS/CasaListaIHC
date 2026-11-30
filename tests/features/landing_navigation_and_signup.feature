# language: es

Característica: Navegación y landing page de CasaLista
  Como visitante de CasaLista
  Quiero navegar por la página principal y acceder a las opciones disponibles
  Para conocer los servicios y registrarme si lo necesito

  @US02
  Escenario: Navegar desde el menú móvil
    Dado que el visitante se encuentra en la landing page desde un celular
    Cuando abre el menú de navegación
    Y selecciona una sección de la página
    Entonces el sistema debe desplazarse hasta la sección seleccionada
    Y el menú debe cerrarse
    Y el visitante debe poder continuar navegando por la página

  @US04
  Escenario: Mostrar un mensaje cuando el correo ingresado es inválido
    Dado que el visitante se encuentra en el formulario que solicita su correo electrónico
    Cuando ingresa el correo "abc"
    Y intenta continuar
    Entonces el sistema debe mostrar el mensaje "Ingresa un correo electrónico válido."
    Y debe impedir que continúe con un correo inválido

  @US13
  Escenario: Mostrar el botón para profesionales en la versión móvil
    Dado que el visitante se encuentra en la landing page desde un celular
    Cuando navega hasta la sección "Para profesionales"
    Entonces el sistema debe mostrar el botón "Conoce cómo ofrecer tus servicios en CasaLista"

  @US14
  Escenario: Mostrar el botón de registro en la sección para profesionales
    Dado que el visitante se encuentra en la sección "Para profesionales"
    Cuando revisa las opciones disponibles
    Entonces el sistema debe mostrar un botón para registrarse como profesional

  @US17
  Escenario: Solicitar autenticación al seleccionar un servicio
    Dado que el visitante se encuentra en la landing page
    Cuando selecciona una tarjeta de servicio
    Entonces el sistema debe solicitarle iniciar sesión o crear una cuenta

  @US24
  Escenario: Abrir el chat de CasaLista mediante WhatsApp
    Dado que el visitante se encuentra en la landing page
    Cuando selecciona la opción "Escríbenos por WhatsApp"
    Entonces el sistema debe abrir un enlace de WhatsApp
    Y debe dirigir al visitante al chat de CasaLista

  @US28
  Escenario: Abrir los documentos de términos y privacidad
    Dado que el visitante se encuentra en la landing page
    Cuando selecciona el enlace de Términos y Condiciones
    Entonces el sistema debe abrir el documento correspondiente
    Cuando selecciona el enlace de Política de Privacidad
    Entonces el sistema debe abrir el documento correspondiente