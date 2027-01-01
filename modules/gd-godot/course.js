/* Made by scripts/modules/build.mjs. Edit scripts/modules/courses instead. */
window.COURSE={
 "pw": "Game Designer",
 "id": "gd-godot",
 "t": "Godot",
 "lead": "Build a platformer. Then learn how the pros do it in Godot.",
 "ic": "footprints",
 "badge": "Resilient Learner",
 "tab": "3d",
 "save": "world",
 "noun": "platformer",
 "make": "You build a platformer with {n} or more levels.",
 "eg": "Climb the last tower to turn the lights back on.",
 "parts": {
  "n": "6 parts of a platformer",
  "i": [
   [
    "arrow-up",
    "Jump",
    "How high, how far, how fast",
    "How does your jump feel?",
    [
     "Light, like the moon",
     "Fast and short",
     "Big and heavy"
    ]
   ],
   [
    "minus",
    "Platform",
    "A place to stand",
    "What are your platforms?",
    [
     "Clouds",
     "Roofs",
     "Leaves"
    ]
   ],
   [
    "box",
    "Collision",
    "The game knows when things touch",
    "What must be solid?",
    [
     "The floor",
     "The walls",
     "The doors"
    ]
   ],
   [
    "bot",
    "Enemy pattern",
    "How the enemy moves",
    "How do enemies move?",
    [
     "Left and right",
     "Up and down",
     "They wait, then jump"
    ]
   ],
   [
    "flag",
    "Checkpoint",
    "Where you come back",
    "Where do players come back?",
    [
     "Before the hard jump",
     "In the middle",
     "At every door"
    ]
   ],
   [
    "layers",
    "Node",
    "In Godot, every part of a game is a node",
    "Which nodes do you need?",
    [
     "Player, ground, camera",
     "Enemy, coin",
     "All of them"
    ]
   ]
  ]
 },
 "sk": [
  "Draw your level like a long hill.",
  "Mark safe places and danger.",
  "Mark the checkpoint."
 ],
 "order": [
  "Teach the player a new trap",
  [
   [
    "eye",
    "Show it in a safe place"
   ],
   [
    "footprints",
    "Let them try it"
   ],
   [
    "trending-up",
    "Make it harder"
   ],
   [
    "shuffle",
    "Mix it with another trap"
   ],
   [
    "flag",
    "Give them a checkpoint"
   ]
  ]
 ],
 "spot": [
  [
   "The player jumps and lands on a trap they could not see.",
   [
    "Show the trap first",
    "Add another one",
    "Make it smaller"
   ]
  ],
  [
   "The hero falls through the floor.",
   [
    "Fix the collision",
    "Change the color",
    "Jump higher"
   ]
  ],
  [
   "After you lose, you walk for 2 minutes to try again.",
   [
    "Add a checkpoint",
    "Add more road",
    "Take the enemy away"
   ]
  ],
  [
   "The gap is wider than the jump.",
   [
    "Make the gap smaller",
    "Add spikes",
    "Leave it"
   ]
  ]
 ],
 "quiz": [
  [
   "Collision tells the game…",
   [
    "When two things touch",
    "Which song to play",
    "Who won"
   ]
  ],
  [
   "A good trap is…",
   [
    "Fair. You can see it",
    "Hidden",
    "Everywhere"
   ]
  ],
  [
   "In Godot, a game is made of…",
   [
    "Nodes and scenes",
    "Pages",
    "Slides"
   ]
  ],
  [
   "A checkpoint…",
   [
    "Saves your place",
    "Ends the game",
    "Gives a coin"
   ]
  ]
 ],
 "nx": [
  "rgame",
  "g2new",
  "g2ground",
  [
   "game2d",
   "Add enemies",
   "Learn the pattern. Then beat it.",
   [
    "Tap <b>Walker</b>. Put it on a long floor.",
    "Tap <b>Flyer</b>. Put it in the air.",
    "Play it. Can you pass both?"
   ]
  ],
  [
   "game2d",
   "Add a key and a door",
   "Now players must explore.",
   [
    "Tap <b>Key</b>. Put it in a hard place.",
    "Tap <b>Locked door</b>. Put it before the goal.",
    "Add a <b>Checkpoint</b>."
   ]
  ],
  [
   "game2d",
   "Build {n} levels",
   "Each one teaches 1 new thing.",
   [
    "Tap <b>Add level</b>. Or tap <b>Duplicate</b>.",
    "Open <b>Level settings</b>. Change the look.",
    "Play them all in order."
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
  "{n} or more levels. Each one teaches something new.",
  "2 kinds of enemies.",
  "A key, a door and checkpoints.",
  "A moving background and a Game Map.",
  "You also open Godot and finish the first tutorial."
 ],
 "up": [
  "par",
  "gmap",
  "gcut"
 ],
 "bridge": [
  "Godot",
  [
   [
    "layers",
    "Level",
    "Scene",
    "Godot builds a game from many scenes."
   ],
   [
    "box",
    "Object",
    "Node",
    "A small part that has one job."
   ],
   [
    "layout-grid",
    "Tiles",
    "TileMapLayer",
    "You paint the level with squares."
   ],
   [
    "sliders-horizontal",
    "Inspector",
    "Inspector",
    "You change the settings here. Same name!"
   ],
   [
    "mountain",
    "Parallax layers",
    "Parallax2D",
    "The background moves at a different speed."
   ],
   [
    "code",
    "JavaScript",
    "GDScript",
    "The code language in Godot."
   ]
  ]
 ],
 "upq": [
  [
   "In Godot, one small part with one job is a…",
   [
    "Node",
    "Note",
    "Coin"
   ]
  ],
  [
   "GDScript is…",
   [
    "The code language in Godot",
    "A drawing tool",
    "A level"
   ]
  ]
 ],
 "vid": "game",
 "apps": [
  "godot",
  "makecode"
 ],
 "test": "Let them play. Say nothing. Mark each place where they fail.",
 "crit": [
  "My jumps, enemies and checkpoints feel fair.",
  "Each level teaches one new thing."
 ]
};
