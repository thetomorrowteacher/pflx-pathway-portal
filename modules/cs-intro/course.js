/* Made by scripts/modules/build.mjs. Edit scripts/modules/courses instead. */
window.COURSE={
 "pw": "CS/AI Specialist",
 "id": "cs-intro",
 "t": "Intro to CS/AI",
 "lead": "See how machines learn. Build a small helper with your own rules.",
 "ic": "brain-circuit",
 "badge": "Critical Thinker",
 "tab": "3d",
 "save": "world",
 "noun": "helper bot",
 "make": "You build a helper bot with {n} or more rules.",
 "eg": "A robot that tells people if the water is safe to drink.",
 "parts": {
  "n": "6 words of AI",
  "i": [
   [
    "database",
    "Data",
    "Facts that the machine learns from",
    "What does your bot need to know?",
    [
     "Water levels",
     "Kinds of trash",
     "Bus times"
    ]
   ],
   [
    "graduation-cap",
    "Training",
    "It sees many examples and finds a pattern",
    "What examples does it need?",
    [
     "Photos",
     "Words",
     "Sounds"
    ]
   ],
   [
    "shapes",
    "Pattern",
    "Something that comes again and again",
    "What pattern will it find?",
    [
     "Dirty water is brown",
     "Rain comes at night",
     "People ask the same thing"
    ]
   ],
   [
    "target",
    "Prediction",
    "A smart guess",
    "What does it guess?",
    [
     "Safe or not safe",
     "Which bin",
     "How long to wait"
    ]
   ],
   [
    "scale",
    "Bias",
    "It is unfair because the data is unfair",
    "Who could be left out?",
    [
     "Young kids",
     "People with another language",
     "People who can’t see"
    ]
   ],
   [
    "user-check",
    "Human check",
    "A person checks the answer",
    "Who checks it?",
    [
     "A teacher",
     "A doctor",
     "The user"
    ]
   ]
  ]
 },
 "sk": [
  "Draw your bot.",
  "Write: IF this, THEN that.",
  "Write what it does when it is not sure."
 ],
 "order": [
  "How a machine learns",
  [
   [
    "database",
    "Collect examples"
   ],
   [
    "tag",
    "Give each one a label"
   ],
   [
    "graduation-cap",
    "Train it"
   ],
   [
    "target",
    "It makes a guess"
   ],
   [
    "user-check",
    "A person checks it"
   ]
  ]
 ],
 "spot": [
  [
   "The bot only saw photos of white cats. It says a black cat is not a cat.",
   [
    "That is bias. Add more kinds of photos",
    "The bot is right",
    "Take the cats away"
   ]
  ],
  [
   "AI gives you a fact. You are not sure.",
   [
    "Check it in another place",
    "Share it now",
    "Trust it"
   ]
  ],
  [
   "An app wants your home address to answer a question.",
   [
    "Do not give it",
    "Give it",
    "Give a friend’s address"
   ]
  ],
  [
   "The bot does not know the answer.",
   [
    "It should say “I am not sure”",
    "It should make something up",
    "It should stop forever"
   ]
  ]
 ],
 "quiz": [
  [
   "AI learns from…",
   [
    "Data",
    "Dreams",
    "Luck"
   ]
  ],
  [
   "A prediction is…",
   [
    "A guess from patterns",
    "Always true",
    "A command"
   ]
  ],
  [
   "Bias in data makes AI…",
   [
    "Unfair",
    "Faster",
    "Cheaper"
   ]
  ],
  [
   "Who should check important answers?",
   [
    "A person",
    "The same AI",
    "Nobody"
   ]
  ]
 ],
 "nx": [
  "new3d",
  [
   "world",
   "Build your bot",
   "Give it a friendly face.",
   [
    "Open <b>Assets</b>. Tap <b>Characters</b>. Add <b>Robot Buddy</b>. Or build your own.",
    "Tap <b>Sign</b>. Write what it can do.",
    "Build the place where it works."
   ]
  ],
  [
   "blocks",
   "Write your rules",
   "A rule is IF and THEN.",
   [
    "Tap your bot. Open <b>Code</b>. Tap <b>Blocks</b>.",
    "Use a click block from <b>Events</b>.",
    "Use an if block from <b>Control</b>. Write {n} or more rules."
   ]
  ],
  [
   "blocks",
   "Let it ask",
   "A good helper asks first.",
   [
    "Open <b>Questions</b>.",
    "Add a question for the user.",
    "Make a new answer for each choice."
   ]
  ],
  [
   "blocks",
   "What if it does not know?",
   "Honest bots say so.",
   [
    "Add one more answer: I am not sure.",
    "Tell the user who can help.",
    "Tap <b>Run</b>. Test each choice."
   ]
  ],
  "fix"
 ],
 "n": [
  2,
  4,
  7
 ],
 "pro": [
  "{n} or more rules.",
  "It asks questions and gives different answers.",
  "It says “I am not sure” when it does not know.",
  "A sign that explains the data and one possible bias.",
  "A character that reacts to the player."
 ],
 "up": [
  "objb",
  "chase"
 ],
 "upq": [
  [
   "A computer character reacts. It uses…",
   [
    "Rules",
    "Feelings",
    "Magic"
   ]
  ]
 ],
 "vid": "ai1",
 "apps": [
  "codeorg",
  "python"
 ],
 "test": "Let them ask your bot 3 things. Did it help?",
 "crit": [
  "My bot has clear rules that work.",
  "I can explain data, bias and why a person must check."
 ]
};
