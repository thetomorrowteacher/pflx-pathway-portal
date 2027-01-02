/* Made by scripts/modules/build.mjs. Edit scripts/modules/courses instead. */
window.COURSE={
 "pw": "3D Modeler",
 "id": "3d-mazes",
 "t": "Amazing World of Mazes",
 "lead": "Draw a maze. Then build it in 3D and let people get lost.",
 "ic": "route",
 "badge": "Critical Thinker",
 "tab": "3d",
 "save": "world",
 "noun": "maze",
 "make": "You build a 3D maze with {n} or more dead ends.",
 "eg": "A dark tunnel maze where small lights show the way to clean water.",
 "parts": {
  "n": "6 parts of a good maze",
  "i": [
   [
    "door-open",
    "Entrance",
    "Where you start",
    "What do we see at the start?",
    [
     "A big gate",
     "A small door",
     "A bridge"
    ]
   ],
   [
    "route",
    "Path",
    "The way that works",
    "Is the path short or long?",
    [
     "Short with many turns",
     "Long and slow",
     "It goes up and down"
    ]
   ],
   [
    "octagon-x",
    "Dead end",
    "A way that stops",
    "What waits in a dead end?",
    [
     "Nothing",
     "A coin",
     "A funny sign"
    ]
   ],
   [
    "landmark",
    "Landmark",
    "Something you remember",
    "What will help people remember?",
    [
     "A tall tree",
     "A red light",
     "A statue"
    ]
   ],
   [
    "zap",
    "Living part",
    "Something that moves or reacts",
    "What moves in your maze?",
    [
     "A door",
     "A robot",
     "A platform"
    ]
   ],
   [
    "flag",
    "Goal",
    "The place to reach",
    "What is at the end?",
    [
     "A flag",
     "A treasure",
     "A new world"
    ]
   ]
  ]
 },
 "sk": [
  "Draw the outside walls.",
  "Draw the right path. Then add dead ends.",
  "Mark the start, the goal and one landmark."
 ],
 "order": [
  "Make a maze",
  [
   [
    "pencil",
    "Draw it on paper"
   ],
   [
    "flag",
    "Set the start and the goal"
   ],
   [
    "brick-wall",
    "Build the walls"
   ],
   [
    "zap",
    "Add a living part"
   ],
   [
    "users",
    "Let people test it"
   ]
  ]
 ],
 "spot": [
  [
   "Everyone finds the goal in 5 seconds.",
   [
    "Add dead ends",
    "Make the walls red",
    "Move the camera"
   ]
  ],
  [
   "Nobody can finish. They walk in circles.",
   [
    "Add landmarks",
    "Add more dead ends",
    "Turn off the lights"
   ]
  ],
  [
   "Players jump over the walls.",
   [
    "Make the walls higher",
    "Take the walls away",
    "Add a sign"
   ]
  ],
  [
   "All of the halls look the same.",
   [
    "Give each area its own color",
    "Make them longer",
    "Add more of the same"
   ]
  ]
 ],
 "quiz": [
  [
   "A dead end is…",
   [
    "A way that stops",
    "The goal",
    "The entrance"
   ]
  ],
  [
   "A landmark helps people…",
   [
    "Know where they are",
    "Go faster",
    "Win coins"
   ]
  ],
  [
   "Draw the maze first because…",
   [
    "Paper is fast to change",
    "Paper is 3D",
    "It is the final work"
   ]
  ],
  [
   "A fair maze is…",
   [
    "Hard, but you can finish it",
    "Impossible",
    "One straight line"
   ]
  ]
 ],
 "nx": [
  "new3d",
  [
   "world",
   "Build the walls",
   "Your drawing is your map.",
   [
    "Open <b>Assets</b>. Tap <b>Structure</b>. Tap <b>Wall</b>.",
    "Use <b>Duplicate</b> to make more.",
    "Follow your drawing. Add {n} or more dead ends."
   ]
  ],
  [
   "world",
   "Set the start and the goal",
   "Now it is a real maze.",
   [
    "Tap <b>Player</b>. Put it at the entrance.",
    "Open <b>Assets</b>. Tap <b>Game</b>. Add a <b>Goal Flag</b>.",
    "Tap <b>Run</b>. Find the way."
   ]
  ],
  "mood3d",
  "move3d",
  "walk3d"
 ],
 "n": [
  3,
  6,
  10
 ],
 "pro": [
  "{n} or more dead ends.",
  "3 areas. Each one has its own look.",
  "2 or more living parts that move or react.",
  "A player can finish it in 1 to 4 minutes.",
  "A door that needs a switch."
 ],
 "up": [
  "door",
  "chase",
  "mlab"
 ],
 "upq": [
  [
   "A door with a switch makes players…",
   [
    "Look for the switch",
    "Stop playing",
    "Close the game"
   ]
  ]
 ],
 "vid": "model",
 "apps": [
  "tinkercad",
  "blender"
 ],
 "test": "Let them walk your maze. Say nothing. Time them.",
 "crit": [
  "My maze has a clear start, dead ends and a goal.",
  "Something in my maze moves or reacts."
 ],
 "deck": {
  "title": "dk-3d-mazes",
  "dept": "dk-3d-dept",
  "deptName": "The Third Dimension",
  "bg": "dk-3d-grid"
 }
};
