# language: es

Característica: Gestión de contraofertas y seguridad

  @US23
  Escenario: Consultar el estado de una solicitud
    Dado que el cliente tiene una solicitud de servicio registrada
    Cuando ingresa a la sección de sus solicitudes
    Entonces el sistema debe mostrar el estado actual de la solicitud

  @US24
  Escenario: Recibir una notificación de contraoferta
    Dado que un profesional ha enviado una contraoferta a la solicitud del cliente
    Cuando el sistema recibe la contraoferta
    Entonces el cliente debe recibir una notificación sobre la propuesta

  @US25
  Escenario: Aceptar una contraoferta
    Dado que el cliente ha recibido una contraoferta
    Cuando selecciona la opción para aceptar la propuesta
    Entonces el sistema debe registrar la aceptación de la contraoferta

  @US25
  Escenario: Rechazar una contraoferta
    Dado que el cliente ha recibido una contraoferta
    Cuando selecciona la opción para rechazar la propuesta
    Entonces el sistema debe registrar el rechazo de la contraoferta

  @US26
  Escenario: Visualizar el perfil del profesional
    Dado que el cliente visualiza una contraoferta de un profesional
    Cuando selecciona el perfil del profesional
    Entonces el sistema debe mostrar la información de su perfil

  @US27
  Escenario: Reportar suplantación de identidad
    Dado que el cliente identifica un posible caso de suplantación de identidad
    Cuando selecciona la opción para reportar al profesional
    Y indica que el motivo del reporte es suplantación de identidad
    Entonces el sistema debe registrar el reporte correspondiente