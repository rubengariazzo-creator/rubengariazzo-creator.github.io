---
layout: layouts/project.njk
youtube: true
order: 2
translationKey: icarus
category: "Aérospatial"
thumbnail: "assets/img/icarus/IMG_6473.jpg"
title: "Icarus : mini-fusée lancée au C'Space 2026"
description: "Icarus, mini-fusée d'EPF Astronomie lancée au C'Space 2026 : coiffe CAO imprimée en 3D, simulations StabTraj, électronique Arduino, animation Blender."
logos:
  - src: "assets/img/logos/epf.png"
    alt: "Logo EPF, école d'ingénieurs"
    url: "https://www.epf.fr"
  - src: "assets/img/logos/epf-astronomie.jpg"
    alt: "Logo EPF Astronomie, club aérospatial de l'EPF"
    url: "https://www.linkedin.com/company/epf-astronomie"
hero:
  scrollDriven: true
  src: /assets/video/icarus/icarus-3d-hero.mp4
  srcMobile: /assets/video/icarus/icarus-3d-hero-mobile.mp4
  poster: /assets/img/icarus/hero-poster.jpg
  alt: "Animation 3D de la fusée Icarus, qui avance au fil du défilement puis se lance"
gallery:
  - src: "assets/img/icarus/IMG_6473.jpg"
    alt: "La fusée Icarus assemblée avant le lancement"
  - src: "assets/img/icarus/IMG_6474.jpg"
    alt: "Vue rapprochée de la fusée Icarus"
  - src: "assets/img/icarus/IMG_6475.jpg"
    alt: "La fusée Icarus sur son pas de tir"
  - src: "assets/img/icarus/propulseur-pandora.jpg"
    alt: "Fiche Planète Sciences du propulseur Pandora (Pro24-6G) : courbe de poussée avec un pic à 250 N puis une combustion d'environ une seconde, et plan coté du moteur en pouces"
  - src: "assets/img/icarus/attestation-de-vol.jpg"
    alt: "Attestation de vol officielle de la fusée Icarus"
    link: /assets/img/icarus/attestation-de-vol.jpg
    linkLabel: "Voir l'attestation de vol"
stats:
  - value: "230 m"
    label: "Apogée prédite"
  - value: "6,20 à 6,52"
    label: "Marge de stabilité (calibres)"
  - value: "74 m/s"
    label: "Vitesse maximale"
  - value: "1,14 m"
    label: "Longueur"
  - value: "1,66 kg"
    label: "Masse au décollage"
  - value: "31 s"
    label: "Durée du vol prévue"
stlModels:
  - src: "/assets/models/icarus/icarus-coiffe.stl"
    label: "Coiffe d'Icarus, modèle CAO (glisser pour orbiter)"
    download:
      href: /assets/models/icarus/icarus-coiffe.stl
      label: "Télécharger le STL"
    config:
      zUp: true
youtubeVideos:
  - id: ln1xKORxIPM
    title: "[ICARUS] Opérations en rampe C'Space 2026"
    description: "Préparation de la mini-fusée Icarus sur sa rampe de lancement au C'Space 2026, au camp de Ger."
    thumbnail: /assets/img/icarus/video-operations-rampe.jpg
    date: "2026-10-02T11:05:33-07:00"
    duration: PT18S
    seconds: 18
  - id: rKllDS1oF5s
    title: "[ICARUS] Vol complet au C'Space 2026"
    description: "Vol complet et nominal de la mini-fusée Icarus d'EPF Astronomie au C'Space 2026, du décollage à la descente sous parachute."
    thumbnail: /assets/img/icarus/video-vol-complet.jpg
    date: "2026-10-02T11:09:34-07:00"
    duration: PT1M19S
    seconds: 79
downloads:
  - label: "Plan technique de la coiffe (PDF)"
    href: /assets/downloads/icarus/plan-coiffe.pdf
  - label: "Résultats de stabilité et trajectoire (PDF)"
    href: /assets/downloads/icarus/stabilite-trajectoire-fr.pdf
  - label: "Mécanisme de libération du parachute (PDF)"
    href: /assets/downloads/icarus/mecanisme-parachute-fr.pdf
cta:
  label: "Voir les projets"
  href: /projets/
---
Icarus est une mini-fusée expérimentale que nous avons conçue, fabriquée et lancée au C'Space 2026, la campagne de lancement étudiante organisée par le CNES et Planète Sciences au camp militaire de Ger, avec le soutien du 1er RHP. Son vol a été nominal.

Nous étions cinq parmi les membres d'EPF Astronomie, le club aérospatial de l'EPF. Camille Gaudeaux dirigeait le projet, avec Margaux Vahlas, Chimène Tabaste, Ambroise Denduang Wolber et moi.

