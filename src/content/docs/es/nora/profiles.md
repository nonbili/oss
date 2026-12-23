---
title: Perfiles y cuentas
description: Usa varias cuentas en el mismo sitio con los perfiles de Nora, separa las sesiones por sitio y navega sin iniciar sesión.
sidebar:
  order: 3.6
---
Cada perfil tiene sus propias cookies y datos de sitios. Inicia sesión con una cuenta en un perfil y con otra en un segundo perfil, y ambas sesiones se mantendrán abiertas. También puedes tener un perfil sin ninguna sesión iniciada.

## Añade un perfil

Abre **Ajustes → Perfiles y Sesiones** y toca **+**. Ponle al perfil un nombre y un color para distinguir sus pestañas.

El menú **⋮** junto a cada perfil tiene estas acciones:

- **Editar:** Cambia el nombre o el color.
- **Exportar cookies del perfil:** Guarda las cookies del perfil en un archivo. El archivo puede contener sesiones iniciadas, así que no lo compartas.
- **Limpiar datos:** Cierra todas las sesiones de este perfil y también sus pestañas.
- **Eliminar:** Elimina el perfil, sus datos y sus pestañas. El perfil Default no se puede eliminar.

<div class="screenshot-gallery">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Perfiles y Sesiones</h2>
    <p class="screenshot-card__body">
      Tus perfiles, con los ajustes de sesión debajo.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/profiles/settings.webp" width="1080" height="2220" alt="Ajustes de Perfiles y Sesiones de Nora con cuatro perfiles, Un perfil por sitio y Ocultar las solicitudes de inicio de sesión" />
    </div>
  </figure>

  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Elige un perfil</h2>
    <p class="screenshot-card__body">
      Elige un perfil en la parte superior de una nueva pestaña y abre un sitio.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/profiles/new-tab.webp" width="1080" height="2220" alt="Página de nueva pestaña de Nora con los perfiles Auto, Default, Work y Personal encima de la lista de sitios" />
    </div>
  </figure>
</div>

## Elige el perfil de una pestaña

- **Pestaña nueva:** Elige un perfil en la parte superior de la página antes de abrir un sitio.
- **Pestaña ya abierta:** Elige **Reabrir en perfil** en el menú **⋮**. En el escritorio, está en el menú de la pestaña.
- **Enlace en una página:** Mantén pulsado el enlace y elige **Abrir en perfil**.

Los enlaces que abres desde una pestaña se quedan en el perfil de esa pestaña.

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Reabrir en perfil</h2>
    <p class="screenshot-card__body">
      Cambia la página actual a otra cuenta.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/profiles/reopen.webp" width="1080" height="2220" alt="Ventana Reabrir pestaña en perfil de Nora, con Default seleccionado para una página de Bluesky" />
    </div>
  </figure>
</div>

## Separa cada sitio automáticamente

Activa **Un perfil por sitio** en **Ajustes → Perfiles y Sesiones** para que cada sitio tenga su propia sesión sin tener que crear perfiles. Está desactivado de forma predeterminada.

A partir de entonces, las pestañas nuevas usan **Auto**. Un enlace abierto desde un sitio se queda en la sesión de ese sitio, aunque lleve a otro. Puedes seguir eligiendo uno de tus propios perfiles para cualquier pestaña.

Toca **Administrar perfiles automáticos** para ver estas sesiones y eliminar las que ya no necesites. Al eliminar una, se cierra tu sesión en ese sitio.

## Navega sin iniciar sesión

Activa **Ocultar las solicitudes de inicio de sesión** en **Ajustes → Perfiles y Sesiones**. Nora añade un perfil anónimo que oculta los avisos para iniciar sesión y abrir en la aplicación en Facebook, Instagram, Threads, Tumblr y X. Tus demás perfiles no cambian.

En este perfil, Instagram se abre como sitio de escritorio, así que puedes seguir desplazándote por las publicaciones de una cuenta pública y reproducirlas. Si un sitio no funciona bien así, desactiva **Ocultar los avisos de inicio de sesión en este sitio** en su menú **⋮**.

Para encontrar publicaciones públicas, abre **⋮ → Herramientas → Buscar** y usa **Buscar publicaciones públicas**. Busca en una sola red a la vez a través de DuckDuckGo.

Este modo oculta avisos. No oculta tu dirección IP ni da acceso a cuentas privadas.

## Inicia sesión con una cookie

Algunos sitios no permiten iniciar sesión dentro de una aplicación. Si te ocurre, copia tu sesión desde un navegador de escritorio:

1. En un ordenador, inicia sesión en el sitio. Después, copia la cabecera `Cookie` de la solicitud de la página desde las herramientas para desarrolladores del navegador, o exporta un archivo `cookies.txt` con una extensión del navegador.
2. En Nora, abre el mismo sitio en una pestaña.
3. Abre **⋮ → Herramientas → Datos del sitio** y toca **Inyectar cookie**.
4. Elige un perfil y pega la cabecera o importa el archivo.

Cualquiera que tenga estas cookies puede usar tu cuenta. No las compartas y borra las copias cuando termines.

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Datos del sitio</h2>
    <p class="screenshot-card__body">
      Exporta, inyecta o borra las cookies del sitio que está abierto.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/profiles/site-data.webp" width="1080" height="2220" alt="Herramientas de Datos del sitio de Nora con botones para Exportar cookies.txt, Inyectar cookie y Limpiar datos del sitio" />
    </div>
  </figure>
</div>
