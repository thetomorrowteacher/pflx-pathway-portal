/* Made by scripts/modules/build.mjs. Edit scripts/modules/courses instead. */
window.COURSE={
 "pw": "Industrial Designer",
 "id": "id-vex",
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
 "t": "VEX Helper Robot",
 "lead": "Build a VEX IQ robot. Code it to do a job and never hit a thing.",
 "ic": "bot",
 "badge": "Problem Solver",
 "tab": "3d",
 "save": "world",
 "noun": "robot",
 "film": 1,
 "make": "You build and code a VEX IQ robot. It does a job with {n} stops.",
 "eg": "A robot that brings medicine to 3 rooms and waits at each door.",
 "parts": {
  "n": "6 parts of a robot",
  "i": [
   [
    "cpu",
    "Brain",
    "The computer that runs your code",
    "Where does the Brain sit?",
    [
     "On top",
     "In the middle",
     "At the back"
    ]
   ],
   [
    "cog",
    "Smart Motor",
    "It turns the wheels and the arms",
    "How many motors will you use?",
    [
     "2",
     "3",
     "4"
    ]
   ],
   [
    "ruler",
    "Distance Sensor",
    "It tells how far away a thing is",
    "When must it stop?",
    [
     "At 100 mm",
     "At 200 mm",
     "At 300 mm"
    ]
   ],
   [
    "toggle-left",
    "Bumper Switch",
    "It knows when something touches it",
    "Where do you put it?",
    [
     "At the front",
     "At the back",
     "I do not need it"
    ]
   ],
   [
    "lightbulb",
    "Touch LED",
    "A light that you can also press",
    "What does green mean?",
    [
     "Ready",
     "I am done",
     "Follow me"
    ]
   ],
   [
    "battery",
    "Battery",
    "It gives the power",
    "Is it full?",
    [
     "Yes",
     "Half",
     "I will charge it"
    ]
   ]
  ]
 },
 "sk": [
  "Draw the floor from above. Mark the start and each stop.",
  "Draw the way with arrows. Write the distance in mm.",
  "Mark where the robot must look for people."
 ],
 "order": [
  "From parts to a robot",
  [
   [
    "box",
    "Build the base"
   ],
   [
    "plug",
    "Plug in the motors"
   ],
   [
    "settings",
    "Set up the devices"
   ],
   [
    "code",
    "Code one move"
   ],
   [
    "play",
    "Test on the floor"
   ],
   [
    "refresh-cw",
    "Fix and test again"
   ]
  ]
 ],
 "spot": [
  [
   "The robot turns too far.",
   [
    "Change the turn. Test again",
    "Push it by hand",
    "Add a light"
   ]
  ],
  [
   "The robot hits the wall.",
   [
    "Use the Distance Sensor to stop it",
    "Make the wall softer",
    "Drive faster"
   ]
  ],
  [
   "You download the code. The motor does not move.",
   [
    "Check the cable and the port number",
    "Buy a new robot",
    "Shout at it"
   ]
  ],
  [
   "It works on the table. It is wrong on the carpet.",
   [
    "Test on the real floor and change the numbers",
    "Use the table only",
    "Turn off the lights"
   ]
  ]
 ],
 "quiz": [
  [
   "What does a sensor do?",
   [
    "It tells the robot about the world",
    "It makes it look nice",
    "It holds the wheels"
   ]
  ],
  [
   "“Drive until you see a wall” needs…",
   [
    "A Distance Sensor",
    "A bigger battery",
    "A louder sound"
   ]
  ],
  [
   "Your number in the code and the port must…",
   [
    "Match",
    "Be different",
    "Be zero"
   ]
  ],
  [
   "Why change only one thing at a time?",
   [
    "You see what helped",
    "It is slower",
    "It uses less power"
   ]
  ]
 ],
 "own": [
  {
   "n": "VEXcode IQ",
   "btn": "Open VEXcode IQ",
   "url": "https://codeiq.vex.com/",
   "need": "It runs in your browser. Use Chrome or Edge. You also need a VEX IQ robot and a USB cable. Ask your host.",
   "tut": [
    "viq",
    "viq2"
   ],
   "map": [
    "1fr 1.9fr 1fr",
    "\"bar bar bar\" \"blocks code dev\"",
    {
     "bar": "File, Brain, Download, Run",
     "blocks": "Blocks",
     "code": "Your code",
     "dev": "Devices and Monitor"
    }
   ]
  }
 ],
 "setup": [
  "Charge the Batteries and the Controllers the day before.",
  "Put 2 or 3 students on each robot. One builds, one codes, one tests. Change jobs every 15 minutes.",
  "Pick 1 base for everyone, like the BaseBot in the VEX build guides. Put the Distance Sensor on the front.",
  "Update the Brain in VEXcode IQ one time before class.",
  "Tape a start line and the stops on the floor. Keep robots off tables.",
  "Want to go to a VEX IQ competition? This course is the first step. The game rules are on the VEX site."
 ],
 "nx": [
  [
   "",
   "Open VEXcode IQ",
   "You code your robot here.",
   [
    "Open <b>VEXcode IQ</b>. Make a new <b>Blocks</b> project.",
    "Give it a name. Save it.",
    "Turn on the Brain. Join it to the computer with the cable."
   ]
  ],
  [
   "dev",
   "Build the base",
   "Two motors. Two sides.",
   [
    "Use the build guide from your host. Build the base.",
    "Put the Distance Sensor on the front. It must see far.",
    "Write the port number of each part."
   ]
  ],
  [
   "dev",
   "Tell the code about your robot",
   "The code must know each part.",
   [
    "Open <b>Devices</b>. Add a <b>Drivetrain</b>. Pick the 2 motor ports.",
    "Add the <b>Distance</b> sensor. Pick its port.",
    "Check: do the numbers match the real cables?"
   ]
  ],
  [
   [
    "blocks",
    "code"
   ],
   "Make your first move",
   "Go. Turn. Go.",
   [
    "Put a <b>drive for</b> block under <b>when started</b>. Write 300 mm.",
    "Add a <b>turn for</b> block. Write 90 degrees.",
    "Tap <b>Download</b>. Put the robot on the floor. Tap <b>Run</b>."
   ]
  ],
  [
   [
    "blocks",
    "code"
   ],
   "Stop before you hit it",
   "The robot looks while it drives.",
   [
    "Add a <b>forever</b> block. Put an <b>if then else</b> block in it.",
    "If the object distance is less than 200 mm: <b>stop driving</b>. Else: <b>drive</b> forward.",
    "Put your hand in front. Does it stop?"
   ]
  ],
  [
   "code",
   "Do the job",
   "Visit {n} stops.",
   [
    "Put your moves in order: stop 1, stop 2, and so on.",
    "Wait 2 seconds at each stop. Show a light or play a sound.",
    "Test one stop at a time."
   ]
  ],
  [
   "bar",
   "Save your code",
   "Keep it safe. You need it at the end.",
   [
    "Save your project. Put the file in your Google Drive.",
    "Take a screenshot of your blocks.",
    "Film one full run."
   ]
  ]
 ],
 "n": [
  1,
  2,
  4
 ],
 "pro": [
  "It visits {n} stops with no hands.",
  "It stops for a person, every time.",
  "It tells people what it does with a light, a sound or the screen.",
  "It works 4 times out of 5.",
  "Your code has a My Block for each part you use again.",
  "You can show the numbers that you changed."
 ],
 "up": [
  [
   "code",
   "Make your own block",
   "Write it once. Use it many times.",
   [
    "Open <b>My Blocks</b>. Make a block. Name it <b>visit</b>.",
    "Put your moves in it.",
    "Use <b>visit</b> at each stop. Is your code shorter?"
   ]
  ],
  [
   "dev",
   "Read the sensor live",
   "Stop guessing. Look at the numbers.",
   [
    "Open the <b>Monitor</b>. Add the distance.",
    "Move your hand near and far. Watch the number.",
    "Pick the best number for your stop."
   ]
  ],
  [
   "dev",
   "Add an arm or a claw",
   "Now it can carry things.",
   [
    "Build a small arm with one more motor. Add the motor in <b>Devices</b>.",
    "Code it to go down, close, and go up.",
    "Carry one block to a stop."
   ]
  ]
 ],
 "upq": [
  [
   "My Blocks help you to…",
   [
    "Use the same code again",
    "Charge the robot",
    "Draw a map"
   ]
  ]
 ],
 "vid": "think",
 "apps": [
  "vexiq",
  "vexvr",
  "python"
 ],
 "test": "Put an empty box in its way. Ask: do you trust this robot? Why?",
 "crit": [
  "My robot does its job and stops before it hits something.",
  "I can explain what my code tells the robot to do."
 ],
 "must": {
  "build": "1 VEX IQ robot that drives a route with {n} stops.",
  "files": [
   [
    "video",
    "Video of 1 full run with no cuts"
   ],
   [
    "file",
    "VEXcode IQ project file"
   ],
   [
    "sheet",
    "Run table: 5 runs, worked or failed"
   ]
  ],
  "pass": [
   "It makes {n} stops with no hands.",
   "It stops before an object in its way. You see this in the video.",
   "It works in at least 3 of 5 runs (Pro: 4 of 5)."
  ],
  "not": "The code never ran on the real robot."
 },
 "safe": [
  "Put your hand in front. Does it stop?"
 ],
 "kit": [
  [
   "bot",
   "VEX IQ robot kit",
   "Brain, 2 to 4 Smart Motors, Distance Sensor and a full Battery.",
   "Ask your host. Share a school kit with a team, and take turns. No kit at school? Do “Moving Machines” or “Snap Circuits”."
  ],
  [
   "cable",
   "USB data cable",
   "It sends your code. Some cables only charge.",
   "Try another cable. Ask your host for one that sends data."
  ],
  [
   "square",
   "Clear floor",
   "About 2 meters by 2 meters, with tape for the lines.",
   "Use a big table with a wall of books around it, or a hall."
  ],
  [
   "package",
   "A few boxes",
   "They are walls and stops for your robot.",
   "Use books or bottles.",
   1
  ]
 ]
};
