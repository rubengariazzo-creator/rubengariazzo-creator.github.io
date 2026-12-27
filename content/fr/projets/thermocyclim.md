---
layout: layouts/project.njk
order: 13
translationKey: thermocyclim
category: "Mécanique"
thumbnail: "assets/img/thermocyclim/sejour_large.jpg"
title: "Thermocyclim pour rafraîchir sans climatiseur"
description: "Thermocyclim, projet à l'EPF : un module évaporatif indirect en terre cuite et un faux plafond à caloducs reliés à la VMC, pour gagner environ 8 °C en canicule."
logos:
  - src: "assets/img/logos/epf.png"
    alt: "Logo EPF, école d'ingénieurs"
    url: "https://www.epf.fr"
hero:
  type: video
  src: /assets/video/thermocyclim/thermocyclim-animation.mp4
  poster: /assets/img/thermocyclim/hero-poster.jpg
  alt: "Animation de présentation de Thermocyclim (66 s, sans son) : la façade, le module en terre cuite en coupe avec l'air chaud extérieur en rouge et l'air de la pièce refroidi en bleu, puis le faux plafond à caloducs et les échangeurs sur le conduit de la VMC"
galleryTiles: true
gallery:
  - src: "assets/img/thermocyclim/sejour_large.jpg"
    alt: "Rendu du séjour haussmannien équipé : parquet en point de Hongrie, deux portes-fenêtres fermées et le module en terre cuite posé contre le mur"
  - src: "assets/img/thermocyclim/module_coupe.jpg"
    alt: "Module en terre cuite en coupe : un faisceau d'une cinquantaine de tubes tenus par un anneau en laiton au-dessus d'un réservoir en pierre noire, air extérieur en rouge, air de la pièce refroidi en bleu"
  - src: "assets/img/thermocyclim/schema_principe.png"
    alt: "Schéma de principe en coupe verticale de la pièce, avec huit repères numérotés qui suivent l'air extérieur jusqu'au module, l'air de la pièce sur la face sèche des tubes et la chaleur du plafond jusqu'au conduit de la VMC"
  - src: "assets/img/thermocyclim/plafond_eclate.jpg"
    alt: "Vue éclatée du faux plafond : la couche de dalles en aluminium descendue sous le réseau de caloducs en cuivre et le conduit de la VMC"
  - src: "assets/img/thermocyclim/caloducs.jpg"
    alt: "Caloducs en cuivre pliés en accordéon et collés au dos des dalles en aluminium"
  - src: "assets/img/thermocyclim/echangeur_gyroide.jpg"
    alt: "Échangeur à structure gyroïde imprimé en métal, bridé sur le conduit de la VMC dans le plénum"
  - src: "assets/img/thermocyclim/reseau_thermique.png"
    alt: "Réseau thermique équivalent de la pièce : le mur entre l'extérieur à 41 °C et la pièce, puis deux branches en parallèle, le module vers la paroi humide à 22 °C et les dalles en série avec l'air de la VMC à 22 °C"
  - src: "assets/img/thermocyclim/resultats_teq.png"
    alt: "Graphique de la température d'équilibre de l'air pour des pièces de 12, 30 et 50 m², avec la VMC à 60 et à 120 m³/h : de 23,3 à 25,5 °C, contre 32 °C sans dispositif et 41 °C dehors"
stats:
  - value: "≈ 8,5 °C"
    label: "Gagnés dans une pièce de 12 m²"
  - value: "23 à 26 °C"
    label: "Dans la pièce quand il fait 41 °C dehors"
  - value: "0"
    label: "Compresseur et fluide frigorigène"
  - value: "1"
    label: "Seule traversée de façade, celle de la VMC"
  - value: "0,5 L/h"
    label: "Eau évaporée par le module"
  - value: "66 s"
    label: "Animation de présentation sous Blender"
downloads:
  - label: "Compte rendu du projet (PDF)"
    href: /assets/downloads/thermocyclim/compte-rendu.pdf
cta:
  label: "Voir les projets"
  href: /projets/
