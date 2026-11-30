# language: es

Característica: Contraofertas y gestión segura de solicitudes
  Como cliente de CasaLista
  Quiero revisar las contraofertas y gestionar mis solicitudes
  Para elegir un profesional y mantener el control de mis servicios

  @US37
  Escenario: Revisar una contraoferta de un profesional
    Dado que el cliente tiene una solicitud publicada
    Y un profesional envió una contraoferta
    Cuando el cliente abre la sección de contraofertas
    Entonces el sistema debe mostrar la contraoferta del profesional
    Y debe mostrar el monto propuesto
    Y debe permitir al cliente revisar la propuesta

  @US37
  Escenario: Aceptar una contraoferta
    Dado que el cliente se encuentra revisando una contraoferta
    Cuando acepta la contraoferta del profesional
    Entonces el sistema debe registrar la aceptación
    Y debe actualizar el estado de la solicitud

  @US37
  Escenario: Rechazar una contraoferta
    Dado que el cliente se encuentra revisando una contraoferta
    Cuando rechaza la contraoferta del profesional
    Entonces el sistema debe registrar el rechazo
    Y la contraoferta no debe quedar aceptada

  @US23
  Escenario: Consultar las solicitudes del cliente
    Dado que el cliente inició sesión en CasaLista
    Cuando selecciona "Consultar mis solicitudes"
    Entonces el sistema debe mostrar la lista de solicitudes del cliente
    Y debe mostrar el estado de cada solicitud

  @US23
  Escenario: Mostrar un mensaje cuando el cliente no tiene solicitudes
    Dado que el cliente inició sesión en CasaLista
    Y no tiene solicitudes registradas
    Cuando selecciona "Consultar mis solicitudes"
    Entonces el sistema debe mostrar un mensaje indicando que no tiene solicitudes
    Y la página no debe aparecer vacía