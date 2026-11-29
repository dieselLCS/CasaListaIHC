# language: es

Característica: Solicitud de servicios y negociación de precios

  @US34
  Escenario: Seleccionar una categoría de servicio
    Dado que el cliente se encuentra en el proceso de solicitud de servicio
    Cuando selecciona una categoría disponible
    Entonces el sistema debe mostrar los servicios correspondientes a esa categoría

  @US35
  Escenario: Registrar los detalles de la solicitud
    Dado que el cliente ha seleccionado un servicio
    Cuando ingresa la descripción de lo que necesita
    Y adjunta fotografías del servicio solicitado
    Entonces el sistema debe registrar los detalles de la solicitud

  @US36
  Escenario: Programar la fecha, hora y ubicación del servicio
    Dado que el cliente ha completado los detalles de la solicitud
    Cuando selecciona la fecha, hora y ubicación del servicio
    Entonces el sistema debe registrar la programación y ubicación seleccionadas

  @US37
  Escenario: Ajustar el precio base referencial
    Dado que el cliente se encuentra en la etapa de negociación del precio
    Cuando modifica el precio base referencial
    Entonces el sistema debe actualizar el precio ofrecido

  @US38
  Escenario: Publicar una solicitud de servicio
    Dado que el cliente ha completado los datos de su solicitud
    Cuando confirma la publicación
    Entonces el sistema debe registrar y publicar la solicitud de servicio