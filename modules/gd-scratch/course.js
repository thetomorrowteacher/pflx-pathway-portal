/* Made by scripts/modules/build.mjs. Edit scripts/modules/courses instead. */
window.COURSE={
 "pw": "Game Designer",
 "id": "gd-scratch",
 "t": "Scratch",
 "lead": "Code a game with blocks. First in Nexus Studio, then in Scratch.",
 "ic": "blocks",
 "badge": "Digital Tool Master",
 "tab": "3d",
 "save": "world",
 "noun": "block game",
 "make": "You code a game with {n} or more block scripts.",
 "eg": "Catch the falling trash before it lands in the river.",
 "parts": {
  "n": "6 block coding ideas",
  "i": [
   [
    "zap",
    "Event",
    "It starts the code",
    "What starts your game?",
    [
     "The green flag",
     "A key press",
     "A click"
    ]
   ],
   [
    "repeat",
    "Loop",
    "Do it again and again",
    "What repeats?",
    [
     "The enemy moves",
     "The clock counts",
     "Trash falls"
    ]
   ],
   [
    "git-branch",
    "If",
    "Do it only when it is true",
    "What does your game check?",
    [
     "If you touch the enemy",
     "If time is 0",
     "If you have 10 points"
    ]
   ],
   [
    "hash",
    "Variable",
    "A box that keeps a number or a word",
    "What will you count?",
    [
     "Score",
     "Lives",
     "Time"
    ]
   ],
   [
    "move",
    "Motion",
    "Blocks that move things",
    "What moves?",
    [
     "The hero",
     "The enemy",
     "The clouds"
    ]
   ],
   [
    "radio",
    "Message",
    "One part tells another part to act",
    "Who sends a message?",
    [
     "The door",
     "The boss",
     "The timer"
    ]
   ]
  ]
 },
 "sk": [
  "Draw the game screen.",
  "Write what each thing does.",
  "Circle the one that needs a loop."
 ],
 "order": [
  "When you touch a coin",
  [
   [
    "zap",
    "The game starts"
   ],
   [
    "gamepad-2",
    "The player moves"
   ],
   [
    "circle-help",
    "Is the player touching the coin?"
   ],
   [
    "hash",
    "Add 1 to the score"
   ],
   [
    "eye-off",
    "Hide the coin"
   ]
  ]
 ],
 "spot": [
  [
   "The enemy moves one time, then stops.",
   [
    "Put it in a loop",
    "Add a sound",
    "Make it red"
   ]
  ],
  [
   "The score goes up when you touch nothing.",
   [
    "Check the “if” block",
    "Add more score",
    "Remove the coin"
   ]
  ],
  [
   "The score is still 40 when you start again.",
   [
    "Set the score to 0 at the start",
    "Hide the score",
    "Start at 100"
   ]
  ],
  [
   "Two things must start at the same time.",
   [
    "Use the same event",
    "Use two games",
    "Wait"
   ]
  ]
 ],
 "quiz": [
  [
   "A loop…",
   [
    "Repeats code",
    "Stops the game",
    "Is a color"
   ]
  ],
  [
   "A variable can keep…",
   [
    "The score",
    "A person",
    "The screen"
   ]
  ],
  [
   "“If” checks…",
   [
    "If something is true",
    "The time of day only",
    "Your name"
   ]
  ],
  [
   "An event…",
   [
    "Starts the code",
    "Ends the code",
    "Fixes the code"
   ]
  ]
 ],
 "nx": [
  "new3d",
  [
   "world",
   "Set your stage",
   "A hero, a thing to catch, a floor.",
   [
    "Tap <b>Player</b>. Put it on the floor.",
    "Open <b>Assets</b>. Tap <b>Game</b>. Add an <b>Energy Coin</b>.",
    "Name your parts, so your code is easy to read."
   ]
  ],
  "blocks",
  [
   "blocks",
   "Add a loop and an if",
   "Now it can think.",
   [
    "Open <b>Control</b>. Drag out a repeat block.",
    "Add an if block from <b>Control</b>.",
    "Tap <b>Run</b>. Does it work?"
   ]
  ],
  [
   "blocks",
   "Keep the score",
   "Players like to count.",
   [
    "Open <b>Game</b>.",
    "Find a block for score. Add it to your coin.",
    "Write {n} or more scripts in all."
   ]
  ],
  "js",
  "fix"
 ],
 "n": [
  3,
  6,
  10
 ],
 "pro": [
  "{n} or more scripts.",
  "A loop, an if and a variable.",
  "A start, a way to win and a way to lose.",
  "The score goes back to 0 when you play again.",
  "One object has its own blocks."
 ],
 "up": [
  "objb",
  "spawn",
  "gmap"
 ],
 "bridge": [
  "Scratch",
  [
   [
    "box",
    "Object",
    "Sprite",
    "A thing in your game that can have code."
   ],
   [
    "play",
    "Run",
    "Green flag",
    "It starts the game."
   ],
   [
    "mountain",
    "Scene",
    "Backdrop",
    "The picture behind the game."
   ],
   [
    "copy",
    "Spawner",
    "Clone",
    "A copy made while you play."
   ],
   [
    "radio",
    "Message",
    "Broadcast",
    "One part tells another part to act."
   ],
   [
    "hash",
    "Variable",
    "Variable",
    "It keeps the score or the time. Same name!"
   ]
  ]
 ],
 "upq": [
  [
   "In Scratch, a sprite is…",
   [
    "A thing that can have code",
    "A cold drink",
    "The green flag"
   ]
  ],
  [
   "A spawner…",
   [
    "Makes copies",
    "Ends the game",
    "Draws the sky"
   ]
  ]
 ],
 "vid": "game",
 "apps": [
  "scratch",
  "makecode"
 ],
 "test": "Let them play. Do not explain it. Then ask: what is the goal?",
 "crit": [
  "My code uses events, loops and if.",
  "My game has a score and a way to win or lose."
 ]
};
