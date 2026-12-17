---
title: 'Nora 0.9.9 pone las pestañas al alcance del pulgar en Android'
description: 'Cambia de pestaña desde la parte inferior de la pantalla, omite páginas concretas en estilos y scripts personalizados y busca en Xueqiu desde una pestaña nueva.'
date: 2026-12-17
product: nora
---

Toca el contador de pestañas en un teléfono Android y tus pestañas se deslizarán desde la parte inferior de la pantalla. Nora abre la lista en tu pestaña actual, con **+** y **Cerrar todo** siempre visibles mientras te desplazas. Toca una pestaña para cambiar a ella o desliza hacia abajo desde la parte superior de la lista para cerrarla.

![Selector de pestañas de Nora en Android mostrando Wikipedia, GitHub y la pestaña seleccionada de Nonbili OSS en un panel en la parte inferior de la pantalla](/blog/nora-0-9-9/tab-switcher.webp "La pestaña actual aparece resaltada en la lista.")

¿Quieres tener también a mano los accesos directos de la página de nueva pestaña? Activa el **Modo a una mano** en **Ajustes → Apariencia → Barra de herramientas**. Este ajuste antes estaba en el selector de pestañas; ahora desplaza los accesos directos hacia abajo sin limitar la altura de la lista de pestañas.

## Omite páginas concretas en estilos y scripts personalizados

Un estilo personalizado que facilita la lectura de artículos también puede comprimir las páginas de grupos y los resultados de búsqueda en una columna estrecha. Ahora puedes dejar esas páginas sin modificar.

Abre el estilo en **Ajustes → Estilos y scripts de usuario** e introduce `/groups/*, *search_results*` en **Excluir rutas**. Nora comprueba cada patrón separado por comas contra la ruta y los parámetros de consulta de la página. El `*` coincide con cualquier texto.

- `/groups/*` omite todas las páginas dentro de `/groups/`, como `/groups/42/`.
- `*search_results*` omite cualquier página que contenga `search_results` en cualquier parte de su ruta o consulta, como `/browse?view=search_results`.

![Editor de estilos personalizados de Nora con example.com en Patrones de host y /groups/\*, \*search_results\* en Excluir rutas](/blog/nora-0-9-9/exclude-paths.webp "Separa varias excepciones con una coma.")

Nora quita el estilo cuando visitas una página excluida y vuelve a aplicarlo al salir, incluso si el sitio cambia de página sin recargar.

Los scripts personalizados tienen el mismo campo **Excluir rutas**. Nora no iniciará un script en una página excluida. Si tu script sigue ejecutándose al navegar entre páginas, puede llamar a `noraUserScript.isExcluded()` para decidir cuándo pausarse.

En los estilos, introducir `example.com` en **Patrones de host** ahora también cubre `www.example.com`. Además, **Vista previa** te avisa si el estilo no permanecerá activo porque está desactivado, el host no coincide o la página está excluida.

## Añade Xueqiu a una pestaña nueva

Puedes activar el acceso directo y la búsqueda por separado. Ambos están desactivados de forma predeterminada.

- En **Ajustes → Servicios**, activa **Xueqiu** para añadirlo a tus accesos directos de nueva pestaña.
- En **Ajustes → Búsqueda**, activa **Xueqiu** para buscar en el sitio directamente desde una pestaña nueva.

## Otros cambios

- **X** — Si tienes activado el bloqueo de anuncios, Nora ahora filtra los anuncios tanto en la versión nueva como en la anterior del cliente web de X.
- **Android** — En páginas con muchas imágenes, una pulsación larga podía guardar la imagen equivocada. Nora ahora guarda la imagen que tocaste.
- **iPadOS** — La barra de herramientas ahora se alinea con los controles de la ventana sin superponerse a ellos.
- **Idiomas** — Con japonés, neerlandés, tailandés y persa, Nora alcanza los 26 idiomas. Esta versión también corrige traducciones existentes y completa las que faltaban. Elige un idioma en **Ajustes → Apariencia → Idioma** o [ayuda a traducir Nora en Weblate](https://hosted.weblate.org/projects/nora).

[Consulta los cambios en GitHub](https://github.com/nonbili/Nora/compare/v0.9.8...v0.9.9).

## Obtén Nora

[Instala o actualiza Nora](/es/nora/install/) o explora la [documentación de Nora](/es/nora/).
