/* Made by scripts/modules/build.mjs. Edit scripts/modules/courses instead. */
window.COURSE={
 "pw": "Industrial Designer",
 "id": "id-vexv5",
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
 "t": "VEX V5: Match Day",
 "lead": "First it drives alone. Then you drive. Build a robot for a real match.",
 "ic": "trophy",
 "badge": "Critical Thinker",
 "tab": "3d",
 "save": "world",
 "noun": "match robot",
 "film": 1,
 "make": "You build a VEX V5 robot. It scores {n} objects with no driver.",
 "eg": "A 2 minute match: 15 seconds alone, then you take the Controller.",
 "parts": {
  "n": "6 words for match day",
  "i": [
   [
    "bot",
    "Autonomous",
    "The robot works alone with your code",
    "What does it do first?",
    [
     "Score 1 object",
     "Leave the start",
     "Pick up an object"
    ]
   ],
   [
    "gamepad-2",
    "Driver control",
    "You drive with the Controller",
    "Who drives?",
    [
     "I do",
     "My partner",
     "We take turns"
    ]
   ],
   [
    "cog",
    "Gear ratio",
    "It makes a motor stronger or faster",
    "What does your arm need?",
    [
     "To be strong",
     "To be fast",
     "Both"
    ]
   ],
   [
    "list-checks",
    "Strategy",
    "Your plan to get points",
    "What is your plan?",
    [
     "Few, but safe points",
     "Many fast points",
     "Stop the other team"
    ]
   ],
   [
    "book-open",
    "Engineering notebook",
    "The book with your ideas, tests and changes",
    "When do you write in it?",
    [
     "Each lesson",
     "After each test",
     "Both"
    ]
   ],
   [
    "battery",
    "Battery",
    "It gives the power",
    "Who charges it?",
    [
     "I do",
     "My partner",
     "My host"
    ]
   ]
  ]
 },
 "sk": [
  "Draw the field from above. Mark the goal and the objects.",
  "Draw the way for the 15 seconds alone.",
  "Draw the Controller. Write what each button does."
 ],
 "order": [
  "From an idea to a match",
  [
   [
    "book-open",
    "Read the rules"
   ],
   [
    "list-checks",
    "Make a plan"
   ],
   [
    "wrench",
    "Build the robot"
   ],
   [
    "code",
    "Code the first 15 seconds"
   ],
   [
    "gamepad-2",
    "Practice driving"
   ],
   [
    "clipboard-check",
    "Test, write, make it better"
   ]
  ]
 ],
 "spot": [
  [
   "It works at home. In the match it misses.",
   [
    "Test from the same start place many times",
    "Change all the code now",
    "Blame the field"
   ]
  ],
  [
   "The arm is too slow to lift.",
   [
    "Change the gears or lift less",
    "Push it by hand",
    "Paint it"
   ]
  ],
  [
   "Your driver presses the wrong button.",
   [
    "Put easy buttons together and practice",
    "Change the driver each minute",
    "Hide the Controller"
   ]
  ],
  [
   "The battery is empty in the last match.",
   [
    "Charge it and write a check list",
    "Drive less",
    "Turn off the lights"
   ]
  ]
 ],
 "quiz": [
  [
   "In the autonomous time, the driver…",
   [
    "Does not touch the Controller",
    "Drives fast",
    "Changes the code"
   ]
  ],
  [
   "A big gear on the arm and a small gear on the motor make it…",
   [
    "Stronger and slower",
    "Weaker and faster",
    "The same"
   ]
  ],
  [
   "Why write in a notebook?",
   [
    "To see what changed and why",
    "To fill pages",
    "To keep it secret"
   ]
  ],
  [
   "You have 10 minutes before the match. You…",
   [
    "Check screws, cables and battery",
    "Build a new robot",
    "Write new code"
   ]
  ]
 ],
 "own": [
  {
   "n": "VEXcode V5",
   "btn": "Open VEXcode V5",
   "url": "https://codev5.vex.com/",
   "need": "Kit: VEX V5. Parts: Brain, 4 Motors, claw, Controller, Battery. Software: VEXcode V5 in Chrome or Edge. Ask your host for the kit.",
   "tut": [
    "vv5",
    "vv52",
    "vv53"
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
  "Kit: VEX V5 Classroom Starter Kit or your competition parts, 1 for each team of 3 or 4. VEX made it for grades 9 to 12.",
  "Build: the V5 Clawbot from the VEX V5 build guides, or your own robot. Plan 3 lessons or more.",
  "Software: VEXcode V5, free in the browser. Update the Brain, the Controller and the radio before class.",
  "Field: 2 m by 2 m, a low wall or tape, 1 goal and 6 light objects. Want a real competition? Use the rules of this season from the VEX site.",
  "Batteries: use only the VEX charger. Stop using a battery that is hot, wet or broken.",
  "Nobody tried these steps with your kits yet. Run them one time before class."
 ],
 "nx": [
  [
   "",
   "Open VEXcode V5",
   "You code your robot here.",
   [
    "Open <b>VEXcode V5</b>. Open the example <b>Competition Template</b> for Blocks.",
    "Look for 3 blocks: <b>when started</b>, <b>when autonomous</b>, <b>when driver control</b>. Keep all 3.",
    "Save it with your team name."
   ]
  ],
  [
   "dev",
   "Build and check",
   "A loose screw loses matches.",
   [
    "Wear safety glasses. Build the <b>Clawbot</b> or your own robot.",
    "Turn the robot off before you put your fingers near gears or chains.",
    "Hold the robot up. Shake it softly. What moves?"
   ]
  ],
  [
   "dev",
   "Tell the code about your robot",
   "Motors first. Then the Controller.",
   [
    "Open <b>Devices</b>. Add the <b>Drivetrain</b>, the arm and the claw.",
    "Add the <b>Controller</b>. Pick how the sticks drive.",
    "Give the arm 2 buttons. Give the claw 2 buttons."
   ]
  ],
  [
   "bar",
   "Drive it",
   "Learn your robot.",
   [
    "Tap <b>Download</b>. Take out the cable. Run it on the floor.",
    "Drive around 3 cups and back. Time it.",
    "Pick up 1 object. Put it in the goal. Do it 5 times."
   ]
  ],
  [
   [
    "blocks",
    "code"
   ],
   "Leave the start alone",
   "Your hands stay off.",
   [
    "Under <b>when autonomous</b>, add <b>drive for</b> and <b>turn for</b> blocks.",
    "Measure the field. Write real numbers in mm and degrees.",
    "Start from the same place each time. Mark it with tape."
   ]
  ],
  [
   "code",
   "Score alone",
   "{n} objects in 15 seconds.",
   [
    "Close the claw. Lift the arm. Drive to the goal. Open the claw.",
    "Test 1 move at a time. Then run all of it.",
    "Need more time? Cut a move that gives no points."
   ]
  ],
  [
   "bar",
   "Play 3 matches",
   "15 seconds alone. 1 minute 45 with a driver.",
   [
    "A friend starts the clock. Nobody steps on the field during a match.",
    "Write the points for each match.",
    "Change 1 thing after each match. Write why in your notebook."
   ]
  ],
  [
   "bar",
   "Save your work",
   "You need it at the end.",
   [
    "Save your project. Put the file in your Google Drive.",
    "Take photos of your notebook pages.",
    "Take out the Battery. Put it on its charger."
   ]
  ]
 ],
 "n": [
  1,
  2,
  3
 ],
 "pro": [
  "It scores {n} objects with no driver.",
  "It scores alone in 4 of 5 tries.",
  "You made 1 part of the robot your own, and it gives more points.",
  "Your points go up from match 1 to match 3.",
  "Your notebook shows 3 problems and how you fixed them.",
  "A new driver can learn your buttons in 1 minute."
 ],
 "up": [
  [
   "dev",
   "Make 1 part better",
   "Your design. Not the guide.",
   [
    "Pick the part that loses the most time.",
    "Draw 2 new ideas for it. Build the best one.",
    "Time the old one and the new one. Which is faster?"
   ]
  ],
  [
   "code",
   "Slow down for soft moves",
   "Fast is not always more points.",
   [
    "Set the drive speed high for long ways. Set it low near the goal.",
    "Test it 5 times with each speed.",
    "Write both scores in your notebook."
   ]
  ]
 ],
 "upq": [
  [
   "You change 3 things and it gets worse. What is the problem?",
   [
    "You do not know which change was bad",
    "You need 4 changes",
    "The robot is tired"
   ]
  ]
 ],
 "vid": "think",
 "apps": [
  "vexv5help",
  "vexvr",
  "python"
 ],
 "test": "Play 1 match with them. Ask: which part of my robot would you change?",
 "crit": [
  "My robot scores alone, and I can score with the Controller.",
  "My notebook shows what I changed and why."
 ],
 "must": {
  "build": "1 VEX V5 robot that plays a full match and scores {n} objects with no driver.",
  "files": [
   [
    "video",
    "Video of 1 full match with no cuts: 15 seconds alone, then you drive"
   ],
   [
    "file",
    "VEXcode V5 project file"
   ],
   [
    "photo",
    "3 or more notebook pages: plan, tests, changes"
   ],
   [
    "sheet",
    "Score table: 3 matches and 5 tries alone"
   ]
  ],
  "pass": [
   "It scores {n} objects alone. Nobody touches the Controller.",
   "It scores alone in at least 3 of 5 tries (Pro: 4 of 5).",
   "You score 1 more with the Controller.",
   "The notebook names 1 problem and your fix."
  ],
  "not": "It works only with the Controller."
 },
 "safe": [
  "Wear safety glasses. Build the <b>Clawbot</b> or your own robot.",
  "Turn the robot off before you put your fingers near gears or chains.",
  "A friend starts the clock. Nobody steps on the field during a match.",
  "Take out the Battery. Put it on its charger."
 ],
 "kit": [
  [
   "bot",
   "VEX V5 kit",
   "Brain, 4 Motors, claw, Controller, radio, Battery and the VEX charger.",
   "Ask your host. Share a school kit with a team, and take turns. You have VEX EXP? Do “Warehouse Robot”."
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
   "square",
   "A small field",
   "2 meters by 2 meters, 1 goal and 6 light objects.",
   "Use tape for the field, a box for the goal and paper balls."
  ],
  [
   "book-open",
   "Notebook",
   "You write plans, tests and changes.",
   "Use a Google Doc with photos."
  ],
  [
   "printer",
   "3D printer",
   "It can make 1 better part for your robot. You make an STL file. An adult runs the machine.",
   "Build the part from the kit, or from card first.",
   1,
   "pro"
  ]
 ]
};
