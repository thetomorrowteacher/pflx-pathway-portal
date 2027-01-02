/* Made by scripts/modules/build.mjs. Edit scripts/modules/courses instead. */
window.COURSE={
 "pw": "Industrial Designer",
 "id": "id-ai-move",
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
 "t": "AI Move Coach",
 "lead": "Teach a tiny computer to know how you move. Wear it. Let it help someone.",
 "ic": "activity",
 "badge": "Innovative Creator",
 "tab": "3d",
 "save": "world",
 "noun": "move coach",
 "film": 1,
 "make": "You train a wearable AI. It knows {n} moves.",
 "eg": "A wrist band that counts good stretches for a grandfather.",
 "parts": {
  "n": "6 words for a wearable AI",
  "i": [
   [
    "cpu",
    "micro:bit",
    "A tiny computer that you can wear",
    "Where do you wear it?",
    [
     "On the wrist",
     "On the ankle",
     "On the belt"
    ]
   ],
   [
    "move-3d",
    "Accelerometer",
    "A sensor that feels movement in 3 directions",
    "Which move is biggest?",
    [
     "Up and down",
     "Left and right",
     "Round"
    ]
   ],
   [
    "database",
    "Data sample",
    "One recording of a move",
    "How many for each move?",
    [
     "5",
     "10",
     "20"
    ]
   ],
   [
    "pause",
    "Still",
    "The data for “I do nothing”",
    "When are you still?",
    [
     "I sit",
     "I stand",
     "I read"
    ]
   ],
   [
    "gauge",
    "Certainty",
    "How sure the AI is, in %",
    "How sure must it be?",
    [
     "60%",
     "80%",
     "95%"
    ]
   ],
   [
    "watch",
    "Wearable",
    "Technology on your body",
    "What holds it?",
    [
     "A band",
     "A pocket",
     "A sock"
    ]
   ]
  ]
 },
 "sk": [
  "Draw the person. Mark where the micro:bit is.",
  "Draw each move with arrows.",
  "Draw the band. How does it stay on? Is it soft?"
 ],
 "order": [
  "Teach it to know a move",
  [
   [
    "plug",
    "Connect the micro:bit"
   ],
   [
    "tag",
    "Name your moves"
   ],
   [
    "activity",
    "Record the moves"
   ],
   [
    "graduation-cap",
    "Train the model"
   ],
   [
    "target",
    "Test it"
   ],
   [
    "code",
    "Code what it does"
   ]
  ]
 ],
 "spot": [
  [
   "It thinks that walking is jumping.",
   [
    "Record more samples of both",
    "Walk less",
    "Add a picture"
   ]
  ],
  [
   "It works for you. It does not work for your friend.",
   [
    "Record your friend too",
    "Change your friend",
    "Delete it"
   ]
  ],
  [
   "You sit still. It says “dance”.",
   [
    "Add a “still” action",
    "Sit harder",
    "Turn it off"
   ]
  ],
  [
   "The micro:bit moves around in the band.",
   [
    "Make the band tight, in the same place each time",
    "Record faster",
    "Use tape on the skin"
   ]
  ]
 ],
 "quiz": [
  [
   "An accelerometer feels…",
   [
    "Movement",
    "Color",
    "Smell"
   ]
  ],
  [
   "More samples from more people make the AI…",
   [
    "Fairer",
    "Slower to wear",
    "Louder"
   ]
  ],
  [
   "Why do we add “still”?",
   [
    "So it knows when you do nothing",
    "To save paint",
    "To make it pretty"
   ]
  ],
  [
   "Who should see your movement data?",
   [
    "Only people you say yes to",
    "Everybody",
    "Nobody, not even you"
   ]
  ]
 ],
 "own": [
  {
   "n": "micro:bit CreateAI",
   "btn": "Open CreateAI",
   "url": "https://createai.microbit.org/",
   "need": "It is free. It runs in Chrome or Edge. You need a micro:bit V2, a battery pack and a USB cable. Ask your host.",
   "tut": [
    "createai",
    "createai2"
   ],
   "map": [
    "1fr 2fr",
    "\"acts data\" \"train data\" \"test code\"",
    {
     "acts": "Your actions",
     "data": "Your samples",
     "train": "Train model",
     "test": "Test your model",
     "code": "Edit in MakeCode"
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
  "Each team needs 1 micro:bit V2, a battery pack, a USB cable, and a computer with Chrome or Edge and Bluetooth. A V1 can only record data.",
  "No Bluetooth? CreateAI can also use 2 micro:bits and a radio link.",
  "Clear a safe place to move. Moves must work for every student. A hand move is as good as a jump.",
  "Use soft bands: old socks, elastic or felt. No batteries on bare skin.",
  "Say it clearly: this is a school project. It is not a medical tool."
 ],
 "nx": [
  [
   "",
   "Open CreateAI",
   "You train your AI here.",
   [
    "Open <b>CreateAI</b>. Start a new session.",
    "Tap <b>Connect</b>. Follow the steps on the screen.",
    "Move the micro:bit. Do the lines move?"
   ]
  ],
  [
   "acts",
   "Name your moves",
   "{n} moves, and “still”.",
   [
    "Write a name for your first action.",
    "Tap <b>Add action</b>. Make {n} moves in all.",
    "Add one more: <b>still</b>."
   ]
  ],
  [
   "data",
   "Record your moves",
   "Do it the same way you will wear it.",
   [
    "Put the micro:bit in the band. Tap <b>Record</b>. Do the move.",
    "Record 10 or more samples for each action.",
    "Ask a friend to record 5 more."
   ]
  ],
  [
   "train",
   "Train and test",
   "Is it right?",
   [
    "Tap <b>Train model</b>.",
    "Do each move. Look at the certainty.",
    "One move is bad? Record more of it. Train again."
   ]
  ],
  [
   "code",
   "Code what it does",
   "Now it helps.",
   [
    "Tap <b>Edit in MakeCode</b>.",
    "Find the <b>on ML … start</b> block. Pick your move.",
    "Show an icon, play a sound or count. Do it for each move."
   ]
  ],
  [
   "code",
   "Put it on your micro:bit",
   "Now it works with no computer.",
   [
    "Plug in the micro:bit V2. Tap <b>Download</b>.",
    "Add the battery pack.",
    "Put it in the band. Try every move."
   ]
  ],
  [
   "build",
   "Make the band",
   "Good design is easy to wear.",
   [
    "Use soft cloth. Make a small pocket.",
    "Can they put it on with one hand?",
    "Can you see the lights? Can you press the buttons?"
   ],
   0,
   1
  ],
  [
   [
    "acts",
    "code"
   ],
   "Save your work",
   "Keep it safe. You need it at the end.",
   [
    "Save your CreateAI session. Save your MakeCode file.",
    "Put both files in your Google Drive.",
    "Film the band at work."
   ]
  ]
 ],
 "n": [
  2,
  3,
  5
 ],
 "pro": [
  "It knows {n} moves, and “still”.",
  "It works for 3 different people.",
  "It gives help that your client can see or hear.",
  "It counts something and shows the number.",
  "A soft band that fits big and small wrists.",
  "One sentence that says who can see the data."
 ],
 "up": [
  [
   "code",
   "Count your moves",
   "Numbers help people grow.",
   [
    "Make a variable. Name it <b>count</b>.",
    "Change it by 1 each time a move starts.",
    "Press A to show it. Press B to start again."
   ]
  ],
  [
   "data",
   "Make it fair",
   "One body is not every body.",
   [
    "Record 3 people of different sizes.",
    "Train again. Test it with person number 4.",
    "Write who it works for, and who it does not."
   ]
  ]
 ],
 "upq": [
  [
   "Your AI knows only your moves. This is…",
   [
    "Bias",
    "Magic",
    "A battery problem"
   ]
  ]
 ],
 "vid": "ai1",
 "apps": [
  "microbit",
  "teach",
  "sewhelp"
 ],
 "test": "Let them wear it. Say only the name of one move. Does it know?",
 "crit": [
  "My AI knows each move, for me and for another person.",
  "My band is easy to wear and helps my client."
 ],
 "must": {
  "build": "1 micro:bit in a soft band. It knows {n} moves.",
  "files": [
   [
    "file",
    "CreateAI file"
   ],
   [
    "file",
    "MakeCode file"
   ],
   [
    "video",
    "Video of all {n} moves and the help it gives"
   ],
   [
    "sheet",
    "Test table: each move 5 times"
   ]
  ],
  "pass": [
   "It knows each move in 4 of 5 tries.",
   "It works for 1 other person (Pro: 3 people).",
   "The help is easy to see or hear."
  ],
  "not": "It runs on the computer only, with no band."
 },
 "safe": [
  "Add the battery pack."
 ],
 "kit": [
  "micro",
  [
   "battery",
   "Battery pack with 2 AAA batteries",
   "Now you can wear it.",
   "Ask your host. Share one with a team."
  ],
  [
   "cable",
   "USB data cable",
   "It sends your code. Some cables only charge.",
   "Try another cable. Ask your host for one that sends data."
  ],
  [
   "shirt",
   "Soft cloth or an old sock",
   "It holds the micro:bit on the body.",
   "Use an elastic band and felt."
  ]
 ]
};
