---
title: "NouTube 0.7.12 permet de réorganiser les commandes de lecture sur Android"
description: "Placez les commandes de lecture où vous le souhaitez sur Android, conservez la pochette dans les téléchargements Opus et choisissez parmi 26 langues."
date: 2026-12-06
product: noutube
---

Dans NouTube 0.7.12, vous pouvez placer **Vitesse de lecture** et **Qualité vidéo** au début de la barre d'outils Android afin de les garder à portée de main pendant le visionnage. Cette mise à jour ajoute également la pochette aux téléchargements Opus sur Android et porte NouTube à 26 langues.

## Gardez les commandes de lecture à portée de main

Sur Android, ouvrez **Paramètres → Apparence → Boutons de la barre d'outils**. Faites glisser **Vitesse de lecture** et **Qualité vidéo** en haut de la liste pour qu'ils apparaissent en premier dans la barre d'outils lorsque vous regardez une vidéo. **Minuterie de mise en veille**, **File d'attente** et **Scripts épinglés** peuvent être réorganisés depuis la même liste.

Balayez latéralement la barre d'outils pour accéder à d'autres boutons. Un bord estompé indique qu'il reste des boutons à faire défiler. Par défaut, les commandes de lecture sont placées à la fin afin que vos boutons de navigation restent au même endroit lorsque les commandes de lecture apparaissent et disparaissent.

![Paramètres Apparence sur Android avec Vitesse de lecture et Qualité vidéo activés sur les deux premières lignes sous Boutons de la barre d'outils, avec les poignées de déplacement à droite](/blog/noutube-0-7-12/android-playback-toolbar-settings.webp "Faites glisser Vitesse de lecture et Qualité vidéo en haut de Boutons de la barre d'outils.")
![Page de lecture NouTube diffusant Big Buck Bunny en mode portrait, avec la vitesse 1x et la qualité Auto en premier dans la barre d'outils et un fondu final sur les boutons défilables](/blog/noutube-0-7-12/android-playback-toolbar-watch.webp "La vitesse et la qualité apparaissent en premier dans la barre d'outils de la page de lecture, avec un bord estompé indiquant d'autres boutons à faire défiler.")

## Conservez la pochette dans les téléchargements Opus

Lorsque vous téléchargez de l'audio au format Opus sur Android, NouTube intègre les métadonnées de la piste et la miniature de la vidéo dans le fichier `.opus`. Un lecteur audio compatible peut ainsi afficher le titre et la pochette à l'ouverture du fichier.

![Lecteur audio VLC affichant le fichier Opus de Big Buck Bunny téléchargé localement avec sa miniature intégrée, le titre de la piste et l'artiste Blender](/blog/noutube-0-7-12/android-opus-cover-art.webp "L'ouverture du fichier .opus téléchargé dans VLC affiche sa pochette intégrée et les métadonnées de la piste.")

*Big Buck Bunny* © 2008 Blender Foundation / [www.bigbuckbunny.org](https://peach.blender.org/about/). [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).

## Filtrez les publications de la communauté par chaîne

Si vous bloquez déjà une chaîne, NouTube masque désormais ses publications de la communauté et ses sondages de votre flux YouTube en plus de ses vidéos. Vos entrées de chaînes existantes s'appliquent automatiquement. Pour ajouter une autre chaîne, ouvrez **Paramètres → Liste noire → Chaînes** et saisissez le nom, l'identifiant ou l'URL de la chaîne.

## Choisissez parmi 26 langues

NouTube prend désormais en charge l'arabe, le néerlandais, l'estonien, le grec, le hongrois, le coréen, le letton, le suédois et le thaï. Choisissez la langue de l'application dans **Paramètres → Apparence → Langue**. Cette mise à jour complète également les traductions manquantes des langues existantes.

Vous pouvez contribuer à l'amélioration des traductions sur [Weblate](https://hosted.weblate.org/projects/noutube).

## Autres correctifs

- **Masquer le bouton « Demander à Gemini »** laisse désormais visibles les boutons J'aime et Je n'aime pas de YouTube.
- Sur Android, le lecteur YouTube gère directement le balayage vers le plein écran, ce qui réduit les conflits de gestes.
- Le texte est de nouveau visible lors de la saisie dans les boîtes de dialogue des cookies et de la minuterie de mise en veille.
- **Enregistrer dans Photos** ne plante plus sur iOS, et la barre d'outils de NouTube reste dégagée des commandes de fenêtre sur iPad.

[Installez ou mettez à jour NouTube](/fr/noutube/install/) ou [consultez la version v0.7.12 sur GitHub](https://github.com/nonbili/NouTube/releases/tag/v0.7.12).
