---
title: Styles et scripts personnalisés
description: Masquez des éléments des réseaux sociaux et ajoutez vos propres CSS et JavaScript dans Nora.
sidebar:
  order: 8
---
Nora propose des options pour masquer les distractions les plus courantes. Vous pouvez aussi ajouter vos propres CSS et JavaScript à n'importe quel site.

## Utiliser les options intégrées

Ouvrez **Paramètres → Services**. Les options d'un site apparaissent sous son nom :

- **Facebook :** Masquez le flux.
- **Reddit :** Masquez les publications de jeux, ou ouvrez l'ancienne version de Reddit sur Android et iOS.
- **X :** Masquez les onglets du fil d'accueil, Grok, les recommandations ou les compteurs d'interactions. Vous pouvez aussi démarrer sur **Abonnements** et afficher d'abord les résultats de recherche les plus récents.

Seule l'option **Cacher la barre de navigation inférieure de X lors du défilement** est activée à l'installation de Nora. Vous pouvez aussi désactiver un site ici pour le retirer de la page Nouvel onglet.

![Les paramètres Services de Nora avec les options de X, dont Masquer l'interface X Grok et Masquer les compteurs d’interactions de X](/screenshots/nora/customization/services.webp "Les options de chaque site. X en a le plus.")
![La page Styles et scripts utilisateur de Nora avec des exemples de styles et de scripts personnalisés, chacun avec un interrupteur](/screenshots/nora/customization/styles.webp "Activez ou désactivez vos propres styles et scripts.")

## Ajouter un style

1. Ouvrez **Paramètres → Styles et scripts utilisateur** et touchez **Ajouter un style**.
2. Saisissez un nom et indiquez les sites concernés dans **Globs d'hôte**.
3. Écrivez votre CSS, ou choisissez **Importer CSS** pour charger un fichier.
4. Touchez **Aperçu** pour l'essayer dans l'onglet actuel, puis enregistrez.

Par exemple, ce code masque les images des publications sur X :

```css
[data-testid="tweetPhoto"] {
  display: none !important;
}
```

![L'éditeur de styles personnalisés de Nora avec des champs pour le nom, les globs d'hôte, les chemins exclus et le CSS](/screenshots/nora/customization/style-editor.webp "Choisissez les sites, excluez certaines pages et prévisualisez le résultat.")

## Choisir où il s'applique

Séparez les entrées par des virgules.

| **Globs d'hôte** | Correspond à |
| --- | --- |
| `reddit.com` | `reddit.com`. Les styles s'appliquent aussi à `www.reddit.com`, mais pas les scripts. |
| `*.reddit.com` | Tous les sous-domaines, comme `www.reddit.com` et `old.reddit.com` |

Pour exclure certaines pages de ces sites, utilisez **Exclure les chemins**. Nora compare chaque entrée au chemin et à la requête complets de l'adresse, et `*` correspond à n'importe quoi :

| **Exclure les chemins** | Pages exclues |
| --- | --- |
| `/groups/*` | Toutes les pages sous `/groups/` |
| `*search_results*` | Toute page dont le chemin ou la requête contient `search_results` |

## Ajouter un script

Touchez **Ajouter un script** sur la même page. Un script s'exécute une fois à chaque chargement d'une page correspondante. Touchez **Exécuter** pour l'essayer dans l'onglet actuel.

**Épingler à la barre d'outils** ajoute un bouton pour le script dans la barre d'outils sur les sites correspondants, afin que vous puissiez l'exécuter quand vous en avez besoin.

Vous pouvez aussi importer un fichier userscript. Nora lit son nom, ses sites `@match` et `@include`, et ses exclusions. De `@match`, il n'utilise que la partie correspondant au site, pas le chemin. Il ne fournit pas les fonctions `GM_` dont certains userscripts ont besoin : ces scripts peuvent donc ne pas fonctionner.

Si un script continue de s'exécuter pendant que vous naviguez sur un site, il peut appeler `noraUserScript.isExcluded()` pour savoir s'il doit se mettre en pause sur la page actuelle.

Un script peut lire et modifier tout le contenu des sites auxquels il s'applique, y compris votre compte. N'ajoutez que des scripts en lesquels vous avez confiance.

## Quand quelque chose ne fonctionne plus

Les sites changent souvent, ce qui peut empêcher un style ou un script de fonctionner. Désactivez vos styles et scripts un par un pour trouver la cause. Les règles courtes, limitées à un seul site, sont les plus faciles à corriger.