---
Thermocyclim est notre réponse au TP « Madeleine », mené à quatre à l'EPF d'octobre à décembre 2026 avec l'intervenant Laurent Corio. Le dispositif rafraîchit une pièce de vie en canicule sans climatiseur. Il associe un module évaporatif indirect en terre cuite, posé au sol, et un faux plafond qui capte la chaleur de la pièce et la confie à l'air extrait par la VMC. D'après notre bilan thermique, une pièce de 12 m² descend de 32 à environ 23,5 °C quand il fait 41 °C dehors.

L'animation en tête de page dure 66 s. Elle part de la façade, entre dans le séjour, ouvre le module en coupe pour montrer les deux circuits d'air, puis monte dans le faux plafond jusqu'aux échangeurs placés sur le conduit de la VMC.

## La consigne

Madeleine a 74 ans. Journaliste culturelle à la retraite, elle vit au quatrième étage d'un immeuble haussmannien à Paris, dans 70 m² sous 2,70 m de plafond, avec une façade ouest exposée tout l'après-midi. Elle souffre d'insuffisance respiratoire et vit avec un concentrateur d'oxygène qui tourne en continu, mais elle refuse que son appartement devienne un espace médicalisé ou que la chaleur l'empêche de recevoir. La règle du TP était simple et dure à la fois : interdiction d'installer une climatisation.

Laurent Corio nous a fourni le plan du logement, la course du soleil heure par heure, la liste des appareils avec leur puissance et les coefficients de transmission des parois. À nous de comprendre les flux de chaleur, de traduire les chiffres en confort réel et d'en tirer un besoin, puis un dispositif.

## L'équipe

Nous avons tous rédigé des parties du compte rendu et mené ensemble les calculs thermiques, et le tableau des fonctions est un travail commun. Jocelin Cerfontaine et Flore Descroix ont construit la problématisation et les premières étapes du rapport. Inès Wallon et Flore ont fait la bête à cornes et le diagramme pieuvre. Inès a aussi piloté une bonne partie des choix, en tranchant les directions à suivre et les idées à mettre de côté.

De mon côté, j'ai proposé de raccorder le module au conduit existant de la VMC, ce qui a fixé l'architecture finale. J'ai modélisé le dispositif et l'appartement, réalisé les rendus et l'animation de 66 s sous Blender en les pilotant par des scripts Python, et dessiné le schéma de principe et les figures de calcul avec matplotlib.

## Le besoin

Le système doit rafraîchir fortement une pièce de vie, de 12 à 50 m², sans rien ajouter d'humidité dans l'air. Pour Madeleine, un air humide rendrait la chaleur plus lourde à respirer. Les fenêtres restent fermées en journée pour ne pas faire entrer un air à 41 °C. Le bruit doit rester au niveau d'un petit ventilateur, la consommation électrique faible, et aucun fluide frigorigène n'est permis. Il faut aussi respecter le bâtiment, car percer une façade haussmannienne coûte cher et demande l'accord de la copropriété. Enfin, l'objet posé dans la pièce doit avoir sa place dans un séjour.

Nous en avons tiré un objectif chiffré, abaisser la température d'au moins 8 °C sous les 32 °C de départ, et une problématique : comment gagner près de 10 °C dans une pièce de vie en canicule, de façon passive, silencieuse et sans climatisation ?

## Du thermosiphon au plafond froid

Nous sommes partis de l'aéronautique. Les échangeurs imprimés en 3D de <a href="https://leap71.com">LEAP 71</a>, avec leurs canaux et leurs structures internes très fines, nous ont donné l'idée d'un thermosiphon, une boucle qui déplace la chaleur sans pompe grâce au changement de phase d'un fluide. Nous avions aussi étudié <a href="https://positivr.fr/the-beehive-ruche-climatisation-eau-argile-inde/">The Beehive</a>, une ruche de tubes en argile arrosés d'eau conçue en Inde, qui refroidit l'air par simple évaporation. Nous avons d'abord retenu le thermosiphon.

Un thermosiphon déplace de la chaleur, mais il lui faut une source froide où la déposer, et nous n'avions pas d'apport d'air frais. Nous avons donc repêché l'évaporation et itéré. Une première version faisait entrer l'air extérieur par la fenêtre avec des gaines de climatiseur mobile. Elle perdait trop de chaleur le long des gaines et laissait la fenêtre entrouverte. Nous avons aussi abandonné la forme aérospatiale de l'échangeur, trop complexe pour ce qu'elle apportait.

