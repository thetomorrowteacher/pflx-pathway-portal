/* Made by scripts/modules/build.mjs. Edit scripts/modules/courses instead. */
window.COURSE={
 "pw": "Game Designer",
 "id": "gd-gimkit",
 "kit": [
  "team"
 ],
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
 "own": [
  {
   "n": "Gimkit Creative",
   "btn": "Open Gimkit",
   "url": "https://www.gimkit.com/",
   "need": "It runs in your browser. Sign in with your class account. No account? Ask your host.",
   "tut": [
    "gim",
    "gim2"
   ],
   "map": [
    "2.2fr 1fr",
    "\"world add\" \"world set\"",
    {
     "world": "Your map",
     "add": "Add",
     "set": "Settings"
    }
   ]
  }
 ],
 "setup": [
  "Each student who builds needs a Gimkit account. Check the age rules and your school’s rules first.",
  "A free teacher account can host only a few players in Creative at one time. Check your plan before the test day. You can also test in small groups.",
  "Students do not need to publish. Publishing puts a map on the open web, and it costs GimBucks. Play it live in class."
 ],
 "nx": [
  [
   "",
   "Write your questions",
   "Questions come first.",
   [
    "Open <b>Gimkit</b>. Sign in.",
    "Make a new <b>Kit</b>. A kit is a set of questions.",
    "Write {n} or more questions. Keep them short. Check every answer."
   ]
  ],
  [
   "",
   "Make your map",
   "A map is your game world.",
   [
    "Open <b>Gimkit Creative</b>.",
    "Make a new map. Write a name. Pick a top-down style.",
    "Move around. Zoom in and out."
   ]
  ],
  [
   [
    "add",
    "world"
   ],
   "Build the place",
   "A path with a start and an end.",
   [
    "Open <b>Add</b>. Pick <b>Terrain</b>. Paint the floor.",
    "Paint walls around it. Make a path, not a big empty room.",
    "Add <b>Props</b> that fit your topic."
   ]
  ],
  [
   [
    "add",
    "world"
   ],
   "Add the start",
   "Devices make the game work.",
   [
    "Open <b>Add</b>. Pick <b>Devices</b>. Find <b>Spawn Pad</b>.",
    "Put it at the start of your path.",
    "Start the game. Do you begin in the right place?"
   ]
  ],
  [
   [
    "add",
    "set"
   ],
   "Ask the questions",
   "Players answer here.",
   [
    "Add a <b>Questioner</b>. Put it on the path.",
    "Tap it. In its settings, pick your kit.",
    "Start the game. Answer 1 question."
   ]
  ],
  [
   [
    "add",
    "world"
   ],
   "Open the way",
   "Right answers must matter.",
   [
    "Add a <b>Barrier</b>. Close the path with it.",
    "Add a <b>Wire</b> from the Questioner to the Barrier.",
    "Pick: when a question is answered <b>correctly</b>, <b>deactivate</b> the barrier. Test it."
   ]
  ],
  [
   [
    "add",
    "set"
   ],
   "Give a reward",
   "Learning feels good.",
   [
    "Add an <b>Item Granter</b>. Pick an item and how many.",
    "Wire it: question answered <b>correctly</b>, <b>grant item</b>.",
    "Give a wrong answer. Do you get nothing? Good."
   ]
  ],
  [
   [
    "add",
    "world"
   ],
   "Make an end",
   "Players must know when they win.",
   [
    "Add an <b>End Game</b> device at the end of the path.",
    "Add a <b>Button</b>. Wire it to End Game.",
    "Play from start to end. Can you finish?"
   ]
  ],
  [
   "",
   "Keep proof of your game",
   "You need it at the end.",
   [
    "Your map is saved in your Gimkit account. Close it. Open it again. Is it there?",
    "Record your screen while you play. 1 minute is enough.",
    "Put the video in your Google Drive. Do not publish the map. Ask your host first."
   ]
  ]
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
  "A start and an end that work every time.",
  "Wires or channels that you can explain.",
  "Players know more after they play. Show it with a before and after quiz."
 ],
 "up": [
  [
   [
    "add",
    "set"
   ],
   "Use a channel",
   "A wire with no line.",
   [
    "Open the Questioner settings. Find the part about <b>channels</b>.",
    "On a correct answer, send on a channel. Name it door1.",
    "In the Barrier, <b>deactivate when receiving on</b> door1. Delete the wire. Test it."
   ]
  ],
  [
   [
    "add",
    "set"
   ],
   "Use a key",
   "Players must plan.",
   [
    "Give a key with the <b>Item Granter</b>.",
    "Add a <b>Vending Machine</b>. It takes the key as the price.",
    "Wire it to a new Barrier. Now a bought key opens the way."
   ]
  ],
  [
   "world",
   "Play as a class",
   "Real players find real problems.",
   [
    "Ask your host to start your game live.",
    "Watch. Do not help. Where do players stop?",
    "Fix 2 things. Play again."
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
  ],
  [
   "In Gimkit Creative, a wire…",
   [
    "Lets one device start another",
    "Paints the floor",
    "Is a question"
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
