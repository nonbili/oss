---
title: Styles et scripts personnalisés
description: Ajoutez vos propres CSS et JavaScript à YouTube et YouTube Music dans NouTube.
sidebar:
  order: 8
---
NouTube propose des options pour masquer les Shorts, les commentaires et d'autres éléments de YouTube. Elles sont décrites dans [Lecture et mode sans distraction](/fr/noutube/playback/). Pour tout le reste, vous pouvez ajouter vos propres CSS et JavaScript dans **Paramètres → Styles & Scripts Personnalisés**.

## Ajouter un style

1. Touchez **Ajouter une touche de style** et saisissez un nom.
2. Écrivez votre CSS, ou touchez le bouton de dossier pour charger un fichier.
3. Touchez **Enregistrer**.

Par exemple, ce code affiche les miniatures des vidéos en gris :

```css
img[src*="ytimg.com/vi"] {
  filter: grayscale(1);
}
```

Les styles s'appliquent à YouTube et à YouTube Music. YouTube utilise des pages différentes sur téléphone et sur ordinateur : un style écrit pour l'un peut ne pas fonctionner sur l'autre.

## Ajouter un script

1. Touchez **Ajouter un script** et saisissez un nom.
2. Écrivez votre JavaScript, ou touchez le bouton de dossier pour charger un fichier.
3. Touchez **Exécution** pour l'essayer sur la page actuelle, puis touchez **Enregistrer**.

Par exemple, ce code remonte en haut de la page :

```js
window.scrollTo({ top: 0, behavior: 'smooth' })
```

Deux options sont proposées pour chaque script :

- **Épingler à la barre d'outils :** Ajoutez un bouton à la barre d'outils pour exécuter le script quand vous en avez besoin. Si vous épinglez plusieurs scripts, le bouton ouvre une liste.
- **Exécuter au début du document :** Exécutez le script avant la construction de la page. Utilisez cette option pour les scripts qui doivent modifier quelque chose avant le chargement de YouTube. Elle n'est pas encore disponible sur ordinateur.

Les scripts activés s'exécutent aussi à chaque chargement de page, y compris ceux qui sont épinglés. Passer d'une vidéo à une autre ne charge généralement pas de nouvelle page : le script ne s'exécute donc pas de nouveau.

![L'éditeur de styles personnalisés de NouTube avec un style nommé Gray thumbnails](/screenshots/noutube/customization/style-editor.webp "Un nom et un peu de CSS suffisent pour créer un style.")
![L'éditeur de scripts personnalisés de NouTube avec un script nommé Back to top, épinglé à la barre d'outils](/screenshots/noutube/customization/script-editor.webp "Essayez un script avec Exécution avant de l'enregistrer.")

## Importer un userscript

Lorsque vous chargez un fichier userscript, NouTube lit son nom et le moment où il doit s'exécuter. Il ignore les règles `@match` : le script s'exécute donc sur YouTube et sur YouTube Music. Il ne fournit pas les fonctions `GM_` dont certains userscripts ont besoin : ces scripts peuvent donc ne pas fonctionner.

Un script peut lire et modifier tout le contenu de YouTube, y compris votre compte si vous êtes connecté. N'ajoutez que des scripts en lesquels vous avez confiance.

## Sauvegarder vos styles et scripts

**Paramètres d'exportation**, dans **Paramètres → Import & export**, enregistre vos styles et vos scripts avec vos paramètres. Voir [Synchro et sauvegarde](/fr/noutube/sync-and-backup/).

## Quand quelque chose ne fonctionne plus

YouTube change souvent, ce qui peut empêcher un style ou un script de fonctionner. Utilisez les interrupteurs dans **Styles & Scripts Personnalisés** pour les désactiver un par un et trouver la cause. Les règles courtes sont les plus faciles à corriger.
