/* Made by scripts/modules/build.mjs. Edit scripts/modules/courses instead. */
window.COURSE={
 "pw": "Industrial Designer",
 "id": "id-nightlight",
 "look": {
  "bg": "lk-metal",
  "logo": [
   "lk-logo-makers",
   "Maker’s Space"
  ],
  "v": {
   "frame": "#c9d8e6",
   "fr": "201,216,230",
   "line": "rgba(201,216,230,.38)",
   "mag": "#8fe0ff",
   "lb": "143,224,255",
   "rec": "#d5e4f1",
   "sup": "#d5e4f1",
   "bt": "213,228,241",
   "supSoft": "rgba(213,228,241,.14)",
   "recInk": "#0e1216",
   "h": "#47545f",
   "hs": "#ffffff",
   "soft": "rgba(42,50,58,.82)",
   "soft2": "rgba(201,216,230,.22)",
   "bg": "#0e1216",
   "nv": "14,18,22",
   "mute": "#c9d1d9"
  }
 },
 "t": "Smart Night Light",
 "lead": "Make a light that knows when it is dark. Test it on screen. Then solder it.",
 "ic": "moon",
 "badge": "Problem Solver",
 "tab": "3d",
 "save": "world",
 "noun": "night light",
 "film": 1,
 "make": "You build a light that turns on in the dark. You test it in {n} places.",
 "eg": "A soft light on the stairs for a grandmother.",
 "parts": {
  "n": "6 parts of a smart light",
  "i": [
   [
    "eye",
    "Light sensor",
    "It feels if the room is bright or dark",
    "Where does it look?",
    [
     "Up",
     "To the window",
     "To the door"
    ]
   ],
   [
    "toggle-right",
    "Transistor",
    "A tiny switch that electricity can turn on",
    "What turns it on?",
    [
     "The dark",
     "A hand",
     "A clock"
    ]
   ],
   [
    "lightbulb",
    "LED",
    "It gives light and uses little power",
    "How bright?",
    [
     "Very soft",
     "Medium",
     "Strong"
    ]
   ],
   [
    "shield",
    "Resistor",
    "It slows the electricity down",
    "Which one sets how dark it must be?",
    [
     "The one next to the sensor",
     "The one next to the LED",
     "I will test it"
    ]
   ],
   [
    "layout-grid",
    "Breadboard",
    "A board to test circuits with no solder",
    "Which row is plus?",
    [
     "The red row",
     "The blue row",
     "I will check"
    ]
   ],
   [
    "lamp",
    "Shade",
    "It covers the light and makes it soft",
    "What is it made of?",
    [
     "Paper",
     "A 3D print",
     "An old bottle"
    ]
   ]
  ]
 },
 "sk": [
  "Draw the place where it lives. Who walks there at night?",
  "Draw the lamp from the front and from the top.",
  "Mark the sensor. It must not see its own light!"
 ],
 "order": [
  "From screen to lamp",
  [
   [
    "monitor",
    "Test it on screen"
   ],
   [
    "layout-grid",
    "Build it on a breadboard"
   ],
   [
    "moon",
    "Test it in the dark"
   ],
   [
    "flame",
    "Solder it"
   ],
   [
    "lamp",
    "Make the shade"
   ],
   [
    "user",
    "Test it with a person"
   ]
  ]
 ],
 "spot": [
  [
   "The light goes on and off very fast.",
   [
    "The sensor sees the lamp. Move it away",
    "Add a second lamp",
    "Use red paint"
   ]
  ],
  [
   "It is always on.",
   [
    "Check the sensor. Is it in the right place?",
    "Take out the LED",
    "Use a bigger box"
   ]
  ],
  [
   "It works on the breadboard. It does not work after you solder.",
   [
    "Look for a gap or a bridge",
    "Throw it away",
    "Add more solder everywhere"
   ]
  ],
  [
   "It turns on too early in the evening.",
   [
    "Change the resistor next to the sensor",
    "Change the battery color",
    "Move the house"
   ]
  ]
 ],
 "quiz": [
  [
   "A light sensor is good at…",
   [
    "Feeling bright and dark",
    "Feeling heat",
    "Making sound"
   ]
  ],
  [
   "Why use a breadboard first?",
   [
    "You can change parts with no solder",
    "It is prettier",
    "It makes bread"
   ]
  ],
  [
   "A transistor works like…",
   [
    "A small switch",
    "A battery",
    "A lamp"
   ]
  ],
  [
   "This lamp saves power because…",
   [
    "It is off when it is bright",
    "It is blue",
    "It is small"
   ]
  ]
 ],
 "own": [
  {
   "n": "Tinkercad Circuits",
   "btn": "Open Tinkercad",
   "url": "https://www.tinkercad.com/circuits",
   "need": "It is free. It runs in your browser. Nothing can burn here. So test your circuit here first! Ask your host for the class code.",
   "tut": [
    "night"
   ],
   "map": [
    "2.2fr 1fr",
    "\"bar sim\" \"board parts\"",
    {
     "bar": "Turn, delete, wire color",
     "sim": "Start Simulation",
     "board": "Your circuit",
     "parts": "Parts"
    }
   ]
  },
  {
   "place": 1,
   "n": "the Solder Station",
   "need": "An adult must be in the room. Wear safety glasses. Turn on the fan that pulls the smoke away.",
   "tut": [
    "solder",
    "solder2"
   ],
   "map": [
    "1fr 1.5fr 1fr",
    "\"safe safe fan\" \"iron board cut\" \"iron parts test\"",
    {
     "safe": "Safety glasses, hair back",
     "fan": "Fan for the smoke",
     "iron": "Hot iron in its stand",
     "board": "Your board",
     "cut": "Side cutters",
     "parts": "Your parts",
     "test": "Battery and test"
    }
   ]
  },
  {
   "n": "Nexus Studio",
   "btn": "Open Nexus Studio",
   "url": "https://nexusstudio.thetomorrowteacher.org/",
   "need": "Plan and draw here first. Sign in with your brand name or email, and your PIN.",
   "tut": [],
   "map": [
    "1fr 2fr 1fr",
    "\"tabs tabs tabs\" \"tools page look\"",
    {
     "tabs": "3D & Games, Design, Art, Pre-Production",
     "tools": "Tools",
     "page": "Your work",
     "look": "Settings"
    }
   ]
  }
 ],
 "setup": [
  "Do “Solder a Light-Up Sign” first, or let students practice 10 joints.",
  "For each student: 3 AA batteries in a holder (4.5 V), 1 light sensor (LDR), 1 NPN transistor (2N2222 or 2N3904), 1 white LED, resistors of 10,000 and 220 ohms, 1 breadboard and 1 small solder board.",
  "Build one yourself first. Light sensors are not all the same. Keep resistors of 4,700, 22,000 and 47,000 ohms too.",
  "The legs of a 2N2222 and a 2N3904 are not always in the same order. Check the paper for your part.",
  "Never use power from the wall for this lamp. Batteries only.",
  "An adult stays at the solder table. Use lead-free solder, a fan and safety glasses."
 ],
 "nx": [
  [
   "",
   "Open Tinkercad Circuits",
   "Nothing can burn here.",
   [
    "Open <b>Tinkercad</b>. Sign in. Use the class code from your host.",
    "Make a new <b>Circuit</b>. Give it a name.",
    "Keep your sketch next to you."
   ]
  ],
  [
   [
    "parts",
    "board"
   ],
   "Build it on screen",
   "Slowly. One wire at a time.",
   [
    "Add a breadboard, 3 AA batteries, a photoresistor, an NPN transistor, an LED and 2 resistors.",
    "Use the plan below. Use red wires for plus and black wires for minus.",
    "Check each wire with a partner."
   ],
   [
    "Your circuit",
    "Battery + → 220 ohms → long leg of LED\nShort leg of LED → transistor C (collector)\nTransistor E (emitter) → battery −\nBattery + → 10,000 ohms → transistor B (base)\nTransistor B (base) → light sensor → battery −"
   ]
  ],
  [
   "sim",
   "Make it dark",
   "Does it know?",
   [
    "Tap <b>Start Simulation</b>. Tap the photoresistor.",
    "Move the slider to dark. The LED should go on.",
    "Move it to bright. The LED should go off."
   ]
  ],
  [
   "parts",
   "Build the real one",
   "Use the breadboard. No solder.",
   [
    "Put the real parts in the same places.",
    "Cover the sensor with your finger. Does the light go on?",
    "No? Check the legs of the transistor and the LED."
   ],
   0,
   1
  ],
  [
   "iron",
   "Solder it",
   "Safety first. Glasses on. Fan on.",
   [
    "Ask an adult to check your place. Wait for “yes”.",
    "Take out the batteries. Solder the small parts first and the wires last.",
    "Test it. Then turn off the iron and wash your hands."
   ],
   0,
   1
  ],
  [
   [
    "tabs",
    "page"
   ],
   "Make the shade",
   "Soft light is kind to sleepy eyes.",
   [
    "Open <b>Nexus Studio</b>. Draw a shade in <b>Art</b> or <b>3D & Games</b>.",
    "Make it from paper, an old bottle or a 3D print.",
    "Keep the sensor outside the shade."
   ],
   0,
   2
  ],
  [
   "test",
   "Test it in {n} places",
   "A lamp must work where people live.",
   [
    "Put it in {n} places. Write: on or off?",
    "Is it wrong in one place? Change the resistor next to the sensor.",
    "Write what you changed."
   ],
   0,
   1
  ]
 ],
 "n": [
  2,
  3,
  5
 ],
 "pro": [
  "It turns on in the dark and off in the light, with no hands.",
  "You test it in {n} places and write a table.",
  "The sensor never sees its own lamp.",
  "You pick the best resistor and can say why.",
  "The shade fits your client and uses old or recycled material.",
  "A drawing of the circuit, with names."
 ],
 "up": [
  [
   "board",
   "Find the best resistor",
   "Change it. Look. Write.",
   [
    "In Tinkercad, change 10,000 ohms to 22,000. Move the slider.",
    "Now try 4,700. When does the light go on?",
    "A bigger number means: it waits until it is darker."
   ]
  ],
  [
   [
    "sim",
    "board"
   ],
   "Count the power",
   "How long will it live?",
   [
    "Add a multimeter to your LED. Set it to <b>Amperage</b>.",
    "Write the number in mA.",
    "AA batteries hold about 2,000 mAh. Divide 2,000 by your number. That is the hours."
   ]
  ]
 ],
 "upq": [
  [
   "You want the lamp to wait until it is darker. You use…",
   [
    "A bigger resistor next to the sensor",
    "A louder battery",
    "A longer LED"
   ]
  ]
 ],
 "vid": "design",
 "apps": [
  "circuits",
  "solder",
  "slicer"
 ],
 "test": "Turn off the room light. Say nothing. Ask: where would you put this?",
 "crit": [
  "My lamp turns on in the dark and off in the light.",
  "I tested it in real places and changed something."
 ],
 "must": {
  "build": "1 night light, tested in {n} places.",
  "files": [
   [
    "image",
    "Screenshot of the circuit working in Tinkercad"
   ],
   [
    "video",
    "Video: the room goes dark and the lamp turns on"
   ],
   [
    "sheet",
    "Table of {n} places: on or off"
   ]
  ],
  "pass": [
   "It turns on in the dark and off in the light with no hands.",
   "It has a shade that fits the client.",
   "You changed 1 thing after a test."
  ],
  "not": "It only works on the screen."
 },
 "safe": [
  "Ask an adult to check your place. Wait for “yes”.",
  "Take out the batteries. Solder the small parts first and the wires last.",
  "Test it. Then turn off the iron and wash your hands."
 ],
 "kit": [
  [
   "user-check",
   "An adult in the room",
   "You solder in this course. An adult stays at the table.",
   "Wait for your host. Do the plan and the drawing first."
  ],
  [
   "glasses",
   "Safety glasses",
   "They protect your eyes the whole time.",
   "Stop here. Do not start without them. Ask your host for a pair."
  ],
  [
   "flame",
   "Solder iron, stand and fan",
   "You join the real circuit with heat.",
   "Build it on a breadboard, put it in a strong case, and solder it later. Ask your host first."
  ],
  [
   "sun",
   "Light sensor, transistor and resistors",
   "1 LDR, 1 NPN transistor (2N2222 or 2N3904), resistors of 10,000 and 220 ohms.",
   "Ask your host. Finish the circuit on the screen while you wait."
  ],
  [
   "lightbulb",
   "White LED and 3 AA batteries in a holder",
   "The lamp and its power.",
   "Use a red or green LED. Ask your host for the right resistor."
  ],
  [
   "grid-3x3",
   "Breadboard, solder board and wire",
   "First test, then solder.",
   "Borrow a breadboard. You need it for 1 class."
  ],
  [
   "box",
   "Paper, a bottle or a cup for the shade",
   "It makes the light soft.",
   "Use white paper in 2 layers."
  ],
  [
   "printer",
   "3D printer",
   "It can make the case or the shade. You make an STL file. An adult runs the machine.",
   "Make it from paper, cardboard or an old bottle.",
   1
  ]
 ]
};