Le concept a ensuite changé de nature. Plutôt qu'un appareil qui souffle de l'air froid, nous avons cherché une surface froide qui absorbe la chaleur de la pièce par rayonnement et convection, et un moyen de l'évacuer très vite. C'est là qu'est arrivée l'idée d'un faux plafond technique, séparé du séjour, traversé par le conduit de la VMC. La hauteur sous plafond des appartements haussmanniens laisse justement la place d'un plénum de 28 cm. Il restait à relier le module en terre cuite à cette même VMC.

## La conception

Le module, de la taille d'un tabouret, porte une cinquantaine de tubes en terre cuite dans un anneau en laiton, au-dessus d'un plateau en pierre noire qui sert de réservoir. Une petite pompe remonte l'eau jusqu'à une rampe qui la fait ruisseler sur les tubes. L'air extérieur, chaud et sec, passe sur leur face mouillée. En s'évaporant, l'eau absorbe la chaleur et fait tendre les tubes vers la température de bulbe humide, environ 22 °C pour un air à 41 °C et 20 % d'humidité. Un ventilateur fait passer l'air de la pièce sur la face sèche des tubes. Il en ressort vers 24 °C, sans avoir gagné la moindre humidité. C'est la différence entre une évaporation indirecte et un simple rafraîchisseur d'air, qui humidifierait la pièce.

Au plafond, des dalles en aluminium anodisé captent la chaleur. Un réseau dense de caloducs oscillants en cuivre, pliés en accordéon et collés au dos des dalles, la transporte avec une conductivité effective supérieure à 50 000 W/(m·K). Les caloducs montent jusqu'à des échangeurs à structure gyroïde, imprimés en métal et placés sur le conduit de la VMC, où l'air extrait emporte la chaleur dehors.

L'air humide du module rejoint ce même conduit par une gaine isolée qui monte dans une colonne technique. Au départ, le module prenait l'air neuf et rejetait l'air humide par deux percements distincts, espacés d'au moins 50 cm. Nous les avons remplacés par un terminal concentrique sur la sortie de la VMC : sa couronne extérieure aspire l'air neuf, son tube central rejette l'air extrait et l'air humide. Le dispositif complet n'utilise ainsi qu'une seule traversée de façade, celle qui existait déjà.

## Les chiffres

Nous avons modélisé la pièce en régime permanent comme un circuit électrique, chaque échange de chaleur devenant une conductance en W/K. La pièce de référence fait 12 m² sous 2,5 m, avec 10 m² de façade isolée. La chaleur qui traverse le mur est évacuée par deux branches en parallèle, le module (environ 25 W/K, pour 314 W absorbés par l'évaporation de 0,5 kg d'eau par heure) et le plafond, dont les dalles (132 W/K) sont en série avec la capacité thermique de l'air de la VMC.

Avec une VMC standard à 60 m³/h, la pièce s'équilibre à 23,6 °C, soit 8,4 °C de moins qu'au départ. À 120 m³/h, elle descend à 23,3 °C. Dans une pièce de 50 m² avec un seul module, l'air reste entre 24,6 et 25,5 °C selon le débit.

Le résultat le plus utile est ailleurs. Les dalles pourraient absorber 132 W/K, mais l'air de la VMC n'en emporte que 20 à 40. C'est donc le débit de la VMC qui limite le système, et agrandir le plafond ne sert à rien sans l'augmenter aussi. En revanche, un plafond froid sur toute la surface abaisse la température radiante de la pièce. Comme un occupant perd environ la moitié de sa chaleur par rayonnement, la température ressentie descend sous les 23 °C, plus bas que celle de l'air.

## Limites et suites

Thermocyclim est une étude, sans prototype. Le modèle néglige les apports par les fenêtres, la chaleur des appareils et celle des occupants, qui remonteraient un peu la température d'équilibre, et l'efficacité d'échange du module est supposée, pas mesurée. Il faudrait fabriquer un module pour mesurer son efficacité réelle et sa consommation d'eau, vérifier le bruit du ventilateur, chiffrer l'installation et envisager plusieurs modules ou une VMC plus puissante pour les grandes pièces. Au moment où j'écris, le projet n'est pas encore noté. Le compte rendu complet est dans les documents ci-dessous.
