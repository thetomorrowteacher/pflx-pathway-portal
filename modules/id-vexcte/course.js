/* Made by scripts/modules/build.mjs. Edit scripts/modules/courses instead. */
window.COURSE={
 "pw": "Industrial Designer",
 "id": "id-vexcte",
 "look": {
  "bg": "lk-robots",
  "logo": [
   "lk-logo-autoworld",
   "AutoWorld"
  ],
  "v": {
   "frame": "#ff5a52",
   "fr": "255,90,82",
   "line": "rgba(255,90,82,.38)",
   "mag": "#ffa08c",
   "lb": "255,160,140",
   "rec": "#ff8478",
   "sup": "#ff8478",
   "bt": "255,132,120",
   "supSoft": "rgba(255,132,120,.14)",
   "recInk": "#12090c",
   "h": "#a8121a",
   "hs": "#ffffff",
   "soft": "rgba(44,23,27,.82)",
   "soft2": "rgba(255,90,82,.22)",
   "bg": "#12090c",
   "nv": "18,9,12",
   "mute": "#d8c8c8"
  }
 },
 "t": "VEX CTE: Mini Factory",
 "lead": "Teach a robot arm to pack. Every time the same. Every time right.",
 "ic": "factory",
 "badge": "Digital Tool Master",
 "tab": "3d",
 "save": "world",
 "noun": "factory cell",
 "film": 1,
 "make": "You make a small factory. The arm packs {n} cubes.",
 "eg": "An arm that packs soap for hospitals. The green light says: ready.",
 "parts": {
  "n": "6 parts of a factory",
  "i": [
   [
    "move-3d",
    "6-Axis Arm",
    "A robot arm with 6 joints",
    "What will it pack?",
    [
     "Soap",
     "Phones",
     "Medicine"
    ]
   ],
   [
    "map-pin",
    "x, y, z",
    "3 numbers that name a place",
    "Which one is up and down?",
    [
     "x",
     "y",
     "z"
    ]
   ],
   [
    "magnet",
    "Magnet Pickup Tool",
    "The “hand” of the arm",
    "What can it hold?",
    [
     "Disks and cubes with metal",
     "Paper",
     "Water"
    ]
   ],
   [
    "package",
    "Pallet",
    "The flat base that holds many things",
    "How many cubes on yours?",
    [
     "2",
     "4",
     "More than 4"
    ]
   ],
   [
    "traffic-cone",
    "Signal Tower",
    "Lights that tell people what the robot does",
    "What does red mean?",
    [
     "Stop, do not touch",
     "Ready",
     "Lunch"
    ]
   ],
   [
    "refresh-cw",
    "Cycle time",
    "The time to pack 1 cube",
    "How fast is good?",
    [
     "5 seconds",
     "10 seconds",
     "I will measure"
    ]
   ]
  ]
 },
 "sk": [
  "Draw the tile from above. Mark the arm, the cubes and the pallet.",
  "Write x, y and z for each place. Use “?” if you don’t know yet.",
  "Draw the 3 lights. Write what each one means."
 ],
 "order": [
  "Pack 1 cube",
  [
   [
    "arrow-up",
    "Move above the cube"
   ],
   [
    "arrow-down",
    "Go down"
   ],
   [
    "magnet",
    "Turn on the magnet"
   ],
   [
    "move-up",
    "Go up"
   ],
   [
    "move-right",
    "Move above the pallet"
   ],
   [
    "package-check",
    "Go down and let go"
   ]
  ]
 ],
 "spot": [
  [
   "The arm hits a cube on its way.",
   [
    "Go up first. Then move to the side",
    "Go faster",
    "Take the cube away"
   ]
  ],
  [
   "The second cube falls off the first.",
   [
    "Make z higher for the second cube",
    "Use a red cube",
    "Turn off the light"
   ]
  ],
  [
   "A person puts a hand in while it moves.",
   [
    "Stop the arm. Add a red light and a rule",
    "Go slower only",
    "Tell nobody"
   ]
  ],
  [
   "The magnet comes down next to the cube.",
   [
    "Read x and y again with the Monitor",
    "Push the cube",
    "Change z"
   ]
  ]
 ],
 "quiz": [
  [
   "x, y and z tell the arm…",
   [
    "Where to go",
    "How fast to go",
    "What time it is"
   ]
  ],
  [
   "Why do factories love robots for packing?",
   [
    "They do the same move again and again",
    "They are funny",
    "They never need people"
   ]
  ],
  [
   "When the tower is red, you…",
   [
    "Keep your hands away",
    "Take a cube",
    "Sit on it"
   ]
  ],
  [
   "Cube 2 sits on cube 1. Which number changes?",
   [
    "z",
    "x",
    "The magnet"
   ]
  ]
 ],
 "own": [
  {
   "n": "VEXcode EXP",
   "btn": "Open VEXcode EXP",
   "url": "https://codeexp.vex.com/",
   "need": "Kit: VEX CTE Workcell. Parts: 6-Axis Arm, Magnet Pickup Tool, Signal Tower, Brain, cubes, pallet. Software: VEXcode EXP in Chrome or Edge.",
   "tut": [
    "vcte"
   ],
   "map": [
    "1fr 1.6fr 1fr",
    "\"bar bar bar\" \"blocks code mon\" \"blocks code work\"",
    {
     "bar": "File, Arm, Run, Stop",
     "blocks": "Blocks",
     "code": "Your code",
     "mon": "Monitor: x, y, z",
     "work": "Arm and work space"
    }
   ]
  }
 ],
 "setup": [
  "Kit: VEX CTE Workcell, or the VEX 6-Axis Arm with its tile, 1 for each team of 2 to 4. VEX made it for high school.",
  "Parts: 6-Axis Arm, Magnet Pickup Tool, Signal Tower, EXP Brain, tile, cubes and pallets.",
  "Software: VEXcode EXP, free in the browser. Use Chrome or Edge with the cable. The Arm button turns green when it is ready.",
  "A cube is 25 mm high and a pallet is 15 mm high. Students need these numbers for z.",
  "Safety: hair tied back, no loose sleeves, hands out of the work space when the tower is not green.",
  "No Workcell? Skip this course, or use the VEX GO or EXP course. VEX has a free course: Introduction to the 6-Axis Arm. Try these steps first."
 ],
 "nx": [
  [
   "",
   "Open VEXcode EXP",
   "You code the arm here.",
   [
    "Tie back long hair. No loose sleeves near the arm.",
    "Open <b>VEXcode EXP</b>. Connect the arm with the cable. Is the Arm button green?",
    "Save your project with your team name."
   ]
  ],
  [
   "work",
   "Know the work space",
   "The arm does not see you.",
   [
    "Put tape around the space that the arm can reach.",
    "Hands stay out of this space when the code runs.",
    "Find the button that stops the code. Everybody must know it."
   ]
  ],
  [
   "mon",
   "Find your numbers",
   "Move the arm by hand. Read x, y, z.",
   [
    "Stop the code. Move the arm until the magnet touches the top of the cube.",
    "Open the <b>Monitor</b>. Write x, y and z in a table.",
    "Do the same for the place on the pallet."
   ]
  ],
  [
   [
    "blocks",
    "code"
   ],
   "Move to a place",
   "Up first. Always.",
   [
    "Add <b>move arm to position</b>. Write x and y of the cube. Make z 50 higher.",
    "Hands out. Tap <b>Run</b>. Is the magnet above the cube?",
    "Add one more move with the real z."
   ]
  ],
  [
   [
    "blocks",
    "code"
   ],
   "Pick and place",
   "Your first packed cube.",
   [
    "Add <b>set arm magnet</b> to engaged. Move up 50.",
    "Move above the pallet. Move down. Release the magnet.",
    "Move up again. Does the cube stay?"
   ]
  ],
  [
   [
    "blocks",
    "code"
   ],
   "Talk with light",
   "People need to know.",
   [
    "Add a <b>Signal Tower</b> block. Turn on red before the arm moves.",
    "Turn on green when the arm is home and has stopped.",
    "Ask a friend: when can you touch the cubes?"
   ]
  ],
  [
   "code",
   "Pack {n} cubes",
   "Use math, not 100 blocks.",
   [
    "Make a <b>variable</b> for x, y or z. Change it for each cube.",
    "Use a <b>repeat</b> loop. Write {n}.",
    "Time 1 full run. Write seconds for each cube."
   ]
  ],
  [
   "bar",
   "Save your code",
   "You need it at the end.",
   [
    "Save your project. Put the file in your Google Drive.",
    "Take a photo of your table with x, y and z.",
    "Move the arm home. Turn off the Brain."
   ]
  ]
 ],
 "n": [
  2,
  4,
  6
 ],
 "pro": [
  "It packs {n} cubes with 1 loop and variables.",
  "Each cube is less than 3 mm from its place.",
  "The lights are right at each moment.",
  "You cut the cycle time and no cube falls.",
  "It packs 2 colors on 2 pallets, or it stacks 2 high.",
  "You say which human jobs change when a robot packs."
 ],
 "up": [
  [
   "code",
   "Stack them",
   "Now z has a job.",
   [
    "A cube is 25 mm high. Add 25 to z for the next cube.",
    "Stack 2. Then stack 3.",
    "How high can it go before it falls?"
   ]
  ],
  [
   "code",
   "Make it faster",
   "Time is money in a factory.",
   [
    "Time 5 runs. Write the middle number.",
    "Cut 1 move that is not needed. Time it again.",
    "Is each cube still in the right place?"
   ]
  ]
 ],
 "upq": [
  [
   "You cut the time, but 1 cube falls each run. Is it better?",
   [
    "No. Right first, then fast",
    "Yes. Faster is always better",
    "Nobody will see"
   ]
  ]
 ],
 "vid": "model",
 "apps": [
  "vexctehelp",
  "python"
 ],
 "test": "They watch only the lights. Ask: when is it safe to touch the cubes?",
 "crit": [
  "My arm packs every cube in its place.",
  "My lights tell people when it is safe."
 ],
 "must": {
  "build": "1 arm program that packs {n} cubes on a pallet, with lights that tell people what it does.",
  "files": [
   [
    "video",
    "Video of 1 full run with no cuts. Show the lights"
   ],
   [
    "file",
    "VEXcode EXP project file"
   ],
   [
    "sheet",
    "Table of x, y and z, and the time of 5 runs"
   ]
  ],
  "pass": [
   "It packs {n} cubes. No cube falls.",
   "Red is on when the arm moves. Green is on when it is safe.",
   "It works in 4 of 5 runs (Pro: 5 of 5).",
   "No hand goes in the work space during the run."
  ],
  "not": "You moved the arm by hand, or there are no lights."
 },
 "safe": [
  "Tie back long hair. No loose sleeves near the arm.",
  "Hands stay out of this space when the code runs.",
  "Find the button that stops the code. Everybody must know it.",
  "Stop the code. Move the arm until the magnet touches the top of the cube.",
  "Hands out. Tap <b>Run</b>. Is the magnet above the cube?",
  "Move the arm home. Turn off the Brain."
 ],
 "kit": [
  [
   "factory",
   "VEX CTE Workcell",
   "6-Axis Arm, Magnet Pickup Tool, Signal Tower, Brain, cubes and a pallet.",
   "Share 1 Workcell and take turns. None at school? Do “VEX EXP: Warehouse Robot”."
  ],
  [
   "cable",
   "USB data cable",
   "It sends your code. Some cables only charge.",
   "Try another cable. Ask your host for one that sends data."
  ],
  [
   "ruler",
   "Ruler in mm and tape",
   "For x, y and z, and for the line that hands don’t cross.",
   "Use the lines on the tile."
  ]
 ]
};
