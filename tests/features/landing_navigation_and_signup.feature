# language: es

Característica: Navegación y registro desde la página principal

  @US01
  Escenario: Visualizar la propuesta de valor
    Dado que el usuario ingresa a la página principal de CasaLista
    Cuando se carga el Landing Page
    Entonces el sistema debe mostrar la propuesta de valor de CasaLista

  @US02
  Escenario: Navegar por las secciones de la página principal
    Dado que el usuario se encuentra en el Landing Page
    Cuando selecciona una sección del menú de navegación
    Entonces el sistema debe dirigirlo a la sección correspondiente

  @US04
  Escenario: Consultar los servicios disponibles
    Dado que el usuario se encuentra en el Landing Page
    Cuando ingresa a la sección de servicios
    Entonces el sistema debe mostrar los servicios disponibles
    Y debe incluir el servicio de limpieza robotizada

  @US05
  Escenario: Iniciar el registro desde la página principal
    Dado que el usuario se encuentra en el Landing Page
    Cuando selecciona la opción para crear una cuenta
    Entonces el sistema debe permitirle iniciar el proceso de registro

  @US07
  Escenario: Validar el formato del correo electrónico
    Dado que el usuario se encuentra en el formulario de registro inicial
    Cuando ingresa un correo electrónico con formato inválido
    Entonces el sistema debe mostrar un mensaje de validación