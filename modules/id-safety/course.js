/* Made by scripts/modules/build.mjs. Edit scripts/modules/courses instead. */
window.COURSE={
 "pw": "Industrial Designer",
 "id": "id-safety",
 "look": {
  "bg": "lk-makers",
  "logo": [
   "lk-logo-makers",
   "Maker’s Space"
  ],
  "v": {
   "frame": "#3ff0ff",
   "fr": "63,240,255",
   "line": "rgba(63,240,255,.38)",
   "mag": "#ff7df3",
   "lb": "255,125,243",
   "rec": "#4deaff",
   "sup": "#4deaff",
   "bt": "77,234,255",
   "supSoft": "rgba(77,234,255,.14)",
   "recInk": "#0b0820",
   "h": "#8d0f9c",
   "hs": "#ffd9fb",
   "soft": "rgba(26,20,66,.82)",
   "soft2": "rgba(63,240,255,.22)",
   "bg": "#0b0820",
   "nv": "11,8,32",
   "mute": "#c3c4e6"
  }
 },
 "t": "Makerspace License",
 "lead": "Learn the zones. Learn the tools. Show that we can trust you.",
 "ic": "shield-check",
 "badge": "Problem Solver",
 "tab": "design",
 "save": "design",
 "noun": "safety tour",
 "film": 1,
 "make": "You make a safety tour video. You show {n} tools and 3 zones.",
 "eg": "A 2 minute tour that helps a new student feel safe on day 1.",
 "parts": {
  "n": "6 words that keep you safe",
  "i": [
   [
    "circle-check",
    "Green zone",
    "Ideas, sharing and safe materials. No training needed",
    "What will you do there?",
    [
     "Draw",
     "Plan with a team",
     "Show my work"
    ]
   ],
   [
    "triangle-alert",
    "Yellow zone",
    "Tools with an orange dot. You need training first",
    "Which tool do you want to learn?",
    [
     "3D printer",
     "Soldering iron",
     "Sewing machine"
    ]
   ],
   [
    "octagon-x",
    "Red zone",
    "Hand and power tools. Only with a teacher",
    "Who must be with you?",
    [
     "My teacher",
     "A trained adult",
     "I never go alone"
    ]
   ],
   [
    "glasses",
    "PPE",
    "Things you wear to protect your body",
    "What do you forget most?",
    [
     "Glasses",
     "Closed shoes",
     "Tied hair"
    ]
   ],
   [
    "recycle",
    "Consumable",
    "A thing you use up, like tape or wood",
    "How will you waste less?",
    [
     "Measure first",
     "Use old pieces",
     "Share"
    ]
   ],
   [
    "megaphone",
    "Report",
    "Tell an adult fast: a cut, a spill, a broken tool",
    "Who do you tell first?",
    [
     "My host",
     "Another teacher",
     "The nurse, with an adult"
    ]
   ]
  ]
 },
 "sk": [
  "Draw a map of your makerspace from above.",
  "Color the green, yellow and red zones.",
  "Mark the exits, the sink, the first aid box and the fire extinguisher."
 ],
 "order": [
  "A safe work day",
  [
   [
    "clipboard-list",
    "Plan the whole job"
   ],
   [
    "glasses",
    "Put on your PPE"
   ],
   [
    "shield-check",
    "Ask an adult to check"
   ],
   [
    "hammer",
    "Use the right tool"
   ],
   [
    "trash-2",
    "Clean your place"
   ],
   [
    "megaphone",
    "Report what is broken"
   ]
  ]
 ],
 "spot": [
  [
   "A friend runs with scissors.",
   [
    "Say stop, in a kind way. Tell an adult",
    "Run with them",
    "Film it"
   ]
  ],
  [
   "The hot glue gun is on. Nobody is there.",
   [
    "Turn it off and tell an adult",
    "Leave it",
    "Hide it"
   ]
  ],
  [
   "You see water near a plug.",
   [
    "Stay away. Tell an adult now",
    "Dry it with your hand",
    "Step over it"
   ]
  ],
  [
   "A tool has an orange dot. You had no training.",
   [
    "Ask for training first",
    "Use it fast",
    "Ask a friend to do it"
   ]
  ]
 ],
 "quiz": [
  [
   "You cut your finger a little. You…",
   [
    "Tell an adult now",
    "Hide it",
    "Finish your work first"
   ]
  ],
  [
   "A wrench is…",
   [
    "Not a hammer",
    "A good hammer",
    "A toy"
   ]
  ],
  [
   "Who can open the red zone?",
   [
    "A teacher or a trained adult",
    "The oldest student",
    "Anyone with glasses"
   ]
  ],
  [
   "When do you walk away from a tool that is on?",
   [
    "Never",
    "When it is quiet",
    "When you are hungry"
   ]
  ]
 ],
 "own": [
  {
   "place": 1,
   "n": "the Makerspace",
   "need": "Your host must be in the room. Look first. Touch nothing until you have training.",
   "tut": [
    "mksafe"
   ],
   "map": [
    "1fr 1fr 1fr",
    "\"rule rule ppe\" \"green yellow red\" \"clean clean clean\"",
    {
     "rule": "Exits, first aid, rules",
     "ppe": "Glasses and gloves",
     "green": "Green: ideas and sharing",
     "yellow": "Yellow: training first",
     "red": "Red: only with a teacher",
     "clean": "Clean-up: sink, waste, shelves"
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
  "This course follows your “Intro to Makerspace” slides: green, yellow and red zones, and the Make Safe rules.",
  "Mark your zones with green, yellow and red tape. Put an orange dot on each tool that needs training.",
  "Pick the tools that students may show. Starter: 3. Novice: 5. Pro: 8. They show power tools when they are off and not plugged in.",
  "Show each tool yourself before this course. This course does not replace training on a real tool.",
  "No faces of other students in the video without your OK."
 ],
 "nx": [
  [
   "rule",
   "Walk the zones",
   "Look first. Touch nothing.",
   [
    "Walk with your host. Find the green, yellow and red zones.",
    "Find the exits, the sink, the first aid box and the fire extinguisher.",
    "Ask: who do I tell when something goes wrong?"
   ]
  ],
  [
   "ppe",
   "Dress for the job",
   "Your eyes do not grow back.",
   [
    "Tie back long hair. Take off loose things. Tie your shoes.",
    "Put on safety glasses. Close them well.",
    "Ask an adult to check you. Wait for “yes”."
   ]
  ],
  [
   "green",
   "Learn {n} tools",
   "Know the name, the job and the danger.",
   [
    "Pick {n} tools with your host.",
    "For each tool write: its name, its job, its danger.",
    "Write its zone: green, yellow or red."
   ]
  ],
  [
   [
    "tabs",
    "page"
   ],
   "Make a zone map",
   "A new student must understand it in 10 seconds.",
   [
    "Open <b>Nexus Studio</b>. Tap <b>Design</b>. Draw the room from above.",
    "Color the 3 zones. Add the exits and the first aid box.",
    "Tap <b>Export</b>. Print it and put it on the wall."
   ],
   0,
   1
  ],
  [
   "clean",
   "Practice the clean-up",
   "Leave it better than you found it.",
   [
    "Put 1 unfinished project on the right shelf. It touches no other project.",
    "Put each tool back in its place. Sort the waste.",
    "Time it. Can your team do it in 3 minutes?"
   ]
  ],
  [
   "red",
   "Film your tour",
   "Talk like a guide.",
   [
    "Ask your host before you film. Power tools are off and not plugged in.",
    "Show the 3 zones and your {n} tools. Say the danger of each one.",
    "Show what to do after a small cut or a spill."
   ]
  ]
 ],
 "n": [
  3,
  5,
  8
 ],
 "pro": [
  "{n} tools, each with its name, job, danger and zone.",
  "You show 2 tools that people often use the wrong way.",
  "A plan for 3 problems: a cut, a spill and a fire alarm.",
  "Your map works for a person who can’t read English.",
  "A new student passes your 5 question test after your tour.",
  "You are calm and kind when you correct someone."
 ],
 "up": [
  [
   "green",
   "Make a safety sign",
   "One picture. Three words.",
   [
    "Pick the tool with the biggest danger.",
    "Draw 1 clear picture. Write 3 words or less.",
    "Ask 2 people what it means. Are they right?"
   ]
  ],
  [
   "rule",
   "Find 3 risks",
   "Look with fresh eyes.",
   [
    "Walk through the room slowly. Find 3 things that can hurt someone.",
    "Write how likely it is, and how bad it is: 1 to 5.",
    "Fix the worst one with your host."
   ]
  ],
  [
   "red",
   "Teach a new maker",
   "You know it when you can teach it.",
   [
    "Take 1 new student on your tour.",
    "Ask them 5 questions at the end.",
    "Fix the part that they did not understand."
   ]
  ]
 ],
 "upq": [
  [
   "The best safety sign has…",
   [
    "One clear picture and few words",
    "Many long rules",
    "Only a number"
   ]
  ]
 ],
 "vid": "design",
 "apps": [
  "toolhelp"
 ],
 "test": "Give them your tour. Then ask: where do you go when you cut your finger?",
 "crit": [
  "I can name each zone and say who may work there.",
  "I can show the danger of each tool and how to stay safe."
 ],
 "must": {
  "build": "1 safety tour video with 3 zones and {n} tools, and 1 zone map.",
  "files": [
   [
    "video",
    "Safety tour video, 1 to 3 minutes"
   ],
   [
    "image",
    "Zone map in 3 colors"
   ],
   [
    "doc",
    "Tool list: name, job, danger and zone"
   ]
  ],
  "pass": [
   "All 3 zones are in the video, with the right rule for each.",
   "You show {n} tools and say the danger of each one.",
   "You show what to do after a cut or a spill.",
   "Your host asks you 3 safety questions. You get all 3 right."
  ],
  "not": "You only took the quiz, or the video shows no tools."
 },
 "safe": [
  "Ask: who do I tell when something goes wrong?",
  "Tie back long hair. Take off loose things. Tie your shoes.",
  "Put on safety glasses. Close them well.",
  "Ask an adult to check you. Wait for “yes”.",
  "Ask your host before you film. Power tools are off and not plugged in.",
  "Show what to do after a small cut or a spill."
 ],
 "kit": [
  "phones",
  [
   "glasses",
   "Safety glasses",
   "They protect your eyes the whole time.",
   "Stop here. Do not start without them. Ask your host for a pair."
  ],
  [
   "map",
   "A real makerspace or workshop",
   "You learn its zones and tools.",
   "Use your art room, science room or kitchen. Every one has dangers and rules."
  ],
  [
   "user-check",
   "An adult in the room",
   "Your host shows the yellow and red tools.",
   "Wait for your host. Do the plan and the drawing first."
  ]
 ]
};
