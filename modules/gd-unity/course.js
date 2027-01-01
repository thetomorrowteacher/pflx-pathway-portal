/* Made by scripts/modules/build.mjs. Edit scripts/modules/courses instead. */
window.COURSE={
 "pw": "Game Designer",
 "id": "gd-unity",
 "t": "Unity",
 "lead": "Build a small 3D game. Then see how it works in Unity.",
 "ic": "box",
 "badge": "Resilient Learner",
 "tab": "3d",
 "save": "world",
 "noun": "3D game",
 "make": "You build a 3D game where players collect {n} or more things.",
 "eg": "Find 5 seeds in a burned forest and bring the green back.",
 "parts": {
  "n": "6 words of a game engine",
  "i": [
   [
    "box",
    "Game object",
    "Everything in the game is one",
    "What are your main objects?",
    [
     "Player, coins, walls",
     "A robot, doors, keys",
     "A car, a road"
    ]
   ],
   [
    "puzzle",
    "Component",
    "A skill you give to an object",
    "What skill does your object need?",
    [
     "It can move",
     "It is solid",
     "It makes a sound"
    ]
   ],
   [
    "layout-grid",
    "Scene",
    "One level or one screen",
    "How many scenes?",
    [
     "1",
     "2",
     "A menu and a level"
    ]
   ],
   [
    "zap",
    "Trigger",
    "A zone that starts something",
    "What starts when you walk in?",
    [
     "A door opens",
     "An alarm",
     "A new area"
    ]
   ],
   [
    "copy",
    "Prefab",
    "A copy you can use many times",
    "What will you use many times?",
    [
     "Coins",
     "Trees",
     "Enemies"
    ]
   ],
   [
    "code",
    "Script",
    "Code that tells an object what to do",
    "What needs a script?",
    [
     "The door",
     "The score",
     "The enemy"
    ]
   ]
  ]
 },
 "sk": [
  "Draw your level from above.",
  "Mark where the player starts.",
  "Mark each thing to collect."
 ],
 "order": [
  "Make a coin work",
  [
   [
    "box",
    "Add the coin"
   ],
   [
    "zap",
    "Make it a trigger"
   ],
   [
    "circle-help",
    "Did the player touch it?"
   ],
   [
    "hash",
    "Add 1 to the score"
   ],
   [
    "trash-2",
    "Remove the coin"
   ]
  ]
 ],
 "spot": [
  [
   "You need 50 trees that look the same.",
   [
    "Make one prefab. Copy it",
    "Draw 50 trees",
    "Use 1 tree"
   ]
  ],
  [
   "The player walks through the wall.",
   [
    "Make the wall solid",
    "Paint the wall",
    "Add a second wall"
   ]
  ],
  [
   "The door must open when you come near.",
   [
    "Use a trigger",
    "Use a poster",
    "Use a light"
   ]
  ],
  [
   "The game feels empty and too big.",
   [
    "Make the level smaller",
    "Add more floor",
    "Run slower"
   ]
  ]
 ],
 "quiz": [
  [
   "A prefab is…",
   [
    "A copy you can use many times",
    "A bug",
    "The first level"
   ]
  ],
  [
   "A trigger starts something when…",
   [
    "The player goes in",
    "The game is off",
    "You save"
   ]
  ],
  [
   "A component gives an object…",
   [
    "A skill",
    "A name",
    "A price"
   ]
  ],
  [
   "Unity scripts are written in…",
   [
    "C#",
    "English",
    "HTML"
   ]
  ]
 ],
 "nx": [
  "rgame",
  "new3d",
  [
   "world",
   "Build your level",
   "Small and full is better than big and empty.",
   [
    "Open <b>Assets</b>. Add parts from <b>Structure</b> and <b>Nature</b>.",
    "Tap <b>Player</b>. Put it at the start.",
    "Tap <b>Run</b>. Walk around."
   ]
  ],
  [
   "world",
   "Add things to collect",
   "Now there is a goal.",
   [
    "Open <b>Assets</b>. Tap <b>Game</b>. Add a <b>Power Gem</b> or an <b>Energy Coin</b>.",
    "Use <b>Duplicate</b>. Make {n} or more.",
    "Add a <b>Goal Flag</b>."
   ]
  ],
  [
   "world",
   "Add danger",
   "A game needs a little risk.",
   [
    "Open <b>Assets</b>. Tap <b>Game</b>.",
    "Add a <b>Laser Hazard</b> or a <b>Spike Strip</b>.",
    "Add a <b>Checkpoint Ring</b>."
   ]
  ],
  "blocks",
  "js",
  "arcade"
 ],
 "n": [
  5,
  10,
  15
 ],
 "pro": [
  "{n} or more things to collect.",
  "A trigger that opens or starts something.",
  "Danger, checkpoints and a way to win.",
  "You read the JavaScript and change one number.",
  "A prefab with 5 or more copies.",
  "Something falls or rolls with physics.",
  "You also open Unity and finish the first tutorial."
 ],
 "up": [
  "prefab",
  "phys",
  "chase",
  "door"
 ],
 "bridge": [
  "Unity",
  [
   [
    "box",
    "Object",
    "GameObject",
    "Everything in the game is one."
   ],
   [
    "list-tree",
    "Scene list",
    "Hierarchy",
    "A list of all the objects."
   ],
   [
    "sliders-horizontal",
    "Inspector",
    "Inspector",
    "You change the settings here. Same name!"
   ],
   [
    "copy",
    "Prefab",
    "Prefab",
    "Build it once. Use it many times. Same name!"
   ],
   [
    "circle",
    "Physics",
    "Rigidbody",
    "It lets a thing fall and roll."
   ],
   [
    "code",
    "JavaScript",
    "C#",
    "The code language in Unity. Say: C sharp."
   ]
  ]
 ],
 "upq": [
  [
   "You change one coin. Now all coins must change. Use a…",
   [
    "Prefab",
    "Title screen",
    "Sky"
   ]
  ],
  [
   "In Unity, a Rigidbody lets a thing…",
   [
    "Fall and roll",
    "Talk",
    "Change its name"
   ]
  ]
 ],
 "vid": "game",
 "apps": [
  "unity",
  "godot"
 ],
 "test": "Let them play. Do not help. Did they find the goal?",
 "crit": [
  "My game has a goal, danger and things to collect.",
  "I can explain objects, triggers and scripts."
 ]
};
