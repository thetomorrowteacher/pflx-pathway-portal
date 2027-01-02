/* Made by scripts/modules/build.mjs. Edit scripts/modules/courses instead. */
window.COURSE={
 "pw": "CS/AI Specialist",
 "id": "cs-karel",
 "t": "Intro to Programming with Karel",
 "lead": "Teach a dog to solve puzzles with code in CodeHS.",
 "ic": "dog",
 "badge": "Critical Thinker",
 "tab": "3d",
 "save": "world",
 "noun": "Karel program",
 "make": "You learn with Karel in CodeHS. Then you write your own program. Karel takes {n} or more steps.",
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
 "own": [
  {
   "n": "CodeHS",
   "btn": "Open CodeHS",
   "url": "https://codehs.com/sandbox",
   "need": "It runs in your browser. Sign in with your class account. No account? Ask your host.",
   "tut": [],
   "map": [
    "1.2fr 1fr",
    "\"bar run\" \"code world\"",
    {
     "bar": "Program name and Share",
     "run": "Run and Docs",
     "code": "Your code",
     "world": "What your code does"
    }
   ]
  }
 ],
 "setup": [
  "Make a class in CodeHS and give it the Karel course.",
  "Students build their own program in the CodeHS Sandbox. Check that they can open it and that sharing is on.",
  "Want students to draw their own Karel worlds? Add a creative Karel exercise to your class.",
  "The code here is JavaScript Karel. If your class uses Python Karel, the commands look a little different."
 ],
 "nx": [
  [
   "",
   "Open CodeHS",
   "Karel lives here.",
   [
    "Open <b>CodeHS</b>. Sign in.",
    "Go to your class. Finish the Karel lessons your level asks for.",
    "Write 1 idea for your own Karel program."
   ]
  ],
  [
   "bar",
   "Start your own program",
   "This one is all yours.",
   [
    "Open the <b>Sandbox</b>. Tap <b>Create Program</b>.",
    "Write a name. Pick <b>JavaScript</b> and a <b>Karel</b> type.",
    "Tap <b>Create Program</b>."
   ]
  ],
  [
   [
    "code",
    "world"
   ],
   "First steps",
   "One command on each line.",
   [
    "Paste this code.",
    "Tap <b>Run</b>. Watch Karel.",
    "Change it. Make Karel put 3 balls."
   ],
   [
    "Your program",
    "move();\nputBall();\nmove();\nputBall();\nturnLeft();\nmove();"
   ]
  ],
  [
   "code",
   "Teach Karel a new word",
   "A function keeps code short.",
   [
    "Karel can’t turn right. Teach it!",
    "Paste this code. Tap <b>Run</b>.",
    "Write 1 more function of your own. Give it a clear name."
   ],
   [
    "Your program",
    "move();\nturnRight();\nmove();\n\nfunction turnRight() {\n    turnLeft();\n    turnLeft();\n    turnLeft();\n}"
   ]
  ],
  [
   "code",
   "Repeat and check",
   "Karel must not hit a wall.",
   [
    "Paste this code. What does the <b>for</b> do? What does the <b>while</b> do?",
    "Change the 3 to 5. Tap <b>Run</b>.",
    "Add an <b>if</b>. Use it before a move."
   ],
   [
    "Your program",
    "for (var i = 0; i < 3; i++) {\n    putBall();\n}\n\nwhile (frontIsClear()) {\n    move();\n    if (noBallsPresent()) {\n        putBall();\n    }\n}"
   ]
  ],
  [
   [
    "code",
    "world"
   ],
   "Build your program",
   "Your idea. Your code.",
   [
    "Write the big steps first. Make each one a function.",
    "Write the code. Karel takes {n} or more steps.",
    "Tap <b>Run</b> after each small change."
   ]
  ],
  [
   "code",
   "Fix it",
   "All coders do this.",
   [
    "Run it 3 times. Does it work every time?",
    "Karel hits a wall? Use <b>frontIsClear()</b>.",
    "Add 1 comment before each function. Start it with //"
   ]
  ],
  [
   "bar",
   "Save and share",
   "Keep it safe. You need it at the end.",
   [
    "Tap <b>Save</b>.",
    "Tap <b>Share</b>. Copy the link. Can’t share? Ask your host.",
    "Put the link in your notes. Give it to your testers."
   ]
  ]
 ],
 "n": [
  6,
  12,
  20
 ],
 "pro": [
  "Finish the Karel challenges in CodeHS.",
  "Karel takes {n} or more steps in your own program.",
  "3 or more functions. The big steps come first.",
  "A for loop, a while loop and an if.",
  "A comment before each function.",
  "A friend can read your code and say what Karel will do."
 ],
 "up": [
  [
   "code",
   "If and else",
   "Karel can choose.",
   [
    "Paste this code. Tap <b>Run</b>.",
    "Put a ball in front of Karel first. What is different?",
    "Use if and else in your own program."
   ],
   [
    "Your program",
    "if (ballsPresent()) {\n    takeBall();\n} else {\n    putBall();\n}\nmove();"
   ]
  ],
  [
   [
    "world",
    "code"
   ],
   "Paint with Ultra Karel",
   "Make a picture with code.",
   [
    "Make a new Sandbox program. Pick <b>UltraKarel</b>.",
    "Paste this code. Tap <b>Run</b>.",
    "Change the color. Paint a small picture."
   ],
   [
    "Ultra Karel",
    "while (frontIsClear()) {\n    paint(Color.blue);\n    move();\n}\npaint(Color.red);"
   ]
  ]
 ],
 "upq": [
  [
   "You want Karel to take a ball only if there is one. Use…",
   [
    "An if",
    "A longer name",
    "A new color"
   ]
  ]
 ],
 "vid": "think",
 "apps": [
  "codehs",
  "codeorg"
 ],
 "test": "Run your program. Ask them to write the steps on paper.",
 "crit": [
  "Karel does the job every time.",
  "I use loops and an if, and I can explain them."
 ]
};
