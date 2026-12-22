# Clasificados Casas & Propiedades · Trujillo

Versión de demostración con nueve avisos, fotos ilustrativas, búsqueda, favoritos, edición imprimible y solicitudes de cotización por WhatsApp.

## Ver la página en tu computadora

Descomprime el ZIP completo y abre `index.html` en un navegador. Conserva las carpetas `img` y `fonts` junto al archivo principal. La web funciona sin instalar paquetes ni ejecutar una compilación.

## Guardar el proyecto en GitHub

1. Abre un repositorio nuevo o una rama de trabajo. Si ya hay una web en el repositorio, revisa los archivos antes de reemplazarlos.
2. En la opción de subir archivos, arrastra el contenido de la carpeta descomprimida, incluidas las carpetas de imágenes y fuentes.
3. Confirma los cambios. En la portada del repositorio deben aparecer directamente `index.html`, `app.js`, `style.css`, `icon.svg`, `img/` y `fonts/`. Incluye también `.nojekyll` y este README.
4. Comprueba las mayúsculas de los nombres y conserva las rutas relativas para que el portal funcione dentro de una subcarpeta.

## Mostrar la demostración en GitHub Pages

Si decides hacer pública la demostración, entra en **Settings → Pages**, elige **Deploy from a branch**, selecciona la rama que contiene los archivos (por ejemplo, `main`) y la carpeta **/(root)**. Guarda los cambios y abre la URL que indique GitHub al terminar el despliegue.

GitHub Pages limita el uso comercial de su alojamiento gratuito. Para operar el servicio de anuncios pagados, conserva el código en GitHub y conecta el repositorio a un alojamiento que admita ese uso.

- [Guía de publicación](https://docs.github.com/es/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
- [Límites de uso de GitHub Pages](https://docs.github.com/es/pages/getting-started-with-github-pages/github-pages-limits)

## Actualizar los avisos

- Los inmuebles se encuentran en `app.js`, en la lista `rows`. Cada fila contiene tipo, operación, zona, distrito, título, precio, área en m², dormitorios, baños y descripción. El precio de venta se muestra en dólares y el alquiler mensual en soles.
- Las tres primeras filas aparecen como destacadas. Las imágenes siguen el orden de la lista, desde `img/0.webp` hasta `img/8.webp`. La portada usa `img/trujillo.webp`.
- Confirma los datos, precios, fotografías y permisos de publicación antes de sustituir los ejemplos. Revisa los textos de muestra tanto en `index.html` como en `app.js`.
- El número configurado es +51 949 392 200. Para cambiarlo, actualiza `const phone` en `app.js` y el número visible en `index.html` y en la edición impresa de `app.js`.
- El formulario prepara un mensaje que el interesado debe enviar desde WhatsApp. El equipo gestiona manualmente la publicación y el cobro. Los favoritos se guardan en el navegador de cada visitante.
- Las licencias de DM Sans y Lora se incluyen en `fonts/`.

## Comprobación rápida

Busca un alquiler en California, guarda el resultado y revisa **Guardados**. Después abre **Edición impresa** y prueba la vista de impresión. En **Publicar aviso**, revisa un borrador antes de abrir WhatsApp.
