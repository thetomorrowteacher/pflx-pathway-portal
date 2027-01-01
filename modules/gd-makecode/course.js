/* Made by scripts/modules/build.mjs. Edit scripts/modules/courses instead. */
window.COURSE={
 "pw": "Game Designer",
 "id": "gd-makecode",
 "t": "MakeCode Arcade",
 "lead": "Make an old-school arcade game with pixel art.",
 "ic": "joystick",
 "badge": "Digital Tool Master",
 "tab": "3d",
 "save": "world",
 "noun": "arcade game",
 "make": "You make an arcade game with {n} or more enemies or traps.",
 "eg": "A tiny drone brings light to a dark city before time runs out.",
 "parts": {
  "n": "6 arcade words",
  "i": [
   [
    "grid-3x3",
    "Sprite",
    "A small picture that moves",
    "What is your main sprite?",
    [
     "A drone",
     "A cat",
     "A diver"
    ]
   ],
   [
    "layout-grid",
    "Tilemap",
    "A level made of small squares",
    "What are your tiles?",
    [
     "Grass and stone",
     "Roof and sky",
     "Ice and water"
    ]
   ],
   [
    "triangle-alert",
    "Overlap",
    "Two sprites touch",
    "What happens when they touch?",
    [
     "You lose a life",
     "You get a point",
     "It opens"
    ]
   ],
   [
    "heart",
    "Lives",
    "How many tries you have",
    "How many lives?",
    [
     "3",
     "5",
     "1"
    ]
   ],
   [
    "timer",
    "Countdown",
    "The clock runs down",
    "How much time?",
    [
     "30 seconds",
     "60 seconds",
     "No clock"
    ]
   ],
   [
    "trophy",
    "High score",
    "The best score yet",
    "What gives points?",
    [
     "Coins",
     "Enemies",
     "Time that is left"
    ]
   ]
  ]
 },
 "sk": [
  "Draw your sprite in a 16 by 16 grid.",
  "Draw one screen of your game.",
  "Mark what gives points."
 ],
 "order": [
  "One arcade game",
  [
   [
    "play",
    "Press start"
   ],
   [
    "gamepad-2",
    "Move and collect"
   ],
   [
    "triangle-alert",
    "Touch an enemy"
   ],
   [
    "heart-crack",
    "Lose a life"
   ],
   [
    "trophy",
    "See your score"
   ]
  ]
 ],
 "spot": [
  [
   "The player loses a life 5 times in 1 second.",
   [
    "Give a short safe time after a hit",
    "Take the lives away",
    "Add an enemy"
   ]
  ],
  [
   "Pixel art looks blurry.",
   [
    "Use a small grid and few colors",
    "Make it bigger",
    "Add a photo"
   ]
  ],
  [
   "There is no reason to play again.",
   [
    "Add a high score",
    "Add a longer start",
    "Remove points"
   ]
  ],
  [
   "The game runs, but it never ends.",
   [
    "Add lives or a clock",
    "Add more levels",
    "Turn it off"
   ]
  ]
 ],
 "quiz": [
  [
   "A sprite is…",
   [
    "A picture that moves in the game",
    "A drink",
    "A level"
   ]
  ],
  [
   "Overlap means…",
   [
    "Two sprites touch",
    "The game is over",
    "A new level"
   ]
  ],
  [
   "A tilemap is made of…",
   [
    "Small squares",
    "One photo",
    "Words"
   ]
  ],
  [
   "Arcade games are often…",
   [
    "Easy to learn, hard to master",
    "Very long",
    "Without a score"
   ]
  ]
 ],
 "nx": [
  "g2new",
  "hero2d",
  "g2ground",
  "g2goal",
  [
   "game2d",
   "Add danger",
   "Every arcade game needs it.",
   [
    "Add a <b>Walker</b>, a <b>Flyer</b> or <b>Spikes</b>.",
    "Add {n} or more.",
    "Add an <b>Extra life</b>."
   ]
  ],
  "arcade"
 ],
 "n": [
  2,
  5,
  8
 ],
 "pro": [
  "Your own pixel hero.",
  "{n} or more enemies or traps.",
  "Lives, points and a goal.",
  "Players want to try again right away.",
  "A title screen and a game over screen."
 ],
 "up": [
  "par",
  "gmap",
  "gtest"
 ],
 "bridge": [
  "MakeCode Arcade",
  [
   [
    "user",
    "Hero",
    "Sprite",
    "A small picture that moves."
   ],
   [
    "layout-grid",
    "Tiles",
    "Tilemap",
    "A level made of small squares."
   ],
   [
    "bot",
    "Walker",
    "Enemy sprite",
    "A sprite that you must not touch."
   ],
   [
    "play",
    "Run",
    "Simulator",
    "The small screen that plays your game."
   ],
   [
    "code",
    "JavaScript",
    "JavaScript",
    "Blocks turn into code there too. Same name!"
   ]
  ]
 ],
 "upq": [
  [
   "A hero made of pixels is called a…",
   [
    "Sprite",
    "Score",
    "Simulator"
   ]
  ]
 ],
 "vid": "game",
 "apps": [
  "makecode",
  "scratch"
 ],
 "test": "Let them play 3 times. Did the score go up?",
 "crit": [
  "My game has my own pixel art, points and lives.",
  "It is easy to learn and fun to play again."
 ]
};
