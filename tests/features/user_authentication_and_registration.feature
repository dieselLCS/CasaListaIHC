# language: es

Característica: Autenticación y registro de usuarios
  Como usuario de CasaLista
  Quiero iniciar sesión o crear una cuenta
  Para acceder a las funcionalidades de la plataforma

  @US31
  Escenario: Iniciar sesión con los campos vacíos
    Dado que el usuario se encuentra en la página de inicio de sesión
    Cuando deja vacíos los campos de correo y contraseña
    Y selecciona "Iniciar sesión"
    Entonces el sistema debe mostrar el mensaje "Este campo está vacío."
    Y debe impedir que continúe

  @US31
  Escenario: Iniciar sesión con un correo inválido
    Dado que el usuario se encuentra en la página de inicio de sesión
    Cuando ingresa el correo "abc"
    Y ingresa una contraseña
    Y selecciona "Iniciar sesión"
    Entonces el sistema debe mostrar el mensaje "Ingresa un correo electrónico válido."
    Y debe impedir que continúe

  @US31
  Escenario: Iniciar sesión con credenciales válidas
    Dado que el usuario se encuentra en la página de inicio de sesión
    Cuando ingresa el correo "ana@correo.com"
    Y ingresa la contraseña "Clave1234"
    Y selecciona "Iniciar sesión"
    Entonces el sistema debe permitirle ingresar a la plataforma
    Y debe mostrar la página "¿Qué servicio necesitas?"

  @US31
  Escenario: Acceder al formulario de creación de cuenta
    Dado que el usuario se encuentra en la página de inicio de sesión
    Cuando selecciona "Crear cuenta"
    Entonces el sistema debe mostrar las opciones de registro
    Y debe mostrar la opción "Cliente"

  @US32
  Escenario: Seleccionar el registro profesional
    Dado que el usuario se encuentra en la página "Crear cuenta"
    Cuando selecciona la opción "Profesional"
    Entonces el sistema debe mostrar el formulario de registro profesional

  @US32
  Escenario: Validar los datos incorrectos del registro
    Dado que el usuario se encuentra en el formulario de registro
    Cuando ingresa el celular "812345678"
    Y ingresa una contraseña
    Y ingresa una contraseña diferente en el campo de confirmación
    Y no selecciona un distrito
    Y no acepta los Términos y Privacidad
    Y intenta continuar
    Entonces el sistema debe mostrar el mensaje "El celular debe tener 9 dígitos y empezar con 9."
    Y debe mostrar el mensaje "Las contraseñas no coinciden."
    Y debe mostrar el mensaje "Elige el distrito donde vives."
    Y debe mostrar el mensaje "Debes aceptar los Términos y Privacidad."
    Y debe impedir que continúe con el registro

  @US32
  Escenario: Rechazar un documento de identidad en formato PDF
    Dado que el usuario se encuentra en el formulario de registro
    Cuando intenta cargar un documento de identidad con extensión ".pdf"
    Entonces el sistema debe mostrar el mensaje "Solo se aceptan archivos JPG o PNG"
    Y debe rechazar el archivo

  @US32
  Escenario: Crear una cuenta con datos válidos
    Dado que el usuario se encuentra en el formulario de registro
    Cuando completa todos los campos obligatorios con datos válidos
    Y acepta los Términos y Privacidad
    Y selecciona la opción para crear la cuenta
    Entonces el sistema debe mostrar el mensaje "¡Cuenta creada!"
    Y debe redirigir al usuario a la página de verificación de correo

  @US33
  Escenario: Intentar verificar la cuenta sin ingresar un código
    Dado que el usuario se encuentra en la página de verificación de correo
    Cuando deja vacío el campo del código
    Y selecciona la opción para verificar
    Entonces el sistema debe mostrar el mensaje "Ingresa el código que enviamos a tu correo."
    Y debe impedir que continúe

  @US33
  Escenario: Verificar la cuenta ingresando un código
    Dado que el usuario se encuentra en la página de verificación de correo
    Cuando ingresa un código de verificación de 8 dígitos
    Y selecciona la opción para verificar
    Entonces el sistema debe mostrar el mensaje "Cuenta verificada"
    Y debe mostrar la opción "Ir al inicio"

  @US33
  Escenario: Solicitar el reenvío del código de verificación
    Dado que el usuario se encuentra en la página de verificación de correo
    Cuando selecciona la opción para reenviar el código
    Entonces el sistema debe enviar un nuevo código de verificación
    Y debe informar que el código fue enviado