---
title: Estilos y scripts personalizados
description: Oculta partes de las redes sociales y añade tu propio CSS y JavaScript en Nora.
sidebar:
  order: 8
---
Nora tiene interruptores para ocultar las distracciones más comunes. También puedes añadir tu propio CSS y JavaScript a cualquier sitio.

## Usa las opciones integradas

Abre **Ajustes → Servicios**. Las opciones de cada sitio aparecen debajo de su nombre:

- **Facebook:** Oculta el feed.
- **Reddit:** Oculta las publicaciones de juegos o abre la versión antigua de Reddit en Android e iOS.
- **X:** Oculta las pestañas de la cronología de inicio, Grok, las recomendaciones o los recuentos de interacción. También puedes empezar en **Siguiendo** y ver primero los resultados de búsqueda más recientes.

Al instalar Nora, solo está activada la opción **Ocultar la barra de navegación inferior X al desplazarse**. Aquí también puedes desactivar un sitio para quitarlo de la página de nueva pestaña.

<div class="screenshot-gallery">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Servicios</h2>
    <p class="screenshot-card__body">
      Opciones para cada sitio. X es el que más tiene.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/customization/services.webp" width="1080" height="2220" alt="Ajustes de Servicios de Nora con los interruptores de X, entre ellos Ocultar la interfaz de Grok y Ocultar los recuentos de interacción en X" />
    </div>
  </figure>

  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Estilos de Usuario y Scripts</h2>
    <p class="screenshot-card__body">
      Activa o desactiva tus propios estilos y scripts.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/customization/styles.webp" width="1080" height="2220" alt="Página Estilos de Usuario y Scripts de Nora con ejemplos de estilos y scripts personalizados, cada uno con su interruptor" />
    </div>
  </figure>
</div>

## Añade un estilo

1. Abre **Ajustes → Estilos de Usuario y Scripts** y toca **Añadir estilo**.
2. Escribe un nombre e indica los sitios a los que se aplica en **Patrones de host**.
3. Escribe tu CSS o elige **Importar CSS** para cargar un archivo.
4. Toca **Vista previa** para probarlo en la pestaña actual y, después, guárdalo.

Por ejemplo, esto oculta las imágenes de las publicaciones en X:

```css
[data-testid="tweetPhoto"] {
  display: none !important;
}
```

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Editar estilo personalizado</h2>
    <p class="screenshot-card__body">
      Elige los sitios, omite algunas páginas y comprueba el resultado.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/customization/style-editor.webp" width="1080" height="2220" alt="Editor de estilos personalizados de Nora con campos para el nombre, los patrones de host, las rutas excluidas y el CSS" />
    </div>
  </figure>
</div>

## Elige dónde se aplica

Separa las distintas entradas con comas.

| **Patrones de host** | Coincide con |
| --- | --- |
| `reddit.com` | `reddit.com`. Los estilos también se aplican en `www.reddit.com`, pero los scripts no. |
| `*.reddit.com` | Todos los subdominios, como `www.reddit.com` y `old.reddit.com` |

Para omitir algunas páginas de esos sitios, usa **Excluir rutas**. Nora compara cada entrada con la ruta y la consulta completas de la dirección, y `*` coincide con cualquier cosa:

| **Excluir rutas** | Omite |
| --- | --- |
| `/groups/*` | Todas las páginas bajo `/groups/` |
| `*search_results*` | Cualquier página con `search_results` en su ruta o consulta |

## Añade un script

Toca **Añadir script** en la misma página. El script se ejecuta una vez cada vez que se carga una página que coincide. Toca **Ejecutar** para probarlo en la pestaña actual.

**Anclar a la barra de herramientas** añade un botón para el script en la barra de herramientas de los sitios que coinciden, para que puedas ejecutarlo cuando lo necesites.

También puedes importar un archivo de userscript. Nora lee su nombre, los sitios de `@match` e `@include` y sus exclusiones. De `@match` solo usa la parte del sitio, no la ruta. No ofrece las funciones `GM_` que necesitan algunos userscripts, así que es posible que esos scripts no funcionen.

Si un script sigue ejecutándose mientras te mueves por un sitio, puede llamar a `noraUserScript.isExcluded()` para comprobar si debe detenerse en la página actual.

Un script puede leer y cambiar todo en los sitios donde se aplica, incluida tu cuenta. Añade solo scripts en los que confíes.

## Si algo deja de funcionar

Los sitios cambian a menudo, y eso puede hacer que un estilo o un script falle. Desactiva tus estilos y scripts uno por uno para encontrar la causa. Las reglas cortas para un solo sitio son las más fáciles de arreglar.
