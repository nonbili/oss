---
title: Privacidad y bloqueo
description: Bloqueo de anuncios y rastreadores, limpieza de enlaces, protección contra fugas de WebRTC y ajustes de proxy en Nora.
sidebar:
  order: 3.7
---
Nora bloquea anuncios y rastreadores, limpia los enlaces y evita las fugas de IP mediante WebRTC de forma predeterminada. Usar un proxy es opcional.

## Bloquea anuncios y rastreadores

**Habilitar la lista de bloqueo de red**, en **Ajustes → Preferencias**, bloquea las solicitudes a servidores conocidos de anuncios y rastreo. Usa EasyList, EasyPrivacy y las listas de Brave, y está activado de forma predeterminada. Toca **Actualizar la lista de bloqueo** para obtener las reglas más recientes.

Si una página no funciona, desactiva **Bloquear anuncios en este sitio** en su menú **⋮**. En el escritorio, está en el menú de la pestaña. El bloqueo sigue activo en los demás sitios.

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Preferencias</h2>
    <p class="screenshot-card__body">
      Los ajustes de la lista de bloqueo, WebRTC y el proxy están al final de la página.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/privacy/blocklist.webp" width="1080" height="2220" alt="Preferencias de Nora con Habilitar la lista de bloqueo de red y Evitar fugas de IP mediante WebRTC activados, y Habilitar proxy desactivado" />
    </div>
  </figure>
</div>

## Elimina el rastreo de los enlaces

Nora elimina parámetros de rastreo como `fbclid`, `igsh` y `utm_source` cuando abres, compartes o copias un enlace. No tienes que activar nada.

## Evita las fugas de WebRTC

Los sitios pueden usar WebRTC, la tecnología de las llamadas en el navegador, para averiguar tu dirección IP real aunque uses un proxy o una VPN. **Evitar fugas de IP mediante WebRTC** lo impide y está activado de forma predeterminada.

La mayoría de las llamadas siguen funcionando. Si alguna no se conecta, desactiva la opción en **Ajustes → Preferencias** y vuelve a cargar la página.

## Usa un proxy

En Android e iOS, activa **Habilitar proxy** en **Ajustes → Preferencias** e introduce los datos de un proxy HTTP o SOCKS. Se aplica a los sitios que abres y a Feed. La aplicación de escritorio no tiene este ajuste.

- El nombre de usuario y la contraseña se quedan en tu dispositivo. No se incluyen en las copias de seguridad ni en la sincronización.
- En Android, otras aplicaciones del dispositivo pueden usar la conexión del proxy mientras haya un nombre de usuario y una contraseña configurados.
- iOS 16 solo admite un proxy HTTP, y solo para Feed. Todo lo demás requiere iOS 17 o posterior.

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Proxy</h2>
    <p class="screenshot-card__body">
      Introduce un host y un puerto. El nombre de usuario y la contraseña son opcionales.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/privacy/proxy.webp" width="1080" height="2220" alt="Ajustes de proxy de Nora con los tipos HTTP y SOCKS y campos para host, puerto, nombre de usuario y contraseña" />
    </div>
  </figure>
</div>

## Borra los datos de un sitio

Para cerrar sesión en un sitio y eliminar sus datos, ábrelo y elige **⋮ → Herramientas → Datos del sitio → Limpiar datos del sitio**. Esto solo afecta al perfil actual. Para borrar un perfil completo, consulta [Perfiles y cuentas](/es/nora/profiles/).
