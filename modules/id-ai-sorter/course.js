/* Made by scripts/modules/build.mjs. Edit scripts/modules/courses instead. */
window.COURSE={
 "pw": "Industrial Designer",
 "id": "id-ai-sorter",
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
 "t": "AI Recycling Sorter",
 "lead": "Train an AI to sort trash. Then build the station that uses it.",
 "ic": "recycle",
 "badge": "Critical Thinker",
 "tab": "3d",
 "save": "world",
 "noun": "sorting station",
 "film": 1,
 "make": "You train an AI to know {n} kinds of trash. You build a sorting station.",
 "eg": "A lunch room bin that says: “Bottle! Blue box, please.”",
 "parts": {
  "n": "6 words for training an AI",
  "i": [
   [
    "folder",
    "Class",
    "A group that the AI learns",
    "What is your first group?",
    [
     "Plastic",
     "Paper",
     "Metal"
    ]
   ],
   [
    "image",
    "Sample",
    "One picture that you give the AI",
    "How many for each group?",
    [
     "30",
     "50",
     "100"
    ]
   ],
   [
    "graduation-cap",
    "Training",
    "The AI looks for patterns in your pictures",
    "What may fool it?",
    [
     "The table",
     "My hand",
     "The light"
    ]
   ],
   [
    "target",
    "Accuracy",
    "How often the AI is right",
    "What is good enough?",
    [
     "7 of 10",
     "8 of 10",
     "9 of 10"
    ]
   ],
   [
    "scale",
    "Bias",
    "It is unfair, because some pictures are missing",
    "What did you forget?",
    [
     "Dirty bottles",
     "Small things",
     "Other colors"
    ]
   ],
   [
    "user-check",
    "Human check",
    "A person looks when the AI is not sure",
    "Who checks?",
    [
     "The student",
     "The cleaner",
     "The teacher"
    ]
   ]
  ]
 },
 "sk": [
  "Draw your station from the front. Where is the camera?",
  "Draw a box and a sign for each group.",
  "Draw what people see when the AI is not sure."
 ],
 "order": [
  "Train a fair AI",
  [
   [
    "folder",
    "Make the groups"
   ],
   [
    "camera",
    "Take many pictures"
   ],
   [
    "graduation-cap",
    "Train it"
   ],
   [
    "target",
    "Test it with new things"
   ],
   [
    "search",
    "Find the mistakes"
   ],
   [
    "refresh-cw",
    "Add better pictures"
   ]
  ]
 ],
 "spot": [
  [
   "All your bottles are on a blue table. The AI says every blue thing is a bottle.",
   [
    "Take pictures on many tables",
    "Buy a blue box",
    "Paint the bottles"
   ]
  ],
  [
   "You test with the same bottle that you used to train.",
   [
    "Test with a new bottle",
    "Say it is perfect",
    "Take 1 picture"
   ]
  ],
  [
   "Plastic has 200 pictures. Paper has 10.",
   [
    "Give each group the same number",
    "Delete paper",
    "Add more plastic"
   ]
  ],
  [
   "The AI is 51% sure.",
   [
    "Show “Please check” and ask a person",
    "Trust it",
    "Turn up the sound"
   ]
  ]
 ],
 "quiz": [
  [
   "You test the AI with…",
   [
    "New things that it never saw",
    "The same pictures",
    "Nothing"
   ]
  ],
  [
   "Your AI is bad at dirty bottles. You…",
   [
    "Add pictures of dirty bottles",
    "Wash the camera",
    "Hide them"
   ]
  ],
  [
   "8 right answers out of 10 is…",
   [
    "80%",
    "8%",
    "18%"
   ]
  ],
  [
   "Why keep people out of the pictures?",
   [
    "It is private, and it fools the AI",
    "They are too tall",
    "The camera breaks"
   ]
  ]
 ],
 "own": [
  {
   "n": "Teachable Machine",
   "btn": "Open Teachable Machine",
   "url": "https://teachablemachine.withgoogle.com/",
   "need": "It is free. It runs in your browser. You need a camera. You do not need an account.",
   "tut": [
    "tm",
    "tm2"
   ],
   "map": [
    "1.5fr 1fr 1.2fr",
    "\"cls train prev\"",
    {
     "cls": "Classes and pictures",
     "train": "Training",
     "prev": "Preview and Export"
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
  "Collect clean trash: bottles, cans, paper and boxes. No glass and no sharp edges. Wash your hands after.",
  "Check your school rules about cameras. Film things, not people. Students do not need an account.",
  "Teachable Machine trains on the computer. The pictures go online only if you upload the model. So students save a file, not a link.",
  "Ask what your school really recycles. Use the same groups.",
  "No robot is needed. Want one? A VEX or LEGO robot can open the lids."
 ],
 "nx": [
  [
   "",
   "Open Teachable Machine",
   "You train your AI here.",
   [
    "Open <b>Teachable Machine</b>. Tap <b>Get Started</b>.",
    "Pick <b>Image Project</b>. Pick the <b>Standard image model</b>.",
    "Put your trash in {n} groups on the table."
   ]
  ],
  [
   "cls",
   "Make your groups",
   "One class for each group.",
   [
    "Write a name for each class. Make {n} classes.",
    "Add one more class: <b>Nothing</b>. It shows an empty table.",
    "Keep faces out of the camera."
   ]
  ],
  [
   "cls",
   "Take your pictures",
   "Many sides. Many places.",
   [
    "Tap <b>Webcam</b>. Hold the button to take pictures. Turn the thing around.",
    "Take 50 or more for each class. Use 3 or more different things.",
    "Change the light and the table. Then take more."
   ]
  ],
  [
   "train",
   "Train it",
   "Keep this tab open.",
   [
    "Tap <b>Train Model</b>. Wait.",
    "Show it a thing that it knows. Look at the <b>Preview</b>.",
    "Now show it a new thing."
   ]
  ],
  [
   "prev",
   "Test it with 10 new things",
   "Be a scientist.",
   [
    "Show 10 things that it never saw. Write: right or wrong.",
    "How many out of 10? That is your accuracy.",
    "Look at the mistakes. What is the same in them?"
   ]
  ],
  [
   "build",
   "Build your station",
   "Now people can use it.",
   [
    "Use boxes. Make a clear sign with a color and a picture for each group.",
    "Put the camera above an empty white table.",
    "Make a box for “Not sure”. A person checks it."
   ],
   0,
   1
  ],
  [
   "prev",
   "Save your AI",
   "Keep it safe. You need it at the end.",
   [
    "Open the menu. Save your project file.",
    "Put the file in your Google Drive.",
    "Take a screenshot of your best test."
   ]
  ]
 ],
 "n": [
  2,
  3,
  5
 ],
 "pro": [
  "It knows {n} groups, and “Nothing”.",
  "It gets 8 of 10 or more with new things.",
  "A table with your first score and your last score.",
  "A plan for when it is not sure.",
  "It works in 2 different rooms.",
  "You can name one unfair mistake and how you fixed it."
 ],
 "up": [
  [
   "cls",
   "Fool your own AI",
   "Find the weak place.",
   [
    "Show it a strange thing: a toy, a shoe, a green bottle.",
    "Write 3 mistakes. Add pictures to fix them.",
    "Train again. Is the score better?"
   ]
  ],
  [
   [
    "tabs",
    "page"
   ],
   "Show your score in a chart",
   "A chart is fast to read.",
   [
    "Open <b>Nexus Studio</b>. Tap <b>Design</b>. Tap <b>Chart</b>.",
    "Add your first score and your last score.",
    "Write a clear title. Put it on your station."
   ],
   0,
   2
  ],
  [
   "test",
   "Count for one day",
   "Does it help the planet?",
   [
    "Put your station in the lunch room for one day. Ask your host first.",
    "Count the things in each box.",
    "Which box is fullest? What should your school buy less of?"
   ],
   0,
   1
  ]
 ],
 "upq": [
  [
   "The best way to help the planet is often…",
   [
    "Use less",
    "Buy more bins",
    "Train a bigger AI"
   ]
  ]
 ],
 "vid": "ai1",
 "apps": [
  "teach",
  "microbit",
  "scratch"
 ],
 "test": "Give them 5 pieces of trash. Say nothing. Count the right boxes.",
 "crit": [
  "My AI sorts new things well, and I can show the score.",
  "My station is clear, and a person checks when the AI is not sure."
 ],
 "must": {
  "build": "1 trained AI that knows {n} groups, and 1 real sorting station.",
  "files": [
   [
    "file",
    "Teachable Machine file"
   ],
   [
    "sheet",
    "Test table: 10 new things, right or wrong, before and after a fix"
   ],
   [
    "video",
    "Video of a person using the station"
   ]
  ],
  "pass": [
   "It gets 7 of 10 new things right (Pro: 8 of 10).",
   "The test uses things that were not in the training pictures.",
   "There is a place for “not sure”, and a person checks it.",
   "No faces are in the pictures."
  ],
  "not": "There is an AI but no station, or no test table."
 },
 "safe": [
  "Keep faces out of the camera."
 ],
 "kit": [
  "camera",
  "hand",
  [
   "recycle",
   "Clean trash",
   "About 10 things for each group: bottles, cans, paper. No glass, no sharp edges.",
   "Ask at home or in the school kitchen. Wash your hands after."
  ],
  [
   "box",
   "2 to 5 boxes",
   "1 for each group of trash.",
   "Use paper bags."
  ],
  [
   "bot",
   "A robot for the lid",
   "It can open the right box by itself.",
   "A person opens the lid. Your station is still complete.",
   1
  ]
 ]
};
