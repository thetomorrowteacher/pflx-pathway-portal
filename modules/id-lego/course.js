/* Made by scripts/modules/build.mjs. Edit scripts/modules/courses instead. */
window.COURSE={
 "pw": "Industrial Designer",
 "id": "id-lego",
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
 "t": "LEGO Robot Trainer",
 "lead": "Train a LEGO robot for a factory. It drives, stops, lifts and sorts.",
 "ic": "blocks",
 "badge": "Digital Tool Master",
 "tab": "3d",
 "save": "world",
 "noun": "factory robot",
 "film": 1,
 "make": "You train a LEGO robot. It learns {n} factory moves.",
 "eg": "A robot that takes a box from the truck to the right shelf.",
 "parts": {
  "n": "6 moves of a factory robot",
  "i": [
   [
    "move",
    "Straight move",
    "It goes forward and comes back to the same place",
    "How far does it go?",
    [
     "20 cm",
     "50 cm",
     "1 meter"
    ]
   ],
   [
    "rotate-cw",
    "Turn",
    "It changes the way it looks",
    "Which turn do you need?",
    [
     "90 degrees",
     "180 degrees",
     "45 degrees"
    ]
   ],
   [
    "ruler",
    "Stop at an object",
    "A sensor sees a thing in front",
    "How near is too near?",
    [
     "5 cm",
     "10 cm",
     "20 cm"
    ]
   ],
   [
    "hand",
    "Grab",
    "An arm comes down and holds a box",
    "What will it carry?",
    [
     "A LEGO box",
     "A cup",
     "A toy"
    ]
   ],
   [
    "palette",
    "See a color",
    "A sensor reads light from the floor",
    "Which color means stop?",
    [
     "Red",
     "Black",
     "Green"
    ]
   ],
   [
    "route",
    "Follow a line",
    "It stays on a line on the floor",
    "What shape is your line?",
    [
     "Straight",
     "A curve",
     "A circle"
    ]
   ]
  ]
 },
 "sk": [
  "Draw your factory floor from above.",
  "Draw the line, the boxes and the shelves.",
  "Draw the arm of your robot. How does it hold a box?"
 ],
 "order": [
  "Train your robot",
  [
   [
    "box",
    "Build the driving base"
   ],
   [
    "move",
    "Drive and turn"
   ],
   [
    "ruler",
    "Stop at an object"
   ],
   [
    "hand",
    "Grab and let go"
   ],
   [
    "palette",
    "Read colors and lines"
   ],
   [
    "factory",
    "Do the full job"
   ]
  ]
 ],
 "spot": [
  [
   "The robot drives in a curve. You want a straight line.",
   [
    "Check the wheels and the motor ports",
    "Move the table",
    "Use a longer line"
   ]
  ],
  [
   "The arm drops the box.",
   [
    "Move the arm slower and hold it tighter",
    "Use a heavier box",
    "Drive faster"
   ]
  ],
  [
   "It does not see the black line.",
   [
    "Put the color sensor near the floor",
    "Paint the robot",
    "Add a hat"
   ]
  ],
  [
   "It works one time. Then it does not.",
   [
    "Start from the same place each time",
    "Never test again",
    "Change everything"
   ]
  ]
 ],
 "quiz": [
  [
   "A square has 4 sides. The robot turns…",
   [
    "90 degrees, 4 times",
    "45 degrees, 2 times",
    "360 degrees, 1 time"
   ]
  ],
  [
   "Which sensor sees a line?",
   [
    "The color sensor",
    "The motor",
    "The battery"
   ]
  ],
  [
   "Why give a move its own block?",
   [
    "To use it again",
    "To hide it",
    "To slow down"
   ]
  ],
  [
   "Before you code, you should…",
   [
    "Act it out with your body",
    "Guess",
    "Turn off the robot"
   ]
  ]
 ],
 "own": [
  {
   "n": "the LEGO app",
   "btn": "Open the SPIKE App",
   "url": "https://spike.legoeducation.com/",
   "need": "You need a LEGO robot. Do you have SPIKE? Use the SPIKE App. Do you have EV3? Use the EV3 app on your class computer. Ask your host.",
   "tut": [
    "spike",
    "spike2",
    "ev3"
   ],
   "map": [
    "1fr 2fr",
    "\"bar hub\" \"blocks code\" \"blocks run\"",
    {
     "bar": "Project name",
     "hub": "Hub: connect your robot",
     "blocks": "Blocks",
     "code": "Your code",
     "run": "Play and Stop"
    }
   ]
  }
 ],
 "setup": [
  "Do you have SPIKE? The SPIKE App works in the browser. LEGO stopped selling SPIKE in June 2026. LEGO says the app has support until June 2031.",
  "Do you have EV3? LEGO said the EV3 Classroom app was for download until 31 July 2026. Check that it is on your computers now. If not, try MakeCode for EV3 in the browser: makecode.mindstorms.com.",
  "This course follows your Robot Trainer slides: driving base, objects, grab and release, colors and lines, and the factory robot.",
  "Build 1 driving base for each team before class, if time is short.",
  "Tape a black line on a light floor. Put out 2 LEGO boxes for each team."
 ],
 "nx": [
  [
   "",
   "Open your LEGO app",
   "You code your robot here.",
   [
    "Open the app for your robot. Make a new project with <b>Word Blocks</b>.",
    "Turn on the hub or the brick.",
    "Connect it. Use Bluetooth or the cable."
   ]
  ],
  [
   "hub",
   "Build the driving base",
   "2 motors. 2 wheels. 1 brain.",
   [
    "Follow the building guide from your host.",
    "Write the port of each motor: A, B, C or D.",
    "Roll it with your hand. Is anything loose?"
   ]
  ],
  [
   [
    "blocks",
    "code"
   ],
   "Drive and turn",
   "Train it to come back.",
   [
    "Set the 2 movement motors to your ports.",
    "Code it: forward 20 cm, stop, back 20 cm.",
    "Now drive a square. Move and turn, 4 times."
   ]
  ],
  [
   [
    "blocks",
    "code"
   ],
   "Stop at an object",
   "It must see the box first.",
   [
    "Put the distance sensor on the front.",
    "Code it: start moving. Wait until the box is near. Stop.",
    "Try 5 cm, 10 cm and 20 cm. Which is best?"
   ]
  ],
  [
   [
    "blocks",
    "code"
   ],
   "Grab and let go",
   "Slow arms are strong arms.",
   [
    "Build an arm with one more motor.",
    "Code it: arm down, drive back, arm up.",
    "Do it 3 times. Count the drops."
   ]
  ],
  [
   [
    "blocks",
    "code"
   ],
   "Stop at a color",
   "The floor can talk to your robot.",
   [
    "Put the color sensor near the floor. Point it down.",
    "Code it: drive until the sensor sees black. Stop.",
    "Change black to another color. Test it."
   ]
  ],
  [
   "code",
   "Run your factory",
   "Use {n} moves.",
   [
    "Put your moves in order. Use {n} or more.",
    "Say each step out loud while the robot does it.",
    "Fix the step that fails. Run it again."
   ]
  ],
  [
   "run",
   "Save your code",
   "Keep it safe. You need it at the end.",
   [
    "Save your project. Put the file in your Google Drive.",
    "Take a screenshot of your code.",
    "Film the robot. Say the name of each move in your video."
   ]
  ]
 ],
 "n": [
  3,
  4,
  6
 ],
 "pro": [
  "It uses all {n} moves in one run.",
  "It takes 2 boxes to 2 different shelves.",
  "It follows a line for 1 meter.",
  "It drops nothing in 3 runs.",
  "Each move has its own block with a name.",
  "Your video names every move."
 ],
 "up": [
  [
   "code",
   "Follow the line",
   "Left, right, left, right.",
   [
    "Use a <b>forever</b> loop with an <b>if else</b> block.",
    "Black: turn a little left. Not black: turn a little right.",
    "Make it slower until it stays on the line."
   ]
  ],
  [
   "code",
   "Draw with your robot",
   "Code can make art.",
   [
    "Tape a pen to the robot. Put paper on the floor.",
    "Drive a square 3 times. Then drive a triangle.",
    "For a triangle, turn 120 degrees. Why?"
   ]
  ],
  [
   "hub",
   "Race the clock",
   "Real factories count time.",
   [
    "Time one full run.",
    "Change one thing to make it faster.",
    "Did it drop a box? Fast is not always best."
   ]
  ]
 ],
 "upq": [
  [
   "A triangle with 3 equal sides. The robot turns…",
   [
    "120 degrees",
    "90 degrees",
    "60 degrees"
   ]
  ]
 ],
 "vid": "think",
 "apps": [
  "spike",
  "vexvr",
  "scratch"
 ],
 "test": "Ask them to put a box in a new place. Can the robot still do it?",
 "crit": [
  "My robot does all the moves in the right order.",
  "I can name each move and show its code."
 ],
 "must": {
  "build": "1 LEGO robot that does {n} factory moves in one run.",
  "files": [
   [
    "video",
    "Video of 1 full run. You say each move"
   ],
   [
    "file",
    "Project file"
   ],
   [
    "sheet",
    "Table: 3 runs, dropped or not"
   ]
  ],
  "pass": [
   "All {n} moves are in one run, in the right order.",
   "A box goes from the truck to the right shelf.",
   "You can show the code for each move."
  ],
  "not": "Each move is in a different video, or the box never moves."
 },
 "kit": [
  [
   "blocks",
   "LEGO SPIKE or EV3 kit",
   "Hub, 3 motors, distance sensor, color sensor and bricks.",
   "Ask your host. Share a school kit with a team, and take turns. You have the new LEGO AI kit? Do “LEGO AI: Move It with Your Body”."
  ],
  [
   "square",
   "Clear floor",
   "About 2 meters by 2 meters, with tape for the lines.",
   "Use a big table with a wall of books around it, or a hall."
  ],
  [
   "minus",
   "Black tape",
   "The robot can follow this line.",
   "Use a thick black marker on white paper."
  ]
 ]
};
