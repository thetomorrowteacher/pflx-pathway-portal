/* Made by scripts/modules/build.mjs. Edit scripts/modules/courses instead. */
window.COURSE={
 "pw": "Game Designer",
 "id": "gd-clues",
 "t": "Mystery Game: Clue Trail",
 "lead": "Hide a secret. Write clues. Let players find it.",
 "ic": "search",
 "badge": "Critical Thinker",
 "tab": "pre",
 "save": "trail",
 "noun": "clue trail",
 "make": "You design a mystery game with {n} or more clues.",
 "eg": "A scientist is gone. Her notes tell you where the clean water is.",
 "parts": {
  "n": "6 parts of a mystery",
  "i": [
   [
    "circle-help",
    "Mystery",
    "The big thing nobody knows",
    "What is the mystery?",
    [
     "Who took the map?",
     "Where is the scientist?",
     "Why are the lights off?"
    ]
   ],
   [
    "user",
    "People",
    "Who is in the story",
    "Who knows something?",
    [
     "A cook",
     "A robot",
     "An old sailor"
    ]
   ],
   [
    "map-pin",
    "Place",
    "Where the clue is",
    "Where do players look?",
    [
     "The library",
     "The lighthouse",
     "The garden"
    ]
   ],
   [
    "lock",
    "Code",
    "A hidden message",
    "How is it hidden?",
    [
     "Letters move",
     "Words are backwards",
     "Numbers are letters"
    ]
   ],
   [
    "lightbulb",
    "Hint",
    "A little help",
    "What is a small hint?",
    [
     "Look up",
     "Count the windows",
     "Read it again"
    ]
   ],
   [
    "gift",
    "Answer",
    "The secret at the end",
    "What is the secret?",
    [
     "The water was under the school",
     "The robot did it to help",
     "The map is a song"
    ]
   ]
  ]
 },
 "sk": [
  "Draw your 2 main people.",
  "Draw the place where it starts.",
  "Draw the last clue and the secret."
 ],
 "order": [
  "Plan a mystery",
  [
   [
    "gift",
    "Choose the answer first"
   ],
   [
    "user",
    "Choose who knows it"
   ],
   [
    "puzzle",
    "Write the clues"
   ],
   [
    "lightbulb",
    "Write the hints"
   ],
   [
    "users",
    "Test it with a friend"
   ]
  ]
 ],
 "spot": [
  [
   "Nobody can solve clue 2.",
   [
    "Add a small hint, then a bigger one",
    "Take away all hints",
    "Say nothing"
   ]
  ],
  [
   "A player writes “keyboard”. You wanted “a keyboard”.",
   [
    "Accept both answers",
    "Say it is wrong",
    "Stop the game"
   ]
  ],
  [
   "All the clues are ciphers.",
   [
    "Mix ciphers, riddles and places",
    "Add more ciphers",
    "Use longer ciphers"
   ]
  ],
  [
   "The end has nothing to do with the clues.",
   [
    "Each clue must help you find the end",
    "Add a new person at the end",
    "Make it longer"
   ]
  ]
 ],
 "quiz": [
  [
   "A cipher is…",
   [
    "A message in code",
    "A kind of map",
    "A boss"
   ]
  ],
  [
   "What do you choose first?",
   [
    "The answer",
    "The last hint",
    "The color"
   ]
  ],
  [
   "A good hint…",
   [
    "Helps, but does not tell",
    "Tells the answer",
    "Is a joke"
   ]
  ],
  [
   "A fair clue…",
   [
    "Can be solved with what players know",
    "Has no answer",
    "Is only for you"
   ]
  ]
 ],
 "nx": [
  [
   "chars",
   "Build a small world first",
   "Your clues come from your world.",
   [
    "Tap <b>Pre-Production</b>. Tap <b>Characters and world</b>.",
    "Tap <b>New character</b>. Write a name and what they want.",
    "Tap <b>New place</b>. Add 2 places and 2 characters."
   ]
  ],
  [
   "trail",
   "Start your clue trail",
   "Nexus Studio makes the first clues. You change them.",
   [
    "Tap <b>Clue trail</b>. Tap <b>Start a trail from my world</b>.",
    "Write a <b>Trail name</b> and an <b>Opening message</b>.",
    "Read each clue. Change the words. Make them yours."
   ]
  ],
  [
   "trail",
   "Write a secret code",
   "A cipher hides a message.",
   [
    "Tap <b>+ Cipher</b>. Write your <b>Secret message</b>.",
    "Open <b>Code</b>. Try 3 kinds.",
    "Write a hint that helps, but does not tell."
   ]
  ],
  [
   "trail",
   "Write your riddles",
   "The answer must be fair.",
   [
    "Tap <b>+ Riddle</b>. Write the question.",
    "Write all the answers you accept. Put a comma between them.",
    "Write 2 or 3 hints. Start with a small one. Make {n} clues in all."
   ]
  ],
  [
   "trailp",
   "Play your trail",
   "Play it like a new player.",
   [
    "Tap <b>Play it</b>. Solve every clue.",
    "Was a clue too hard? Change the hint.",
    "Tap <b>Save playable trail</b>. Now you have a file to share."
   ]
  ]
 ],
 "n": [
  4,
  7,
  10
 ],
 "pro": [
  "{n} or more clues. Use all 4 kinds.",
  "2 hints or more on every clue.",
  "Each clue gives a piece of the answer.",
  "A page or a 3D room that goes with the story.",
  "3 people solved it. You wrote how long it took."
 ],
 "up": [
  "wshift",
  "lanes",
  "scene3d"
 ],
 "upq": [
  [
   "Story lanes show…",
   [
    "Who is where, and when",
    "How loud it is",
    "The price"
   ]
  ]
 ],
 "vid": "script",
 "apps": [
  "slides",
  "sites"
 ],
 "test": "Give them the trail. Use a timer. Write where they stop.",
 "crit": [
  "My clues are fair and they lead to one answer.",
  "My hints help players who are stuck."
 ]
};
