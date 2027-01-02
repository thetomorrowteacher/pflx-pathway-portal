/* Made by scripts/modules/build.mjs. Edit scripts/modules/courses instead. */
window.COURSE={
 "pw": "3D Modeler",
 "id": "3d-set",
 "t": "Virtual Film Set",
 "lead": "Build a set. Add light. Film it like a movie.",
 "ic": "clapperboard",
 "badge": "Self Directed Player",
 "tab": "3d",
 "save": "video",
 "noun": "film scene",
 "make": "You build a 3D film set and film {n} or more shots.",
 "eg": "A dark harbor at night. 1 lamp. Then a boat comes with clean water.",
 "parts": {
  "n": "6 parts of a film set",
  "i": [
   [
    "map-pin",
    "Place",
    "Where the scene is",
    "Where are we?",
    [
     "A kitchen",
     "A space station",
     "A forest"
    ]
   ],
   [
    "sun",
    "Key light",
    "The main light",
    "Where is the main light?",
    [
     "A window",
     "A lamp",
     "The Moon"
    ]
   ],
   [
    "moon",
    "Mood",
    "How the light feels",
    "What is the mood?",
    [
     "Warm",
     "Cold",
     "Scary"
    ]
   ],
   [
    "video",
    "Shot",
    "What the camera sees",
    "What is your first shot?",
    [
     "The whole place",
     "A hand",
     "A door"
    ]
   ],
   [
    "move",
    "Camera move",
    "How the camera goes",
    "How does it move?",
    [
     "It goes in",
     "It goes up",
     "It stays still"
    ]
   ],
   [
    "circle-help",
    "Question",
    "Why we keep looking",
    "What do we want to know?",
    [
     "Who is there?",
     "What is in the box?",
     "Is it safe?"
    ]
   ]
  ]
 },
 "sk": [
  "Draw the set from above.",
  "Mark the camera and the light.",
  "Draw 3 shots: far, middle, near."
 ],
 "order": [
  "Film a scene",
  [
   [
    "pencil",
    "Plan the shots"
   ],
   [
    "box",
    "Build what the camera sees"
   ],
   [
    "sun",
    "Add light"
   ],
   [
    "video",
    "Film each shot"
   ],
   [
    "scissors",
    "Put them in order"
   ]
  ]
 ],
 "spot": [
  [
   "All the lights are bright. It should be scary.",
   [
    "Use 1 light and dark places",
    "Add more light",
    "Paint it yellow"
   ]
  ],
  [
   "You built 4 rooms. The camera sees 1.",
   [
    "Build only what we see",
    "Build 4 more",
    "Turn off the camera"
   ]
  ],
  [
   "The camera moves very fast.",
   [
    "Give it more seconds",
    "Give it fewer seconds",
    "Shake it"
   ]
  ],
  [
   "Every shot is from far away.",
   [
    "Add a near shot",
    "Move more far away",
    "Use 1 shot only"
   ]
  ]
 ],
 "quiz": [
  [
   "The key light is…",
   [
    "The main light",
    "A small key",
    "The end of the film"
   ]
  ],
  [
   "A near shot shows…",
   [
    "A small, important thing",
    "The whole city",
    "Nothing"
   ]
  ],
  [
   "A film set is built for…",
   [
    "The camera",
    "The sun",
    "The rain"
   ]
  ],
  [
   "Cold blue light feels…",
   [
    "Like night or danger",
    "Like summer",
    "Like a party"
   ]
  ]
 ],
 "nx": [
  "scene3d",
  [
   "world",
   "Build only what the camera sees",
   "Film sets have no back.",
   [
    "Look at your plan. What does the camera see?",
    "Build the front. Leave the back empty.",
    "Add 3 near, 3 middle and 3 far things."
   ]
  ],
  "light3d",
  [
   "camshot",
   "Make a camera shot",
   "The camera moves for you.",
   [
    "Tap <b>Shots</b>. Turn the world to a good view. Tap <b>Add this view</b>.",
    "Turn to a new view. Tap <b>Add this view</b> again. Write how many seconds.",
    "Tap <b>Play shot</b>."
   ]
  ],
  [
   "camshot",
   "Make {n} shots",
   "Far, middle, near.",
   [
    "Tap <b>New shot</b> for each one.",
    "Shot 1 shows the place. Shot 2 shows the person. Shot 3 shows a small thing.",
    "Move the camera slowly."
   ]
  ],
  [
   "camshot",
   "Film it",
   "Your shot becomes a video.",
   [
    "Tick <b>Run the world while filming</b>, so things move.",
    "Tap <b>Film to Video</b>. Do it for each shot.",
    "Tap <b>Video</b>. Put the clips in order."
   ]
  ]
 ],
 "n": [
  3,
  5,
  8
 ],
 "pro": [
  "{n} or more shots: far, middle and near.",
  "1 main light and a clear mood.",
  "2 slow camera moves.",
  "Something moves in the scene.",
  "Sound and a title."
 ],
 "up": [
  [
   "camshot",
   "Send it to the storyboard",
   "Show your plan to your team.",
   [
    "Tap <b>Shots</b>. Tap <b>Frames to Storyboard</b>.",
    "Tap <b>Pre-Production</b>. Tap <b>Storyboard</b>.",
    "Write 1 sentence under each picture."
   ]
  ],
  "vsfx",
  "vlook"
 ],
 "upq": [
  [
   "Frames to Storyboard helps you…",
   [
    "Show your plan to your team",
    "Print money",
    "Make it louder"
   ]
  ]
 ],
 "vid": "cuts",
 "apps": [
  "unreal",
  "blender"
 ],
 "test": "Stop after shot 1. Ask: What do you want to know?",
 "crit": [
  "My light and my set show a clear mood.",
  "My shots go together and tell a story."
 ]
};
