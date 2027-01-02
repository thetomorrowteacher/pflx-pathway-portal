# Industrial Designer courses: where each idea comes from

Draft, 2 January 2027. Source: `scripts/modules/courses/industrial-designer.js`. Programs and work places: `scripts/modules/programs.js`.

| Course | Main tool | Project idea from |
|---|---|---|
| Intro to Industrial Design | Maker Table | Ennis's "Maker's Challenge" slides (kit of cards, straws, rubber bands, paperclips, marble) |
| VEX Helper Robot | VEXcode IQ | [VEX IQ STEM Labs](https://education.vex.com/stemlabs/IQ/activities), [drivetrain blocks](https://api.vex.com/iq2/home/blocks/drivetrain.html) |
| Robot with Eyes | VEXcode AIM | [VEX AIM: Moving to AprilTags](https://education.vex.com/stemlabs/aim/aim-intro-course/finding-and-transporting-cargo/lesson-2-moving-to-apriltags), [AIM macro blocks](https://api.vex.com/aim/home/blocks/Macro.html) |
| LEGO Robot Trainer | SPIKE App or EV3 | Ennis's "Robot Trainer" slides (driving base, objects, grab and release, colors and lines, factory robot) |
| Moving Machines | Maker Table, Nexus Studio | Ennis's "Synergia: The Mechanized Microcosm", [Exploratorium cardboard automata](https://annex.exploratorium.edu/pie/downloads/Cardboard_Automata.pdf) |
| Solder a Light-Up Sign | Solder Station, Nexus Studio | [CMU soldering safety](https://www.cmu.edu/ehs/Laboratory-Safety/chemical-safety/documents/ehs-guideline---soldering-safety.pdf), classroom LED kits |
| Smart Night Light | Tinkercad Circuits, Solder Station | [TryEngineering night light](https://tryengineering.org/resource/lesson-plan/transistor-power-night-light-challenge/), [Instructables](https://www.instructables.com/How-to-Make-an-Automatic-Nightlight) |
| AI Recycling Sorter | Teachable Machine | [TryEngineering smart sorter](https://tryengineering.org/resource/lesson-plan/teach-your-machine-to-think-build-a-smart-sorter/), [micro:bit smart bin](https://microbit.org/impact/do-your-bit/projects/2025/smart-bin-for-waste-sorting) |
| AI Move Coach | micro:bit CreateAI | [CreateAI guide](https://microbit.org/get-started/user-guide/microbit-createai/), [AI activity timer](https://microbit.org/projects/make-it-code-it/ai-activity-timer/) |
| Wood Shop: Build a Stand | Wood Shop, Nexus Studio | [Middle school phone stand](https://sites.google.com/bedford.k12.va.us/fms-stem/activities/making-things/wood-phone-stand), [pallet marks, USDA](https://www.aphis.usda.gov/print/pdf/node/2062) |
| Invent a New Material | Materials Lab, Nexus Studio | [NYU agar bioplastic](https://itp.nyu.edu/courses/material/?p=11), [Museum of Science, grades 6 to 8](https://mos.org/sites/default/files/2024-09/Mass%20STEM%20Week%202022%20Gr%206-8%20Classroom%20Resources.pdf) |
| Fashion Design: Second Life | Fashion Studio, Nexus Studio | Ennis's "Nexus Vogue: The Fabric of the Future", [World's Largest Lesson](https://worldslargestlesson.globalgoals.org/?p=3010) |
| Design Your Own Fabric | Nexus Studio | Ennis's "Nexus Vogue" |
| Wearable Tech: Clothes That Glow | Fashion Studio, Nexus Studio | Ennis's "Nexus Vogue" (e-textiles), [SparkFun e-textile pin](https://learn.sparkfun.com/tutorials/e-textile-art-pin/all) |

## Looks

Ennis, 2 January 2027: use the slide images for backgrounds, color and style; a course can have its own or share one with a series. A course picks one with `look:'wood'`. Looks are in `scripts/modules/looks.js`. A course with no `look` keeps the standard PFLX style.

| Look | Courses | Picture from | Before going live |
|---|---|---|---|
| makers | Intro | Makerspace space background | Redraw, source unknown |
| robots | VEX, Robot with Eyes, LEGO | AutoWorld robot decks | Redraw, looks like someone's art |
| toys | Moving Machines | Design 4 Play toy shop | Redraw, shows branded toys |
| metal | Light-Up Sign, Night Light | Metal Shop | Check, likely a stock texture |
| steam | AI Recycling Sorter, AI Move Coach | STEAM Factory | Redraw, looks like a photo by someone else |
| wood | Wood Shop | Wood Shop | Check, likely a stock texture |
| earth | Invent a New Material | Earthship Biotechture | Redraw, photo of a real building |
| fashion | Second Life, Own Fabric, Wearable Tech | Guardians of the Makerspace nebula | Redraw, source unknown. No fashion deck was found |

Left out on purpose: student photos, a Netflix clip, LEGO logos, the old school name and logo, the Guardians characters (they wear the school name), and a galaxy with an artist's mark.

Makerspace decks with no course yet: Makerspace safety and zones, Metal Shop (the deck has only a title and objective), Design 4 Play toy design, STEAM Factory, Innovative Furniture (thin; partly covered by Wood Shop). Earthship is already a 3D Modeler course.

## Check before class

- No step was tried in the real program or with real parts. Sources were read as search results; the sites and YouTube could not be opened from the build machine. Block names in VEXcode AIM and CreateAI can differ a little.
- Watch each help video first (`TUTS` in `modules/core/lib.js`). They were chosen by title and description.
- Build the night light once. Light sensors differ, so the 10,000 ohm resistor may need to change.
- LEGO: SPIKE stopped selling in June 2026, [app support until June 2031](https://education.lego.com/en-us/spike-update-2026/). EV3 Classroom downloads were announced to end [31 July 2026](https://community.legoeducation.com/blogs/36/235).

## Map

`pathway.html` holds the nodes. There was no saved map row for this pathway on 2 January 2027, so merging this change puts the nodes on the live map. Sketching, CAD, Ergonomics, Prototyping, Product, Rendering and Showcase still have no course.
