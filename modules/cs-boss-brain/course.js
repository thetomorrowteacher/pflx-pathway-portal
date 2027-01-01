/* Made by scripts/modules/build.mjs. Edit scripts/modules/courses instead. */
window.COURSE={
 "pw": "CS/AI Specialist",
 "id": "cs-boss-brain",
 "t": "Boss Brain",
 "lead": "Build a game boss that thinks. Then try to beat it.",
 "ic": "swords",
 "badge": "Resilient Learner",
 "tab": "3d",
 "save": "world",
 "noun": "game boss",
 "sig": [
  [
   "Boss Maker",
   "I built a boss that scores its choices and picks the best one, and players can learn how to beat it."
  ],
  [
   "Strategy Coder",
   "I can draw the choices my boss has, give each one a number, and prove why it picks one."
  ]
 ],
 "make": "You build a game boss with {n} or more choices.",
 "eg": "A tired alien king. It attacks when it is strong, and naps when it is weak.",
 "parts": {
  "n": "6 parts of a boss brain",
  "i": [
   [
    "eye",
    "Sense",
    "What the boss knows",
    "What can your boss see?",
    [
     "How near you are",
     "How much energy it has",
     "The time"
    ]
   ],
   [
    "git-branch",
    "Choices",
    "All the things it could do",
    "What can it do?",
    [
     "Attack",
     "Rest",
     "Run away"
    ]
   ],
   [
    "hash",
    "Score",
    "A number for each choice",
    "What makes “attack” a high number?",
    [
     "A lot of energy",
     "You are close",
     "You are slow"
    ]
   ],
   [
    "trophy",
    "Best move",
    "It picks the highest number",
    "What does it do most of the time?",
    [
     "Attack",
     "Hide",
     "Trick you"
    ]
   ],
   [
    "repeat",
    "What if",
    "It thinks: what will you do next?",
    "What does it think you will do?",
    [
     "Run",
     "Jump",
     "Hit it from behind"
    ]
   ],
   [
    "scale",
    "Fair",
    "Players can learn to beat it",
    "How can players win?",
    [
     "Hit it when it naps",
     "Hide behind a wall",
     "Make it tired"
    ]
   ]
  ]
 },
 "sk": [
  "Draw your boss. Draw its weak spot.",
  "Draw 3 choices as branches of a tree.",
  "Write a number on each branch. Circle the biggest."
 ],
 "order": [
  "One boss thought",
  [
   [
    "eye",
    "Look at the game now"
   ],
   [
    "git-branch",
    "List the choices"
   ],
   [
    "hash",
    "Give each choice a number"
   ],
   [
    "trophy",
    "Pick the biggest number"
   ],
   [
    "repeat",
    "Look again"
   ]
  ]
 ],
 "spot": [
  [
   "Your boss never misses. Nobody can win.",
   [
    "Add a rest time, so players get a chance",
    "Make it faster",
    "Hide the player"
   ]
  ],
  [
   "It always attacks. Players are bored.",
   [
    "Give it more choices and a reason to change",
    "Make it bigger",
    "Add a longer name"
   ]
  ],
  [
   "Attack has 4 points. Rest has 7 points.",
   [
    "The boss rests",
    "The boss attacks",
    "The boss does both"
   ]
  ],
  [
   "There are too many possible moves to check.",
   [
    "Try some “what if” games and guess the best",
    "Check them all, forever",
    "Give up"
   ]
  ]
 ],
 "quiz": [
  [
   "A game AI gives each move…",
   [
    "A number",
    "A color",
    "A song"
   ]
  ],
  [
   "Why are games good for training AI?",
   [
    "You can see who wins",
    "They are quiet",
    "They are short"
   ]
  ],
  [
   "A good boss is…",
   [
    "Hard, but fair",
    "Not possible to beat",
    "Always asleep"
   ]
  ],
  [
   "An AI that learns to play starts with…",
   [
    "Random tries",
    "A perfect plan",
    "A human inside"
   ]
  ]
 ],
 "nx": [
  [
   "sheets",
   "Plan the brain",
   "Numbers first. Lasers later.",
   [
    "Tap <b>Design</b>. Tap <b>Sheets</b>. Put {n} or more choices in row 1.",
    "Put energy 5, 4, 3, 2, 1 and 0 in column A.",
    "Write a score for each choice. Color the biggest in each row."
   ]
  ],
  [
   "world",
   "Build the arena",
   "A boss needs a stage.",
   [
    "Tap <b>3D &amp; Games</b>. Add a <b>Player Start</b>, a floor and 2 walls to hide behind.",
    "Add an <b>Alien</b>, or build your own boss from shapes.",
    "Add a <b>Button Pad</b>. That is how players hit the boss."
   ]
  ],
  [
   "anim",
   "Make it follow you",
   "This is how it moves.",
   [
    "Tap your boss. Open <b>Animate</b>. Find <b>Game behaviours</b>.",
    "Tap <b>Follow player</b>. Change <b>Notices within</b> and <b>Speed</b>.",
    "Tap <b>Run</b>. Can you run away?"
   ]
  ],
  [
   "vibe",
   "Give it a brain",
   "It scores its choices. It picks the biggest.",
   [
    "Open <b>Code</b>. Tap <b>Vibe</b>. Write this. Use the name of your boss.",
    "Change the numbers, so they match your table.",
    "Add your other choices."
   ],
   0,
   "when game starts\n  set energy to 5\n\nevery 3 seconds\n  set attack to energy\n  set rest to 4 - energy\n  if attack is more than rest\n    Alien says \"Zap!\" for 1s\n    Alien glows 3\n    change energy by -2\n  else\n    Alien says \"I need a nap.\" for 2s\n    Alien glows 0\n    change energy by 1"
  ],
  [
   "vibe",
   "Let players win",
   "Find the weak moment.",
   [
    "Put this under your boss rule. Players can hit only when the boss is tired.",
    "Count the hits. Three hits win the game.",
    "Play it 5 times. Change one number. Play again."
   ],
   0,
   "when Button Pad is clicked\n  if energy is at most 2\n    add 1 to score\n    play sound hit\n  else\n    say \"Too strong! Wait for the nap.\" for 2s\n  if score is at least 3\n    win \"You beat the boss!\""
  ]
 ],
 "n": [
  2,
  3,
  5
 ],
 "pro": [
  "{n} or more choices, each with a score that changes.",
  "A table or a tree that matches what the boss does.",
  "Players can learn the pattern and win.",
  "You tested with 3 people and changed the numbers."
 ],
 "vid": "gametree",
 "apps": [
  "godot",
  "unity"
 ],
 "test": "Let 2 friends fight it. Can they say how it thinks?",
 "crit": [
  "My boss scores its choices and picks the best one.",
  "My boss is fair. Players can learn how to beat it."
 ],
 "credit": "Video: Crash Course AI, hosted by Jabril Ashe, with PBS Digital Studios.",
 "notes": [
  [
   "Tools and ages",
   "Only Nexus Studio. No AI account."
  ],
  [
   "Say it in class",
   "Most game bosses follow rules that a person wrote. They do not learn. The AI in the video, like MarI/O, learns by trying. Ask students which one they built."
  ],
  [
   "Next step",
   "Students who finish fast can add “what if”: the boss remembers where the player went last time."
  ]
 ]
};
