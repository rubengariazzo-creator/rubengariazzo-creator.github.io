---
layout: layouts/project.njk
youtube: true
order: 2
translationKey: icarus
category: "Aerospace"
thumbnail: "assets/img/icarus/IMG_6473.jpg"
title: "Icarus: mini-rocket flown at C'Space 2026"
description: "Icarus, an EPF Astronomie mini-rocket flown at C'Space 2026: 3D-printed CAD nose cone, StabTraj simulations, Arduino electronics, Blender animation."
logos:
  - src: "assets/img/logos/epf.png"
    alt: "EPF engineering school logo"
    url: "https://www.epf.fr/en"
  - src: "assets/img/logos/epf-astronomie.jpg"
    alt: "EPF Astronomie logo, EPF's aerospace club"
    url: "https://www.linkedin.com/company/epf-astronomie"
hero:
  scrollDriven: true
  src: /assets/video/icarus/icarus-3d-hero.mp4
  srcMobile: /assets/video/icarus/icarus-3d-hero-mobile.mp4
  poster: /assets/img/icarus/hero-poster.jpg
  alt: "3D animation of the Icarus rocket that advances as you scroll, then launches"
gallery:
  - src: "assets/img/icarus/IMG_6473.jpg"
    alt: "The assembled Icarus rocket before launch"
  - src: "assets/img/icarus/IMG_6474.jpg"
    alt: "Close-up view of the Icarus rocket"
  - src: "assets/img/icarus/IMG_6475.jpg"
    alt: "The Icarus rocket on its launch pad"
  - src: "assets/img/icarus/propulseur-pandora.jpg"
    alt: "Planète Sciences sheet for the Pandora motor (Pro24-6G), in French: thrust curve peaking at 250 N then burning for about one second, and a dimensioned drawing of the motor in inches"
  - src: "assets/img/icarus/attestation-de-vol.jpg"
    alt: "Official flight certificate for the Icarus rocket"
    link: /assets/img/icarus/attestation-de-vol.jpg
    linkLabel: "See the flight certificate"
stats:
  - value: "230 m"
    label: "Predicted apogee"
  - value: "6.20 to 6.52"
    label: "Stability margin (calibers)"
  - value: "74 m/s"
    label: "Maximum velocity"
  - value: "1.14 m"
    label: "Length"
  - value: "1.66 kg"
    label: "Liftoff mass"
  - value: "31 s"
    label: "Predicted flight time"
stlModels:
  - src: "/assets/models/icarus/icarus-coiffe.stl"
    label: "Icarus nose cone, CAD model (drag to orbit)"
    download:
      href: /assets/models/icarus/icarus-coiffe.stl
      label: "Download the STL"
    config:
      zUp: true
youtubeVideos:
  - id: ln1xKORxIPM
    title: "[ICARUS] Launch pad operations, C'Space 2026"
    description: "Preparing the Icarus mini-rocket on its launch rail at C'Space 2026, at the Ger camp."
    thumbnail: /assets/img/icarus/video-operations-rampe.jpg
    date: "2026-10-02T11:05:33-07:00"
    duration: PT18S
    seconds: 18
  - id: rKllDS1oF5s
    title: "[ICARUS] Full flight at C'Space 2026"
    description: "Full, nominal flight of EPF Astronomie's Icarus mini-rocket at C'Space 2026, from lift-off to the descent under parachute."
    thumbnail: /assets/img/icarus/video-vol-complet.jpg
    date: "2026-10-02T11:09:34-07:00"
    duration: PT1M19S
    seconds: 79
downloads:
  - label: "Nose cone technical drawing (PDF)"
    href: /assets/downloads/icarus/plan-coiffe.pdf
  - label: "Stability and trajectory results (PDF)"
    href: /assets/downloads/icarus/stabilite-trajectoire-en.pdf
  - label: "Parachute release mechanism (PDF)"
    href: /assets/downloads/icarus/parachute-mechanism-en.pdf
cta:
  label: "See all projects"
  href: /en/projects/
