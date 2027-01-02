/* Made by scripts/modules/build.mjs. Edit scripts/modules/courses instead. */
window.COURSE={
 "pw": "Game Designer",
 "id": "gd-physics",
 "t": "Physics Games",
 "lead": "Roll, bounce and crash. Make a game with real forces.",
 "ic": "orbit",
 "badge": "Problem Solver",
 "tab": "3d",
 "save": "world",
 "noun": "physics game",
 "make": "You design a physics game with {n} or more moving parts.",
 "eg": "Roll the ball. Knock down the plastic wall. Save the fish.",
 "parts": {
  "n": "6 forces in a game",
  "i": [
   [
    "arrow-down",
    "Gravity",
    "It pulls things down",
    "Where is your game?",
    [
     "On Earth",
     "On the Moon",
     "On Mars"
    ]
   ],
   [
    "weight",
    "Mass",
    "How heavy a thing is",
    "What is heavy in your game?",
    [
     "A rock",
     "A door",
     "A robot"
    ]
   ],
   [
    "circle",
    "Bounce",
    "It jumps back when it hits",
    "What bounces?",
    [
     "A ball",
     "The floor",
     "A jelly cube"
    ]
   ],
   [
    "footprints",
    "Friction",
    "It makes things slow down",
    "Where do you slow down?",
    [
     "On grass",
     "On sand",
     "On a carpet"
    ]
   ],
   [
    "move-right",
    "Push",
    "It makes a thing start to move",
    "What pushes?",
    [
     "The player",
     "A ball",
     "A falling box"
    ]
   ],
   [
    "link",
    "Chain",
    "One thing moves the next thing",
    "What happens first?",
    [
     "The ball hits a box",
     "The box falls",
     "The door opens"
    ]
   ]
  ]
 },
 "sk": [
  "Draw the start. Where is the ball?",
  "Draw the way it rolls.",
  "Draw what falls down at the end."
 ],
 "order": [
  "Test a physics idea",
  [
   [
    "lightbulb",
    "Guess what will happen"
   ],
   [
    "play",
    "Tap Run and watch"
   ],
   [
    "ruler",
    "See what is different"
   ],
   [
    "sliders-horizontal",
    "Change only 1 thing"
   ],
   [
    "refresh-cw",
    "Run it again"
   ]
  ]
 ],
 "spot": [
  [
   "The ball stops in the middle of the ramp.",
   [
    "Use less friction or a steeper ramp",
    "Use a new color",
    "Add a sign"
   ]
  ],
  [
   "The tower falls before you touch it.",
   [
    "Put the cubes straight and make the bottom heavy",
    "Make it taller",
    "Take away the floor"
   ]
  ],
  [
   "You changed 5 things. Now it is broken. You do not know why.",
   [
    "Change 1 thing at a time",
    "Change 5 more things",
    "Start the computer again"
   ]
  ],
  [
   "The ball bounces out of the world.",
   [
    "Use less bounce or add walls",
    "Use more bounce",
    "Hide the ball"
   ]
  ]
 ],
 "quiz": [
  [
   "On the Moon, things fall…",
   [
    "More slowly",
    "Faster",
    "Up"
   ]
  ],
  [
   "Friction…",
   [
    "Slows things down",
    "Makes things lighter",
    "Makes light"
   ]
  ],
  [
   "A heavy thing is…",
   [
    "Harder to push",
    "Easier to push",
    "Always big"
   ]
  ],
  [
   "A good test changes…",
   [
    "1 thing at a time",
    "Everything",
    "Nothing"
   ]
  ]
 ],
 "nx": [
  "new3d",
  [
   "phys",
   "Build a ramp",
   "A ball needs a way to go.",
   [
    "Tap <b>Cube</b>. Use <b>Scale</b>. Make it long and flat.",
    "Use <b>Rotate</b>. Now one side is high.",
    "Open <b>Inspector</b>. Turn on <b>Physics</b>. For Moves, pick <b>Fixed in place</b>."
   ]
  ],
  "phys",
  [
   "phys",
   "Build a tower to knock down",
   "Crash! That is the fun part.",
   [
    "Add a <b>Cube</b>. Turn on <b>Physics</b>. Pick <b>Falls and can be pushed</b>.",
    "Tap <b>Duplicate</b>. Stack {n} cubes.",
    "Change <b>Mass kg</b>. Light cubes fly. Heavy cubes stay."
   ]
  ],
  [
   "phys",
   "Change the gravity",
   "Jump on the Moon. Fall on Mars.",
   [
    "Tap a thing with <b>Physics</b> on. Open <b>Inspector</b>.",
    "Find <b>Gravity</b>. Pick <b>Moon</b>. Tap <b>Run</b>.",
    "Try 2 more. Keep the one that is the most fun."
   ]
  ],
  [
   "blocks",
   "Play the sound in your game",
   "Now the sound has a job.",
   [
    "Open <b>Code</b>. Tap <b>Blocks</b>. Open <b>Events</b>. Drag out <b>when … touches</b>.",
    "Open <b>Sound</b>. Snap <b>play sound</b> under it. Pick your sound.",
    "Tap <b>Run</b>. Touch the thing. Did you hear it?"
   ]
  ]
 ],
 "n": [
  6,
  12,
  20
 ],
 "pro": [
  "{n} or more parts with physics on.",
  "A chain of 3 or more things.",
  "2 worlds with different gravity.",
  "A goal that players understand in 5 seconds.",
  "You wrote 3 guesses and 3 results."
 ],
 "up": [
  "array",
  "objb",
  "gcut"
 ],
 "upq": [
  [
   "You need 10 posts in a row. Use…",
   [
    "Array",
    "A sign",
    "A light"
   ]
  ]
 ],
 "vid": "game",
 "apps": [
  "unity",
  "godot",
  "tinkercad"
 ],
 "test": "Ask them to guess first. Then tap Run. Were they right?",
 "crit": [
  "My game uses gravity, bounce, mass or friction to make fun.",
  "I tested my ideas and changed 1 thing at a time."
 ]
};
