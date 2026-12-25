---
title: Synchro et sauvegarde
description: Ce que NouTube synchronise entre vos appareils, ce qui reste sur votre appareil, et comment sauvegarder et restaurer vos paramètres.
sidebar:
  order: 8.5
---
Enregistrez gratuitement un fichier de sauvegarde, ou utilisez l'abonnement payant facultatif de NouTube pour synchroniser vos appareils. Aucune des deux solutions n'inclut vos identifiants : vous devrez vous reconnecter à vos comptes sur un nouvel appareil.

## Ce qui est inclus

Une sauvegarde se compose de deux fichiers, un pour votre bibliothèque et un pour vos paramètres.

| | Sauvegarde | Synchro |
| --- | --- | --- |
| Bibliothèque et dossiers | Fichier de la bibliothèque | Oui |
| Paramètres | Fichier des paramètres | Oui |
| Styles et scripts personnalisés | Fichier des paramètres | Oui |
| Liste de blocage | Fichier des paramètres | Non |
| Historique des visionnages | Non | Non |
| File d'attente | Non | Non |
| Fichiers téléchargés et dossier de téléchargement | Non | Non |
| Nom d'utilisateur et mot de passe du proxy | Non | Non |

Les chaînes de **Flux** viennent de votre bibliothèque et la suivent donc.

## Faire une sauvegarde

**Paramètres → Import & export** :

- **Exporter les signets vers un fichier CSV** enregistre votre bibliothèque avec ses dossiers.
- **Paramètres d'exportation** enregistre vos paramètres, votre liste de blocage, vos styles et vos scripts dans un fichier JSON.

![Page d'import et d'export de NouTube avec trois options d'import et deux options d'export](/screenshots/noutube/sync-and-backup/import-export.webp "Exportez les deux fichiers pour sauvegarder votre bibliothèque et vos paramètres.")

## Restaurer une sauvegarde

Sur la même page, utilisez l'option qui correspond au fichier :

- **Importer une liste de liens** accepte le fichier CSV. Ses éléments sont **ajoutés** à votre bibliothèque.
- **Importer les paramètres** accepte le fichier JSON. Vos paramètres, votre liste de blocage, vos styles et vos scripts actuels sont **remplacés**.

NouTube vous avertit si le fichier contient des scripts personnalisés activés. N'importez que des fichiers en lesquels vous avez confiance.

Pour récupérer les abonnements et les playlists d'un compte Google, voir [Transférer vos abonnements YouTube](/fr/noutube/library/#transférer-vos-abonnements-youtube).

## Synchroniser vos appareils

Ouvrez **Paramètres → Synchronisation** et connectez-vous à un compte NouTube. **Plan actuel** indique si votre abonnement comprend la synchro. Connectez-vous ensuite au même compte sur vos autres appareils. Touchez **Login NouTube** pour vous connecter. Il s'agit d'un compte NouTube, pas de votre compte Google.

Les modifications de tous vos appareils sont fusionnées. Si deux appareils modifient le même élément, NouTube garde la modification déjà synchronisée et enregistre une copie de la version de cet appareil. Vous pouvez restaurer cette copie depuis la page **Synchronisation**.

## Passer à un autre compte de synchro

Si cet appareil contient des données d'un autre compte NouTube, la synchro est suspendue jusqu'à ce que vous choisissiez :

- **Utiliser les données de ce compte :** Remplacer ce qui se trouve sur cet appareil.
- **Ajouter cet appareil au compte :** Ajouter au compte ce qui n'existe que sur cet appareil.

Quel que soit votre choix, NouTube garde d'abord une sauvegarde de cet appareil. Pour l'enregistrer sous forme de fichiers, touchez **Exporter les données antérieures au changement**.

Pour savoir comment NouTube traite vos données, lisez la [politique de confidentialité](https://inks.page/p/privacy).
