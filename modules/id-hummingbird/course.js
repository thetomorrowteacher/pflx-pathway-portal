/* Made by scripts/modules/build.mjs. Edit scripts/modules/courses instead. */
window.COURSE={
 "pw": "Industrial Designer",
 "id": "id-hummingbird",
 "look": {
  "bg": "lk-toys",
  "logo": [
   "lk-logo-makers",
   "Maker’s Space"
  ],
  "v": {
   "frame": "#ffd24a",
   "fr": "255,210,74",
   "line": "rgba(255,210,74,.38)",
   "mag": "#ff9ccb",
   "lb": "255,156,203",
   "rec": "#6fe6cd",
   "sup": "#6fe6cd",
   "bt": "111,230,205",
   "supSoft": "rgba(111,230,205,.14)",
   "recInk": "#120a1e",
   "h": "#a3247c",
   "hs": "#ffffff",
   "soft": "rgba(44,29,64,.82)",
   "soft2": "rgba(255,210,74,.22)",
   "bg": "#120a1e",
   "nv": "18,10,30",
   "mute": "#d6cbe6"
  }
 },
 "t": "Hummingbird: Robot Creature",
 "lead": "Come near. It wakes up. Build an animal from paper and code.",
 "ic": "bird",
 "badge": "Innovative Creator",
 "tab": "design",
 "save": "design",
 "noun": "robot creature",
 "film": 1,
 "make": "You build a robot creature. It has {n} things that move or glow.",
 "eg": "A paper owl. Come near, and its eyes glow and its wings open.",
 "parts": {
  "n": "6 parts of a creature",
  "i": [
   [
    "cpu",
    "Hummingbird Bit",
    "The board for lights and motors. A micro:bit is its brain",
    "Where do you hide it?",
    [
     "In the belly",
     "Under the grass",
     "Behind a rock"
    ]
   ],
   [
    "rotate-cw",
    "Position servo",
    "A motor that turns to an angle",
    "What does it move?",
    [
     "A wing",
     "The head",
     "The mouth"
    ]
   ],
   [
    "palette",
    "Tri-color LED",
    "A light that can be any color",
    "Which color when it is afraid?",
    [
     "Red",
     "Blue",
     "Yellow"
    ]
   ],
   [
    "ruler",
    "Distance sensor",
    "It feels that somebody is near",
    "How near?",
    [
     "10 cm",
     "30 cm",
     "50 cm"
    ]
   ],
   [
    "drama",
    "Character",
    "Who it is and how it feels",
    "What is it like?",
    [
     "Shy",
     "Funny",
     "Dangerous"
    ]
   ],
   [
    "leaf",
    "Home",
    "The place where it lives",
    "Where does it live?",
    [
     "In the sea",
     "In the forest",
     "On another planet"
    ]
   ]
  ]
 },
 "sk": [
  "Draw your creature. Mark what moves and what glows.",
  "Draw 2 moods: nobody is near, somebody is near.",
  "Draw the inside: board, servo, wires."
 ],
 "order": [
  "From an idea to a living thing",
  [
   [
    "search",
    "Learn about a real animal"
   ],
   [
    "pencil",
    "Draw it"
   ],
   [
    "plug",
    "Test each part"
   ],
   [
    "code",
    "Code the moods"
   ],
   [
    "box",
    "Build the body"
   ],
   [
    "drama",
    "Show it to people"
   ]
  ]
 ],
 "spot": [
  [
   "The wing is too heavy for the servo.",
   [
    "Use lighter paper",
    "Push it by hand",
    "Use 3 servos"
   ]
  ],
  [
   "It moves all day with nobody near.",
   [
    "Ask the distance sensor first",
    "Take out the battery",
    "Go away"
   ]
  ],
  [
   "The wires pull the head back.",
   [
    "Give them more space and tape them down",
    "Cut them",
    "Take off the head"
   ]
  ],
  [
   "A small child is afraid of it.",
   [
    "Make the moves slower and softer",
    "Make it louder",
    "Laugh"
   ]
  ]
 ],
 "quiz": [
  [
   "A position servo needs to know…",
   [
    "The angle",
    "The color",
    "The name"
   ]
  ],
  [
   "How does it know that you are near?",
   [
    "The distance sensor",
    "The LED",
    "Magic"
   ]
  ],
  [
   "Motors need more power than USB gives. So we use…",
   [
    "The battery pack",
    "A longer cable",
    "More code"
   ]
  ],
  [
   "Real robots copy animals because…",
   [
    "Nature already solved many problems",
    "Animals ask for it",
    "It is easy"
   ]
  ]
 ],
 "own": [
  {
   "n": "MakeCode",
   "btn": "Open MakeCode",
   "url": "https://makecode.microbit.org/#Hummingbird",
   "need": "Kit: Hummingbird Bit with a micro:bit. Parts: battery pack, servo, tri-color LED, distance sensor, card, glue. Software: MakeCode in your browser. It is free.",
   "tut": [
    "hbird",
    "hbird2"
   ],
   "map": [
    ".9fr 1.6fr 1fr",
    "\"top top top\" \"blocks code hb\" \"low low hb\"",
    {
     "top": "Home, Blocks, Python",
     "blocks": "Blocks and Extensions",
     "code": "Your code",
     "low": "Download, name, Save",
     "hb": "Hummingbird: ports and power"
    }
   ]
  },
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
  }
 ],
 "setup": [
  "Kit for each team of 2 or 3: 1 Hummingbird Bit with its micro:bit, battery pack with 4 AA batteries, USB cable, position servos, LEDs, 1 distance sensor and the small screwdriver.",
  "Software: MakeCode with the Hummingbird extension, free in the browser. The simulator can’t show the Hummingbird, so test on the real one.",
  "The servos need the battery pack. USB alone is not enough.",
  "Body: cardboard, paper, old cloth, wire, glue. Pro: a laser cut or 3D printed part, with a trained adult.",
  "Use low heat glue guns, and only with an adult near.",
  "Nobody tried these steps with your kits yet. Run them one time before class."
 ],
 "nx": [
  [
   "",
   "Open MakeCode",
   "You code your creature here.",
   [
    "Open <b>MakeCode</b> with the Hummingbird blocks. Name your project.",
    "No Hummingbird blocks? Tap <b>Extensions</b>. Search for Hummingbird.",
    "Put <b>Start Hummingbird</b> in <b>on start</b>."
   ]
  ],
  [
   "hb",
   "Connect 1 light",
   "Turn it off. Then wire.",
   [
    "Turn off the battery pack before you move a wire.",
    "Put the tri-color LED in port 1. The wire colors match the letters R, G, B.",
    "Your partner checks it. Turn it on."
   ]
  ],
  [
   [
    "blocks",
    "code"
   ],
   "Make it glow",
   "Any color you like.",
   [
    "Add a <b>Tri-Color LED</b> block in <b>forever</b>. Pick port 1. Write 3 numbers from 0 to 100.",
    "Tap <b>Download</b>. Does it glow?",
    "Change the numbers. Find the color for your creature."
   ]
  ],
  [
   "hb",
   "Make it move",
   "The servo turns to an angle.",
   [
    "Turn off the power. Put a position servo in port 1. Match the wire colors.",
    "Add <b>Position Servo</b> 0. Wait 1 second. Add <b>Position Servo</b> 90. Turn on the power.",
    "Never turn the servo with your hand."
   ]
  ],
  [
   [
    "blocks",
    "code"
   ],
   "Let it feel you",
   "Nobody near. Somebody near.",
   [
    "Put the distance sensor in a sensor port. Use the distance block in <b>cm</b>.",
    "Add <b>if then else</b>: is the distance less than 30?",
    "Yes: wake up. No: sleep. Test both moods."
   ]
  ],
  [
   "code",
   "Give it {n} signs of life",
   "Wings, eyes, head, heart.",
   [
    "Add your other lights and servos, one at a time. Test each one.",
    "Each mood needs its own moves and colors.",
    "Slow moves look alive. Add short waits."
   ]
  ],
  [
   [
    "cut",
    "build"
   ],
   "Build the body",
   "Light parts move best.",
   [
    "Turn off the power. Cut the parts from paper or cardboard. Cut away from your fingers.",
    "An adult is near when you use the hot glue.",
    "Keep a door at the back. You must reach the board and the battery."
   ],
   0,
   1
  ],
  [
   "test",
   "Meet people",
   "Is it alive?",
   [
    "Ask 3 people to come near. Say nothing. Watch their faces.",
    "Ask: what does it feel? Is that what you wanted?",
    "Change 1 thing. Save your file in your Google Drive."
   ],
   0,
   1
  ]
 ],
 "n": [
  2,
  3,
  4
 ],
 "pro": [
  "{n} things move or glow, and each one has a reason.",
  "It has 3 moods, not 2.",
  "You studied a real animal and used 2 facts.",
  "It works for 10 minutes with no help.",
  "You can open it and fix it in 1 minute.",
  "It tells a story with no words."
 ],
 "up": [
  [
   "code",
   "Add a third mood",
   "Near, nearer, too near!",
   [
    "Less than 60 cm: it looks at you. Less than 20 cm: it is afraid.",
    "Use <b>else if</b> for the middle one.",
    "Ask a friend to find all 3."
   ]
  ],
  [
   "code",
   "Move softly",
   "Real animals don’t jump from 0 to 90.",
   [
    "Use a loop. Change the angle by 5 each time.",
    "Wait a very short time in the loop.",
    "Show both to a friend. Which one looks alive?"
   ]
  ]
 ],
 "upq": [
  [
   "The wing goes from 0 to 90 in many small steps. It looks…",
   [
    "Alive",
    "Broken",
    "The same"
   ]
  ]
 ],
 "vid": "anim",
 "apps": [
  "hbirdhelp",
  "cardhelp"
 ],
 "test": "Let them walk to it. Ask: what is its name? How does it feel?",
 "crit": [
  "My creature feels people and changes its mood.",
  "People understand its mood with no words."
 ],
 "must": {
  "build": "1 robot creature with a body, 1 distance sensor and {n} things that move or glow.",
  "files": [
   [
    "video",
    "Video of both moods: nobody near, somebody near"
   ],
   [
    "code",
    "MakeCode file"
   ],
   [
    "photo",
    "Photo of the inside"
   ],
   [
    "doc",
    "1 page: the real animal and 2 facts that you used"
   ]
  ],
  "pass": [
   "It changes by itself when a person comes near.",
   "{n} things move or glow. At least 1 is a servo.",
   "It works with the battery pack and no computer.",
   "No wires are in the way. The back opens."
  ],
  "not": "It moves all the time and does not feel people."
 },
 "safe": [
  "Turn off the battery pack before you move a wire.",
  "Your partner checks it. Turn it on.",
  "Never turn the servo with your hand.",
  "Turn off the power. Put a position servo in port 1. Match the wire colors.",
  "Turn off the power. Cut the parts from paper or cardboard. Cut away from your fingers.",
  "An adult is near when you use the hot glue."
 ],
 "kit": [
  "hand",
  [
   "bird",
   "Hummingbird Bit kit",
   "Board, micro:bit, servo, tri-color LED and distance sensor.",
   "Ask your host. Share a school kit with a team, and take turns. No kit? Do “Moving Machines”. Its animals move with a handle."
  ],
  [
   "battery",
   "Battery pack with 4 AA batteries",
   "USB is not strong enough for the servos.",
   "Ask your host. Test the lights with USB while you wait."
  ],
  [
   "cable",
   "USB data cable",
   "It sends your code. Some cables only charge.",
   "Try another cable. Ask your host for one that sends data."
  ],
  [
   "palette",
   "Paper, cloth, feathers, wire",
   "The body of your creature.",
   "Use old boxes and old magazines."
  ],
  [
   "printer",
   "3D printer",
   "It can make a beak, a claw or a joint. You make an STL file. An adult runs the machine.",
   "Fold it from thick paper.",
   1,
   "pro"
  ],
  [
   "zap",
   "Laser cutter",
   "It can cut wings that are all the same. You make an SVG cut file. An adult runs the machine.",
   "Cut 2 layers of card at the same time.",
   1,
   "pro"
  ]
 ]
};