---
Icarus is an experimental mini-rocket that we designed, built and flew at C'Space 2026, the student launch campaign organized by CNES and Planète Sciences at the Ger military camp, hosted by the 1er RHP. Its flight was nominal.

There were five of us among the members of EPF Astronomie, EPF's aerospace club. Camille Gaudeaux led the project, with Margaux Vahlas, Chimène Tabaste, Ambroise Denduang Wolber and me.

## The rocket

Icarus is 1.14 m long and weighs 1.66 kg at liftoff (1.50 kg without its motor). It is powered by a Pandora motor (Pro24-6G), stabilized by four fins and topped with a pointed ogive nose cone. It lifts off from a 2.5 m rail inclined at 80° and comes back down under a 0.26 m² cross parachute.

## Building it

The body follows the classic process for student rockets. We laid fibreglass cloth impregnated with epoxy resin around a mandrel, then, once the resin had cured, sanded the tube and cut the fin slots and the opening of the parachute hatch. Those cuts throw off irritating fibre dust, hence the suits, goggles and cartridge masks my teammates are wearing in the photo.

<div class="photo-pair">
<figure><img src="/assets/img/icarus/decoupe-corps.jpg" alt="Two team members in protective suits, goggles and cartridge masks, with a drill and Icarus's body tube already cut" width="1000" height="1333" loading="lazy"><figcaption>Cutting the fibreglass body in protective gear</figcaption></figure>
<figure><img src="/assets/img/icarus/coiffe-montee.jpg" alt="The black 3D printed nose cone screwed onto the top of Icarus's white fibreglass body" width="1000" height="1546" loading="lazy"><figcaption>My PETG nose cone, screwed onto the body</figcaption></figure>
</div>

The printed parts go onto that tube. The nose cone I modelled slots in at the top and is held by radial screws. At the bottom, the fin cage I printed holds the four fins designed by my teammates, each with a curved root that hugs the body and two fixing holes. In the middle, the ejection box the team designed in CATIA houses the servo, the spring and the parachute hatch.

<div class="photo-pair">
<figure><img src="/assets/img/icarus/boitier-ejection-catia.jpg" alt="CATIA V5 screenshot of Icarus's ejection box, an open-frame cylinder that holds the servo" width="1400" height="788" loading="lazy"><figcaption>The ejection box and its servo in CATIA (team work)</figcaption></figure>
<figure><img src="/assets/img/icarus/aileron-cao.jpg" alt="CAD model of an Icarus fin, with a curved root drilled with two holes to fix it to the body" width="596" height="351" loading="lazy"><figcaption>One fin in CAD (team work)</figcaption></figure>
</div>

The motor is not something we built. The Cesaroni Pandora (Pro24-6G) is supplied on site by the CNES and Planète Sciences, and a certified supervisor fits it into the rocket a few minutes before launch. It weighs 160 g, including 76 g of propellant, delivers a total impulse of 142.4 N·s with a 250 N peak at ignition and burns out in barely a second. We only had to provide its housing, which is what the retaining rings I printed are for. Its data sheet, with the thrust curve that fed our simulations, is in the gallery.

## My contribution

- **The nose cone.** I modelled it in CATIA, a 210 mm ogive sized for the 83 mm airframe diameter, then 3D-printed it in PETG (6 h 44 min of printing). Its technical drawing can be downloaded below.
- **Structural parts.** I 3D-printed the fin mounting cage (PLA, 6 h 37 min) and the motor retaining rings (PETG, 1 h 36 min).
- **Flight dynamics.** I took part in the stability and trajectory simulations run with StabTraj, Planète Sciences' reference tool, as a team, to confirm that Icarus would hold a straight, nominal flight path rather than tumbling.
- **The 3D animation.** I made it in Blender and delivered it in several formats (TV screens, kiosks, social media). It stayed under wraps until its back-to-school reveal.

{% include "partials/stl-viewers.njk" %}

You can turn the nose cone model above with the mouse, and the button downloads its STL file.

## Stability and trajectory

