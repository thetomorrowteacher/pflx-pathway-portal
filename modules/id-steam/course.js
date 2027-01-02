/* Made by scripts/modules/build.mjs. Edit scripts/modules/courses instead. */
window.COURSE={
 "pw": "Industrial Designer",
 "id": "id-steam",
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
 "t": "STEAM Factory: Touch and Tell",
 "lead": "Science, Technology, Engineering, Art and Math in one product. Touch it. It answers.",
 "ic": "factory",
 "badge": "Critical Thinker",
 "tab": "3d",
 "save": "world",
 "noun": "STEAM product",
 "film": 1,
 "make": "You build a product that answers when you touch it in {n} places.",
 "eg": "A map of Bangkok. Touch the river and you hear a boat.",
 "parts": {
  "n": "The 5 letters, and 1 more",
  "i": [
   [
    "flask-conical",
    "Science",
    "You test which materials carry electricity",
    "Which material surprises you?",
    [
     "A banana",
     "Pencil lead",
     "A coin"
    ]
   ],
   [
    "cpu",
    "Technology",
    "You code it, and you print 1 part in 3D",
    "What will you print?",
    [
     "A button",
     "A frame",
     "A small figure"
    ]
   ],
   [
    "wrench",
    "Engineering",
    "You build the circuit and a strong base",
    "What is your base?",
    [
     "Cardboard",
     "Wood",
     "Plastic"
    ]
   ],
   [
    "palette",
    "Art",
    "You make people want to touch it",
    "What is the style?",
    [
     "Bright and fun",
     "Calm and soft",
     "Dark and cool"
    ]
   ],
   [
    "ruler",
    "Math",
    "You measure, count and compare",
    "What will you measure?",
    [
     "The size in mm",
     "The time in seconds",
     "The score of a test"
    ]
   ],
   [
    "user",
    "Client",
    "The person who needs it",
    "Where will they use it?",
    [
     "At school",
     "In a museum",
     "At home"
    ]
   ]
  ]
 },
 "sk": [
  "Draw your product. Mark each place to touch.",
  "Next to each place, write what it says or plays.",
  "Write S, T, E, A and M on the drawing. Show where each one is."
 ],
 "order": [
  "Build a product that talks",
  [
   [
    "user",
    "Ask your client"
   ],
   [
    "flask-conical",
    "Test the materials"
   ],
   [
    "code",
    "Code the sounds"
   ],
   [
    "wrench",
    "Build the base and the wires"
   ],
   [
    "palette",
    "Make it beautiful"
   ],
   [
    "clipboard-check",
    "Test it and measure"
   ]
  ]
 ],
 "spot": [
  [
   "You touch the button. Nothing happens.",
   [
    "Check that you hold the Earth wire",
    "Push harder",
    "Add paint"
   ]
  ],
  [
   "Two sounds play at the same time.",
   [
    "Move the 2 metal parts away from each other",
    "Turn up the sound",
    "Use fewer colors"
   ]
  ],
  [
   "A plastic button does not work.",
   [
    "Cover it with foil",
    "Make it bigger",
    "Paint it blue"
   ]
  ],
  [
   "People don’t know where to touch.",
   [
    "Add a hand picture at each place",
    "Tell each person",
    "Hide the wires"
   ]
  ]
 ],
 "quiz": [
  [
   "A Makey Makey works when…",
   [
    "Your body closes the circuit",
    "You shout",
    "It is wet"
   ]
  ],
  [
   "Which one carries electricity?",
   [
    "Foil",
    "Dry wood",
    "Plastic"
   ]
  ],
  [
   "Your project has art but no numbers. Which letter is missing?",
   [
    "M",
    "A",
    "S"
   ]
  ],
  [
   "Makey Makey tells the computer that…",
   [
    "A key was pressed",
    "The battery is empty",
    "You are sad"
   ]
  ]
 ],
 "own": [
  {
   "place": 1,
   "n": "the Maker Table",
   "need": "You need cardboard, tape, glue and scissors. Ask your host.",
   "tut": [
    "auto",
    "auto2"
   ],
   "map": [
    "1fr 1.4fr 1fr",
    "\"plan cut safe\" \"parts build test\"",
    {
     "plan": "Your sketch",
     "cut": "Cutting mat",
     "safe": "Safety",
     "parts": "Parts",
     "build": "Build",
     "test": "Test"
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
   "n": "Scratch",
   "btn": "Open Scratch",
   "url": "https://scratch.mit.edu/projects/editor/",
   "need": "It is free. It runs in your browser. You can start with no account.",
   "tut": [
    "scratch",
    "scratch2"
   ],
   "map": [
    "1fr 1.5fr 1.2fr",
    "\"tabs tabs go\" \"blocks code stage\" \"blocks code list\"",
    {
     "tabs": "File · Code · Costumes · Sounds",
     "go": "Green flag and Stop",
     "blocks": "Blocks",
     "code": "Your code",
     "stage": "Stage",
     "list": "Sprites and Backdrops"
    }
   ]
  }
 ],
 "setup": [
  "This course follows your “STEAM Factory” slides: one product that uses all 5 letters, a 3D printed part and a pitch video.",
  "For each team: 1 Makey Makey with its wires, 1 computer, foil, cardboard, paper clips and tape.",
  "No Makey Makey? Use a micro:bit, LEGO, VEX or Snap Circuits. The steps for the wires and the code will be different.",
  "Use the Makey Makey only with the USB port of a computer. Never connect it to a wall plug or to another power supply.",
  "Starter: give students a printed part or 20 minutes in Tinkercad. Novice and Pro design their own.",
  "Sound files: students record their own voice or sounds. They do not copy music."
 ],
 "nx": [
  [
   "safe",
   "Test the materials",
   "Science starts with a test.",
   [
    "Plug the Makey Makey only into the computer. Never into a wall plug.",
    "Hold the <b>Earth</b> wire. Touch 8 things with the <b>Space</b> wire. Which ones light up?",
    "Write a table: yes or no. Keep water away from the computer."
   ]
  ],
  [
   [
    "code",
    "tabs"
   ],
   "Make it talk",
   "Each touch is a key.",
   [
    "Open <b>Scratch</b>. Tap <b>Sounds</b>. Record {n} sounds.",
    "Tap <b>Code</b>. Add a <b>when key pressed</b> block for each one.",
    "Put a <b>play sound</b> block under it. Press the keys to test."
   ],
   0,
   2
  ],
  [
   "parts",
   "Wire 1 button",
   "One that works is better than five that don’t.",
   [
    "Cover a piece of cardboard with foil. Clip the <b>Space</b> wire to it.",
    "Hold the metal end of the <b>Earth</b> wire.",
    "Touch the foil. Does it play? Now you have 1 button."
   ]
  ],
  [
   [
    "tabs",
    "look"
   ],
   "Design a 3D part",
   "It must do a job.",
   [
    "Open <b>Nexus Studio</b>. Tap <b>3D & Games</b>. Design 1 part: a frame, a button or a figure.",
    "Use real sizes in mm.",
    "Save the file. Ask your host to print it."
   ],
   0,
   1
  ],
  [
   "build",
   "Build the product",
   "Strong base. Hidden wires.",
   [
    "Cut your base. Measure where each button goes. Cut away from your fingers.",
    "Add {n} buttons. No foil touches other foil.",
    "Tape the wires at the back. Pull softly. Does one come off?"
   ]
  ],
  [
   "cut",
   "Make it beautiful",
   "Art makes people stop.",
   [
    "Paint it or cover it. Leave the foil free where people touch.",
    "Add a small hand picture at each place.",
    "Add your 3D part."
   ]
  ],
  [
   "test",
   "Test and count",
   "Math tells the truth.",
   [
    "Touch each place 10 times. Write how many times it works.",
    "Ask 3 people to use it. Do they need help?",
    "Fix the worst one. Test it again. Write the new number."
   ]
  ]
 ],
 "n": [
  2,
  4,
  6
 ],
 "pro": [
  "{n} places, and each one works 9 of 10 times.",
  "All 5 letters do a real job. You can’t take one away.",
  "The 3D part is your own design and has a job.",
  "You changed it after 3 people used it, and the numbers got better.",
  "A person who can’t see can use it.",
  "A 60 second pitch: the problem, the product, the 5 letters."
 ],
 "up": [
  [
   [
    "code",
    "tabs"
   ],
   "Make a secret code",
   "Touch them in the right order.",
   [
    "Open <b>Scratch</b>. Make a variable. Name it <b>step</b>.",
    "Change it by 1 only when the right key comes next.",
    "After the last key, play a big sound."
   ],
   0,
   2
  ],
  [
   "test",
   "Make it work with no wire in your hand",
   "Put Earth in the product.",
   [
    "Put a foil hand next to each button. Connect it to the <b>Earth</b> wire.",
    "Touch both with 1 hand. Does it work?",
    "Now 1 person can use it alone."
   ]
  ],
  [
   [
    "tabs",
    "page"
   ],
   "Show the 5 letters",
   "Explain it in 1 picture.",
   [
    "Open <b>Design</b>. Put a photo of your product in the center.",
    "Draw 5 lines. Write what S, T, E, A and M do.",
    "Print it. Put it next to your product."
   ],
   0,
   1
  ]
 ],
 "upq": [
  [
   "You want to use it with 1 hand. You…",
   [
    "Put Earth next to each button",
    "Hold your breath",
    "Use a longer cable"
   ]
  ]
 ],
 "vid": "design",
 "apps": [
  "makeyhelp",
  "scratch",
  "tinkercad"
 ],
 "test": "Say nothing. Can they find all the places to touch? Ask: what did you learn?",
 "crit": [
  "My product answers each time I touch it.",
  "I can show the job of each letter: S, T, E, A and M."
 ],
 "must": {
  "build": "1 real product that answers to touch in {n} places, with 1 part that you designed in 3D.",
  "files": [
   [
    "video",
    "Pitch video, 30 to 90 seconds: touch every place and explain S, T, E, A and M"
   ],
   [
    "file",
    "Scratch project file"
   ],
   [
    "file",
    "3D file of your part"
   ],
   [
    "sheet",
    "Test table: each place 10 times, before and after a fix"
   ]
  ],
  "pass": [
   "All {n} places work in the video.",
   "Each place works 8 of 10 times (Pro: 9 of 10).",
   "You say the job of each of the 5 letters.",
   "Your 3D part is on the product and does a job."
  ],
  "not": "It works only with the keyboard, or 1 of the 5 letters is missing."
 },
 "safe": [
  "Plug the Makey Makey only into the computer. Never into a wall plug.",
  "Write a table: yes or no. Keep water away from the computer.",
  "Cut your base. Measure where each button goes. Cut away from your fingers."
 ],
 "kit": [
  "hand",
  [
   "cable",
   "Makey Makey with its wires",
   "It turns foil into a button.",
   "Use a micro:bit, LEGO, VEX or Snap Circuits. Ask your host. Share a school kit with a team, and take turns."
  ],
  [
   "square",
   "Foil and paper clips",
   "They carry electricity.",
   "Use coins or pencil lead. Test them first."
  ],
  [
   "printer",
   "3D printer",
   "You design 1 part that has a job. You make an STL file. An adult runs the machine.",
   "Send the STL file to a school or a maker space. Or build the same part by hand in card or wood.",
   0
  ]
 ]
};
