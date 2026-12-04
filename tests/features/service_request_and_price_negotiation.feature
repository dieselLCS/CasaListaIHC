# language: es

Característica: Solicitud de servicios y negociación de precios
  Como cliente de CasaLista
  Quiero seleccionar un servicio, describir mi necesidad y negociar el precio
  Para publicar una solicitud y encontrar un profesional

  @US34
  Escenario: Buscar un servicio por nombre
    Dado que el cliente se encuentra en la página "¿Qué servicio necesitas?"
    Cuando ingresa "gasfiter" en el buscador
    Entonces el sistema debe mostrar la categoría "Gasfitería"

  @US34
  Escenario: Continuar después de seleccionar una categoría y un tipo de servicio
    Dado que el cliente se encuentra en la página de selección de servicios
    Cuando selecciona una categoría de servicio
    Y selecciona un tipo de servicio
    Y presiona "Siguiente"
    Entonces el sistema debe mostrar la página de detalles de la solicitud

  @US34
  Escenario: Intentar continuar sin seleccionar un servicio
    Dado que el cliente se encuentra en la página de selección de servicios
    Cuando no selecciona una categoría ni un tipo de servicio
    Y presiona "Siguiente"
    Entonces el sistema debe mostrar un mensaje indicando que debe seleccionar un servicio
    Y debe impedir que continúe

  @US35
  Escenario: Intentar continuar con la descripción vacía
    Dado que el cliente se encuentra en la página de detalles de la solicitud
    Cuando deja vacío el campo de descripción
    Y presiona "Siguiente"
    Entonces el sistema debe mostrar el mensaje "Describe lo que necesitas para continuar."
    Y debe impedir que continúe

  @US35
  Escenario: Continuar con una descripción válida
    Dado que el cliente se encuentra en la página de detalles de la solicitud
    Cuando ingresa una descripción válida de su necesidad
    Y presiona "Siguiente"
    Entonces el sistema debe mostrar la página para seleccionar fecha y ubicación

  @US36
  Escenario: Intentar continuar con la dirección vacía
    Dado que el cliente se encuentra en la página de fecha y ubicación
    Cuando deja vacío el campo de dirección
    Y intenta continuar
    Entonces el sistema debe mostrar el mensaje "Ingresa la dirección del servicio."
    Y debe impedir que continúe

  @US36
  Escenario: Intentar continuar con una dirección demasiado corta
    Dado que el cliente se encuentra en la página de fecha y ubicación
    Cuando ingresa "Av" en el campo de dirección
    Y intenta continuar
    Entonces el sistema debe mostrar el mensaje "La dirección es muy corta."
    Y debe impedir que continúe

  @US36
  Escenario: Mostrar la dirección del servicio en el mapa
    Dado que el cliente se encuentra en la página de fecha y ubicación
    Cuando ingresa una dirección válida
    Entonces el sistema debe mostrar la dirección ingresada
    Y debe mostrar la ubicación del servicio en el mapa

  @US36
  Escenario: Continuar con fecha, hora y dirección válidas
    Dado que el cliente se encuentra en la página de fecha y ubicación
    Cuando ingresa una dirección válida
    Y selecciona una fecha válida
    Y selecciona una hora válida
    Y presiona "Siguiente"
    Entonces el sistema debe mostrar la página de negociación de precio

  @US37
  Escenario: Aumentar el presupuesto de la solicitud
    Dado que el cliente se encuentra en la página de negociación de precio
    Y el presupuesto actual es de "S/ 180"
    Cuando aumenta el presupuesto una vez
    Entonces el sistema debe actualizar el presupuesto a "S/ 190"

  @US37
  Escenario: Impedir que el presupuesto sea menor a S/ 20
    Dado que el cliente se encuentra en la página de negociación de precio
    Cuando disminuye el presupuesto hasta "S/ 20"
    Entonces el sistema debe mostrar el mensaje "El monto mínimo es S/ 20."
    Y debe deshabilitar el botón para disminuir el presupuesto
    Y el presupuesto no debe ser menor a "S/ 20"

  @US37
  Escenario: Publicar una solicitud seleccionando Yape
    Dado que el cliente completó los datos de su solicitud
    Y se encuentra en la página de negociación de precio
    Cuando selecciona "Yape" como método de pago
    Y publica la solicitud
    Entonces el sistema debe mostrar la página "Solicitud publicada"

  @US38
  Escenario: Mostrar la confirmación después de publicar la solicitud
    Dado que el cliente publicó una solicitud correctamente
    Entonces el sistema debe mostrar el mensaje "Solicitud publicada"
    Y debe mostrar un mensaje indicando que está esperando profesionales
    Y debe mostrar la opción para regresar al inicio