/* Made by scripts/modules/build.mjs. Edit scripts/modules/courses instead. */
window.COURSE={
 "pw": "Industrial Designer",
 "id": "id-snap",
 "look": {
  "bg": "lk-steam",
  "logo": [
   "lk-logo-makers",
   "Maker’s Space"
  ],
  "v": {
   "frame": "#ffb64a",
   "fr": "255,182,74",
   "line": "rgba(255,182,74,.38)",
   "mag": "#8fe0c8",
   "lb": "143,224,200",
   "rec": "#ffc35c",
   "sup": "#ffc35c",
   "bt": "255,195,92",
   "supSoft": "rgba(255,195,92,.14)",
   "recInk": "#0a120d",
   "h": "#22603f",
   "hs": "#ffe29a",
   "soft": "rgba(31,44,36,.82)",
   "soft2": "rgba(255,182,74,.22)",
   "bg": "#0a120d",
   "nv": "10,18,13",
   "mute": "#c9d6c8"
  }
 },
 "t": "Snap Circuits: Alarm Inventor",
 "lead": "Somebody takes your bag. It screams! Invent the alarm.",
 "ic": "bell-ring",
 "badge": "Problem Solver",
 "tab": "design",
 "save": "design",
 "noun": "alarm",
 "film": 1,
 "make": "You build an alarm that you invent. It warns in {n} ways.",
 "eg": "A box for cookies. Open it, and it makes light and sound.",
 "parts": {
  "n": "6 parts of an alarm",
  "i": [
   [
    "battery",
    "Battery holder",
    "It pushes the electricity around",
    "How many batteries does it need?",
    [
     "2",
     "4",
     "I will look"
    ]
   ],
   [
    "toggle-left",
    "Switch",
    "It opens and closes the way",
    "What is your switch?",
    [
     "A press switch",
     "A slide switch",
     "I make my own"
    ]
   ],
   [
    "sun",
    "Photoresistor",
    "A part that feels light",
    "When does your alarm start?",
    [
     "When it is light",
     "When it is dark",
     "I use a switch"
    ]
   ],
   [
    "lightbulb",
    "Lamp or LED",
    "It warns your eyes",
    "What color?",
    [
     "Red",
     "Green",
     "White"
    ]
   ],
   [
    "volume-2",
    "Speaker and alarm IC",
    "They warn your ears",
    "How loud?",
    [
     "Soft",
     "Loud",
     "Very loud"
    ]
   ],
   [
    "shield",
    "Resistor",
    "It keeps the current small",
    "Which part needs it?",
    [
     "The LED",
     "The switch",
     "The battery"
    ]
   ]
  ]
 },
 "sk": [
  "Draw the place that you protect. What starts the alarm?",
  "Draw the circuit as a circle. Every part is on the way.",
  "Mark plus and minus."
 ],
 "order": [
  "How an alarm works",
  [
   [
    "lock",
    "The alarm waits"
   ],
   [
    "hand",
    "Somebody opens the box"
   ],
   [
    "toggle-right",
    "The switch closes"
   ],
   [
    "zap",
    "Electricity goes around"
   ],
   [
    "bell-ring",
    "Light and sound start"
   ],
   [
    "rotate-ccw",
    "You turn it off"
   ]
  ]
 ],
 "spot": [
  [
   "The batteries get warm.",
   [
    "Open the circuit at once. Look for a short circuit",
    "Hold them",
    "Add more batteries"
   ]
  ],
  [
   "The lamp is on all the time.",
   [
    "Put the switch on the same way as the lamp",
    "Take out the lamp",
    "Close your eyes"
   ]
  ],
  [
   "The LED stays dark.",
   [
    "Turn it around. Plus goes to plus",
    "Push harder",
    "Use water"
   ]
  ],
  [
   "Light and sound are both weak.",
   [
    "Put them side by side, not one after the other",
    "Paint the lamp",
    "Use old batteries"
   ]
  ]
 ],
 "quiz": [
  [
   "Electricity needs…",
   [
    "A full circle",
    "Only 1 wire",
    "A wall plug"
   ]
  ],
  [
   "2 lamps are side by side. One goes out. The other…",
   [
    "Stays on",
    "Goes out too",
    "Explodes"
   ]
  ],
  [
   "A wire goes from plus to minus with no part. This is…",
   [
    "A short circuit. Dangerous!",
    "The best way",
    "A switch"
   ]
  ],
  [
   "Which one is a switch too?",
   [
    "2 pieces of foil that touch",
    "A rubber band",
    "A stone"
   ]
  ]
 ],
 "own": [
  {
   "place": 1,
   "n": "the Snap Circuits table",
   "need": "Kit: Snap Circuits SC-300 or a bigger set. Parts: AA batteries, a box or a bag, foil, tape. No code. No computer for the build.",
   "tut": [
    "snap",
    "snap2"
   ],
   "map": [
    "1fr 1.5fr 1fr",
    "\"safe safe man\" \"start snap box\"",
    {
     "safe": "3 safety rules",
     "man": "The manual",
     "start": "Your switch: what starts it",
     "snap": "Base grid and circuit",
     "box": "Box, bag or door"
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
  "Kit for each team of 2: Snap Circuits SC-300 or a bigger set. A smaller set works for 1 or 2 ways to warn. Check that no part is missing.",
  "Batteries: AA, as the manual says. Never rechargeable with a broken cover, never old and new together. Take them out after class.",
  "Never use the wall plug with Snap Circuits. Never join the battery holder’s 2 ends with only blue wires.",
  "The fan blade can fly off. Nobody leans over the motor. Safety glasses if a team uses it.",
  "The alarm IC has its own wires: start from an alarm project in the manual, then change it.",
  "Also have: a box, foil, tape, paper clips and string. This course has no code, so it is good for a first course. Try the steps before class."
 ],
 "nx": [
  [
   "safe",
   "Learn the 3 rules",
   "They keep you and the parts safe.",
   [
    "Only the battery holder gives power. Never a wall plug.",
    "Never join plus and minus with only blue wires.",
    "Something is warm or smells? Open the circuit. Tell your host."
   ]
  ],
  [
   "snap",
   "Make a light",
   "Your first full circle.",
   [
    "Build a circle: battery holder, slide switch, lamp, blue wires.",
    "A partner checks it. Then put in the batteries.",
    "Turn on the switch. Take out 1 wire. What happens?"
   ]
  ],
  [
   "snap",
   "Side by side",
   "2 parts, 2 ways.",
   [
    "Add a second part after the lamp, on the same way. Is the lamp weaker?",
    "Now put it side by side with the lamp. What changes?",
    "Draw both. Write “one after the other” and “side by side”."
   ]
  ],
  [
   "man",
   "Make a sound",
   "Start with the manual.",
   [
    "Find an alarm project in the manual. Build it just like the picture.",
    "Turn it on. Which part makes the sound?",
    "Change 1 part. Write what changes."
   ]
  ],
  [
   "start",
   "Invent your switch",
   "The best alarm is a surprise.",
   [
    "Cover 2 pieces of cardboard with foil. When they touch, the circuit closes.",
    "Or use the photoresistor: open the box, light comes in.",
    "Use it in place of the press switch. Test it 5 times."
   ]
  ],
  [
   "snap",
   "Warn in {n} ways",
   "Eyes, ears, or air.",
   [
    "Put your light, sound or fan side by side, so each one is strong.",
    "You use the fan? Put on glasses. Never put your face over it.",
    "Start the alarm. Do all {n} ways work?"
   ]
  ],
  [
   "box",
   "Build it into a real thing",
   "A box, a bag or a door.",
   [
    "Turn it off. Put the circuit in your box. Tape the wires down.",
    "Close the box. Is it quiet? Open it. Is it loud?",
    "Ask 3 friends to steal the thing inside. Write how many get caught."
   ]
  ],
  [
   [
    "tabs",
    "page"
   ],
   "Draw the plan",
   "So another person can build it.",
   [
    "Open <b>Nexus Studio</b>. Tap <b>Design</b>.",
    "Draw each part and wire. Mark plus and minus.",
    "Save it. Take the batteries out of the kit."
   ],
   0,
   1
  ]
 ],
 "n": [
  1,
  2,
  3
 ],
 "pro": [
  "It warns in {n} ways, and each one is strong.",
  "You invented the switch.",
  "It catches 5 of 5 thieves.",
  "It makes no false alarm in 10 minutes.",
  "It has a secret way to turn it off.",
  "Another team builds it from your drawing in 10 minutes."
 ],
 "up": [
  [
   "start",
   "Add a secret switch",
   "Only you can stop it.",
   [
    "Hide a slide switch in a place that nobody sees.",
    "Put it on the same way as the battery.",
    "Ask a friend to find it in 1 minute."
   ]
  ],
  [
   "snap",
   "Use 2 switches",
   "AND or OR?",
   [
    "One after the other: both must close. This is AND.",
    "Side by side: one is enough. This is OR.",
    "Which one is better for a door and a window? Build it."
   ]
  ]
 ],
 "upq": [
  [
   "An alarm for 2 doors. Each door must start it. You need…",
   [
    "OR: switches side by side",
    "AND: one after the other",
    "No switch"
   ]
  ]
 ],
 "vid": "design",
 "apps": [
  "snaphelp",
  "circuits"
 ],
 "test": "Put a cookie in the box. Can they take it without the alarm?",
 "crit": [
  "My alarm starts each time, and only when it should.",
  "My drawing shows the full circle with plus and minus."
 ],
 "must": {
  "build": "1 alarm in a real box, bag or door, with a switch that you made. It warns in {n} ways.",
  "files": [
   [
    "video",
    "Video: quiet, then somebody opens it, then you turn it off"
   ],
   [
    "image",
    "Circuit drawing with plus and minus"
   ],
   [
    "sheet",
    "Thief test: 5 tries, caught or not"
   ]
  ],
  "pass": [
   "It starts by itself when somebody opens or takes the thing.",
   "It warns in {n} ways.",
   "It works in 4 of 5 tries (Pro: 5 of 5).",
   "It is not a copy of a project in the manual. You can say what you changed."
  ],
  "not": "The circuit is on the table, not in a box, a bag or a door."
 },
 "safe": [
  "Only the battery holder gives power. Never a wall plug.",
  "Never join plus and minus with only blue wires.",
  "Something is warm or smells? Open the circuit. Tell your host.",
  "A partner checks it. Then put in the batteries.",
  "You use the fan? Put on glasses. Never put your face over it.",
  "Turn it off. Put the circuit in your box. Tape the wires down.",
  "Save it. Take the batteries out of the kit."
 ],
 "kit": [
  "hand",
  [
   "puzzle",
   "Snap Circuits SC-300 or bigger",
   "Lamp, LED, speaker, alarm IC, photoresistor and switches.",
   "A smaller set is OK for 1 or 2 ways to warn. Ask your host. Share a school kit with a team, and take turns."
  ],
  [
   "battery",
   "AA batteries",
   "Look in the manual: how many?",
   "Ask your host. Never use a wall plug."
  ],
  [
   "box",
   "A box, a bag or a door",
   "The alarm protects it.",
   "Use a shoe box."
  ],
  [
   "square",
   "Foil and string",
   "For the switch that you invent.",
   "Use 2 paper clips that touch."
  ]
 ]
};
