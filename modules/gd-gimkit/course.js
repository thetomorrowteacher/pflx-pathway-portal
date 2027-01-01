/* Made by scripts/modules/build.mjs. Edit scripts/modules/courses instead. */
window.COURSE={
 "pw": "Game Designer",
 "id": "gd-gimkit",
 "t": "Gimkit Creative",
 "lead": "Turn learning into a game that a whole class can play.",
 "ic": "graduation-cap",
 "badge": "Master Collaborator",
 "tab": "3d",
 "save": "world",
 "noun": "learning game",
 "make": "You make a learning game with {n} or more questions.",
 "eg": "Answer questions about the sea to open the gates and save the whale.",
 "parts": {
  "n": "5 parts of a learning game",
  "i": [
   [
    "target",
    "Learning goal",
    "What players know at the end",
    "What will players learn?",
    [
     "5 facts about water",
     "How to spot fake news",
     "New words"
    ]
   ],
   [
    "circle-help",
    "Question",
    "A fair, clear question",
    "What is your first question?",
    [
     "How much of the sea is safe?",
     "Is this true?",
     "What is this word?"
    ]
   ],
   [
    "zap",
    "Energy",
    "Right answers let you play",
    "What do right answers give?",
    [
     "Energy",
     "Coins",
     "A key"
    ]
   ],
   [
    "users",
    "Teams",
    "Play with or against others",
    "How do they play?",
    [
     "Two teams",
     "All together",
     "Alone"
    ]
   ],
   [
    "map",
    "Map",
    "The place where they play",
    "Where do they play?",
    [
     "The sea floor",
     "A space ship",
     "A forest"
    ]
   ]
  ]
 },
 "sk": [
  "Write 5 questions with short answers.",
  "Draw the map from above.",
  "Mark where each question is."
 ],
 "order": [
  "How it works",
  [
   [
    "circle-help",
    "See a question"
   ],
   [
    "check",
    "Answer it"
   ],
   [
    "zap",
    "Get energy"
   ],
   [
    "footprints",
    "Move on the map"
   ],
   [
    "trophy",
    "Your team wins"
   ]
  ]
 ],
 "spot": [
  [
   "Players win and never read a question.",
   [
    "Make answers open the way",
    "Remove the questions",
    "Add more music"
   ]
  ],
  [
   "A question has two right answers.",
   [
    "Fix the question",
    "Leave it",
    "Give no points"
   ]
  ],
  [
   "The question has 60 words.",
   [
    "Make it short",
    "Add a picture and 20 more words",
    "Read it fast"
   ]
  ],
  [
   "One player is new to English.",
   [
    "Use simple words and pictures",
    "Use harder words",
    "Tell them to wait"
   ]
  ]
 ],
 "quiz": [
  [
   "A learning goal says…",
   [
    "What players will know",
    "How long it takes",
    "Who made it"
   ]
  ],
  [
   "A good question is…",
   [
    "Short and clear",
    "A trick",
    "Very long"
   ]
  ],
  [
   "Right answers should…",
   [
    "Help you in the game",
    "Do nothing",
    "Stop the game"
   ]
  ],
  [
   "How do you know it works?",
   [
    "Players know more after the game",
    "It is loud",
    "It is long"
   ]
  ]
 ],
 "nx": [
  "new3d",
  [
   "world",
   "Build the map",
   "A path with gates.",
   [
    "Open <b>Assets</b>. Tap <b>Structure</b>.",
    "Use <b>Wall</b> to make a path.",
    "Tap <b>Player</b>. Put it at the start."
   ]
  ],
  [
   "world",
   "Add Question Gates",
   "Answer to go on.",
   [
    "Open <b>Assets</b>. Tap <b>Structure</b>. Tap <b>Question Gate</b>.",
    "Write your question and answers.",
    "Add {n} or more gates."
   ]
  ],
  [
   "world",
   "Give rewards",
   "Learning feels good.",
   [
    "Put an <b>Energy Coin</b> behind each gate.",
    "Add a <b>Goal Flag</b> at the end.",
    "Tap <b>Run</b>. Test each question."
   ]
  ],
  "mood3d",
  "arcade"
 ],
 "n": [
  4,
  8,
  12
 ],
 "pro": [
  "{n} or more clear questions about one goal.",
  "Wrong answers teach something.",
  "A map that fits the topic.",
  "A title screen that tells the goal.",
  "Players know more after they play. Show it with a before and after quiz."
 ],
 "up": [
  "gmap",
  "together"
 ],
 "bridge": [
  "Gimkit Creative",
  [
   [
    "circle-help",
    "Question Gate",
    "Questioner",
    "It asks the player a question."
   ],
   [
    "coins",
    "Energy Coin",
    "Item",
    "A thing that players can hold."
   ],
   [
    "door-open",
    "Door / switch",
    "Barrier and Button",
    "Press it to open the way."
   ],
   [
    "git-branch",
    "Wires on the Game Map",
    "Wires",
    "They connect one part to another part."
   ],
   [
    "map-pin",
    "Player start",
    "Spawn Pad",
    "The place where players start."
   ]
  ]
 ],
 "upq": [
  [
   "You test a game with friends. You want to see…",
   [
    "What they learn and where they stop",
    "Only who wins",
    "The time of day"
   ]
  ]
 ],
 "vid": "game",
 "apps": [
  "gimkit",
  "scratch"
 ],
 "test": "Ask 3 questions first. Let them play. Ask the same 3 again.",
 "crit": [
  "My questions are clear and teach one goal.",
  "Right answers matter in the game."
 ]
};
