# Bitácora de depuración

Nombre del estudiante: kevin cifuentes cuervo

Grupo: noche

Fecha: 19/05/26

## Registro de errores encontrados

| Nº | Archivo | Línea aproximada | Error encontrado | Tipo de error | Herramienta usada | Solución aplicada | ¿Funcionó? |
|---:|---|---:|---|---|---|---|---|
| 1 | estilos.css |19              | decia backgroud |mala escritura |sistema de busqyeda|corregir la escritura  |  |
| 2 |  |  |  |  |  |  |  |
| 3 |  |  |  |  |  |  |  |
| 4 |  |  |  |  |  |  |  |
| 5 |  |  |  |  |  |  |  |
| 6 |  |  |  |  |  |  |  |
| 7 |  |  |  |  |  |  |  |
| 8 |  |  |  |  |  |  |  |

## Clasificación de errores

Marca los tipos de errores que encontraste:

- [x] Error de ruta o archivo no encontrado.
- [x] Error de etiqueta HTML.
- [x] Error de estilo CSS.
- [x] Error de identificador `id`.
- [x] Error de ejecución en JavaScript.
- [x] Error lógico en cálculos.
- [x] Error de validación de datos.
- [ ] Otro: ____________________________

## Herramientas usadas

- [x] Explorador de VS Code.
- [x] Panel de problemas de VS Code.
- [x] Consola del navegador.
- [x] Inspector del navegador.
- [x] Pestaña Network / Red.
- [x] Pruebas manuales con datos conocidos.

## Reflexión breve

1. ¿Cuál fue el error más difícil de corregir?

Respuesta:El error más difícil de corregir fue el del botón que no registraba datos, porque al inicio parecía que todo estaba bien en el diseño y los IDs coincidían, pero en realidad el problema era que el botón estaba en type="button" y el código escuchaba el evento submit del formulario. Eso hacía que el evento nunca se disparara y el sistema no guardara nada. Me costó más tiempo detectarlo porque no era un error visible en la consola, sino un detalle de lógica entre HTML y JavaScript que solo se descubrió al probar varias veces la interacción.

2. ¿Qué herramienta te ayudó más?

Respuesta:La herramienta que más me ayudó fue la consola del navegador, porque allí pude ver directamente los errores de JavaScript y las advertencias de archivos que no cargaban. Gracias a la consola identifiqué problemas de rutas, IDs que no coincidían y el evento del botón que no se disparaba. Sin esa vista de errores en tiempo real habría sido mucho más difícil encontrar la causa de que la página no funcionara.

3. ¿Qué aprendiste sobre la importancia de probar antes de entregar?

Respuesta:probar antes de entregar es fundamental porque asegura que el programa realmente funcione y cumpla con lo esperado
