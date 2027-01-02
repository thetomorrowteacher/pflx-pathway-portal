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
 "own": [
  {
   "n": "MakeCode Arcade",
   "btn": "Open MakeCode Arcade",
   "url": "https://arcade.makecode.com/",
   "need": "It is free. It runs in your browser. You do not need an account.",
   "tut": [
    "mc",
    "mc2"
   ],
   "map": [
    "1.1fr .9fr 1.7fr",
    "\"top top top\" \"sim tools code\" \"low low low\"",
    {
     "top": "Home · Share · Blocks or JavaScript",
     "sim": "Simulator",
     "tools": "Blocks",
     "code": "Your code",
     "low": "Name and Save"
    }
   ]
  }
 ],
 "setup": [
  "MakeCode Arcade runs in the browser on a computer or a Chromebook. Nothing to install.",
  "Games are saved in that browser. Students must use the same computer, or save the file.",
  "The Share button makes a link that anybody can open. Decide first if students may use it."
 ],
 "nx": [
  [
   "",
   "Open MakeCode Arcade",
   "You make your game here.",
   [
    "Open <b>MakeCode Arcade</b>.",
    "Tap <b>New Project</b>. Write a name. Tap <b>Create</b>.",
    "Find the <b>on start</b> block. Your code begins there."
   ]
  ],
  [
   [
    "tools",
    "code"
   ],
   "Draw your hero",
   "Your own pixel art.",
   [
    "Open <b>Sprites</b>. Drag <b>set mySprite to sprite of kind Player</b> into <b>on start</b>.",
    "Tap the gray box. Draw your hero. Use few colors.",
    "Tap <b>Done</b>. Look at the simulator."
   ]
  ],
  [
   [
    "tools",
    "sim"
   ],
   "Move your hero",
   "One block does it.",
   [
    "Open <b>Controller</b>. Add <b>move mySprite with buttons</b>.",
    "Test it in the simulator. Use the arrow keys.",
    "Tap the + on the block. Change the speed. Which one feels best?"
   ]
  ],
  [
   [
    "tools",
    "code"
   ],
   "Build your level",
   "Small squares make a big place.",
   [
    "Open <b>Scene</b>. Add <b>set tilemap to</b>. Tap the gray box.",
    "Paint your floor. Then use the wall tool, so your hero can’t walk through walls.",
    "Add <b>camera follow sprite mySprite</b>."
   ]
  ],
  [
   [
    "tools",
    "code"
   ],
   "Add points",
   "Now there is something to get.",
   [
    "Make a new sprite. Change its kind to <b>Food</b>. Put it in the level with <b>set position</b>.",
    "In <b>Sprites</b>, take <b>on sprite of kind Player overlaps otherSprite of kind Food</b>.",
    "Put in <b>change score by 1</b> from <b>Info</b>. Then <b>destroy otherSprite</b>."
   ]
  ],
  [
   [
    "tools",
    "code"
   ],
   "Add danger",
   "Every arcade game needs it.",
   [
    "Put <b>set life to 3</b> from <b>Info</b> in <b>on start</b>.",
    "Make a sprite of kind <b>Enemy</b>. Add <b>set follow</b>, so it follows your hero. Add {n} or more enemies or traps.",
    "Player overlaps Enemy? Use <b>change life by -1</b>. Then <b>destroy otherSprite</b>."
   ]
  ],
  [
   [
    "tools",
    "code"
   ],
   "Add a goal",
   "Players must know when they win.",
   [
    "Open <b>Logic</b>. Add an <b>if</b> after the score goes up.",
    "Is the score 10? Use <b>game over WIN</b> from <b>Game</b>.",
    "Too easy? Add <b>start countdown</b> from <b>Info</b>."
   ]
  ],
  [
   [
    "sim",
    "low"
   ],
   "Test and save",
   "Keep it safe. You need it at the end.",
   [
    "Play 3 times. Fix 1 thing each time.",
    "Tap the save button next to the name. You get a file.",
    "Put the file in your Google Drive. Ask your host before you tap <b>Share</b>."
   ]
  ]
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
  [
   [
    "tools",
    "code"
   ],
   "Send in new enemies",
   "The game gets harder.",
   [
    "Open <b>Game</b>. Take <b>on game update every 500 ms</b>. Change it to 2000.",
    "Make an Enemy sprite in it.",
    "Use <b>set position</b> with <b>pick random</b> from <b>Math</b>. Now it comes from a new place each time."
   ]
  ],
  [
   [
    "tools",
    "code"
   ],
   "Make it move",
   "A little motion helps a lot.",
   [
    "Open <b>Animation</b>. Add <b>animate mySprite</b>.",
    "Draw 2 to 4 frames. Change 1 small thing in each.",
    "Turn <b>loop</b> on. Test it."
   ]
  ],
  [
   [
    "tools",
    "code"
   ],
   "Start screen and sound",
   "Tell players what to do.",
   [
    "Put <b>splash</b> from <b>Game</b> first in <b>on start</b>. Write the name and the goal.",
    "Open <b>Music</b>. Add a sound when you get a point.",
    "Add another sound when you lose a life."
   ]
  ]
 ],
 "upq": [
  [
   "You want 3 tries in your game. Use…",
   [
    "Set life to 3",
    "Set score to 3",
    "3 cameras"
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
