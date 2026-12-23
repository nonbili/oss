---
title: Confidentialité et blocage
description: Blocage des publicités et des traqueurs, nettoyage des liens, protection contre les fuites WebRTC et paramètres de proxy dans Nora.
sidebar:
  order: 3.7
---
Par défaut, Nora bloque les publicités et les traqueurs, nettoie les liens et empêche les fuites d'IP WebRTC. L'utilisation d'un proxy est facultative.

## Bloquer les publicités et les traqueurs

L'option **Activer la liste de blocage réseau**, dans **Paramètres → Préférences**, bloque les requêtes vers les serveurs publicitaires et de suivi connus. Elle utilise EasyList, EasyPrivacy et les listes de Brave, et elle est activée par défaut. Touchez **Mettre à jour la liste de blocage** pour obtenir les dernières règles.

Si une page ne fonctionne pas, désactivez **Bloquer les publicités sur ce site** dans son menu **⋮**. Sur ordinateur, l'option se trouve dans le menu de l'onglet. Le blocage reste actif sur les autres sites.

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Préférences</h2>
    <p class="screenshot-card__body">
      Les paramètres de la liste de blocage, de WebRTC et du proxy se trouvent en bas de la page.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/privacy/blocklist.webp" width="1080" height="2220" alt="Les Préférences de Nora avec Activer la liste de blocage réseau et Empêcher les fuites d'IP WebRTC activés, et Activer le proxy désactivé" />
    </div>
  </figure>
</div>

## Supprimer le suivi des liens

Nora supprime les paramètres de suivi comme `fbclid`, `igsh` et `utm_source` lorsque vous ouvrez, partagez ou copiez un lien. Vous n'avez rien à activer.

## Empêcher les fuites WebRTC

Les sites peuvent utiliser WebRTC, la technologie des appels dans le navigateur, pour trouver votre véritable adresse IP même si vous utilisez un proxy ou un VPN. L'option **Empêcher les fuites d'IP WebRTC** les en empêche et est activée par défaut.

La plupart des appels fonctionnent toujours. Si l'un d'eux n'aboutit pas, désactivez l'option dans **Paramètres → Préférences** et rechargez la page.

## Utiliser un proxy

Sur Android et iOS, activez **Activer le proxy** dans **Paramètres → Préférences** et saisissez les informations d'un proxy HTTP ou SOCKS. Il s'applique aux sites que vous ouvrez et au flux. L'application pour ordinateur ne propose pas ce réglage.

- Le nom d'utilisateur et le mot de passe restent sur votre appareil. Ils ne sont inclus ni dans les sauvegardes ni dans la synchro.
- Sur Android, les autres applications de votre appareil peuvent utiliser la connexion au proxy tant qu'un nom d'utilisateur et un mot de passe sont définis.
- iOS 16 ne prend en charge qu'un proxy HTTP, et uniquement pour le flux. Tout le reste nécessite iOS 17 ou une version ultérieure.

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Proxy</h2>
    <p class="screenshot-card__body">
      Saisissez un hôte et un port. Le nom d'utilisateur et le mot de passe sont facultatifs.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/privacy/proxy.webp" width="1080" height="2220" alt="Les paramètres de proxy de Nora avec les types HTTP et SOCKS et des champs pour l'hôte, le port, le nom d'utilisateur et le mot de passe" />
    </div>
  </figure>
</div>

## Effacer les données d'un site

Pour vous déconnecter d'un site et supprimer ses données, ouvrez-le et choisissez **⋮ → Outils → Données du site → Effacer les données du site**. Cela ne concerne que le profil actuel. Pour effacer un profil entier, consultez [Profils et comptes](/fr/nora/profiles/).
