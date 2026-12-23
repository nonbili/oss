---
title: Profils et comptes
description: Utilisez plusieurs comptes sur le même site grâce aux profils de Nora, séparez les sessions par site et naviguez sans vous connecter.
sidebar:
  order: 3.6
---
Chaque profil a ses propres cookies et données de sites. Connectez-vous à un compte dans un profil et à un autre dans un second profil : les deux restent connectés. Vous pouvez aussi garder un profil sans aucune connexion.

## Ajouter un profil

Ouvrez **Paramètres → Profils et sessions** et touchez **+**. Donnez au profil un nom et une couleur pour reconnaître ses onglets.

Le menu **⋮** à côté de chaque profil propose ces actions :

- **Éditer :** Modifiez le nom ou la couleur.
- **Exporter les cookies du profil :** Enregistrez les cookies du profil dans un fichier. Ce fichier peut contenir des sessions de connexion : gardez-le privé.
- **Effacer les données :** Déconnectez-vous de tous les sites dans ce profil et fermez ses onglets.
- **Supprimer :** Supprimez le profil, ses données et ses onglets. Le profil Default ne peut pas être supprimé.

<div class="screenshot-gallery">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Profils et sessions</h2>
    <p class="screenshot-card__body">
      Vos profils, avec les paramètres de session en dessous.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/profiles/settings.webp" width="1080" height="2220" alt="Les paramètres Profils et sessions de Nora avec quatre profils, Un profil par site et Masquer les invites de connexion" />
    </div>
  </figure>

  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Choisir un profil</h2>
    <p class="screenshot-card__body">
      Choisissez un profil en haut d'un nouvel onglet, puis ouvrez un site.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/profiles/new-tab.webp" width="1080" height="2220" alt="La page Nouvel onglet de Nora avec les profils Auto, Default, Work et Personal au-dessus de la liste des sites" />
    </div>
  </figure>
</div>

## Choisir le profil d'un onglet

- **Nouvel onglet :** Choisissez un profil en haut de la page avant d'ouvrir un site.
- **Onglet déjà ouvert :** Choisissez **Rouvrir dans le profil** dans le menu **⋮**. Sur ordinateur, l'option se trouve dans le menu de l'onglet.
- **Lien sur une page :** Appuyez longuement sur le lien et choisissez **Ouvrir dans le profil**.

Les liens que vous ouvrez depuis un onglet restent dans le profil de cet onglet.

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Rouvrir dans le profil</h2>
    <p class="screenshot-card__body">
      Passez à un autre compte pour la page actuelle.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/profiles/reopen.webp" width="1080" height="2220" alt="La fenêtre Rouvrir l'onglet dans le profil de Nora, avec Default sélectionné pour une page Bluesky" />
    </div>
  </figure>
</div>

## Séparer automatiquement chaque site

Activez **Un profil par site** dans **Paramètres → Profils et sessions** pour donner à chaque site sa propre session sans créer de profils vous-même. Cette option est désactivée par défaut.

Les nouveaux onglets utilisent alors **Auto**. Un lien ouvert depuis un site reste dans la session de ce site, même s'il mène à un autre site. Vous pouvez toujours choisir l'un de vos propres profils pour n'importe quel onglet.

Touchez **Gérer les profils automatiques** pour voir ces sessions et supprimer celles dont vous n'avez plus besoin. En supprimer une vous déconnecte du site concerné.

## Naviguer sans se connecter

Activez **Masquer les invites de connexion** dans **Paramètres → Profils et sessions**. Nora ajoute un profil anonyme qui masque les invites de connexion et d'ouverture dans l'application sur Facebook, Instagram, Threads, Tumblr et X. Vos autres profils ne changent pas.

Dans ce profil, Instagram s'ouvre dans sa version de bureau : vous pouvez ainsi continuer à faire défiler les publications d'un compte public et les lire. Si un site fonctionne mal de cette façon, désactivez **Masquer les invites de connexion sur ce site** dans son menu **⋮**.

Pour trouver des publications publiques, ouvrez **⋮ → Outils → Recherche** et utilisez **Rechercher des publications publiques**. La recherche porte sur un réseau à la fois et passe par DuckDuckGo.

Ce mode masque des invites. Il ne masque pas votre adresse IP et ne donne pas accès aux comptes privés.

## Se connecter avec un cookie

Certains sites refusent la connexion dans une application. Dans ce cas, copiez votre session depuis un navigateur sur ordinateur :

1. Sur un ordinateur, connectez-vous au site. Copiez ensuite l'en-tête `Cookie` de la requête de la page depuis les outils de développement du navigateur, ou exportez un fichier `cookies.txt` avec une extension de navigateur.
2. Dans Nora, ouvrez le même site dans un onglet.
3. Ouvrez **⋮ → Outils → Données du site** et touchez **Injecter un cookie**.
4. Choisissez un profil, puis collez l'en-tête ou importez le fichier.

Toute personne qui possède ces cookies peut utiliser votre compte. Ne les partagez pas et supprimez les copies quand vous avez terminé.

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Données du site</h2>
    <p class="screenshot-card__body">
      Exportez, injectez ou effacez les cookies du site ouvert.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/profiles/site-data.webp" width="1080" height="2220" alt="Les outils Données du site de Nora avec les boutons Exporter cookies.txt, Injecter un cookie et Effacer les données du site" />
    </div>
  </figure>
</div>
