/* Made by scripts/modules/build.mjs. Edit scripts/modules/courses instead. */
window.COURSE={
 "pw": "Game Designer",
 "id": "gd-enemies",
 "t": "Enemy and Boss Design",
 "lead": "Make enemies that are hard, but fair. End with a boss.",
 "ic": "swords",
 "badge": "Critical Thinker",
 "tab": "3d",
 "save": "world",
 "noun": "boss fight",
 "make": "You design a game world with {n} or more enemies and 1 boss.",
 "eg": "Smoke monsters fill the city. Clean water makes them go away.",
 "parts": {
  "n": "6 parts of a fair enemy",
  "i": [
   [
    "eye",
    "Signal",
    "The player sees what will happen",
    "How does the enemy warn you?",
    [
     "It glows red",
     "It stops first",
     "It makes a sound"
    ]
   ],
   [
    "move",
    "Pattern",
    "It moves the same way each time",
    "How does it move?",
    [
     "It follows you",
     "It walks left and right",
     "It waits, then runs"
    ]
   ],
   [
    "zap",
    "Attack",
    "How it can hurt you",
    "What does it do?",
    [
     "It touches you",
     "It throws snow",
     "It makes small copies"
    ]
   ],
   [
    "target",
    "Weak spot",
    "How you can beat it",
    "How do you beat it?",
    [
     "Hit it 3 times",
     "Use light",
     "Wait until it is tired"
    ]
   ],
   [
    "heart",
    "Health",
    "How many hits it can take",
    "How strong is it?",
    [
     "1 hit",
     "3 hits",
     "10 hits for the boss"
    ]
   ],
   [
    "gift",
    "Reward",
    "What you get when you win",
    "What do you get?",
    [
     "A key",
     "A new power",
     "The city is safe"
    ]
   ]
  ]
 },
 "sk": [
  "Draw 2 small enemies.",
  "Draw your boss. Show the weak spot.",
  "Draw the place where you fight."
 ],
 "order": [
  "A fair boss fight",
  [
   [
    "door-open",
    "The player enters"
   ],
   [
    "eye",
    "The boss gives a signal"
   ],
   [
    "zap",
    "The boss attacks"
   ],
   [
    "target",
    "The boss is tired. Hit it now!"
   ],
   [
    "trophy",
    "The boss is gone. Get the reward"
   ]
  ]
 ],
 "spot": [
  [
   "The enemy hits the player with no signal.",
   [
    "Add a light or a sound first",
    "Make it faster",
    "Take away the player’s health"
   ]
  ],
  [
   "Every enemy moves the same way.",
   [
    "Give each one its own pattern",
    "Add 20 more",
    "Make them all red"
   ]
  ],
  [
   "The boss needs 100 hits. Players get bored.",
   [
    "Use less health and more change",
    "Use 200 hits",
    "Hide the boss"
   ]
  ],
  [
   "The first enemy is the hardest one.",
   [
    "Start with an easy enemy",
    "Start with the boss",
    "Take away all enemies"
   ]
  ]
 ],
 "quiz": [
  [
   "A fair enemy…",
   [
    "Shows you what it will do",
    "Hits you with no signal",
    "Never stops"
   ]
  ],
  [
   "A pattern is…",
   [
    "A way to move that players can learn",
    "A color",
    "A kind of song"
   ]
  ],
  [
   "A weak spot tells players…",
   [
    "How to win",
    "How to stop the game",
    "Who made the game"
   ]
  ],
  [
   "What comes before the boss?",
   [
    "Small enemies that teach you",
    "Nothing",
    "The end"
   ]
  ]
 ],
 "nx": [
  "new3d",
  [
   "world",
   "Build the fight area",
   "Space to run. Places to hide.",
   [
    "Open <b>Assets</b>. Tap <b>Floor Panel</b>. Make it big. Put a <b>Wall</b> on each side.",
    "Add 3 things to hide behind.",
    "Tap <b>Player</b>. Put it far from the enemies."
   ]
  ],
  "chase",
  [
   "fight",
   "Give it health",
   "Now it can get hurt.",
   [
    "Tap the character. Open <b>Animate</b>. Tap <b>Health</b>.",
    "Open <b>Inspector</b>. Move <b>Health</b>. Small enemy: 1. Boss: 10.",
    "For <b>Health bar</b>, pick <b>over it</b>."
   ]
  ],
  [
   "fight",
   "Let the player shoot",
   "It can be water, light or snow.",
   [
    "Tap your player. Open <b>Animate</b>. Tap <b>Shoot</b>.",
    "In <b>Inspector</b>, find <b>Fires</b>. Pick <b>while a key is held</b>. The key is F.",
    "For <b>Aims</b>, pick <b>the way it faces</b>. Tap <b>Run</b>."
   ]
  ],
  [
   "fight",
   "Build the boss",
   "Big. Strong. But fair.",
   [
    "Add a character. Use <b>Scale</b>. Make it 2 times bigger.",
    "Give it <b>Follow player</b>, <b>Shoot</b> and <b>Health</b>.",
    "Make <b>Every (secs)</b> bigger. Now the player has time to move."
   ]
  ]
 ],
 "n": [
  2,
  4,
  6
 ],
 "pro": [
  "{n} or more enemies with 3 different patterns.",
  "A boss with 10 or more health.",
  "A signal before every attack.",
  "A safe place before the boss.",
  "A reward after the boss.",
  "3 people played it. You changed 2 things."
 ],
 "up": [
  "spawn",
  "gmap",
  "gtest"
 ],
 "upq": [
  [
   "A spawner…",
   [
    "Makes copies of a thing",
    "Plays a song",
    "Saves your game"
   ]
  ]
 ],
 "vid": "game",
 "apps": [
  "godot",
  "unity"
 ],
 "test": "Watch them fight. Do not help. When do they lose? Do they know why?",
 "crit": [
  "My enemies have different patterns and give a signal.",
  "My boss is hard, but players can win."
 ]
};