The simulations meet Planète Sciences' stability criteria. The fineness is 14.3 (expected between 10 and 20), the lift coefficient (Cnα) is 21 (between 15 and 30) and the static margin is 6.2 to 6.5 calibers depending on whether the motor is full or empty. That margin slightly exceeds the recommended maximum of 6. The verdict is therefore "overstable", which means a rocket that is very stable in flight, with a tendency to turn into the wind.

On the trajectory side, the rocket leaves the rail at 23 m/s, reaches 74 m/s at most, takes up to 135 m/s² (almost 14 g) and peaks at 230 m after 6.7 s. The parachute opens at 8 s and brings the rocket down at 9.9 m/s, for a full flight of 31 s. Without a parachute, it would hit the ground at 56 m/s with almost 2,500 J, and that is the whole point of the recovery system.

The full results are available below.

## The recovery electronics

<div class="diagram-scroll" tabindex="0" role="group" aria-label="Electronics diagram, scrolls horizontally">
<img class="diagram" src="/assets/img/icarus/electronics-diagram-en.svg" alt="Four-step diagram of Icarus's electronics block: on the rail, liftoff, ascent, servo deployment and green LED coming on" width="1200" height="370" loading="lazy">
</div>

Icarus's electronics block has a single job, opening the parachute at the right moment. It consists of a 5 V battery, an Arduino Nano board acting as a timer, a servo and three indicator LEDs (red, blue and green).

Here is how it works, step by step.

1. **On the rail.** The jack plug is connected and the red LED shows that the system is powered and on standby.
2. **At liftoff.** The jack plug is pulled out. The red LED goes off, the blue LED starts blinking and the countdown begins.
3. **During the ascent.** The countdown delay was set using the StabTraj simulations. It ends just after apogee (simulated at 6.7 s), when the rocket has almost finished climbing and its speed is low.
4. **At deployment.** The servo turns and releases a tensioned spring, which violently pushes the hatch open. The parachute is ejected, the blue LED goes off and the green LED comes on, showing that the sequence ran all the way through.

Three photos of the mechanism (hatch closed, hatch open, servo and its arm) are gathered in a downloadable document below.

## The flight

Icarus lifted off in summer 2026 at C'Space, at the Ger military camp, for a nominal flight confirmed by the official flight certificate (see the gallery).

## The videos

Here are two videos from the EPF Astronomie team, the preparation on the launch rail and then the full flight. They only load from YouTube when you click.

<div class="video-pair">
<figure>
<button type="button" class="video-frame" data-youtube="ln1xKORxIPM" data-title="[ICARUS] Launch rail operations, C'Space 2026" aria-label="Play video: [ICARUS] Launch rail operations, C'Space 2026"><img src="/assets/img/icarus/video-operations-rampe.jpg" alt="" width="960" height="540" loading="lazy"></button>
<figcaption>[ICARUS] Launch rail operations, C'Space 2026</figcaption>
</figure>
<figure>
<button type="button" class="video-frame" data-youtube="rKllDS1oF5s" data-title="[ICARUS] Full flight at C'Space 2026" aria-label="Play video: [ICARUS] Full flight at C'Space 2026"><img src="/assets/img/icarus/video-vol-complet.jpg" alt="" width="960" height="540" loading="lazy"></button>
<figcaption>[ICARUS] Full flight at C'Space 2026</figcaption>
</figure>
</div>

## Press & mentions

EPF Astronomie covers it in its [look back at C'Space 2026](https://www.linkedin.com/posts/epf-astronomie_retour-sur-le-cspace-2026-activity-7511855360081588224-CDHw), published on LinkedIn.

It is also covered by ["Nominal flight achieved!" (Icarus at C'Space 2026)](https://www.linkedin.com/feed/update/urn:li:activity:7506806576557613056/), a post alongside the project's 3D animation with reactions from the EPF Astronomie team, and by Chimène Tabaste's post, ["From design to nominal flight: Icarus"](https://fr.linkedin.com/posts/chim%C3%A8ne-tabaste-969aa4331_de-la-conception-au-vol-nominal-icarus-activity-7485954383550205952-eefN) (in French).
