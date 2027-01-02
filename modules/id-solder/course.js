/* Made by scripts/modules/build.mjs. Edit scripts/modules/courses instead. */
window.COURSE={
 "pw": "Industrial Designer",
 "id": "id-solder",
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
 "t": "Solder a Light-Up Sign",
 "lead": "Join metal with heat. Make a small sign that shines.",
 "ic": "lightbulb",
 "badge": "Digital Tool Master",
 "tab": "design",
 "save": "design",
 "noun": "light-up sign",
 "film": 1,
 "make": "You solder a sign with {n} lights and a switch.",
 "eg": "A red “ON AIR” sign for a podcast room.",
 "parts": {
  "n": "6 parts of your circuit",
  "i": [
   [
    "battery",
    "Battery",
    "It pushes the electricity around",
    "Where do you hide it?",
    [
     "At the back",
     "In the base",
     "In a small box"
    ]
   ],
   [
    "lightbulb",
    "LED",
    "A small light. It works in one direction only",
    "What color is it?",
    [
     "Red",
     "Yellow",
     "Orange"
    ]
   ],
   [
    "shield",
    "Resistor",
    "It keeps the light safe from too much electricity",
    "How many do you need?",
    [
     "1 for each LED",
     "None",
     "10"
    ]
   ],
   [
    "toggle-left",
    "Switch",
    "It opens and closes the circuit",
    "Where is it?",
    [
     "On the side",
     "At the back",
     "On top"
    ]
   ],
   [
    "flame",
    "Solder",
    "Soft metal that melts and joins parts",
    "What does a good joint look like?",
    [
     "A small shiny hill",
     "A big ball",
     "A flat gray spot"
    ]
   ],
   [
    "circle",
    "Closed circuit",
    "A full loop with no gap",
    "Where could a gap hide?",
    [
     "At the switch",
     "At a joint",
     "At the battery"
    ]
   ]
  ]
 },
 "sk": [
  "Draw your sign. Use one word or one picture.",
  "Mark where the lights go.",
  "Draw the circuit as a loop: battery, switch, resistor, LED, battery."
 ],
 "order": [
  "Make one good joint",
  [
   [
    "glasses",
    "Put on your glasses"
   ],
   [
    "pin",
    "Push the part in"
   ],
   [
    "flame",
    "Heat the pad and the leg"
   ],
   [
    "plus",
    "Add a little solder"
   ],
   [
    "hand",
    "Take the solder away, then the iron"
   ],
   [
    "scissors",
    "Cut the long leg"
   ]
  ]
 ],
 "spot": [
  [
   "The LED does not light.",
   [
    "Turn it around. Check the long leg",
    "Use a bigger iron",
    "Paint it"
   ]
  ],
  [
   "The solder is a big round ball.",
   [
    "Heat the pad and the leg, not only the solder",
    "Add more solder",
    "Cool it with water"
   ]
  ],
  [
   "Two joints touch each other.",
   [
    "Ask an adult to help you remove solder",
    "Leave it",
    "Add tape"
   ]
  ],
  [
   "There is smoke near your face.",
   [
    "Turn on the fan and sit back",
    "Hold your breath",
    "Close the window"
   ]
  ]
 ],
 "quiz": [
  [
   "You hold the iron by…",
   [
    "The handle",
    "The tip",
    "The cable"
   ]
  ],
  [
   "The long leg of an LED goes to…",
   [
    "The plus side",
    "The minus side",
    "It does not matter"
   ]
  ],
  [
   "Where do you put the hot iron?",
   [
    "In its stand",
    "On the table",
    "In your pocket"
   ]
  ],
  [
   "After you solder, you…",
   [
    "Wash your hands",
    "Eat a snack",
    "Touch the tip"
   ]
  ]
 ],
 "own": [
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
  },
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
  }
 ],
 "setup": [
  "An adult stays at the table the whole time. Put 1 or 2 students at each iron.",
  "Use lead-free solder. Use a fan that pulls the smoke away. Open a window.",
  "Each student needs safety glasses. Tie back long hair. No food or drinks in the room.",
  "For each light: 1 red LED (5 mm) and 1 resistor of 100 ohms. Use 2 AAA batteries in a holder with a switch. Blue and white LEDs need more than this to shine well.",
  "Let students practice 5 joints on an old board first.",
  "Know what to do for a burn: cool running water for 20 minutes, and tell the nurse."
 ],
 "nx": [
  [
   "safe",
   "Safety first",
   "Show your host before you start.",
   [
    "Put on your safety glasses. Tie back your hair. Turn on the fan.",
    "The tip is about 350 °C. Hold only the handle. Put it in its stand.",
    "Ask an adult to check your place. Wait for “yes”."
   ]
  ],
  [
   "",
   "Design your sign",
   "One word. Big letters.",
   [
    "Open <b>Nexus Studio</b>. Tap <b>Design</b>. Make a page of 15 cm by 10 cm.",
    "Add one word or one picture. Mark a dot for each light.",
    "Print it. Glue it on cardboard. Make a small hole at each dot."
   ],
   0,
   1
  ],
  [
   "iron",
   "Practice 5 joints",
   "Nobody is good at the first one.",
   [
    "Touch the pad and the leg with the iron. Count to 2.",
    "Add a little solder. Take the solder away. Then take the iron away.",
    "Look: is it a small shiny hill? Make 5."
   ]
  ],
  [
   [
    "parts",
    "board"
   ],
   "Put the parts in",
   "Test it with no heat.",
   [
    "Put the LED and the resistor in the board. Look for the long leg of the LED.",
    "Make the loop from the plan below.",
    "Hold the battery wires in place. Does it light?"
   ],
   [
    "Your loop for each light",
    "Battery + → switch → resistor (100 ohms) → long leg of LED\nShort leg of LED → battery −"
   ]
  ],
  [
   "iron",
   "Solder it",
   "One joint at a time.",
   [
    "Solder the resistor. Then solder the LED.",
    "Solder the battery wires last. Take the batteries out first.",
    "An adult checks each joint."
   ]
  ],
  [
   "cut",
   "Cut and test",
   "Cover the long leg with your hand.",
   [
    "Hold the long leg. Cut it near the joint. Keep your glasses on.",
    "Put in the batteries. Turn on the switch.",
    "No light? Look for a gap. Fix 1 joint at a time."
   ]
  ],
  [
   "test",
   "Put it in the sign",
   "Make it look finished.",
   [
    "Push {n} lights through the holes in your sign.",
    "Hide the board and the battery at the back. No bare wires should touch.",
    "Turn off the iron. Wash your hands. Clean your place."
   ]
  ]
 ],
 "n": [
  1,
  2,
  4
 ],
 "pro": [
  "{n} lights. Each one has its own resistor.",
  "Every joint is a small shiny hill.",
  "It has a switch and a hidden battery.",
  "It stands on a desk by itself.",
  "You can read it from 3 meters.",
  "A drawing of your circuit, with names."
 ],
 "up": [
  [
   [
    "sim",
    "board"
   ],
   "Test a bigger circuit first",
   "Nothing can burn on a screen.",
   [
    "Open <b>Tinkercad Circuits</b>. Add 2 AA batteries, 2 red LEDs and 2 resistors.",
    "Give each LED its own resistor. Tap <b>Start Simulation</b>.",
    "Use only 1 resistor for both. What changes?"
   ],
   0,
   2
  ],
  [
   "board",
   "Be a joint doctor",
   "Find the sick joints.",
   [
    "Ask for an old practice board.",
    "Find a ball, a gap and a bridge. Draw them.",
    "Write how to fix each one."
   ]
  ]
 ],
 "upq": [
  [
   "A bridge is…",
   [
    "Solder that joins 2 joints by mistake",
    "A long wire",
    "A kind of LED"
   ]
  ]
 ],
 "vid": "design",
 "apps": [
  "solder",
  "circuits",
  "tinkercad"
 ],
 "test": "Turn it on in a dark room. Ask: what does it tell you?",
 "crit": [
  "My sign lights up each time I turn it on.",
  "My joints are clean, and I worked safely."
 ],
 "must": {
  "build": "1 sign with {n} soldered lights, a battery and a switch.",
  "files": [
   [
    "video",
    "Video: off, on, off, on"
   ],
   [
    "photo",
    "Close photo of the joints at the back"
   ],
   [
    "image",
    "Circuit drawing with a resistor for each light"
   ]
  ],
  "pass": [
   "All {n} lights turn on each time.",
   "Each joint is small and shiny. No two joints touch by mistake.",
   "An adult signed the safety check."
  ],
  "not": "The lights are only twisted or taped, not soldered."
 },
 "safe": [
  "Put on your safety glasses. Tie back your hair. Turn on the fan.",
  "The tip is about 350 °C. Hold only the handle. Put it in its stand.",
  "Ask an adult to check your place. Wait for “yes”.",
  "Touch the pad and the leg with the iron. Count to 2.",
  "Add a little solder. Take the solder away. Then take the iron away.",
  "Solder the battery wires last. Take the batteries out first.",
  "An adult checks each joint.",
  "Hold the long leg. Cut it near the joint. Keep your glasses on.",
  "Put in the batteries. Turn on the switch.",
  "Hide the board and the battery at the back. No bare wires should touch.",
  "Turn off the iron. Wash your hands. Clean your place."
 ],
 "kit": [
  [
   "user-check",
   "An adult in the room",
   "Soldering is hot. An adult stays at the table.",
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
   "The iron is about 350 °C. The fan pulls the smoke away.",
   "Ask your host for the solder table. No table at school? Do “Snap Circuits” or “Clothes That Glow”."
  ],
  [
   "lightbulb",
   "LEDs and resistors",
   "1 red LED and 1 resistor of 100 ohms for each light. Take 2 more of each.",
   "Ask your host. Do not solder an LED with no resistor."
  ],
  [
   "battery",
   "2 AAA batteries in a holder with a switch",
   "They give the power.",
   "Use 2 AA batteries in a holder. Never use a wall plug."
  ],
  [
   "circuit-board",
   "Small solder board and wire",
   "Your lights stand on it. Use solder with no lead.",
   "Ask your host for a practice board."
  ],
  [
   "box",
   "Card or wood for the sign",
   "People see this part first.",
   "Use an old food box and paint it."
  ]
 ]
};
