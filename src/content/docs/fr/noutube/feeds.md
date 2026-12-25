---
title: Flux
description: Suivez des chaînes YouTube sans compte Google, classez-les dans des dossiers et soyez averti des nouvelles vidéos dans NouTube.
sidebar:
  order: 3.6
---
Flux affiche les nouvelles vidéos des chaînes que vous suivez, de la plus récente à la plus ancienne, sans recommandations au milieu. Vous n'avez pas besoin de compte Google, et suivre une chaîne ici ne vous y abonne pas sur YouTube.

Ouvrez cette vue avec le bouton des flux dans la barre d'outils. Elle fonctionne avec les chaînes YouTube, pas avec les artistes de YouTube Music.

![La vue Flux de NouTube avec de nouvelles vidéos de la NASA, de National Geographic et de TED-Ed](/screenshots/noutube/feeds/timeline.webp "Les nouvelles vidéos de toutes les chaînes que vous suivez.")

## Suivre une chaîne

Ouvrez la page de la chaîne et touchez l'étoile dans la barre d'outils. La chaîne est enregistrée dans votre [bibliothèque](/fr/noutube/library/) et ajoutée à **Flux**.

Pour récupérer tous vos abonnements YouTube d'un coup, [importez-les depuis Google Takeout](/fr/noutube/library/#transférer-vos-abonnements-youtube).

![La page de la chaîne NASA dans NouTube avec une étoile pleine dans la barre d'outils](/screenshots/noutube/feeds/follow-channel.webp "Une étoile pleine indique que vous suivez la chaîne.")

## Trouver quoi regarder

- **Regarder :** Touchez une vidéo pour l'ouvrir.
- **Voir une seule chaîne ou un seul dossier :** Touchez le filtre en haut et faites votre choix. Vous pouvez aussi toucher le nom de la chaîne au-dessus de l'une de ses vidéos.
- **Enregistrer, télécharger ou partager :** Utilisez le menu **⋮** de la vidéo. **Télécharger** n'y est pas disponible sur iOS.

Les Shorts sont exclus tant que **Masquer les shorts dans la chronologie** est activé, ce qui est le cas par défaut. Vous pouvez modifier ce réglage dans [Sans distraction](/fr/noutube/playback/#masquer-ce-qui-vous-distrait).

![Le menu de filtre de Flux avec toutes les options, trois dossiers et les chaînes suivies](/screenshots/noutube/feeds/filter.webp "Saisissez un nom pour trouver un dossier ou une chaîne dans une longue liste.")

## Organiser vos chaînes

Dans **Flux**, touchez l'engrenage pour voir toutes les chaînes que vous suivez, avec leur dossier, leur fréquence de publication et leur dernière vidéo. Vous pouvez trier la liste par dernière vidéo ou par fréquence, ce qui aide à repérer les chaînes devenues inactives.

Touchez une chaîne pour la renommer ou changer son dossier. Pour créer un dossier, ouvrez la liste **Dossier** et choisissez **+ Nouveau dossier**.

Pour ne plus suivre une chaîne, touchez-la et choisissez **Se désabonner**. Elle est aussi retirée de votre bibliothèque. Vos abonnements YouTube ne changent pas.

![La liste des chaînes suivies avec, pour chacune, le dossier, le nombre de vidéos par jour et la date de la dernière vidéo](/screenshots/noutube/feeds/manage.webp "Touchez une chaîne pour la modifier.")
![La fenêtre de modification de NASA avec la liste des dossiers ouverte et Space sélectionné](/screenshots/noutube/feeds/edit-feed.webp "Une chaîne peut se trouver dans un seul dossier.")

## Inclure les publications de la communauté

Activez **Publications de la communauté dans le fil d'actualité** dans **Paramètres → Apparence** pour voir les publications des chaînes à côté de leurs vidéos. Les publications ont une icône de bulle à côté de l'heure.

Cette option est désactivée par défaut, car NouTube doit charger une page de plus par chaîne, ce qui consomme plus de données.

![La vue Flux avec des publications de l'ESA et de National Geographic entre les vidéos](/screenshots/noutube/feeds/community-posts.webp "Publications et vidéos dans une même liste.")

## Être averti des nouvelles vidéos

Sur Android et iOS, activez **Nouvelles notifications vidéo du fil d'actualité** dans **Paramètres → Apparence** et autorisez les notifications quand l'application le demande. Touchez une notification pour ouvrir **Flux**.

Le système décide du moment des vérifications en arrière-plan : les notifications peuvent donc arriver en retard. Si vous forcez l'arrêt de NouTube, les vérifications s'interrompent jusqu'à ce que vous le rouvriez. Les publications de la communauté n'envoient pas de notifications.

![Les réglages d'apparence de NouTube avec les publications de la communauté et les notifications de nouvelles vidéos activées](/screenshots/noutube/feeds/settings.webp "Les deux options sont désactivées par défaut.")

## Si de nouvelles vidéos n'apparaissent pas

Tant que NouTube est ouvert, il vérifie chaque chaîne environ toutes les deux heures. En cas d'échec, il réessaie au bout d'une dizaine de minutes.

Sur Android, à partir de NouTube 0.7.13, vous pouvez aussi lancer une vérification immédiate. Tirez la liste vers le bas ou touchez le bouton d'actualisation en haut. Pour ne vérifier qu'une chaîne, filtrez d'abord **Flux** sur cette chaîne.

Si une vidéo manque toujours :

- **C'est un Short :** Désactivez **Masquer les shorts dans la chronologie**.
- **C'est une vidéo plus ancienne :** **Flux** commence par les vidéos récentes d'une chaîne et conserve jusqu'à 50 éléments par chaîne. Ouvrez la page de la chaîne pour voir le reste.
- **Un filtre est actif :** Remettez le filtre du haut sur **Tout**.

## Désactiver les flux

Désactivez **Flux des chaînes** dans **Paramètres → Apparence**. Sur Android, cette option se trouve dans la liste des boutons de la barre d'outils. NouTube masque le bouton des flux et ne vérifie plus les chaînes. Elles restent dans votre bibliothèque.
