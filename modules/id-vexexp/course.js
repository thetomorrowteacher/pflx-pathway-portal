/* Made by scripts/modules/build.mjs. Edit scripts/modules/courses instead. */
window.COURSE={
 "pw": "Industrial Designer",
 "id": "id-vexexp",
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
 "t": "VEX EXP: Warehouse Robot",
 "lead": "Build a metal robot with a claw. It finds boxes and takes them to the right shelf.",
 "ic": "warehouse",
 "badge": "Digital Tool Master",
 "tab": "3d",
 "save": "world",
 "noun": "warehouse robot",
 "film": 1,
 "make": "You build and code a VEX EXP robot. It moves {n} boxes.",
 "eg": "A robot that brings food boxes from a truck to the cold room.",
 "parts": {
  "n": "6 parts of a warehouse robot",
  "i": [
   [
    "cpu",
    "EXP Brain",
    "The computer. Its sensor feels each turn",
    "Where can you reach its buttons?",
    [
     "On top",
     "At the side",
     "At the back"
    ]
   ],
   [
    "cog",
    "Smart Motor",
    "It turns wheels, arm and claw",
    "How many motors will you use?",
    [
     "2",
     "3",
     "4"
    ]
   ],
   [
    "hand",
    "Claw",
    "It closes around the box",
    "How will it hold an egg?",
    [
     "Softly",
     "Fast",
     "Hard"
    ]
   ],
   [
    "ruler",
    "Distance Sensor",
    "It tells how far away a thing is",
    "When do you close the claw?",
    [
     "At 30 mm",
     "At 50 mm",
     "I will test it"
    ]
   ],
   [
    "eye",
    "Optical Sensor",
    "It knows colors",
    "What does blue mean for you?",
    [
     "Cold food",
     "Books",
     "Medicine"
    ]
   ],
   [
    "wrench",
    "Hex key",
    "The tool for the small screws",
    "Who checks the screws?",
    [
     "I do",
     "My partner",
     "We both do"
    ]
   ]
  ]
 },
 "sk": [
  "Draw the warehouse from above. Mark the truck and the shelves.",
  "Draw the way for 1 box. Write the distance in mm.",
  "Draw the claw: open, closed, and up."
 ],
 "order": [
  "One box, from truck to shelf",
  [
   [
    "search",
    "Find the box"
   ],
   [
    "move",
    "Drive to it"
   ],
   [
    "hand",
    "Close the claw"
   ],
   [
    "arrow-up",
    "Lift the arm"
   ],
   [
    "truck",
    "Drive to the shelf"
   ],
   [
    "check",
    "Put it down and go back"
   ]
  ]
 ],
 "spot": [
  [
   "The claw breaks the box.",
   [
    "Use less force",
    "Use a bigger box",
    "Close it faster"
   ]
  ],
  [
   "The robot falls forward with a box.",
   [
    "Keep the arm low when it drives",
    "Lift higher",
    "Drive faster"
   ]
  ],
  [
   "A wheel moves from side to side.",
   [
    "Turn it off and make the screws tight",
    "Add tape",
    "Drive slowly for ever"
   ]
  ],
  [
   "It stops in a new place each time.",
   [
    "Use the sensor, not only the time",
    "Add more boxes",
    "Change the floor"
   ]
  ]
 ],
 "quiz": [
  [
   "Why keep the arm low when you drive?",
   [
    "The robot is less likely to fall",
    "It looks better",
    "It is louder"
   ]
  ],
  [
   "An Optical Sensor is good for…",
   [
    "Colors",
    "Weight",
    "Smell"
   ]
  ],
  [
   "You want to work on the gears. First you…",
   [
    "Turn off the robot",
    "Run the code",
    "Hold the wheel"
   ]
  ],
  [
   "The motor makes a noise but the claw is stopped. You…",
   [
    "Stop it. It pushes too hard",
    "Wait for an hour",
    "Add a battery"
   ]
  ]
 ],
 "own": [
  {
   "n": "VEXcode EXP",
   "btn": "Open VEXcode EXP",
   "url": "https://codeexp.vex.com/",
   "need": "Kit: VEX EXP. Parts: Brain, 4 Motors, claw, Distance Sensor, Optical Sensor. Software: VEXcode EXP in Chrome or Edge. Ask your host for the kit.",
   "tut": [
    "vexp",
    "vexp2",
    "vexp3"
   ],
   "map": [
    "1fr 1.9fr 1fr",
    "\"bar bar bar\" \"blocks code dev\"",
    {
     "bar": "File, Brain, Download, Run",
     "blocks": "Blocks",
     "code": "Your code",
     "dev": "Devices and your robot"
    }
   ]
  }
 ],
 "setup": [
  "Kit: VEX EXP Education Kit, 1 for each team of 2 to 4. VEX made it for grades 8 to 12. It has metal parts and small screws.",
  "Build: the BaseBot, then the Clawbot, from the VEX EXP build guides. Plan 2 or 3 lessons for the build, or build the base before class.",
  "Software: VEXcode EXP, free in the browser. Charge the Batteries and update the Brains the day before.",
  "Use light boxes that fit in the claw, 2 colors. Tape the truck and 2 shelves on the floor.",
  "Safety glasses when students cut or screw metal. Look for sharp edges.",
  "Nobody tried these steps with your kits yet. Run them one time before class."
 ],
 "nx": [
  [
   "",
   "Open VEXcode EXP",
   "You code your robot here.",
   [
    "Put on safety glasses when you work with metal and screws.",
    "Open <b>VEXcode EXP</b>. Make a new <b>Blocks</b> project. Save it.",
    "Turn on the Brain. Join it to the computer with the cable."
   ]
  ],
  [
   "dev",
   "Build the robot",
   "Two people check each screw.",
   [
    "Build the <b>Clawbot</b> from the guide. Ask your host for it.",
    "Put the Distance Sensor at the front. Put the Optical Sensor near the claw.",
    "Turn the robot off before you put your fingers near gears."
   ]
  ],
  [
   "dev",
   "Tell the code about your robot",
   "Each part has a port number.",
   [
    "Open <b>Devices</b>. Add the <b>Drivetrain</b>, the arm motor and the claw motor.",
    "Add the <b>Distance</b> and the <b>Optical</b> sensor.",
    "Check: do the numbers match the real cables?"
   ]
  ],
  [
   [
    "blocks",
    "code"
   ],
   "Move the claw",
   "Test it with no box first.",
   [
    "Add a <b>spin for</b> block for the claw. Start with a small number.",
    "Make the motor speed low. Does it open and close softly?",
    "Do the same for the arm: up and down."
   ]
  ],
  [
   [
    "blocks",
    "code"
   ],
   "Find the box",
   "Drive until it is near.",
   [
    "Add <b>drive</b>. Then add a <b>wait until</b> block.",
    "Wait until the object distance is less than your number.",
    "Add <b>stop driving</b>. Close the claw. Lift the arm a little."
   ]
  ],
  [
   [
    "blocks",
    "code"
   ],
   "Choose the shelf",
   "Color tells it where to go.",
   [
    "Add an <b>if then else</b> block. Ask the Optical Sensor: is it blue?",
    "Yes: drive to shelf 1. No: drive to shelf 2.",
    "Put the box down. Open the claw. Drive back."
   ]
  ],
  [
   "code",
   "Move {n} boxes",
   "Now it does the full job.",
   [
    "Put your blocks in a <b>repeat</b> loop. Write {n}.",
    "A friend puts a new box at the truck each time.",
    "Run it 5 times. Write how many boxes are on the right shelf."
   ]
  ],
  [
   "bar",
   "Save your code",
   "You need it at the end.",
   [
    "Save your project. Put the file in your Google Drive.",
    "Take a screenshot of your blocks.",
    "Take out the Battery. Put the robot on its shelf."
   ]
  ]
 ],
 "n": [
  2,
  3,
  4
 ],
 "pro": [
  "It moves {n} boxes with no hands.",
  "The code picks the shelf by color.",
  "No box falls or breaks.",
  "It stops when a person stands in its way.",
  "It works in 4 of 5 runs.",
  "You compare 2 claw speeds with numbers."
 ],
 "up": [
  [
   "dev",
   "Make a softer claw",
   "The hand is a design job too.",
   [
    "Add foam, rubber or cloth to the claw.",
    "Test it with a paper cup. Does the cup keep its shape?",
    "Draw the best claw. Write why it works."
   ]
  ],
  [
   "code",
   "Stop for people",
   "A warehouse robot works near people.",
   [
    "Look at the object distance while it drives to the shelf.",
    "A person is near: stop and wait. The person goes: drive again.",
    "Test it with a big box, not with a foot."
   ]
  ]
 ],
 "upq": [
  [
   "A safe warehouse robot…",
   [
    "Stops when a person is near",
    "Is the fastest one",
    "Has the biggest claw"
   ]
  ]
 ],
 "vid": "think",
 "apps": [
  "vexexphelp",
  "vexvr",
  "python"
 ],
 "test": "Let them choose the box. Ask: would you work next to this robot? Why?",
 "crit": [
  "My robot holds each box softly and takes it to the right shelf.",
  "I can explain how the robot knows where to stop."
 ],
 "must": {
  "build": "1 VEX EXP robot with a claw that moves {n} boxes to the right shelf.",
  "files": [
   [
    "video",
    "Video of 1 full run with no cuts"
   ],
   [
    "file",
    "VEXcode EXP project file"
   ],
   [
    "photo",
    "Photo of the robot with the ports marked"
   ],
   [
    "sheet",
    "Run table: 5 runs, boxes on the right shelf"
   ]
  ],
  "pass": [
   "It picks up, carries and puts down {n} boxes with no hands.",
   "A sensor tells it where to stop. Not only time.",
   "The code picks the shelf by color.",
   "It works in at least 3 of 5 runs (Pro: 4 of 5)."
  ],
  "not": "You drove it with the Controller, or a person put the box in the claw."
 },
 "safe": [
  "Put on safety glasses when you work with metal and screws.",
  "Turn the robot off before you put your fingers near gears.",
  "Take out the Battery. Put the robot on its shelf."
 ],
 "kit": [
  [
   "bot",
   "VEX EXP kit",
   "Brain, 4 Motors, claw, Distance Sensor, Optical Sensor, Battery.",
   "Ask your host. Share a school kit with a team, and take turns. You have VEX IQ or V5? Do that course."
  ],
  [
   "cable",
   "USB data cable",
   "It sends your code. Some cables only charge.",
   "Try another cable. Ask your host for one that sends data."
  ],
  [
   "glasses",
   "Safety glasses",
   "They protect your eyes the whole time.",
   "Stop here. Do not start without them. Ask your host for a pair."
  ],
  [
   "package",
   "Light boxes in 2 colors",
   "They fit in the claw.",
   "Fold them from paper. Color them."
  ],
  [
   "square",
   "Clear floor",
   "About 2 meters by 2 meters, with tape for the lines.",
   "Use a big table with a wall of books around it, or a hall."
  ]
 ]
};
