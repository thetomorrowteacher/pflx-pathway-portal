/* Made by scripts/modules/build.mjs. Edit scripts/modules/courses instead. */
window.COURSE={
 "pw": "Industrial Designer",
 "id": "id-vexair",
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
 "t": "VEX AIR: First Mission",
 "lead": "Fly on the screen. Fly with your hands. Then let your code fly.",
 "ic": "plane",
 "badge": "Critical Thinker",
 "tab": "3d",
 "save": "world",
 "noun": "drone mission",
 "film": 1,
 "make": "You make a drone mission. Your code flies to {n} places.",
 "eg": "A drone that looks at 3 roofs after a storm and comes home.",
 "parts": {
  "n": "6 words for pilots",
  "i": [
   [
    "arrow-up",
    "Throttle",
    "Up and down",
    "How high will you fly?",
    [
     "50 cm",
     "1 meter",
     "1 and a half meters"
    ]
   ],
   [
    "rotate-cw",
    "Yaw",
    "It turns and looks to a new side",
    "Where does it look first?",
    [
     "To the goal",
     "To the left",
     "To the right"
    ]
   ],
   [
    "arrow-right",
    "Pitch and roll",
    "It moves to the front, back or side",
    "Which one is hard for you?",
    [
     "Front and back",
     "Left and right",
     "Both"
    ]
   ],
   [
    "lock",
    "Propeller Lock",
    "It keeps the blades still when you hold the drone",
    "When is it on?",
    [
     "Each time I hold it",
     "Never",
     "Only at night"
    ]
   ],
   [
    "users",
    "Crew",
    "A Pilot, a Co-Pilot and an Observer",
    "What is your first job?",
    [
     "Pilot",
     "Co-Pilot",
     "Observer"
    ]
   ],
   [
    "octagon-x",
    "“CUT!”",
    "The word that stops the flight",
    "Who can say it?",
    [
     "Everybody",
     "Only the host",
     "Only the Pilot"
    ]
   ]
  ]
 },
 "sk": [
  "Draw the room from above. Mark the start and each place.",
  "Draw the way with arrows. Write the height and the distance.",
  "Mark where the crew stands. Mark where nobody can go."
 ],
 "order": [
  "A safe flight",
  [
   [
    "clipboard-check",
    "Check the drone and the battery"
   ],
   [
    "users",
    "Clear the room"
   ],
   [
    "lock-open",
    "Unlock the blades. Step back"
   ],
   [
    "plane",
    "Take off"
   ],
   [
    "map-pin",
    "Fly the mission"
   ],
   [
    "lock",
    "Land. Wait. Lock the blades"
   ]
  ]
 ],
 "spot": [
  [
   "A friend walks into the flight space.",
   [
    "Say “CUT!” and land",
    "Fly over them",
    "Go faster"
   ]
  ],
  [
   "The drone moves to the side a little.",
   [
    "Land and check for wind from a fan",
    "Hold it with your hand",
    "Close your eyes"
   ]
  ],
  [
   "A blade has a small crack.",
   [
    "Do not fly. Tell your host",
    "Use tape",
    "Fly low"
   ]
  ],
  [
   "The battery is at 15%.",
   [
    "Land now and charge",
    "One more flight",
    "Fly higher"
   ]
  ]
 ],
 "quiz": [
  [
   "Where can this drone fly?",
   [
    "Inside, under 2 and a half meters",
    "Outside, over the street",
    "Near a pool"
   ]
  ],
  [
   "Who can stop the flight?",
   [
    "Everybody in the room",
    "Only the Pilot",
    "Nobody"
   ]
  ],
  [
   "Why use the simulator first?",
   [
    "A crash on the screen hurts nobody",
    "It is louder",
    "It has better colors"
   ]
  ],
  [
   "Before you touch the drone, the blades must be…",
   [
    "Stopped and locked",
    "Fast",
    "Warm"
   ]
  ]
 ],
 "own": [
  {
   "n": "VEXcode AIR",
   "btn": "Open VEXcode AIR",
   "url": "https://codeair.vex.com/",
   "need": "Kit: VEX AIR Drone with its controller. Software: VEXcode AIR in Chrome or Edge. Fly only inside. Your host must be in the room.",
   "tut": [
    "vair"
   ],
   "map": [
    "1fr 1.6fr 1fr",
    "\"bar bar safe\" \"blocks code crew\" \"sim sim crew\"",
    {
     "bar": "File, drone, Run",
     "safe": "Flight space: stay behind the line",
     "blocks": "Blocks",
     "code": "Your code",
     "sim": "Flight Simulator",
     "crew": "The drone and your crew"
    }
   ]
  }
 ],
 "setup": [
  "Kit: VEX AIR Drone with its One Stick Controller, 1 for each team of 3. VEX made it for grades 9 and up. The simulator needs no drone.",
  "Software: VEXcode AIR, free in the browser. It has the Flight Simulator. Update the drone and the controller before class.",
  "Space: inside only, never higher than 2.5 m (8 feet). At least 1.5 m (5 feet) free on all sides and above. Turn off fans. Good light.",
  "Crew: 1 Pilot, 1 Co-Pilot, 1 Observer. Safety glasses, and long hair tied back. Everybody can say “CUT!”.",
  "Batteries: an adult looks at them before each lesson. Use only the VEX charger. Never charge a battery that is hot, wet or broken.",
  "Check your school rules for drones. Do not film people with the drone. VEX also has free flight courses. Block names can change: try the steps first."
 ],
 "nx": [
  [
   "safe",
   "Learn the crew rules",
   "Everybody can stop a flight.",
   [
    "Put on safety glasses. Tie back long hair.",
    "Stand behind the line. Keep 1 and a half meters free on all sides.",
    "Say “CUT!” when something is wrong. The Pilot lands at once."
   ]
  ],
  [
   "sim",
   "Fly on the screen",
   "Crash here. It is free.",
   [
    "Open <b>VEXcode AIR</b>. Open the <b>Flight Simulator</b>.",
    "Take off. Go up, down, left and right. Land on the pad.",
    "Land softly 3 times in a row. Show your host."
   ]
  ],
  [
   "crew",
   "Check the real drone",
   "Pilots use a list each time.",
   [
    "Keep the <b>Propeller Lock</b> on. Look at each blade. Is it clean and whole?",
    "Look at the battery. Is it full, dry and cool?",
    "Your host says yes. Now put the drone on the pad."
   ]
  ],
  [
   "crew",
   "Fly with your hands",
   "Low and slow.",
   [
    "Unlock the blades. Step back behind the line.",
    "Take off. Stay at 1 meter for 10 seconds. Land.",
    "Change jobs. Each person in the crew flies 1 time."
   ]
  ],
  [
   [
    "blocks",
    "code"
   ],
   "Let the code fly",
   "Up. Wait. Down.",
   [
    "Connect the drone. Make a <b>Blocks</b> project.",
    "Add <b>take off to</b> 500 mm. Wait 1 second. Add <b>land</b>.",
    "Everybody stands behind the line. Tap <b>Run</b>. One person is ready to stop it."
   ]
  ],
  [
   [
    "blocks",
    "code"
   ],
   "Code the mission",
   "Go to {n} places.",
   [
    "Measure the way in the real room.",
    "Add <b>move for</b> blocks for the distance. Add <b>turn for</b> blocks for the side.",
    "Stay 2 seconds at each place. Test it with 1 place first."
   ]
  ],
  [
   "safe",
   "Fly the full mission",
   "Start, {n} places, home.",
   [
    "Use your check list. Clear the room. Say “Flying!”.",
    "Run it. The Observer writes how far it lands from each mark.",
    "Land. Wait until the blades stop. Put the lock on."
   ]
  ],
  [
   "bar",
   "Save your code",
   "You need it at the end.",
   [
    "Save your project. Put the file in your Google Drive.",
    "Write the 3 numbers that you changed.",
    "Put the drone in its box. Give the battery to your host."
   ]
  ]
 ],
 "n": [
  2,
  3,
  4
 ],
 "pro": [
  "It flies to {n} places and comes home.",
  "It lands less than 20 cm from the pad.",
  "Your check list has 8 points or more, and a new crew can use it.",
  "It works in 4 of 5 flights.",
  "It carries or drops something, or it looks for something.",
  "You name 1 good use and 1 bad use of drones."
 ],
 "up": [
  [
   "sim",
   "Make it harder on the screen",
   "Practice the thing that you can’t do yet.",
   [
    "Pick the move that is hard for you.",
    "Do it 10 times in the simulator.",
    "Write your best score and your first score."
   ]
  ],
  [
   "code",
   "Fly a shape",
   "Code makes straight lines.",
   [
    "Use a <b>repeat</b> loop to fly a square.",
    "Change 1 number. Can you make it bigger?",
    "Stay lower than 2 meters. Your host checks the code first."
   ]
  ]
 ],
 "upq": [
  [
   "Code can fly the drone. Why do we need a crew?",
   [
    "People see danger that the code does not know",
    "To carry it",
    "To clap"
   ]
  ]
 ],
 "vid": "think",
 "apps": [
  "vexairhelp",
  "python"
 ],
 "test": "Give them your check list. Can they make a safe flight? Where do they stop?",
 "crit": [
  "My crew flies safely. Everybody knows how to stop.",
  "My code flies to each place and lands."
 ],
 "must": {
  "build": "1 drone mission in code: take off, {n} places, land. And 1 check list for the crew.",
  "files": [
   [
    "video",
    "Video of 1 full code flight. Show the drone, not faces"
   ],
   [
    "file",
    "VEXcode AIR project file"
   ],
   [
    "doc",
    "Crew check list with your mission map"
   ],
   [
    "sheet",
    "Flight table: 5 flights, how far from each mark"
   ]
  ],
  "pass": [
   "Your host saw 3 soft landings in the simulator before the real flight.",
   "The code flies to {n} places and lands. No hands on the controller.",
   "It lands less than 50 cm from the pad in 3 of 5 flights (Pro: 20 cm, 4 of 5).",
   "The crew uses the check list in the video."
  ],
  "not": "It flew only in the simulator, or only with the controller."
 },
 "safe": [
  "Put on safety glasses. Tie back long hair.",
  "Stand behind the line. Keep 1 and a half meters free on all sides.",
  "Say “CUT!” when something is wrong. The Pilot lands at once.",
  "Keep the <b>Propeller Lock</b> on. Look at each blade. Is it clean and whole?",
  "Look at the battery. Is it full, dry and cool?",
  "Your host says yes. Now put the drone on the pad.",
  "Unlock the blades. Step back behind the line.",
  "Everybody stands behind the line. Tap <b>Run</b>. One person is ready to stop it.",
  "Use your check list. Clear the room. Say “Flying!”.",
  "Land. Wait until the blades stop. Put the lock on.",
  "Put the drone in its box. Give the battery to your host.",
  "Stay lower than 2 meters. Your host checks the code first."
 ],
 "kit": [
  [
   "plane",
   "VEX AIR drone and controller",
   "It flies only inside.",
   "Fly all lessons in the simulator, and share 1 school drone for the last flight. No drone at school? Do “VEX GO” or “mBot2”."
  ],
  [
   "user-check",
   "An adult in the room",
   "No adult, no flight.",
   "Wait for your host. Do the plan and the drawing first."
  ],
  [
   "glasses",
   "Safety glasses",
   "They protect your eyes the whole time.",
   "Stop here. Do not start without them. Ask your host for a pair."
  ],
  [
   "square",
   "A free room",
   "1 and a half meters free on all sides and above. No fans.",
   "Ask for the gym or the hall."
  ],
  [
   "map-pin",
   "Paper marks",
   "They show the places for your mission.",
   "Use plates or books. Keep them flat."
  ]
 ]
};