## La fusée

Icarus mesure 1,14 m pour 1,66 kg au décollage (1,50 kg sans moteur). Elle est propulsée par un moteur Pandora (Pro24-6G), fourni par le CNES et Planète Sciences, stabilisée par quatre ailerons et coiffée d'une ogive pointue. Elle décolle d'une rampe de 2,5 m inclinée à 80° et redescend sous un parachute en croix de 0,26 m².

## La fabrication

Le corps suit le procédé classique des fusées étudiantes. Nous avons drapé des tissus de fibre de verre imprégnés de résine époxy autour d'un mandrin, puis, une fois la résine durcie, poncé le tube et découpé les fentes des ailerons et l'ouverture de la trappe du parachute. Ces découpes dégagent une poussière de fibre irritante, d'où les combinaisons, les lunettes et les masques à cartouches de mes camarades sur la photo.

<div class="photo-pair">
<figure><img src="/assets/img/icarus/decoupe-corps.jpg" alt="Deux membres de l'équipe en combinaison de protection, lunettes et masque à cartouches, avec une perceuse et le tube du corps d'Icarus déjà découpé" width="1000" height="1333" loading="lazy"><figcaption>Découpe du corps en fibre de verre, en tenue de protection</figcaption></figure>
<figure><img src="/assets/img/icarus/coiffe-montee.jpg" alt="La coiffe noire imprimée en 3D, vissée en haut du corps blanc en fibre de verre d'Icarus" width="1000" height="1546" loading="lazy"><figcaption>Ma coiffe en PETG, vissée sur le corps</figcaption></figure>
</div>

Sur ce tube viennent les pièces imprimées. La coiffe que j'ai modélisée s'emboîte en haut et tient par des vis radiales. En bas, la cage de fixation que j'ai imprimée maintient les quatre ailerons dessinés par mes camarades, chacun avec un pied courbe qui épouse le corps et deux trous de fixation. Au milieu, le boîtier d'éjection conçu sous CATIA par l'équipe loge le servomoteur, le ressort et la trappe du parachute.

<div class="photo-pair">
<figure><img src="/assets/img/icarus/boitier-ejection-catia.jpg" alt="Capture de CATIA V5 montrant le boîtier d'éjection d'Icarus, un cylindre ajouré qui accueille le servomoteur" width="1400" height="788" loading="lazy"><figcaption>Le boîtier d'éjection et son servomoteur sous CATIA (travail de l'équipe)</figcaption></figure>
<figure><img src="/assets/img/icarus/aileron-cao.jpg" alt="Modèle CAO d'un aileron d'Icarus, avec un pied courbe percé de deux trous pour le fixer sur le corps" width="596" height="351" loading="lazy"><figcaption>Un aileron en CAO (travail de l'équipe)</figcaption></figure>
</div>

Le moteur, lui, ne se fabrique pas. Le Pandora (Pro24-6G) de la société Cesaroni est fourni sur place par le CNES et Planète Sciences, et c'est un animateur agréé qui le monte dans la fusée quelques minutes avant le tir. Il pèse 160 g, dont 76 g de propergol, délivre une impulsion totale de 142,4 N·s avec un pic de 250 N au départ et brûle en à peine une seconde. Nous devions seulement prévoir son logement, et c'est le rôle des bagues de maintien que j'ai imprimées. Sa fiche, avec la courbe de poussée qui a nourri nos simulations, est dans la galerie.

## Ma contribution

- **La coiffe.** Je l'ai modélisée sous CATIA, une ogive de 210 mm dimensionnée pour le diamètre de 83 mm du corps, puis imprimée en 3D en PETG (6 h 44 d'impression). Son plan technique est téléchargeable plus bas.
- **Les pièces de structure.** J'ai imprimé en 3D la cage de fixation des ailerons (PLA, 6 h 37 d'impression) et les bagues de maintien du moteur (PETG, 1 h 36).
- **La dynamique de vol.** J'ai participé aux simulations de stabilité et de trajectoire faites avec StabTraj, l'outil de référence de Planète Sciences, en équipe, pour confirmer qu'Icarus suivrait un vol rectiligne et nominal plutôt que de partir en vrille.
- **L'animation 3D.** Je l'ai réalisée sous Blender et déclinée en plusieurs formats (écrans TV, bornes, réseaux sociaux). Elle est restée secrète jusqu'à sa révélation à la rentrée.

{% include "partials/stl-viewers.njk" %}

Le modèle de la coiffe ci-dessus se manipule à la souris, et le bouton permet d'en télécharger le fichier STL.

## Stabilité et trajectoire

