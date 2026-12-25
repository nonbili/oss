---
title: Téléchargements
description: Enregistrez des vidéos YouTube ou seulement le son avec NouTube, choisissez une résolution, épinglez votre format habituel et réglez les téléchargements qui échouent.
sidebar:
  order: 3.7
---
NouTube peut enregistrer une vidéo, ou seulement le son, dans un fichier que vous pouvez lire sans connexion. Ne téléchargez que les vidéos que vous avez le droit d'enregistrer.

## Télécharger une vidéo

Il y a plusieurs façons de commencer :

- **Depuis la page de la vidéo :** Touchez le bouton de téléchargement dans la barre d'outils.
- **Depuis une liste :** Ouvrez le menu **⋮** d'une vidéo sur YouTube et touchez **Download**. Une loutre 🦦 signale les éléments ajoutés par NouTube.
- **Depuis un lien :** Ouvrez **⋮ → Outils** dans la barre d'outils et collez l'adresse de la vidéo.

Sur Android et ordinateur, touchez l'icône de téléchargement à côté d'un format. Sur iOS, il n'y a pas de format à choisir. NouTube enregistre un seul fichier MP4.

À partir d'un lien, NouTube télécharge une seule vidéo, pas une playlist entière.

![Panneau de téléchargement de NouTube avec la meilleure qualité, 1080p, 720p et deux formats audio](/screenshots/noutube/downloads/formats.webp "Choisissez un format pour lancer le téléchargement.")
![Menu d'une vidéo YouTube où Download, Star et Add to queue sont signalés par une loutre](/screenshots/noutube/downloads/video-menu.webp "Téléchargez depuis une liste sans ouvrir la vidéo.")

## Choisir un format

Les formats sont proposés sur Android et ordinateur.

| Format | Ce que vous obtenez |
| --- | --- |
| **Qualité optimale** | La plus haute résolution disponible. Proposée quand la vidéo dépasse 1080p. |
| **1080p** / **720p** | La vidéo avec le son dans cette résolution |
| **Audio** | Le meilleur son proposé par YouTube, sans conversion. Le type de fichier peut varier. |
| **Audio (mp3)** | Le son converti en MP3, pour les lecteurs qui en ont besoin |

**Afficher tous les formats** présente chaque résolution avec son type de fichier et sa taille approximative.

Si vous voulez toujours le même format, touchez son épingle. Il reste en haut pour les vidéos suivantes. Quand une vidéo ne l'a pas, NouTube propose la résolution inférieure la plus proche.

![Panneau de téléchargement de NouTube avec un téléchargement terminé et 1080p épinglé au-dessus des autres formats](/screenshots/noutube/downloads/pinned.webp "Votre format épinglé apparaît en premier.")

## Retrouver vos fichiers

Les fichiers vont dans le dossier de téléchargements de votre appareil. Pour en utiliser un autre sur Android ou ordinateur, touchez **Parcourir** à côté de **Dossier**.

**Historique des téléchargements** affiche la progression de chaque téléchargement. Une fois terminé, touchez **Ouvrir** pour le lire. Sur iOS, touchez **Exporter** pour enregistrer ou partager le fichier, avant de retirer le téléchargement de la liste.

La liste est vide à chaque ouverture de NouTube. Sur Android et ordinateur, la vider ne supprime pas vos fichiers.

## Masquer le bouton de téléchargement

Dans **Paramètres → Apparence**, désactivez **Afficher le bouton « Télécharger » dans la barre d'outils**. Vous pouvez toujours télécharger depuis le menu **⋮** d'une vidéo ou depuis **Outils**.

## Quand un téléchargement échoue

YouTube change souvent, ce qui peut bloquer les téléchargements. Sur Android et ordinateur, ouvrez d'abord **Paramètres → Outils → Mise à jour yt-dlp**, puis réessayez. yt-dlp est l'outil que NouTube utilise pour télécharger.

- **YouTube exige que vous soyez connecté pour visionner cette vidéo.** La vidéo est privée, réservée aux membres ou soumise à une limite d'âge. Connectez-vous à YouTube dans NouTube et activez **Utiliser mes cookies**. Cela peut vous déconnecter de YouTube, et votre compte pourrait être signalé. Laissez donc cette option désactivée pour les autres vidéos. Elle n'est pas disponible sur iOS.
- **YouTube a refusé ce téléchargement.** Cette vidéo ne peut pas être téléchargée pour le moment. La plupart des autres fonctionnent toujours.
- **Ce format n'est plus disponible.** Rechargez les formats et choisissez-en un autre.
- **Impossible d'accéder à YouTube.** Vérifiez votre connexion. Si vous utilisez un proxy dans NouTube, les téléchargements y passent aussi.
