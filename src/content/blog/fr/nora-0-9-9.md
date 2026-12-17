---
title: 'Nora 0.9.9 met les onglets à portée de pouce sur Android'
description: 'Changez d’onglet depuis le bas de l’écran, excluez certaines pages des styles et scripts personnalisés et recherchez sur Xueqiu depuis un nouvel onglet.'
date: 2026-12-17
product: nora
---

Touchez le nombre d’onglets sur un téléphone Android pour faire apparaître vos onglets depuis le bas de l’écran. Nora ouvre la liste sur votre onglet actif, avec **+** et **Tout fermer** toujours visibles pendant le défilement. Touchez un onglet pour y passer, ou balayez vers le bas depuis le haut de la liste pour la fermer.

![Sélecteur d’onglets de Nora sur Android affichant Wikipedia, GitHub et l’onglet sélectionné Nonbili OSS dans un panneau en bas de l’écran](/blog/nora-0-9-9/tab-switcher.webp "L’onglet actif est mis en évidence dans la liste.")

Vous souhaitez aussi avoir vos raccourcis de nouvel onglet à portée de main ? Activez le **Mode à une main** dans **Paramètres → Apparence → Barre d’outils**. Ce réglage se trouvait auparavant dans le sélecteur d’onglets. Il déplace désormais les raccourcis vers le bas sans limiter la hauteur de la liste d’onglets.

## Exclure certaines pages des styles et scripts personnalisés

Un style personnalisé qui rend les articles plus agréables à lire peut aussi compresser les pages de groupes et les résultats de recherche dans une colonne étroite. Vous pouvez désormais laisser ces pages intactes.

Ouvrez le style dans **Paramètres → Styles et scripts utilisateur** et saisissez `/groups/*, *search_results*` dans **Exclure les chemins**. Nora compare chaque motif séparé par une virgule au chemin et à la chaîne de requête de la page. Le caractère `*` correspond à n’importe quel texte.

- `/groups/*` ignore toutes les pages sous `/groups/`, comme `/groups/42/`.
- `*search_results*` ignore toute page contenant `search_results` n’importe où dans son chemin ou sa requête, comme `/browse?view=search_results`.

![Éditeur de style personnalisé de Nora avec example.com dans Globs d’hôte et /groups/\*, \*search_results\* dans Exclure les chemins](/blog/nora-0-9-9/exclude-paths.webp "Séparez plusieurs exceptions par une virgule.")

Nora retire le style lorsque vous consultez une page exclue et le réapplique lorsque vous la quittez, même si le site change de page sans rechargement.

Les scripts personnalisés disposent du même champ **Exclure les chemins**. Nora ne lance pas de script sur une page exclue. Si votre script continue de s’exécuter lorsque vous passez d’une page à l’autre, il peut appeler `noraUserScript.isExcluded()` pour savoir quand se mettre en pause.

Pour les styles, saisir `example.com` dans **Globs d’hôte** couvre désormais aussi `www.example.com`. **Aperçu** vous avertit également si le style ne restera pas actif parce qu’il est désactivé, que l’hôte ne correspond pas ou que la page est exclue.

## Ajouter Xueqiu à un nouvel onglet

Vous pouvez activer le raccourci et la recherche séparément. Les deux sont désactivés par défaut.

- Dans **Paramètres → Services**, activez **Xueqiu** pour l’ajouter aux raccourcis d’un nouvel onglet.
- Dans **Paramètres → Recherche**, activez **Xueqiu** pour effectuer des recherches sur le site directement depuis un nouvel onglet.

## Autres changements

- **X** — Avec le blocage des publicités activé, Nora filtre désormais les publicités dans la nouvelle comme dans l’ancienne version du client web de X.
- **Android** — Sur les pages contenant de nombreuses images, un appui long pouvait enregistrer la mauvaise. Nora enregistre désormais l’image que vous avez touchée.
- **iPadOS** — La barre d’outils s’aligne désormais avec les commandes de fenêtre sans les chevaucher.
- **Langues** — Le japonais, le néerlandais, le thaï et le persan portent Nora à 26 langues. Cette version corrige également les traductions existantes et complète celles qui manquaient. Choisissez une langue dans **Paramètres → Apparence → Langue** ou [aidez à traduire Nora sur Weblate](https://hosted.weblate.org/projects/nora).

[Voir les changements sur GitHub](https://github.com/nonbili/Nora/compare/v0.9.8...v0.9.9).

## Obtenir Nora

[Installez ou mettez à jour Nora](/fr/nora/install/), ou consultez la [documentation de Nora](/fr/nora/) pour en savoir plus.
