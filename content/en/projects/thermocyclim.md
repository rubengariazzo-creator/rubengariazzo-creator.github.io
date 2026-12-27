---
layout: layouts/project.njk
order: 13
translationKey: thermocyclim
category: "Mechanical"
thumbnail: "assets/img/thermocyclim/sejour_large.jpg"
title: "Thermocyclim for cooling without air conditioning"
description: "Thermocyclim, an EPF project: an indirect evaporative terracotta module and a heat pipe ceiling tied to the ventilation system, for about 8 °C of cooling in a heatwave."
logos:
  - src: "assets/img/logos/epf.png"
    alt: "EPF engineering school logo"
    url: "https://www.epf.fr/en"
hero:
  type: video
  src: /assets/video/thermocyclim/thermocyclim-animation.mp4
  poster: /assets/img/thermocyclim/hero-poster.jpg
  alt: "Thermocyclim presentation animation (66 s, no sound, French captions): the facade, the terracotta module in section with hot outdoor air in red and cooled room air in blue, then the heat pipe ceiling and the exchangers on the ventilation duct"
galleryTiles: true
gallery:
  - src: "assets/img/thermocyclim/sejour_large.jpg"
    alt: "Render of the equipped Haussmann living room: herringbone parquet, two closed French windows and the terracotta module standing against the wall"
  - src: "assets/img/thermocyclim/module_coupe.jpg"
    alt: "Terracotta module in section: a bundle of about fifty tubes held by a brass ring above a black stone water tray, outdoor air in red, cooled room air in blue"
  - src: "assets/img/thermocyclim/schema_principe.png"
    alt: "Working principle in vertical section of the room, with eight numbered marks following the outdoor air to the module, the room air over the dry side of the tubes and the ceiling heat up to the ventilation duct"
  - src: "assets/img/thermocyclim/plafond_eclate.jpg"
    alt: "Exploded view of the false ceiling: the layer of aluminium panels lowered beneath the copper heat pipe network and the ventilation duct"
  - src: "assets/img/thermocyclim/caloducs.jpg"
    alt: "Copper heat pipes bent in a zigzag and bonded to the back of the aluminium panels"
  - src: "assets/img/thermocyclim/echangeur_gyroide.jpg"
    alt: "Metal printed exchanger with a gyroid structure, flanged onto the ventilation duct inside the plenum"
  - src: "assets/img/thermocyclim/reseau_thermique.png"
    alt: "Equivalent thermal network of the room: the wall between the outdoors at 41 °C and the room, then two parallel branches, the module towards the wet wall at 22 °C and the panels in series with the ventilation air at 22 °C"
  - src: "assets/img/thermocyclim/resultats_teq.png"
    alt: "Chart of the equilibrium air temperature for 12, 30 and 50 m² rooms with ventilation at 60 and 120 m³/h: from 23.3 to 25.5 °C, against 32 °C without the system and 41 °C outdoors"
stats:
  - value: "≈ 8.5 °C"
    label: "Gained in a 12 m² room"
  - value: "23 to 26 °C"
    label: "Indoors while it is 41 °C outside"
  - value: "0"
    label: "Compressor and refrigerant"
  - value: "1"
    label: "Single facade opening, the existing ventilation one"
  - value: "0.5 L/h"
    label: "Water evaporated by the module"
  - value: "66 s"
    label: "Presentation animation in Blender"
downloads:
  - label: "Project report, in French (PDF)"
    href: /assets/downloads/thermocyclim/compte-rendu.pdf
cta:
  label: "See the projects"
  href: /en/projects/
---
Thermocyclim is our answer to the "Madeleine" assignment, carried out by four of us at EPF from October to December 2026 with the lecturer Laurent Corio. The system cools a living room during a heatwave without an air conditioner. It combines an indirect evaporative module in terracotta, standing on the floor, with a false ceiling that collects the room's heat and hands it to the air extracted by the mechanical ventilation (VMC). According to our heat balance, a 12 m² room drops from 32 to about 23.5 °C when it is 41 °C outside.

The animation at the top of the page lasts 66 s. It starts at the facade, enters the living room, opens the module in section to show its two air circuits, then rises into the false ceiling up to the exchangers on the ventilation duct.

## The brief

Madeleine is 74. A retired arts journalist, she lives on the fourth floor of a Haussmann building in Paris, in 70 m² under a 2.70 m ceiling, with a west facade in the sun all afternoon. She has respiratory failure and lives with an oxygen concentrator running around the clock, but she refuses to let her flat turn into a medical space or to give up having people over because of the heat. The rule of the assignment was simple and hard at once. No air conditioning allowed.

Laurent Corio gave us the floor plan, the sun's path hour by hour, the list of appliances with their power and the thermal transmittance of the walls. It was up to us to understand the heat flows, translate the numbers into real comfort and draw a need from them, then a system.

## The team

