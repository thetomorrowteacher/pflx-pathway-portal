/* Made by scripts/modules/build.mjs. Edit scripts/modules/courses instead. */
window.COURSE={
 "pw": "Game Designer",
 "id": "gd-gamedev",
 "t": "Game Dev",
 "lead": "Build a small 2D game from start to finish.",
 "ic": "gamepad-2",
 "badge": "Digital Tool Master",
 "tab": "3d",
 "save": "world",
 "noun": "2D game",
 "make": "You build a 2D game with {n} or more levels.",
 "eg": "You are a seed. Jump over the trash and reach the sun.",
 "parts": {
  "n": "6 parts of game development",
  "i": [
   [
    "refresh-cw",
    "Core loop",
    "What the player does again and again",
    "What does the player do again and again?",
    [
     "Run, jump, collect",
     "Hide, look, move",
     "Build, test, fix"
    ]
   ],
   [
    "gamepad-2",
    "Controls",
    "How the player moves",
    "How do players move?",
    [
     "Arrow keys",
     "Jump and run",
     "One button"
    ]
   ],
   [
    "bot",
    "Obstacle",
    "What stands in the way",
    "What stops the player?",
    [
     "Spikes",
     "A robot",
     "A wide hole"
    ]
   ],
   [
    "trending-up",
    "Difficulty",
    "How hard it gets",
    "How does it get harder?",
    [
     "Faster enemies",
     "Bigger jumps",
     "Less time"
    ]
   ],
   [
    "message-circle",
    "Feedback",
    "The game shows you what happened",
    "What happens when you win a coin?",
    [
     "A sound",
     "It spins",
     "The score goes up"
    ]
   ],
   [
    "bug",
    "Bug",
    "A mistake in the game",
    "What will you check first?",
    [
     "Can I win?",
     "Can I get stuck?",
     "Can I fall out?"
    ]
   ]
  ]
 },
 "sk": [
  "Draw level 1 from left to right.",
  "Mark the start, the coins and the goal.",
  "Mark the hardest jump."
 ],
 "order": [
  "Make a game",
  [
   [
    "lightbulb",
    "Write the core loop"
   ],
   [
    "pencil",
    "Draw level 1"
   ],
   [
    "box",
    "Build it"
   ],
   [
    "play",
    "Play it"
   ],
   [
    "bug",
    "Fix the bugs"
   ],
   [
    "users",
    "Let others play"
   ]
  ]
 ],
 "spot": [
  [
   "Players die 20 times on the first jump.",
   [
    "Make the first jump easy",
    "Add more spikes",
    "Take the goal away"
   ]
  ],
  [
   "The player gets a coin. Nothing happens.",
   [
    "Add feedback: a sound or a score",
    "Add 100 coins",
    "Make it smaller"
   ]
  ],
  [
   "You can fall into a hole and never get out.",
   [
    "Fix it. That is a bug",
    "Call it a secret",
    "Leave it"
   ]
  ],
  [
   "Level 1 and level 5 feel the same.",
   [
    "Make it harder step by step",
    "Change the background only",
    "Delete level 5"
   ]
  ]
 ],
 "quiz": [
  [
   "A core loop is…",
   [
    "What you do again and again",
    "The end song",
    "A round level"
   ]
  ],
  [
   "Feedback in a game tells the player…",
   [
    "What just happened",
    "The price",
    "Your name"
   ]
  ],
  [
   "The first level should be…",
   [
    "Easy, so players learn",
    "The hardest",
    "Empty"
   ]
  ],
  [
   "A bug is…",
   [
    "A mistake in the game",
    "An enemy",
    "A reward"
   ]
  ]
 ],
 "nx": [
  "rgame",
  "g2new",
  "g2ground",
  "g2goal",
  "g2hard",
  [
   "game2d",
   "Make {n} levels",
   "Teach. Then test. Then surprise.",
   [
    "Tap <b>Add level</b>.",
    "Level 1 teaches the jump. Level 2 is harder.",
    "Tap <b>Run</b>. Play them all."
   ]
  ],
  "arcade"
 ],
 "n": [
  1,
  3,
  5
 ],
 "pro": [
  "{n} or more levels that get harder.",
  "An enemy, a checkpoint and a key with a locked door.",
  "You play from start to end with no bugs.",
  "It is in the Arcade with a clear “how to play”.",
  "A Game Map with a title, a win screen and a lose screen."
 ],
 "up": [
  "par",
  "gmap",
  "gtest"
 ],
 "upq": [
  [
   "Far mountains in a 2D game should move…",
   [
    "Slowly",
    "Very fast",
    "Up and down"
   ]
  ],
  [
   "A Game Map shows…",
   [
    "How the screens and levels connect",
    "Where you live",
    "The music"
   ]
  ]
 ],
 "vid": "game",
 "apps": [
  "scratch",
  "makecode",
  "godot"
 ],
 "test": "Let them play. Say nothing. Watch where they fail.",
 "crit": [
  "My game has a clear core loop, a goal and a fair challenge.",
  "A new player can finish it with no bugs."
 ]
};
