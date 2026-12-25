---
title: Estilos y scripts personalizados
description: Añade tu propio CSS y JavaScript a YouTube y YouTube Music en NouTube.
sidebar:
  order: 8
---
NouTube tiene interruptores para ocultar los Shorts, los comentarios y otras partes de YouTube. Los encontrarás en [Reproducción y modo sin distracciones](/es/noutube/playback/). Para todo lo demás, puedes añadir tu propio CSS y JavaScript en **Ajustes → Estilos y scripts de usuario**.

## Añade un estilo

1. Toca **Añadir estilo** y escribe un nombre.
2. Escribe tu CSS o toca el botón de carpeta para cargar un archivo.
3. Toca **Guardar**.

Por ejemplo, esto pone en gris las miniaturas de los vídeos:

```css
img[src*="ytimg.com/vi"] {
  filter: grayscale(1);
}
```

Los estilos se aplican tanto a YouTube como a YouTube Music. YouTube usa páginas distintas en móviles y ordenadores, así que un estilo escrito para unos puede no funcionar en los otros.

## Añade un script

1. Toca **Añadir script** y escribe un nombre.
2. Escribe tu JavaScript o toca el botón de carpeta para cargar un archivo.
3. Toca **Ejecutar** para probarlo en la página actual y, después, toca **Guardar**.

Por ejemplo, esto vuelve al principio de la página:

```js
window.scrollTo({ top: 0, behavior: 'smooth' })
```

Cada script tiene dos opciones:

- **Fijar en la barra de herramientas:** Añade un botón a la barra de herramientas para que puedas ejecutar el script cuando lo necesites. Si fijas varios scripts, el botón abre una lista.
- **Ejecutar al inicio del documento:** Ejecuta el script antes de que se construya la página. Úsalo para scripts que tengan que cambiar algo antes de que cargue YouTube. Todavía no está disponible en el escritorio.

Los scripts activados también se ejecutan cada vez que se carga una página, incluidos los fijados. Al pasar de un vídeo a otro no suele cargarse una página nueva, así que el script no vuelve a ejecutarse.

![Editor de estilos personalizados de NouTube con un estilo llamado Gray thumbnails](/screenshots/noutube/customization/style-editor.webp "Un estilo solo necesita un nombre y algo de CSS.")
![Editor de scripts personalizados de NouTube con un script llamado Back to top fijado en la barra de herramientas](/screenshots/noutube/customization/script-editor.webp "Prueba un script con Ejecutar antes de guardarlo.")

## Importa un userscript

Al cargar un archivo de userscript, NouTube lee su nombre y cuándo debe ejecutarse. No tiene en cuenta las reglas `@match`, así que el script se ejecuta tanto en YouTube como en YouTube Music. No ofrece las funciones `GM_` que necesitan algunos userscripts, por lo que es posible que esos scripts no funcionen.

Un script puede leer y cambiar todo en YouTube, incluida tu cuenta si has iniciado sesión. Añade solo scripts en los que confíes.

## Haz una copia de seguridad de tus estilos y scripts

**Exportar configuración**, en **Ajustes → Importar y exportar**, guarda tus estilos y scripts junto con tus ajustes. Consulta [Sincronización y copia de seguridad](/es/noutube/sync-and-backup/).

## Si algo deja de funcionar

YouTube cambia a menudo, y eso puede hacer que un estilo o un script falle. Usa los interruptores de **Estilos y scripts de usuario** para desactivarlos uno por uno y encontrar la causa. Las reglas cortas son las más fáciles de arreglar.
