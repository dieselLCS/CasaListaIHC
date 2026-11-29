# language: es

Característica: Autenticación y registro de usuarios

  @US31
  Escenario: Iniciar sesión correctamente
    Dado que el usuario se encuentra en la página de inicio de sesión
    Cuando ingresa su correo electrónico y contraseña
    Y selecciona la opción "Iniciar sesión"
    Entonces el sistema debe permitirle acceder a la plataforma

  @US32
  Escenario: Seleccionar el tipo de cuenta durante el registro
    Dado que el usuario selecciona la opción "Crear cuenta"
    Cuando el sistema muestra las opciones de registro
    Entonces debe permitirle seleccionar entre Cliente y Profesional

  @US32
  Escenario: Registrar una cuenta de cliente
    Dado que el usuario selecciona el perfil Cliente
    Cuando completa los datos solicitados para el registro
    Y envía el formulario
    Entonces el sistema debe iniciar el proceso de verificación de la cuenta

  @US32
  Escenario: Registrar una cuenta de profesional con DNI
    Dado que el usuario selecciona el perfil Profesional
    Cuando completa sus datos personales y adjunta una imagen de su DNI
    Y envía el formulario
    Entonces el sistema debe iniciar el proceso de verificación de la cuenta

  @US33
  Escenario: Verificar la cuenta mediante un código de 8 dígitos
    Dado que el usuario se encuentra en la pantalla de verificación
    Cuando ingresa un código válido de 8 dígitos
    Y selecciona la opción para verificar su cuenta
    Entonces el sistema debe confirmar la verificación de la cuenta