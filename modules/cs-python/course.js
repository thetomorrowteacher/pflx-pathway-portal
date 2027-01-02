/* Made by scripts/modules/build.mjs. Edit scripts/modules/courses instead. */
window.COURSE={
 "pw": "CS/AI Specialist",
 "id": "cs-python",
 "t": "Intro to Python with Tracy",
 "lead": "Write real Python in CodeHS. Make a turtle draw your art.",
 "ic": "turtle",
 "badge": "Resilient Learner",
 "tab": "3d",
 "save": "world",
 "noun": "code art",
 "make": "You learn with Tracy in CodeHS. Then you write your own Python art with {n} or more shapes.",
 "eg": "A pattern of waves that gets bigger each time.",
 "parts": {
  "n": "6 Python ideas",
  "i": [
   [
    "turtle",
    "Command",
    "Tell the turtle what to do",
    "What does the turtle draw first?",
    [
     "A square",
     "A star",
     "A circle"
    ]
   ],
   [
    "move",
    "Coordinates",
    "Two numbers that say where",
    "Where do you start?",
    [
     "In the middle (0, 0)",
     "At the top left",
     "At the bottom"
    ]
   ],
   [
    "repeat",
    "For loop",
    "for i in range(4):",
    "What will you repeat?",
    [
     "4 sides",
     "36 circles",
     "8 leaves"
    ]
   ],
   [
    "hash",
    "Variable",
    "A name for a value",
    "What do you name?",
    [
     "size",
     "color",
     "sides"
    ]
   ],
   [
    "package",
    "Function",
    "def draw_star():",
    "What function will you write?",
    [
     "draw_star",
     "draw_wave",
     "draw_house"
    ]
   ],
   [
    "indent-increase",
    "Indent",
    "Spaces show what is inside",
    "What goes inside your loop?",
    [
     "Forward and turn",
     "Circle and move",
     "Change the color"
    ]
   ]
  ]
 },
 "sk": [
  "Draw one shape on grid paper.",
  "Write how far and how much to turn.",
  "Draw what happens when you repeat it."
 ],
 "order": [
  "Draw a square",
  [
   [
    "repeat",
    "for i in range(4):"
   ],
   [
    "arrow-up",
    "forward(100)"
   ],
   [
    "corner-up-right",
    "left(90)"
   ],
   [
    "refresh-cw",
    "It repeats 4 times"
   ],
   [
    "square",
    "You see a square"
   ]
  ]
 ],
 "spot": [
  [
   "Your square is open. It has 3 sides.",
   [
    "Use range(4)",
    "Use range(3)",
    "Use a new color"
   ]
  ],
  [
   "Python says: IndentationError.",
   [
    "Fix the spaces at the start of the line",
    "Turn off the computer",
    "Add more code"
   ]
  ],
  [
   "A triangle needs a turn of…",
   [
    "120",
    "90",
    "60 and a jump"
   ]
  ],
  [
   "You want to change the size in 1 place.",
   [
    "Use a variable",
    "Change 40 numbers",
    "Draw it again"
   ]
  ]
 ],
 "quiz": [
  [
   "range(4) repeats…",
   [
    "4 times",
    "40 times",
    "Never"
   ]
  ],
  [
   "A variable is…",
   [
    "A name for a value",
    "A turtle",
    "A mistake"
   ]
  ],
  [
   "In Python, indents…",
   [
    "Show what is inside",
    "Are only pretty",
    "Are wrong"
   ]
  ],
  [
   "A full circle is…",
   [
    "360 degrees",
    "100 degrees",
    "90 degrees"
   ]
  ]
 ],
 "own": [
  {
   "n": "CodeHS",
   "btn": "Open CodeHS",
   "url": "https://codehs.com/sandbox",
   "need": "It runs in your browser. Sign in with your class account. No account? Ask your host.",
   "tut": [
    "py"
   ],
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
  "Make a class in CodeHS and give it the Python with Tracy the Turtle course.",
  "Students build their own art in the CodeHS Sandbox. Check that they can open it and that sharing is on."
 ],
 "nx": [
  [
   "",
   "Open CodeHS",
   "Tracy lives here.",
   [
    "Open <b>CodeHS</b>. Sign in.",
    "Go to your class. Finish the Tracy lessons your level asks for.",
    "Write down 1 shape you like."
   ]
  ],
  [
   "bar",
   "Start your own program",
   "This one is all yours.",
   [
    "Open the <b>Sandbox</b>. Tap <b>Create Program</b>.",
    "Write a name. Pick <b>Python (turtle)</b>.",
    "Tap <b>Create Program</b>."
   ]
  ],
  [
   [
    "code",
    "world"
   ],
   "Draw one shape",
   "One part of your pattern.",
   [
    "Paste this code. Tap <b>Run</b>.",
    "Change 4 to 3, and 90 to 120. What do you see?",
    "Draw the shape from your sketch."
   ],
   [
    "main.py",
    "speed(0)\n\nfor i in range(4):\n    forward(60)\n    left(90)"
   ]
  ],
  [
   "code",
   "Use a variable",
   "Change the size in 1 place.",
   [
    "Put <b>size = 60</b> at the top.",
    "Write <b>forward(size)</b> in your loop.",
    "Change the number. Tap <b>Run</b>. Try 20. Then try 100."
   ]
  ],
  [
   [
    "code",
    "world"
   ],
   "Repeat the shape",
   "Now it is art.",
   [
    "Paste this code. Tap <b>Run</b>. It draws {n} shapes.",
    "Put your own shape in the function.",
    "Change a number. Then run it again."
   ],
   [
    "main.py",
    "speed(0)\nsize = 60\nshapes = {n}\n\ndef draw_shape():\n    for i in range(4):\n        forward(size)\n        left(90)\n\nfor i in range(shapes):\n    draw_shape()\n    left(360 / shapes)"
   ]
  ],
  [
   [
    "code",
    "world"
   ],
   "Add color",
   "Color gives it a mood.",
   [
    "Write <b>color(\"blue\")</b> before your loop. Try more colors.",
    "Write <b>pensize(3)</b>. The line gets thicker.",
    "Pick colors that fit your client."
   ]
  ],
  [
   "code",
   "Fix it",
   "All coders do this.",
   [
    "Read the red words. They tell you the line.",
    "Check the spaces at the start of each line.",
    "Add 1 comment before each part. Start it with #"
   ]
  ],
  [
   "bar",
   "Save and share",
   "Keep it safe. You need it at the end.",
   [
    "Tap <b>Save</b>.",
    "Tap <b>Share</b>. Copy the link. Can’t share? Ask your host.",
    "Take a screenshot of your art. Put it in your Google Drive."
   ]
  ]
 ],
 "n": [
  8,
  24,
  60
 ],
 "pro": [
  "Finish the Tracy challenges in CodeHS.",
  "{n} or more shapes, made with a loop.",
  "A variable that changes the size or color.",
  "2 functions of your own. One has a parameter.",
  "Something changes each time it repeats.",
  "A comment before each part."
 ],
 "up": [
  [
   [
    "code",
    "world"
   ],
   "Make it grow",
   "Each shape is a little bigger.",
   [
    "Paste this code. Tap <b>Run</b>.",
    "Find the line that makes it grow. Change the 3.",
    "Use this idea in your art."
   ],
   [
    "main.py",
    "speed(0)\n\ndef draw_shape(size):\n    for i in range(4):\n        forward(size)\n        left(90)\n\nsize = 10\nfor i in range(36):\n    draw_shape(size)\n    left(10)\n    size = size + 3"
   ]
  ],
  [
   [
    "code",
    "world"
   ],
   "Pick a surprise color",
   "It is new every time.",
   [
    "Paste this code. Tap <b>Run</b> 3 times.",
    "Change the list of colors.",
    "Use it in your art."
   ],
   [
    "main.py",
    "import random\n\nspeed(0)\ncolors = [\"red\", \"blue\", \"orange\", \"purple\"]\n\nfor i in range(12):\n    color(random.choice(colors))\n    circle(50)\n    left(30)"
   ]
  ]
 ],
 "upq": [
  [
   "In Python, range(4) repeats…",
   [
    "4 times",
    "1 time",
    "40 times"
   ]
  ],
  [
   "def draw_shape(size): What is size?",
   [
    "A value you give the function",
    "A color",
    "A mistake"
   ]
  ]
 ],
 "vid": "think",
 "apps": [
  "codehs",
  "python"
 ],
 "test": "Show the art. Ask: what repeats? What changes?",
 "crit": [
  "My code uses a loop and a variable.",
  "I can explain my function, line by line."
 ]
};
