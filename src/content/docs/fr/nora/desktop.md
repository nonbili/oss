---
title: Bureau
description: Utilisez des groupes d'onglets avec les vues Deck, divisée et en grille dans Nora sur Linux, macOS et Windows.
sidebar:
  order: 7
---
Nora pour Linux, macOS et Windows peut afficher plusieurs sites côte à côte. [Installez l'application](/fr/nora/install/) ou téléchargez-la depuis [GitHub Releases](https://github.com/nonbili/Nora-Desktop/releases/latest), puis organisez vos onglets en groupes.

Vos onglets sont listés dans la barre latérale. La flèche en bas de la barre permet de la réduire, et le menu **⋮** à côté ouvre les outils et les paramètres.

## Choisir une vue

Chaque groupe d'onglets utilise l'une de ces trois vues :

:::screenshots{.desktop}
## Vue Deck

![La vue Deck de Nora avec Bluesky, Mastodon et Threads en colonnes, et trois groupes d'onglets dans la barre latérale](/screenshots/nora/desktop/deck.webp "Des colonnes de même largeur. Faites défiler horizontalement s'il y en a trop pour la fenêtre.")

## Vue divisée

![La vue divisée de Nora avec la NASA sur Tumblr à côté de la communauté space sur Reddit](/screenshots/nora/desktop/split.webp "Les onglets se partagent toute la fenêtre. Un nouvel onglet ajoute une colonne.")

## Vue en grille

![La vue en grille de Nora avec Bluesky, Mastodon et Pinterest, et une liste d'onglets à ajouter au quatrième emplacement](/screenshots/nora/desktop/grid.webp "Jusqu'à quatre onglets sur deux rangées. Remplissez un emplacement vide avec un onglet ouvert ou un nouveau.")
:::

## Créer un groupe

1. Faites un clic droit sur une zone vide de la barre latérale.
2. Choisissez **Nouvelle vue Deck**, **Nouvelle vue divisée** ou **Nouvelle vue en grille**.
3. Faites glisser des onglets de la barre latérale vers le groupe.

Pour partir d'un onglet existant, faites un clic droit dessus et choisissez **Nouveau groupe à partir de l'onglet**. Le groupe créé utilise la vue Deck.

Cliquez sur le nom d'un groupe pour afficher tous ses onglets. Cliquez sur un onglet hors groupe pour n'afficher que celui-ci.

## Organiser un groupe

Faites un clic droit sur le nom d'un groupe pour changer sa vue, ajouter un onglet ou choisir l'une de ces options :

- **Renommer le groupe :** Donnez au groupe un nom facile à reconnaître.
- **Dégrouper :** Supprimez le groupe et gardez ses onglets.
- **Fermer le groupe et les onglets :** Fermez tout le contenu du groupe.

Vous pouvez aussi faire glisser :

- Un onglet de la barre latérale, pour le déplacer vers un autre groupe ou le sortir du sien.
- La barre supérieure d'une page, pour changer l'ordre dans une vue.
- Un lien sur un groupe, pour l'y ouvrir.

Si vous passez un groupe de plus de quatre onglets en **Vue en grille**, les onglets en trop sortent du groupe mais restent ouverts.

Pour élargir ou réduire les colonnes de la vue Deck, modifiez **Largeur des onglets du Deck** dans **Paramètres → Apparence**. La valeur par défaut est de 400 pixels.

![Le menu de la barre latérale de Nora avec Nouvelle vue Deck, Nouvelle vue divisée et Nouvelle vue en grille](/screenshots/nora/desktop/new-group.webp "Faites un clic droit sous les onglets pour créer un groupe.")
![Le menu d'un groupe d'onglets dans Nora avec les trois vues, Renommer le groupe, Dégrouper et Fermer le groupe et les onglets](/screenshots/nora/desktop/group-menu.webp "Faites un clic droit sur le nom d'un groupe pour changer sa vue.")

## Utiliser plusieurs comptes

Un nouvel onglet peut utiliser n'importe lequel de vos [profils](/fr/nora/profiles/) : vous pouvez donc placer côte à côte deux comptes du même site. La couleur sur le bord gauche de chaque onglet indique son profil.

## Suspendre les onglets inutilisés

Faites un clic droit sur un onglet et choisissez **Suspendre l'onglet** pour décharger sa page et libérer de la mémoire. L'onglet reste dans la barre latérale. Choisissez **Réactiver l'onglet** pour recharger la page.

## Raccourcis clavier

Utilisez Cmd sur macOS et Ctrl sur Linux et Windows.

| Raccourci | Action |
| --- | --- |
| Cmd ou Ctrl + T | Ouvrir un nouvel onglet dans la vue actuelle |
| Cmd ou Ctrl + Maj + T | Rouvrir le dernier onglet fermé |
| Cmd ou Ctrl + W | Fermer l'onglet |
| Cmd ou Ctrl + F | Rechercher du texte dans la page |
| Cmd ou Ctrl + R | Recharger la page |
| Cmd ou Ctrl + 1 à 8 | Aller à un onglet, en comptant depuis le haut de la barre latérale |
| Cmd ou Ctrl + 9 | Aller au dernier onglet |

## Recevoir des notifications

Nora affiche les notifications des sites qui les prennent en charge dans un navigateur. Cliquez sur l'une d'elles pour aller à son onglet. Le [flux](/fr/nora/feed/) peut aussi vous signaler les nouvelles publications des comptes que vous suivez, tant que Nora est ouvert.

## Utiliser ces vues sur une tablette

Les applications Android et iOS proposent les mêmes groupes et les mêmes vues sur les grands écrans, comme ceux des tablettes. Créez un groupe avec **Nouveau groupe** dans la barre latérale, et appuyez longuement sur un onglet pour le déplacer vers un autre groupe.

Par défaut, Nora passe à cette disposition quand il y a assez de place. Pour changer ce comportement, ouvrez **Paramètres → Apparence → Disposition de bureau** et choisissez **Toujours** ou **Jamais**.