We all wrote parts of the report and ran the thermal calculations together, and the function table is shared work. Jocelin Cerfontaine and Flore Descroix built the problem statement and the first steps of the report. Inès Wallon and Flore made the horned beast and interactor diagrams. Inès also steered many of the choices, deciding which directions to follow and which ideas to set aside.

On my side, I proposed connecting the module to the existing ventilation duct, which set the final architecture. I modelled the system and the flat, produced the renders and the 66 s animation in Blender, driven by Python scripts, and drew the working principle diagram and the calculation figures with matplotlib.

## The need

The system has to cool a living room of 12 to 50 m² strongly without adding any humidity to the air. For Madeleine, humid air would make the heat harder to breathe. The windows stay shut during the day to keep out 41 °C air. Noise must stay at the level of a small fan, power use low, and no refrigerant is allowed. The building must be respected too, since drilling a Haussmann facade is expensive and needs the co-owners' approval. Finally, the object in the room has to belong in a living room.

That gave us a target, at least 8 °C below the starting 32 °C, and a question. How do you gain close to 10 °C in a living room during a heatwave, passively, quietly and without air conditioning?

## From thermosiphon to cold ceiling

We started from aerospace. The 3D printed heat exchangers by <a href="https://leap71.com">LEAP 71</a>, with their very fine channels and internal structures, gave us the idea of a thermosiphon, a loop that moves heat without a pump through the phase change of a fluid. We had also looked at <a href="https://positivr.fr/the-beehive-ruche-climatisation-eau-argile-inde/">The Beehive</a>, a honeycomb of water-soaked clay tubes designed in India that cools air by evaporation alone. We first chose the thermosiphon.

A thermosiphon moves heat, but it needs a cold sink to drop it into, and we had no supply of fresh air. So we brought evaporation back and iterated. A first version drew outdoor air through the window with portable air conditioner hoses. It lost too much heat along the hoses and left the window ajar. We also dropped the aerospace shape of the exchanger, too complex for what it brought.

The concept then changed in nature. Instead of a device blowing cold air, we looked for a cold surface that absorbs the room's heat by radiation and convection, and a way to carry it away fast. That is when the idea of a technical false ceiling came up, separate from the living room and crossed by the ventilation duct. The ceiling height of Haussmann flats leaves just enough room for a 28 cm plenum. What remained was to link the terracotta module to that same ventilation.

## The design

The module, the size of a stool, holds about fifty terracotta tubes in a brass ring above a black stone tray that serves as the water tank. A small pump lifts the water to a manifold that lets it trickle over the tubes. Hot, dry outdoor air flows over their wet side. As the water evaporates, it absorbs heat and brings the tubes towards the wet bulb temperature, about 22 °C for air at 41 °C and 20 % humidity. A fan pushes the room air over the dry side of the tubes. It comes out at around 24 °C without picking up any moisture. That is the difference between indirect evaporation and a simple evaporative air cooler, which would humidify the room.

In the ceiling, anodised aluminium panels collect the heat. A dense network of copper pulsating heat pipes, bent in a zigzag and bonded to the back of the panels, carries it with an effective conductivity above 50,000 W/(m·K). The heat pipes rise to gyroid exchangers printed in metal and mounted on the ventilation duct, where the extracted air takes the heat outside.

The humid air from the module joins the same duct through an insulated hose running up a technical column. At first, the module drew fresh air and rejected humid air through two separate openings at least 50 cm apart. We replaced them with a concentric terminal on the ventilation outlet. Its outer ring draws fresh air in, and its central tube rejects the extracted and humid air. The whole system therefore uses a single facade opening, the one that already existed.

## The numbers

We modelled the room at steady state like an electrical circuit, each heat exchange becoming a conductance in W/K. The reference room is 12 m² under 2.5 m, with 10 m² of insulated facade. The heat coming through the wall leaves through two parallel branches, the module (about 25 W/K, with 314 W absorbed by evaporating 0.5 kg of water per hour) and the ceiling, whose panels (132 W/K) are in series with the heat capacity of the ventilation air.

With standard ventilation at 60 m³/h, the room settles at 23.6 °C, 8.4 °C below the start. At 120 m³/h it drops to 23.3 °C. In a 50 m² room with a single module, the air stays between 24.6 and 25.5 °C depending on the flow.

The most useful result lies elsewhere. The panels could absorb 132 W/K, but the ventilation air only carries away 20 to 40. The ventilation flow rate is what limits the system, and a bigger ceiling achieves nothing unless the flow grows too. On the other hand, a cold ceiling over the whole surface lowers the room's radiant temperature. Since a person loses about half of their heat by radiation, the felt temperature drops below 23 °C, lower than the air.

## Limits and next steps

Thermocyclim is a study, with no prototype. The model leaves out gains through the windows and heat from appliances and occupants, which would raise the equilibrium temperature a little, and the module's exchange efficiency is assumed, not measured. The next steps would be to build a module to measure its real efficiency and water use, check the fan noise, cost the installation and consider several modules or stronger ventilation for large rooms. As I write, the project has not been graded yet. The full report, in French, is in the documents below.
