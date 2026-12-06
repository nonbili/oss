---
title: "NouTube 0.7.12 permite reordenar los controles de reproducción en Android"
description: "Coloca los controles de reproducción donde quieras en Android, conserva la carátula en las descargas Opus y elige entre 26 idiomas de la aplicación."
date: 2026-12-06
product: noutube
---

En NouTube 0.7.12, puedes colocar **Velocidad de reproducción** y **Calidad de video** al principio de la barra de herramientas de Android para tenerlos a mano mientras ves un video. La actualización también añade carátulas a las descargas Opus en Android y lleva a NouTube a 26 idiomas.

## Pon los controles de reproducción a tu alcance

En Android, abre **Ajustes → Apariencia → Botones de la barra de herramientas**. Arrastra **Velocidad de reproducción** y **Calidad de video** a la parte superior de la lista para que aparezcan primero en la barra de herramientas mientras ves un video. **Temporizador de apagado**, **Cola** y **Scripts fijados** también pueden reordenarse desde la misma lista.

Desliza hacia los lados en la barra de herramientas para acceder a más botones. Un borde difuminado indica cuándo hay más elementos por desplazar. De forma predeterminada, los controles de reproducción se sitúan al final para que tus botones de navegación permanezcan en su sitio cuando los controles aparecen y desaparecen.

![Ajustes de Apariencia en Android con Velocidad de reproducción y Calidad de video activados en las dos primeras filas bajo Botones de la barra de herramientas, con asas de arrastre a la derecha](/blog/noutube-0-7-12/android-playback-toolbar-settings.webp "Arrastra Velocidad de reproducción y Calidad de video a la parte superior de Botones de la barra de herramientas.")
![Página de reproducción de NouTube mostrando Big Buck Bunny en vertical, con velocidad 1x y calidad automática al principio de la barra de herramientas y un degradado final sobre los botones desplazables](/blog/noutube-0-7-12/android-playback-toolbar-watch.webp "La velocidad y la calidad aparecen primero en la barra de herramientas de la página de reproducción, con un borde difuminado que indica más botones al desplazar.")

## Conserva la carátula en las descargas Opus

Cuando descargas audio en formato Opus en Android, NouTube incrusta los metadatos de la pista y la miniatura del video en el archivo `.opus`. Un reproductor de audio compatible puede mostrar el título y la carátula al abrir el archivo.

![Reproductor de audio VLC mostrando el archivo Opus descargado localmente de Big Buck Bunny con su miniatura incrustada, título de pista y etiqueta de artista Blender](/blog/noutube-0-7-12/android-opus-cover-art.webp "Al abrir el archivo .opus descargado en VLC se muestran la carátula incrustada y los metadatos de la pista.")

*Big Buck Bunny* © 2008 Blender Foundation / [www.bigbuckbunny.org](https://peach.blender.org/about/). [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).

## Filtra publicaciones de la comunidad por canal

Si ya bloqueas un canal, NouTube ahora oculta sus publicaciones de la comunidad y encuestas de tu feed de YouTube, además de sus videos. Tus entradas de canales existentes se aplican automáticamente. Para añadir otro canal, abre **Ajustes → Lista de bloqueados → Canales** e introduce el nombre, identificador o URL del canal.

## Elige entre 26 idiomas

NouTube ahora es compatible con árabe, neerlandés, estonio, griego, húngaro, coreano, letón, sueco y tailandés. Elige el idioma de la aplicación en **Ajustes → Apariencia → Lenguaje**. Esta actualización también completa traducciones faltantes para los idiomas existentes.

Puedes ayudar a mejorar las traducciones en [Weblate](https://hosted.weblate.org/projects/noutube).

## Otras correcciones

- **Ocultar el botón "Preguntar a Gemini"** ahora deja visibles los botones de Me gusta y No me gusta de YouTube.
- En Android, el reproductor de YouTube gestiona directamente el deslizamiento a pantalla completa, reduciendo conflictos de gestos.
- El texto vuelve a ser visible al escribir en los cuadros de diálogo de cookies y del temporizador de apagado.
- **Guardar en Fotos** ya no se cierra inesperadamente en iOS, y la barra de herramientas de NouTube se mantiene despejada de los controles de ventana en iPad.

[Instala o actualiza NouTube](/es/noutube/install/) o [consulta v0.7.12 en GitHub](https://github.com/nonbili/NouTube/releases/tag/v0.7.12).
