/* Made by scripts/modules/build.mjs. Edit scripts/modules/courses instead. */
window.COURSE={
 "pw": "CS/AI Specialist",
 "id": "cs-karel",
 "t": "Intro to Programming with Karel",
 "lead": "Teach a dog to solve puzzles with code.",
 "ic": "dog",
 "badge": "Critical Thinker",
 "tab": "3d",
 "save": "world",
 "noun": "puzzle",
 "make": "You learn with Karel in CodeHS. Then you build your own puzzle with {n} or more steps.",
 "eg": "A robot dog puts a light on every step so nobody falls.",
 "parts": {
  "n": "6 Karel ideas",
  "i": [
   [
    "terminal",
    "Command",
    "One word that makes Karel act",
    "What can your dog do?",
    [
     "Move",
     "Turn left",
     "Put a ball"
    ]
   ],
   [
    "package",
    "Function",
    "Teach Karel a new word",
    "What new word will you teach?",
    [
     "turnRight",
     "climbStep",
     "makeRow"
    ]
   ],
   [
    "repeat",
    "For loop",
    "Do it a set number of times",
    "What do you do 5 times?",
    [
     "Move",
     "Put a ball",
     "Climb"
    ]
   ],
   [
    "git-branch",
    "If",
    "Do it only if it is true",
    "What does your dog check?",
    [
     "Is there a ball?",
     "Is the way clear?",
     "Am I facing north?"
    ]
   ],
   [
    "rotate-cw",
    "While loop",
    "Do it until something changes",
    "What does it do until the end?",
    [
     "Walk to the wall",
     "Take all the balls",
     "Turn"
    ]
   ],
   [
    "list-tree",
    "Plan top-down",
    "Write the big steps first",
    "What are your big steps?",
    [
     "Go up, go across, go down",
     "Row 1, row 2, row 3",
     "Find it, take it, bring it"
    ]
   ]
  ]
 },
 "sk": [
  "Draw a grid. 5 by 5.",
  "Draw where the dog starts and ends.",
  "Write each command in order."
 ],
 "order": [
  "Karel turns right",
  [
   [
    "play",
    "Start"
   ],
   [
    "rotate-ccw",
    "turnLeft()"
   ],
   [
    "rotate-ccw",
    "turnLeft() again"
   ],
   [
    "rotate-ccw",
    "turnLeft() one more time"
   ],
   [
    "check",
    "Now Karel faces right"
   ]
  ]
 ],
 "spot": [
  [
   "Karel can’t turn right. What do you do?",
   [
    "Turn left 3 times",
    "Move back",
    "Ask for a cat"
   ]
  ],
  [
   "Karel hits a wall and the program stops.",
   [
    "Check if the front is clear",
    "Move faster",
    "Take the wall away"
   ]
  ],
  [
   "The row can be 5 or 50 long.",
   [
    "Use a while loop",
    "Write move 50 times",
    "Use an if one time"
   ]
  ],
  [
   "You use the same 4 lines in 6 places.",
   [
    "Make a function",
    "Copy it 6 times",
    "Delete 5"
   ]
  ]
 ],
 "quiz": [
  [
   "A function is…",
   [
    "A new word you teach the computer",
    "A wall",
    "A ball"
   ]
  ],
  [
   "A for loop repeats…",
   [
    "A set number of times",
    "Never",
    "Forever"
   ]
  ],
  [
   "A while loop repeats…",
   [
    "While something is true",
    "2 times",
    "Only on Monday"
   ]
  ],
  [
   "move() makes Karel…",
   [
    "Go 1 step",
    "Jump",
    "Turn"
   ]
  ]
 ],
 "nx": [
  [
   "world",
   "Practice in CodeHS first",
   "Karel lives there.",
   [
    "Open CodeHS from your class.",
    "Finish the Karel lessons your level asks for.",
    "Come back here with 1 idea for your own puzzle."
   ]
  ],
  "new3d",
  [
   "world",
   "Build your grid",
   "This is your puzzle.",
   [
    "Use <b>Floor Panel</b> to make a path.",
    "Open <b>Assets</b>. Tap <b>Characters</b>. Add <b>Robo Dog</b>.",
    "Add walls and a goal."
   ]
  ],
  [
   "blocks",
   "Code your dog",
   "Same ideas. New place.",
   [
    "Tap the dog. Open <b>Code</b>. Tap <b>Blocks</b>.",
    "Use <b>Motion</b> to move and turn.",
    "Use <b>Control</b> to repeat. Write {n} or more steps."
   ]
  ],
  "js",
  "fix"
 ],
 "n": [
  6,
  12,
  20
 ],
 "pro": [
  "Finish the Karel challenges in CodeHS.",
  "{n} or more steps in your own puzzle.",
  "A loop, an if and a part you use 2 times.",
  "A friend can solve your puzzle.",
  "A puzzle with a switch that opens the way."
 ],
 "up": [
  "hspy",
  "kswitch"
 ],
 "upq": [
  [
   "The door needs a switch. Karel must…",
   [
    "Go to the switch first",
    "Go to the door first",
    "Stop"
   ]
  ]
 ],
 "vid": "think",
 "apps": [
  "codehs",
  "scratch"
 ],
 "test": "Show the puzzle. Ask them to write the steps on paper.",
 "crit": [
  "My dog solves the puzzle every time.",
  "I use loops and an if, and I can explain them."
 ]
};
