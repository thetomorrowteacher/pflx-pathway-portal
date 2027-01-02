/* Made by scripts/modules/build.mjs. Edit scripts/modules/courses instead. */
window.COURSE={
 "pw": "Industrial Designer",
 "id": "id-mbot",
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
 "t": "mBot2: Delivery City",
 "lead": "A robot follows the road, stops at each house and waits for people.",
 "ic": "truck",
 "badge": "Problem Solver",
 "tab": "3d",
 "save": "world",
 "noun": "delivery robot",
 "film": 1,
 "make": "You build a small city and a robot. It brings {n} packages.",
 "eg": "A robot that brings lunch to 3 houses and stops for a child on the road.",
 "parts": {
  "n": "6 parts of a delivery robot",
  "i": [
   [
    "cpu",
    "CyberPi",
    "The brain with a screen, lights and sound",
    "What does the screen show?",
    [
     "A happy face",
     "The next house",
     "The time"
    ]
   ],
   [
    "cog",
    "Encoder motors",
    "Motors that count how far they turn",
    "How fast in the city?",
    [
     "Slow: 30",
     "Medium: 50",
     "I will test it"
    ]
   ],
   [
    "scan-line",
    "Quad RGB sensor",
    "4 eyes that look at the road",
    "What color is your road?",
    [
     "Black",
     "Blue",
     "I will test it"
    ]
   ],
   [
    "ruler",
    "Ultrasonic sensor",
    "It sees things in front",
    "When does it stop?",
    [
     "At 10 cm",
     "At 15 cm",
     "At 20 cm"
    ]
   ],
   [
    "package",
    "Package box",
    "It holds what you bring",
    "What is in it?",
    [
     "Lunch",
     "A book",
     "Medicine"
    ]
   ],
   [
    "house",
    "House",
    "A stop on the road",
    "How does the robot know it?",
    [
     "A color on the road",
     "The distance",
     "A box at the side"
    ]
   ]
  ]
 },
 "sk": [
  "Draw your city from above: road, houses, start.",
  "Mark each stop with a color.",
  "Draw the box on the robot. How do people open it?"
 ],
 "order": [
  "1 delivery",
  [
   [
    "map",
    "Follow the line"
   ],
   [
    "eye",
    "Look for people"
   ],
   [
    "palette",
    "See the color of the house"
   ],
   [
    "octagon-x",
    "Stop"
   ],
   [
    "bell",
    "Say hello and wait"
   ],
   [
    "move",
    "Drive to the next house"
   ]
  ]
 ],
 "spot": [
  [
   "The robot leaves the line in the corner.",
   [
    "Drive slower and make the corner round",
    "Drive faster",
    "Take away the corner sensor"
   ]
  ],
  [
   "It stops at a shadow.",
   [
    "Teach the sensor the road again in this light",
    "Turn off the screen",
    "Drive at night"
   ]
  ],
  [
   "The package falls out.",
   [
    "Make the walls of the box higher",
    "Use a smaller robot",
    "Hold it"
   ]
  ],
  [
   "The code works with the cable. It stops without the cable.",
   [
    "Use Upload mode",
    "Use a longer cable",
    "Carry the computer"
   ]
  ]
 ],
 "quiz": [
  [
   "The line sensor looks at…",
   [
    "The floor",
    "The sky",
    "Your face"
   ]
  ],
  [
   "“Upload” means…",
   [
    "The code goes into the robot",
    "The robot goes up",
    "You send an email"
   ]
  ],
  [
   "A child runs on the road. Your robot must…",
   [
    "Stop, every time",
    "Ring and drive on",
    "Go faster"
   ]
  ],
  [
   "Why round corners?",
   [
    "The sensor can follow them",
    "They are cheaper",
    "Robots like circles"
   ]
  ]
 ],
 "own": [
  {
   "n": "mBlock",
   "btn": "Open mBlock",
   "url": "https://ide.mblock.cc/",
   "need": "Kit: mBot2 with CyberPi and its 2 sensors. Parts: USB cable, black tape, white paper, colored paper, small boxes. Software: mBlock in your browser or on a computer.",
   "tut": [
    "mbot",
    "mbot2"
   ],
   "map": [
    "1fr .9fr 1.6fr",
    "\"bar bar bar\" \"bot blocks code\" \"road blocks code\"",
    {
     "bar": "File, name, Connect, Upload",
     "bot": "Your robot and its sensors",
     "road": "Your city on the floor",
     "blocks": "Blocks and Extension",
     "code": "Your code"
    }
   ]
  },
  {
   "place": 1,
   "n": "the Maker Table",
   "need": "You need cardboard, tape, glue and scissors. Ask your host.",
   "tut": [
    "auto",
    "auto2"
   ],
   "map": [
    "1fr 1.4fr 1fr",
    "\"plan cut safe\" \"parts build test\"",
    {
     "plan": "Your sketch",
     "cut": "Cutting mat",
     "safe": "Safety",
     "parts": "Parts",
     "build": "Build",
     "test": "Test"
    }
   ]
  }
 ],
 "setup": [
  "Kit: mBot2 (also sold as mBot Neo), 1 for each team of 2 or 3, with CyberPi, ultrasonic sensor 2 and quad RGB sensor.",
  "Software: mBlock 5 in the browser or on a computer. Add the device CyberPi and the extension mBot2 Shield. Names of blocks can change.",
  "Charge the robots before class. The build from the box takes about 1 hour. Keep the screws in a cup.",
  "Road: black tape 2 to 3 cm wide on white paper, with round corners and no shine. Use colored paper for the stops.",
  "Teach the line sensor your road: follow the box guide for its small button. Do it again when the light changes.",
  "Nobody tried these steps with your kits yet. Run them one time before class."
 ],
 "nx": [
  [
   "",
   "Open mBlock",
   "You code your robot here.",
   [
    "Open <b>mBlock</b>. Add the device <b>CyberPi</b>.",
    "Tap <b>Extension</b>. Add <b>mBot2 Shield</b>.",
    "Join the robot with the cable. Tap <b>Connect</b>. Keep it off the edge of the table."
   ]
  ],
  [
   [
    "blocks",
    "code"
   ],
   "Make it drive",
   "Go. Turn. Stop.",
   [
    "Put the robot on the floor. Add a block that moves forward for 1 second.",
    "Add a turn of 90 degrees. Add a stop.",
    "Turn on <b>Upload</b> mode. Tap <b>Upload</b>. Pull out the cable and run it."
   ]
  ],
  [
   [
    "plan",
    "cut"
   ],
   "Build the city",
   "Every road needs a plan.",
   [
    "Put black tape on white paper. Make a loop with round corners.",
    "Put a small piece of colored paper on the road at each house.",
    "Build the houses from boxes. Cut away from your fingers."
   ],
   0,
   1
  ],
  [
   "bot",
   "Teach it the road",
   "The eyes must know your floor.",
   [
    "Put the line sensor over the line. Teach it, like in the box guide.",
    "Move the robot by hand over the line. Do the small lights change?",
    "Do it again when the light in the room changes."
   ]
  ],
  [
   [
    "blocks",
    "code"
   ],
   "Follow the line",
   "Left a little. Right a little.",
   [
    "In <b>forever</b>: both middle eyes see the line? Drive forward.",
    "Only the left eye sees it? Turn left a little. Only the right eye? Turn right.",
    "Start slowly. Go faster when 1 full loop works."
   ]
  ],
  [
   [
    "blocks",
    "code"
   ],
   "Stop for people",
   "Safety comes before speed.",
   [
    "Ask the ultrasonic sensor: is something nearer than 15 cm?",
    "Yes: stop and show a red light. No: follow the line.",
    "Test it with your hand 5 times. 5 of 5 must stop."
   ]
  ],
  [
   [
    "blocks",
    "code"
   ],
   "Find the houses",
   "Color means stop.",
   [
    "Ask the quad RGB sensor: do you see my color?",
    "Yes: stop, play a sound, show the name, wait 3 seconds.",
    "Drive over the color. Then follow the line again."
   ]
  ],
  [
   [
    "parts",
    "build"
   ],
   "Add the box",
   "Your design job.",
   [
    "Turn off the robot. Build a box that holds the package.",
    "It must not cover the sensors. It must come off with no tools.",
    "Put 1 package in. Drive 1 loop. Does it stay in?"
   ],
   0,
   1
  ],
  [
   "code",
   "Bring {n} packages",
   "1 run. No hands.",
   [
    "Put in {n} packages. Each person takes one at their house.",
    "Do 5 runs. Write how many packages come to the right house.",
    "Save your project. Put the file in your Google Drive."
   ]
  ]
 ],
 "n": [
  2,
  3,
  4
 ],
 "pro": [
  "{n} houses in 1 run, with no hands.",
  "It stops for a person in 5 of 5 tests.",
  "The screen or the sound says which house it is.",
  "Your box is laser cut, 3D printed, or made with folds and no tape.",
  "It works in 2 kinds of light.",
  "You say what happens to people who do this job today."
 ],
 "up": [
  [
   "code",
   "Make it smooth",
   "Less left-right-left-right.",
   [
    "Turn softly when the robot is only a little off the line.",
    "Turn hard when it is far off.",
    "Time 1 loop before and after."
   ]
  ],
  [
   "code",
   "Make a my-block for a house",
   "Write it once.",
   [
    "Make your own block. Name it <b>house</b>.",
    "Put stop, sound, screen and wait in it.",
    "Use it for each color. Change only the name."
   ]
  ]
 ],
 "upq": [
  [
   "A faster robot that leaves the road is…",
   [
    "Not better",
    "Better",
    "The winner"
   ]
  ]
 ],
 "vid": "think",
 "apps": [
  "mbothelp",
  "python"
 ],
 "test": "They wait at a house. Do they know the package is for them?",
 "crit": [
  "My robot brings each package to the right house.",
  "It stops for people every time."
 ],
 "must": {
  "build": "1 mBot2 with a box that you made, and a small city with {n} houses.",
  "files": [
   [
    "video",
    "Video of 1 full run with no cuts, and 1 stop for a hand"
   ],
   [
    "file",
    "mBlock project file"
   ],
   [
    "image",
    "Map of your city"
   ],
   [
    "sheet",
    "Table: 5 runs, packages at the right house"
   ]
  ],
  "pass": [
   "It follows the line for 1 full loop.",
   "It stops at {n} houses by itself.",
   "It stops for your hand in 4 of 5 tests (Pro: 5 of 5).",
   "It runs with no cable."
  ],
  "not": "It uses only times and turns, with no sensor."
 },
 "safe": [
  "Join the robot with the cable. Tap <b>Connect</b>. Keep it off the edge of the table.",
  "Build the houses from boxes. Cut away from your fingers.",
  "Turn off the robot. Build a box that holds the package."
 ],
 "kit": [
  "hand",
  [
   "bot",
   "mBot2 kit",
   "With CyberPi, ultrasonic sensor and quad RGB sensor. Charge it first.",
   "Ask your host. Share a school kit with a team, and take turns. You have LEGO or VEX IQ? Do that course."
  ],
  [
   "cable",
   "USB data cable",
   "It sends your code. Some cables only charge.",
   "Try another cable. Ask your host for one that sends data."
  ],
  [
   "minus",
   "Black tape and white paper",
   "The road. The tape is 2 to 3 cm wide.",
   "Draw the road with a thick black marker."
  ],
  [
   "palette",
   "Colored paper",
   "1 color for each house.",
   "Color white paper with markers."
  ],
  [
   "printer",
   "3D printer",
   "It can make the package box. You make an STL file. An adult runs the machine.",
   "Fold it from card, with no tape.",
   1,
   "pro"
  ],
  [
   "zap",
   "Laser cutter",
   "It can cut the box and the houses. You make an SVG cut file. An adult runs the machine.",
   "Cut them by hand from cardboard.",
   1,
   "pro"
  ]
 ]
};