Les simulations respectent les critères de stabilité de Planète Sciences. La finesse est de 14,3 (attendue entre 10 et 20), la portance (Cnα) de 21 (entre 15 et 30) et la marge statique de 6,2 à 6,5 calibres selon que le moteur est plein ou vide. Cette marge dépasse légèrement le maximum conseillé de 6. Le verdict est donc « surstable », ce qui veut dire une fusée très stable en vol, avec une tendance à s'orienter face au vent.

Côté trajectoire, la fusée quitte la rampe à 23 m/s, atteint 74 m/s au maximum, subit jusqu'à 135 m/s² (près de 14 g) et culmine à 230 m au bout de 6,7 s. Le parachute s'ouvre à 8 s et ramène la fusée à 9,9 m/s, pour un vol complet de 31 s. Sans parachute, elle toucherait le sol à 56 m/s avec près de 2 500 J, et c'est tout l'enjeu du système de récupération.

Le détail complet des résultats est disponible ci-dessous.

## L'électronique de récupération

<div class="diagram-scroll" tabindex="0" role="group" aria-label="Schéma de l'électronique, défilement horizontal">
<img class="diagram" src="/assets/img/icarus/electronique-schema-fr.svg" alt="Schéma en quatre étapes du bloc électronique d'Icarus : sur la rampe, décollage, montée, déclenchement du servomoteur et allumage de la LED verte" width="1200" height="370" loading="lazy">
</div>

Le bloc électronique d'Icarus a une seule mission, ouvrir le parachute au bon moment. Il se compose d'une pile de 5 V, d'une carte Arduino Nano qui joue le rôle de minuteur, d'un servomoteur et de trois LED de contrôle (rouge, bleue et verte).

Voici comment il fonctionne, étape par étape.

1. **Sur la rampe.** La prise jack est branchée et la LED rouge indique que le système est sous tension et en attente.
2. **Au décollage.** La prise jack se débranche. La LED rouge s'éteint, la LED bleue se met à clignoter et le décompte démarre.
3. **Pendant la montée.** Le délai du décompte a été réglé grâce aux simulations StabTraj. Il se termine un peu après l'apogée (simulée à 6,7 s), quand la fusée a presque fini de monter et que sa vitesse est réduite.
4. **Au déclenchement.** Le servomoteur tourne et libère un ressort tendu, qui pousse violemment la trappe. Le parachute est éjecté, la LED bleue s'éteint et la LED verte s'allume, signe que la séquence est allée jusqu'au bout.

Trois photos du mécanisme (trappe fermée, trappe ouverte, servomoteur et son bras) sont réunies dans un document à télécharger ci-dessous.

## Le vol

Icarus a décollé à l'été 2026 lors du C'Space, au camp de Ger, pour un vol nominal confirmé par l'attestation de vol officielle (voir la galerie).

## Les vidéos

Voici deux vidéos de l'équipe EPF Astronomie, la préparation en rampe puis le vol complet. Elles ne se chargent depuis YouTube qu'au clic.

<div class="video-pair">
<figure>
<button type="button" class="video-frame" data-youtube="ln1xKORxIPM" data-title="[ICARUS] Opérations en rampe C'Space 2026" aria-label="Lire la vidéo : [ICARUS] Opérations en rampe C'Space 2026"><img src="/assets/img/icarus/video-operations-rampe.jpg" alt="" width="960" height="540" loading="lazy"></button>
<figcaption>[ICARUS] Opérations en rampe C'Space 2026</figcaption>
</figure>
<figure>
<button type="button" class="video-frame" data-youtube="rKllDS1oF5s" data-title="[ICARUS] Vol complet au C'Space 2026" aria-label="Lire la vidéo : [ICARUS] Vol complet au C'Space 2026"><img src="/assets/img/icarus/video-vol-complet.jpg" alt="" width="960" height="540" loading="lazy"></button>
<figcaption>[ICARUS] Vol complet au C'Space 2026</figcaption>
</figure>
</div>

## Presse et mentions

EPF Astronomie en parle dans son [retour sur le C'Space 2026](https://www.linkedin.com/posts/epf-astronomie_retour-sur-le-cspace-2026-activity-7511855360081588224-CDHw), publié sur LinkedIn.

On en parle aussi avec [« Nominal flight achieved! » (Icarus au C'Space 2026)](https://www.linkedin.com/feed/update/urn:li:activity:7506806576557613056/), un post accompagné de l'animation 3D du projet et des réactions de l'équipe EPF Astronomie, et avec le post de Chimène Tabaste, [« De la conception au vol nominal : Icarus »](https://fr.linkedin.com/posts/chim%C3%A8ne-tabaste-969aa4331_de-la-conception-au-vol-nominal-icarus-activity-7485954383550205952-eefN).
