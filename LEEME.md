# DMS Confecciones · app de cursos (v0.3)

App web instalable (PWA) para que el encargado de cada curso siga su pedido, con panel para DMS.
Está basada en la app de Espacio Cultiva: misma estructura de archivos, mismo modo demostración,
mismo acceso por código de invitación y mismo cierre de acceso.

- **Encargado del curso:** ve el avance del pedido, la entrega estimada, el formato, el tallaje y los abonos;
  lee los avisos de Carla, hace consultas y sube archivos (formato, logos, comprobantes).
- **DMS (Carla, Jacob, Pablo):** panel con todos los cursos; responde consultas, publica avisos, revisa archivos,
  genera códigos, cambia el encargado y cierra el acceso.
- **Estado del pedido:** es de solo lectura en la app. Lo escribe el script de la planilla (pendiente, ver abajo).

Mientras `config.js` tenga `firebase: null`, la app funciona en **modo demostración** con datos inventados
guardados solo en el navegador.

## Archivos

| Archivo | Para qué |
|---|---|
| `index.html` | La app completa (curso y panel) |
| `config.js` | Configuración de Firebase y nombres. Lo único que se edita para activarla |
| `firestore.rules` | Reglas de la base de datos, para pegar en Firebase |
| `storage.rules` | Reglas de los archivos, para pegar en Firebase Storage |
| `sw.js` | Guarda la app para abrirla sin internet. **Subir `VERSION` en cada publicación** |
| `manifest.webmanifest`, `icons/` | Nombre, colores e íconos (logo de DMS) |
| `vendor/firebase.js` | SDK de Firebase 13.1.0 con Auth, Firestore y Storage |
| `vendor/fonts/` | Nunito y Bangers (licencia OFL) |

## Contrato de datos con la planilla (para el script, todavía no construido)

La app solo lee estos documentos. Los escribe el script con una cuenta de servicio.

**`config/app`**

| Campo | Tipo | Origen |
|---|---|---|
| `etapas` | lista de textos, en orden | Lista de estados de producción de PARAMETROS |
| `actualizado` | número (milisegundos) | Momento del envío |

**`pedidos/{ID}`**, donde `{ID}` es el ID de PEDIDOS (`PED-año-número`)

| Campo | Tipo | Notas |
|---|---|---|
| `pedidoId` | texto | Igual al ID del documento |
| `cantidad` | número | Polerones |
| `etapa` | texto | Debe ser uno de `config/app.etapas` |
| `formato` | texto | `Recibido`, `No recibido` o `Requiere modificación` |
| `fechaFormato` | texto `AAAA-MM-DD` | Vacío si no hay |
| `entregaDesde`, `entregaHasta` | texto `AAAA-MM-DD` | Fecha de formato + 45 y + 60 días |
| `total`, `abonado`, `saldo` | número | Con IVA incluido |
| `estadoPago` | texto | `Pago total` o `Pago parcial` |
| `abonos` | lista de `{fecha: 'AAAA-MM-DD', monto: número}` | Desde COBROS |
| `tallaje` | `{estado, fechaRecibido, fechaDevolucion}` | `estado`: `No`, `Prestado` o `Devuelto`. La app calcula "devolver antes del" = `fechaRecibido` + 3 días |
| `actualizado` | número (milisegundos) | Momento del envío |

El curso se une a su pedido por el campo `pedidoId` del curso, que Carla escribe al crearlo.

## Activar la versión real (resumen; se detalla cuando esté el proyecto Firebase)

1. Organización nueva en GitHub y repositorio `NOMBRE.github.io`, como en Espacio Cultiva.
2. Proyecto Firebase con cuenta de DMS, **plan Blaze** (Storage lo exige).
3. Authentication: correo y contraseña; agregar el dominio de GitHub Pages a los dominios autorizados.
4. Firestore: crear la base, pegar `firestore.rules`.
5. Storage: crear el bucket, pegar `storage.rules`.
6. Pegar `firebaseConfig` en `config.js`.
7. Crear las cuentas de DMS en Authentication y un documento `admins/{UID}` con campo `nombre` por cada una.

## Sin probar en Firebase real

- `firestore.rules` y `storage.rules` no se han ejecutado contra Firebase ni contra el emulador.
  En especial: el código de un solo uso (usa `getAfter`) y la lectura de Firestore desde las reglas de Storage.
- Subida, apertura y borrado de archivos en Storage.
- Instalación como app en iPhone y Android, y el funcionamiento sin señal.

## Pendiente

- Logo, platillo y rayo originales. Hoy están redibujados a partir de una captura de dmsconfecciones.cl (constantes `LOGO_SVG`, `OVNI_SVG` y `RAYO_SVG` en `index.html`). Los colores están en `:root`.
- La tipografía de títulos es Bangers, elegida por parecido con la del sitio; no está confirmado que sea la misma.
- Texto de las condiciones de uso (función `condicionesHTML`).
- Script de la planilla que envía `config/app` y `pedidos/{ID}`.
- Avisos al computador o celular de Carla cuando llega una consulta (hoy solo el punto naranjo en la lista).

## Registro de cambios

- **v0.3 (01-dic-2026):** más color, como el sitio: franjas (rojo, lila, turquesa, amarillo, azul) bajo la barra superior y sobre el menú, grilla ondulada en el fondo, títulos blancos con borde negro y sombra roja, botones menta redondeados, barras de ventana de distinto color, estrella rosada. El ícono de la app pasa a ser el logo de DMS; el platillo queda en la pantalla de ingreso. No cambia ninguna función ni las reglas.
- **v0.2 (01-dic-2026):** estilo del sitio de DMS: fondo amarillo, títulos azules tipo cómic, bordes negros con sombra dura, tarjetas con barra de ventana, botones celestes, rayo. Logo de DMS en la barra superior y platillo volador como ícono de la app. Sin modo oscuro. No cambia ninguna función ni las reglas.
- **v0.1 (01-dic-2026):** primera versión, en modo demostración.
