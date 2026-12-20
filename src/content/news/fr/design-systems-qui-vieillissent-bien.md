---
key: "design-systems"
title: "Des design systems qui vieillissent bien"
date: 2026-10-14
category: "Design"
excerpt: "Cinq leçons tirées de quatre années de maintenance d'une même bibliothèque de composants — et pourquoi les tokens « ennuyeux » gagnent."
image: "/images/news-1.webp"
alt: "Une personne tapant sur un ordinateur portable à une table en bois en extérieur"
---

Il y a quatre ans, nous livrions la première version d'un design system pour un client du secteur des paiements. Depuis, il a alimenté trois produits, deux refontes de marque et plus de 200 écrans. L'essentiel de ce dont nous étions fiers au lancement a disparu. Ce qui a survécu est plus simple que prévu, et nous en avons tiré cinq leçons.

## Nommer selon l'intention, pas l'apparence

`color-surface-raised` survit à un rebranding. `grey-200`, non. Tous les tokens nommés d'après leur rôle existent encore. La plupart de ceux nommés d'après leur aspect ont été renommés au moins une fois, et chaque changement a coûté une semaine de pull requests dans trois bases de code.

Notre test est devenu très simple : si la marque passait au violet demain, ce nom deviendrait-il un mensonge ? Si oui, il faut en trouver un autre.

## Documenter le « pourquoi », pas seulement le « quoi »

Notre première documentation listait toutes les props de tous les composants. Presque personne ne la lisait, puisque l'éditeur de code affichait déjà la même chose.

Les pages que l'on ouvre vraiment sont celles qui tranchent un débat. Quand faut-il une fenêtre modale, et quand faut-il une page ? Pourquoi le bouton principal n'existe-t-il pas en petit ? Une page de composant qui explique *quand ne pas l'utiliser* fait gagner plus de temps que n'importe quel tableau de props.

> Si une question revient deux fois en revue de design, sa réponse a sa place dans la documentation.

## Faire de l'accessibilité une fonctionnalité du système

Contrastes, états de focus et préférences de mouvement appartiennent aux tokens et aux composants de base : chaque équipe en profite sans avoir à le demander. Nous l'avons appris lentement. La première année, chaque produit corrigeait ses propres contours de focus, et nous nous sommes retrouvés avec quatre versions différentes.

Aujourd'hui, une paire de couleurs n'entre dans le système qu'après avoir passé le test de contraste, et chaque composant animé est livré avec sa version à mouvement réduit. Personne n'a besoin d'y penser.

## Supprimer aussi souvent qu'on ajoute

Un système qui ne fait que grandir finit en catalogue. Deux fois par an, nous listons chaque composant avec le nombre d'écrans qui l'utilisent. En dessous de trois, il retourne dans le produit qui en avait besoin, où il peut vivre comme du code ordinaire.

Le premier ménage a supprimé 31 composants. Nous nous attendions à des protestations. Il y en a eu une, à propos d'une icône.

## Rendre les mises à jour ennuyeuses

Notre meilleure version est passée totalement inaperçue. Les changements cassants arrivent avec un script qui met le code à jour, les anciens noms fonctionnent encore pendant deux versions, et les notes de version disent quoi faire avant de dire ce qui a changé.

Ce n'est pas un travail très glorieux. Mais une équipe qui fait confiance à la prochaine mise à jour reste à jour, et un système que tout le monde suit a de bonnes chances de fêter ses cinq ans.
