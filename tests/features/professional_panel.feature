# language: es

Característica: Panel del profesional
  Como profesional de CasaLista
  Quiero gestionar mi disponibilidad y las solicitudes recibidas
  Para atender los servicios que puedo realizar

  @US_panel_disponibilidad
  Escenario: Desactivar la disponibilidad del profesional
    Dado que el profesional inició sesión en CasaLista
    Y se encuentra en el panel del profesional
    Cuando desactiva su disponibilidad
    Entonces el sistema debe mostrar el estado "No disponible"
    Y el profesional debe dejar de recibir solicitudes

  @US_panel_aceptar
  Escenario: Aceptar una solicitud cercana
    Dado que el profesional se encuentra disponible
    Y tiene una solicitud cercana en su panel
    Cuando selecciona "Aceptar" en la solicitud
    Entonces el sistema debe mostrar el mensaje "Solicitud aceptada."
    Y la tarjeta de la solicitud debe actualizar su estado

  @US_panel_contraofertar
  Escenario: Enviar una contraoferta a una solicitud
    Dado que el profesional tiene una solicitud pendiente
    Cuando selecciona la opción para contraofertar
    Y ingresa un monto para la contraoferta
    Y confirma el envío
    Entonces el sistema debe registrar la contraoferta
    Y debe actualizar el estado de la solicitud

  @US_panel_rechazar
  Escenario: Rechazar una solicitud
    Dado que el profesional tiene una solicitud pendiente
    Cuando selecciona "Rechazar" en la solicitud
    Entonces el sistema debe registrar el rechazo
    Y la solicitud debe dejar de aparecer como pendiente de respuesta