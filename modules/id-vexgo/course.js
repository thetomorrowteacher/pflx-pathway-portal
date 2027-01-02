/* Made by scripts/modules/build.mjs. Edit scripts/modules/courses instead. */
window.COURSE={
 "pw": "Industrial Designer",
 "id": "id-vexgo",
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
 "t": "VEX GO: Mars Rock Hunter",
 "lead": "Build a small rover. It picks up rocks and sorts them by color.",
 "ic": "rocket",
 "badge": "Problem Solver",
 "tab": "3d",
 "save": "world",
 "noun": "Mars rover",
 "film": 1,
 "make": "You build and code a VEX GO rover. It sorts {n} rocks.",
 "eg": "A rover that takes red rocks to the lab and leaves blue rocks at the base.",
 "parts": {
  "n": "6 parts of a rover",
  "i": [
   [
    "cpu",
    "Brain",
    "The computer that runs your code",
    "What color is your Brain light?",
    [
     "Green",
     "Another color",
     "I will check"
    ]
   ],
   [
    "cog",
    "Motor",
    "It turns the wheels",
    "How many motors move your rover?",
    [
     "1",
     "2",
     "3"
    ]
   ],
   [
    "magnet",
    "Electromagnet",
    "A magnet that you turn on and off with code",
    "What can it pick up?",
    [
     "A disk with metal inside",
     "Paper",
     "A plastic cup"
    ]
   ],
   [
    "eye",
    "Eye Sensor",
    "It sees colors and things that are near",
    "Where must it look?",
    [
     "Down at the disk",
     "Up",
     "Back"
    ]
   ],
   [
    "circle",
    "Disk",
    "Your “rock”. It is red, green or blue",
    "Which color do you want?",
    [
     "Red",
     "Green",
     "Blue"
    ]
   ],
   [
    "house",
    "Base",
    "The place where the rover starts and ends",
    "Where is your base?",
    [
     "In a corner",
     "In the middle",
     "At the side"
    ]
   ]
  ]
 },
 "sk": [
  "Draw Mars from above. Mark the base and each rock.",
  "Draw the way to each rock with arrows.",
  "Write where each color must go."
 ],
 "order": [
  "How a rover sorts a rock",
  [
   [
    "move",
    "Drive to the rock"
   ],
   [
    "magnet",
    "Turn on the magnet"
   ],
   [
    "eye",
    "Look at the color"
   ],
   [
    "git-branch",
    "Choose the right place"
   ],
   [
    "house",
    "Drive there"
   ],
   [
    "hand",
    "Let the rock go"
   ]
  ]
 ],
 "spot": [
  [
   "The rover drives past the rock.",
   [
    "Make the distance smaller",
    "Move the rock by hand",
    "Add a light"
   ]
  ],
  [
   "The magnet does not pick up the disk.",
   [
    "Drive nearer and try again",
    "Use glue",
    "Shout"
   ]
  ],
  [
   "A red rock goes to the blue place.",
   [
    "Check the color in your if block",
    "Paint the rock",
    "Use no colors"
   ]
  ],
  [
   "The rover turns a little too far each time.",
   [
    "Change the turn number and test",
    "Start from a new place",
    "Turn it off"
   ]
  ]
 ],
 "quiz": [
  [
   "An electromagnet is special because…",
   [
    "You can turn it on and off",
    "It is always on",
    "It has no metal"
   ]
  ],
  [
   "“If the rock is red, go left.” This is…",
   [
    "A choice in code",
    "A loop",
    "A bug"
   ]
  ],
  [
   "A real Mars rover needs code because…",
   [
    "It is too far to steer live",
    "It likes code",
    "Mars is red"
   ]
  ],
  [
   "You test the rover 5 times. Why?",
   [
    "One good run can be luck",
    "To empty the battery",
    "To make noise"
   ]
  ]
 ],
 "own": [
  {
   "n": "VEXcode GO",
   "btn": "Open VEXcode GO",
   "url": "https://codego.vex.com/",
   "need": "Kit: VEX GO. Parts: Brain, 2 Motors, Eye Sensor, Electromagnet, colored disks. Software: VEXcode GO in Chrome or Edge. Ask your host for the kit.",
   "tut": [
    "vgo",
    "vgo2"
   ],
   "map": [
    "1fr 1.9fr 1fr",
    "\"bar bar bar\" \"blocks code dev\"",
    {
     "bar": "File, Brain, Start, Stop",
     "blocks": "Blocks",
     "code": "Your code",
     "dev": "Your rover on the floor"
    }
   ]
  }
 ],
 "setup": [
  "Kit: VEX GO, 1 for each team of 2 or 3. VEX made it for younger students, so use it for the youngest players or as a first robot.",
  "Build: the Code Base 2.0 with Eye and Electromagnet, from the VEX GO build guides. It takes about 20 minutes.",
  "Software: VEXcode GO, free in the browser. Charge the Batteries and update the Brains the day before.",
  "Put down VEX GO tiles or a clean floor. Mark 1 base and 2 color places.",
  "VEX has free lessons with the same robot: Mars Rover, Exploring Mars Geology.",
  "Nobody tried these steps with your kits yet. Run them one time before class."
 ],
 "nx": [
  [
   "",
   "Open VEXcode GO",
   "You code your rover here.",
   [
    "Open <b>VEXcode GO</b>. Make a new project. Save it with your name.",
    "Turn on the Brain. Tap the <b>Brain</b> icon. Connect.",
    "Small parts stay on the table. Never put a part in your mouth."
   ]
  ],
  [
   "dev",
   "Build the rover",
   "Follow the guide from your host.",
   [
    "Build the <b>Code Base 2.0</b> with the Eye Sensor and the Electromagnet.",
    "Look: the Eye Sensor points down. The magnet is at the front.",
    "Pull each cable softly. Is it in?"
   ]
  ],
  [
   "blocks",
   "Tell the code about your rover",
   "The code must know your robot.",
   [
    "Open the robot settings. Pick the <b>Code Base</b> with Eye and Electromagnet.",
    "New blocks come on the left side. Find <b>Drivetrain</b> and <b>Magnet</b>.",
    "No new blocks? Ask your host."
   ]
  ],
  [
   [
    "blocks",
    "code"
   ],
   "Drive to a rock",
   "Measure first. Then code.",
   [
    "Measure from the base to the rock in mm.",
    "Put a <b>drive for</b> block under <b>when started</b>. Write your number.",
    "Tap <b>Start</b>. Does the magnet stop over the rock?"
   ]
  ],
  [
   [
    "blocks",
    "code"
   ],
   "Pick it up",
   "The magnet does the work.",
   [
    "Add <b>energize electromagnet</b>. Pick <b>boost</b>. The rock jumps up.",
    "Drive back to the base.",
    "Add the block again. Pick <b>drop</b>. The rock falls."
   ]
  ],
  [
   [
    "blocks",
    "code"
   ],
   "Sort by color",
   "Now the rover thinks.",
   [
    "Add an <b>if then else</b> block after you pick up the rock.",
    "Ask the Eye Sensor: does it <b>detect</b> red?",
    "Yes: drive to the red place. No: drive to the other place."
   ]
  ],
  [
   "code",
   "Sort {n} rocks",
   "One after the other.",
   [
    "Do the same for each rock. Test 1 rock at a time.",
    "Mix the colors. Does it still sort them right?",
    "Run it 5 times. Write a table: how many are right?"
   ]
  ],
  [
   "bar",
   "Save your code",
   "You need it at the end.",
   [
    "Save your project. Put the file in your Google Drive.",
    "Take a screenshot of your blocks.",
    "Turn off the Brain. Put all the parts back in the box."
   ]
  ]
 ],
 "n": [
  2,
  3,
  4
 ],
 "pro": [
  "It sorts {n} rocks with no hands.",
  "It works when a friend mixes the colors.",
  "Your code has a My Block for “pick up”.",
  "It works in 4 of 5 runs.",
  "You say how a real Mars rover does this job.",
  "You can show the 2 numbers that you changed most."
 ],
 "up": [
  [
   "code",
   "Make a pick-up block",
   "Write it once. Use it for each rock.",
   [
    "Open <b>My Blocks</b>. Make a block. Name it <b>pick up</b>.",
    "Put your drive and magnet blocks in it.",
    "Use it for each rock. Is your code shorter?"
   ]
  ],
  [
   "code",
   "Look for a rock",
   "The rover finds it with no number from you.",
   [
    "Use the block that drives <b>until</b> the Eye Sensor sees a thing.",
    "Put the rock in a new place on the same line.",
    "Does it stop at the rock each time?"
   ]
  ]
 ],
 "upq": [
  [
   "“Drive until you see a rock” is better than “drive 300 mm” when…",
   [
    "The rock can move",
    "The floor is blue",
    "You have no sensor"
   ]
  ]
 ],
 "vid": "think",
 "apps": [
  "vexgohelp",
  "vexvr"
 ],
 "test": "Let them put the rocks in new places. Ask: which color is hard for it?",
 "crit": [
  "My rover picks up and sorts the rocks with no hands.",
  "I can explain the choice that my code makes."
 ],
 "must": {
  "build": "1 VEX GO rover that picks up and sorts {n} rocks by color.",
  "files": [
   [
    "video",
    "Video of 1 full run with no cuts"
   ],
   [
    "file",
    "VEXcode GO project file"
   ],
   [
    "sheet",
    "Run table: 5 runs, rocks in the right place"
   ]
  ],
  "pass": [
   "It picks up {n} rocks with the magnet.",
   "Each rock goes to the place for its color. The code chooses.",
   "It works in at least 3 of 5 runs (Pro: 4 of 5)."
  ],
  "not": "A person moved the rover or a rock during the run."
 },
 "safe": [
  "Small parts stay on the table. Never put a part in your mouth."
 ],
 "kit": [
  [
   "bot",
   "VEX GO kit",
   "Brain, 2 Motors, Eye Sensor, Electromagnet, Battery and colored disks.",
   "Ask your host. Share a school kit with a team, and take turns. You have VEX IQ? Do “VEX Helper Robot”."
  ],
  [
   "square",
   "Clear floor",
   "About 2 meters by 2 meters, with tape for the lines.",
   "Use a big table with a wall of books around it, or a hall."
  ]
 ]
};
