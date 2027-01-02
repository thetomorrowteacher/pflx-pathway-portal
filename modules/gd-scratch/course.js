/* Made by scripts/modules/build.mjs. Edit scripts/modules/courses instead. */
window.COURSE={
 "pw": "Game Designer",
 "id": "gd-scratch",
 "t": "Scratch",
 "lead": "Code a game with blocks in Scratch.",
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
 "own": [
  {
   "n": "Scratch",
   "btn": "Open Scratch",
   "url": "https://scratch.mit.edu/projects/editor/",
   "need": "It is free. It runs in your browser. You can start with no account.",
   "tut": [
    "scratch",
    "scratch2"
   ],
   "map": [
    "1fr 1.5fr 1.2fr",
    "\"tabs tabs go\" \"blocks code stage\" \"blocks code list\"",
    {
     "tabs": "File · Code · Costumes · Sounds",
     "go": "Green flag and Stop",
     "blocks": "Blocks",
     "code": "Your code",
     "stage": "Stage",
     "list": "Sprites and Backdrops"
    }
   ]
  }
 ],
 "setup": [
  "Scratch runs in the browser on a computer, a Chromebook or a tablet.",
  "No account? Students can save the game to the computer and open it again. A Scratch teacher account lets you make student accounts.",
  "The Share button puts a game on the public Scratch website. Decide first if students may use it."
 ],
 "nx": [
  [
   "",
   "Open Scratch",
   "You make your game here.",
   [
    "Open <b>Scratch</b>.",
    "Tap the name box at the top. Write the name of your game.",
    "Close the help window if you see one."
   ]
  ],
  [
   [
    "list",
    "stage"
   ],
   "Set your stage",
   "A hero and a thing to catch.",
   [
    "Tap <b>Choose a Sprite</b>. Pick your hero. Delete the cat if you don’t need it.",
    "Add 1 more sprite. This is the thing to catch.",
    "Tap <b>Choose a Backdrop</b>. Pick a place."
   ]
  ],
  [
   [
    "blocks",
    "code"
   ],
   "Move the hero",
   "Your first script.",
   [
    "Tap your hero. Open <b>Events</b>. Drag out <b>when right arrow key pressed</b>.",
    "Open <b>Motion</b>. Put <b>change x by 10</b> under it.",
    "Do it again for the left arrow. Use <b>-10</b>. Test both keys."
   ]
  ],
  [
   [
    "blocks",
    "code"
   ],
   "Make it fall",
   "A loop does it again and again.",
   [
    "Tap the thing to catch. Use <b>when green flag clicked</b>, then <b>forever</b>.",
    "Put <b>change y by -5</b> in the loop.",
    "Add <b>if</b>. When <b>y position</b> is less than -150, set y to 160 and set x to <b>pick random -200 to 200</b>."
   ]
  ],
  [
   [
    "blocks",
    "code"
   ],
   "Keep the score",
   "Players like to count.",
   [
    "Open <b>Variables</b>. Tap <b>Make a Variable</b>. Name it score.",
    "Use <b>when green flag clicked</b>. Add <b>set score to 0</b>.",
    "In the forever loop, add <b>if touching</b> your hero, then <b>change score by 1</b> and <b>set y to 160</b>."
   ]
  ],
  [
   [
    "code",
    "go"
   ],
   "Win or lose",
   "Every game needs an end.",
   [
    "Make a variable. Name it time. Set it to 30 at the start.",
    "Use <b>repeat until time = 0</b>. Put in <b>wait 1 seconds</b> and <b>change time by -1</b>.",
    "Add <b>say</b> with the score. Then add <b>stop all</b>."
   ]
  ],
  [
   [
    "go",
    "code"
   ],
   "Test and fix",
   "All coders do this.",
   [
    "Tap the green flag. Play 3 times.",
    "Something is wrong? Change 1 thing. Test again.",
    "Count your scripts. Do you have {n} or more?"
   ]
  ],
  [
   "tabs",
   "Save your game",
   "Keep it safe. You need it at the end.",
   [
    "Open <b>File</b>. Tap <b>Save to your computer</b>.",
    "Put the file in your Google Drive.",
    "Test it. Tap <b>File</b>, then <b>Load from your computer</b>. Ask your host before you tap <b>Share</b>."
   ]
  ]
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
  [
   [
    "blocks",
    "code"
   ],
   "Make many with clones",
   "One sprite. Many copies.",
   [
    "Open <b>Control</b>. In a forever loop, use <b>create clone of myself</b> and <b>wait 1 seconds</b>.",
    "Move your falling code under <b>when I start as a clone</b>.",
    "Use <b>delete this clone</b> when you catch it. Hide the first sprite."
   ]
  ],
  [
   [
    "blocks",
    "code"
   ],
   "Send a message",
   "One sprite tells another to act.",
   [
    "In <b>Events</b>, use <b>broadcast</b>. Make a new message. Name it level 2.",
    "Send it when the score is 10.",
    "In another sprite, use <b>when I receive level 2</b>. Make it faster."
   ]
  ],
  [
   "tabs",
   "Draw and add sound",
   "Make it look and sound like you.",
   [
    "Tap <b>Costumes</b>. Draw your own hero. Use 2 costumes.",
    "Use <b>next costume</b> when it moves.",
    "Tap <b>Sounds</b>. Add a sound for a catch."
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
   "A clone is…",
   [
    "A copy made while you play",
    "The end of the game",
    "A backdrop"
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
