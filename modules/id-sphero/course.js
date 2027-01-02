/* Made by scripts/modules/build.mjs. Edit scripts/modules/courses instead. */
window.COURSE={
 "pw": "Industrial Designer",
 "id": "id-sphero",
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
 "t": "Sphero BOLT: Tiny Tour Guide",
 "lead": "A robot ball rolls over your map and tells the story of a place.",
 "ic": "map-pin",
 "badge": "Innovative Creator",
 "tab": "design",
 "save": "design",
 "noun": "robot tour",
 "film": 1,
 "make": "You make a big map. A robot ball gives a tour with {n} stops.",
 "eg": "A tour of old Bangkok. At the river, the ball shows a boat.",
 "parts": {
  "n": "6 words for a rolling robot",
  "i": [
   [
    "circle-dot",
    "Heading",
    "The way it goes, from 0 to 359 degrees",
    "Where is 0 on your map?",
    [
     "Up",
     "Right",
     "I will mark it"
    ]
   ],
   [
    "gauge",
    "Speed",
    "From 0 to 255",
    "How fast is a tour?",
    [
     "Slow: 40",
     "Medium: 80",
     "I will test it"
    ]
   ],
   [
    "timer",
    "Duration",
    "How many seconds it rolls",
    "How long is your first roll?",
    [
     "1 second",
     "2 seconds",
     "3 seconds"
    ]
   ],
   [
    "crosshair",
    "Aim",
    "You show the ball where the front is",
    "When do you aim?",
    [
     "Before each run",
     "Once a year",
     "Never"
    ]
   ],
   [
    "grid-3x3",
    "Light matrix",
    "8 x 8 small lights that make a picture",
    "What is your first picture?",
    [
     "A heart",
     "A boat",
     "A tree"
    ]
   ],
   [
    "megaphone",
    "Story",
    "What people learn at each stop",
    "What is your tour about?",
    [
     "My city",
     "Space",
     "The sea"
    ]
   ]
  ]
 },
 "sk": [
  "Draw the map. Mark the start and each stop.",
  "Draw a small 8 x 8 picture for each stop.",
  "Write 1 sentence for each stop."
 ],
 "order": [
  "From the start to stop 1",
  [
   [
    "crosshair",
    "Aim the ball"
   ],
   [
    "map",
    "Look at the map"
   ],
   [
    "move",
    "Roll to the stop"
   ],
   [
    "octagon-x",
    "Stop"
   ],
   [
    "image",
    "Show the picture"
   ],
   [
    "megaphone",
    "Tell the story"
   ]
  ]
 ],
 "spot": [
  [
   "The ball goes to the wrong side.",
   [
    "Aim it again at the start line",
    "Kick it",
    "Turn the map each time"
   ]
  ],
  [
   "It rolls too far on the smooth floor.",
   [
    "Use less speed and test again",
    "Use more speed",
    "Use a smaller map"
   ]
  ],
  [
   "The ball is at the stop, but nobody knows why.",
   [
    "Show a picture and say 1 sentence",
    "Roll away fast",
    "Play loud music"
   ]
  ],
  [
   "After 5 stops it is far off the map.",
   [
    "Small mistakes add up. Make the way shorter",
    "The ball is angry",
    "Add 5 more stops"
   ]
  ]
 ],
 "quiz": [
  [
   "You need to go back the same way. From 0 you turn to…",
   [
    "180 degrees",
    "90 degrees",
    "0 degrees"
   ]
  ],
  [
   "Distance is speed and…",
   [
    "Time",
    "Color",
    "Sound"
   ]
  ],
  [
   "Why aim before each run?",
   [
    "So 0 is the same way each time",
    "To charge it",
    "For fun"
   ]
  ],
  [
   "A good guide tells…",
   [
    "A short story for these people",
    "Everything",
    "Nothing"
   ]
  ]
 ],
 "own": [
  {
   "n": "Sphero Edu",
   "btn": "Open Sphero Edu",
   "url": "https://edu.sphero.com/",
   "need": "Kit: Sphero BOLT or BOLT+. Parts: big paper or cloth for the map, paint, tape, ruler. Software: Sphero Edu on an iPad, phone or computer with Bluetooth.",
   "tut": [
    "sphero",
    "sphero2"
   ],
   "map": [
    "1fr 2fr",
    "\"bar bar\" \"blocks code\"",
    {
     "bar": "Connect, Aim, Start",
     "blocks": "Blocks: move, lights, sounds, events",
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
  },
  {
   "n": "Nexus Studio",
   "btn": "Open Nexus Studio",
   "url": "https://nexusstudio.thetomorrowteacher.org/",
   "need": "Plan and draw here first. Sign in with your brand name or email, and your PIN.",
   "tut": [],
   "map": [
    "1fr 2fr 1fr",
    "\"tabs tabs tabs\" \"tools page look\"",
    {
     "tabs": "3D & Games, Design, Art, Pre-Production",
     "tools": "Tools",
     "page": "Your work",
     "look": "Settings"
    }
   ]
  }
 ],
 "setup": [
  "Kit: Sphero BOLT or BOLT+, 1 for each team of 2 or 3. Other Sphero balls work too, but they have no light matrix.",
  "Software: the Sphero Edu app on an iPad, phone, computer or Chromebook with Bluetooth. Update the robots before class.",
  "Map: paper or cloth, 1.5 m by 1.5 m or bigger, flat on the floor. Tape the edges.",
  "Put a number sticker on each robot, so each team connects to its own.",
  "Keep the robots off the stairs, out of water, and out of the way of feet.",
  "Nobody tried these steps with your robots yet. Run them one time before class."
 ],
 "nx": [
  [
   "",
   "Open Sphero Edu",
   "You code the ball here.",
   [
    "Open <b>Sphero Edu</b>. Make a new program. Pick <b>Blocks</b>.",
    "Connect your robot. Check its number.",
    "Keep the floor free. Nobody should step on the ball."
   ]
  ],
  [
   "bar",
   "Aim it",
   "Front is 0.",
   [
    "Put the ball on the start line. Tap <b>Aim</b>.",
    "Turn it until the blue light looks at you.",
    "Now 0 is away from you. Do this before each run."
   ]
  ],
  [
   [
    "blocks",
    "code"
   ],
   "Roll and stop",
   "3 numbers: heading, speed, time.",
   [
    "Under <b>on start program</b>, add a <b>roll</b> block.",
    "Write: 0 degrees, speed 60, 2 seconds. Add <b>stop</b> and a <b>delay</b> of 1 second.",
    "Measure how far it goes. Write it in a table."
   ]
  ],
  [
   "code",
   "Use your numbers",
   "Math in place of guessing.",
   [
    "Try 1, 2 and 3 seconds. Measure each one in cm.",
    "How far is 1 second? Use it to plan your way.",
    "Speed stays the same. Change only the time."
   ]
  ],
  [
   [
    "plan",
    "cut"
   ],
   "Make the big map",
   "At least 1.5 meters wide.",
   [
    "Draw {n} stops and the way. Tape the map flat.",
    "Paint it or glue pictures that you made.",
    "Mark the start line and the 0 arrow."
   ],
   0,
   1
  ],
  [
   [
    "blocks",
    "code"
   ],
   "Drive the tour",
   "1 stop at a time.",
   [
    "Add 1 roll block for each way. Measure the heading with a protractor.",
    "Add stop and delay at each place.",
    "Stop 1 is right? Only now code stop 2."
   ]
  ],
  [
   [
    "blocks",
    "code"
   ],
   "Show and tell",
   "Now it is a guide.",
   [
    "At each stop, add a <b>matrix</b> picture or text.",
    "Add a <b>speak</b> block, or record your own voice. Short sentences.",
    "Is the picture easy to see from 2 meters?"
   ]
  ],
  [
   "code",
   "Give {n} stops to a real group",
   "A guide needs people.",
   [
    "Give the tour to 3 people. Say nothing yourself.",
    "Ask: what did you learn? What was too fast?",
    "Fix 1 thing. Save your program in your Google Drive."
   ]
  ]
 ],
 "n": [
  3,
  5,
  7
 ],
 "pro": [
  "{n} stops in 1 run. The ball ends less than 15 cm from each mark.",
  "Each stop has its own picture that you drew.",
  "People learn 3 new facts.",
  "The tour has a start, a surprise and an end.",
  "It works in 2 languages.",
  "A visitor can choose: short tour or long tour."
 ],
 "up": [
  [
   "code",
   "Let the visitor choose",
   "Touch it to go on.",
   [
    "Find the event for a <b>collision</b>. It runs when somebody taps the ball.",
    "Wait at the stop until somebody taps it.",
    "Now each group has its own speed."
   ]
  ],
  [
   "code",
   "Make a stop block",
   "Write it once.",
   [
    "Make a <b>function</b>. Name it <b>show</b>.",
    "Put stop, picture, voice and delay in it.",
    "Use it at each stop."
   ]
  ]
 ],
 "upq": [
  [
   "5 rolls, and each one is 3 cm wrong. At the end you can be…",
   [
    "15 cm wrong",
    "3 cm wrong",
    "Right again"
   ]
  ]
 ],
 "vid": "design",
 "apps": [
  "spherohelp",
  "python"
 ],
 "test": "Give them the tour. Ask: tell me 2 things that you learned.",
 "crit": [
  "My robot stops at each place on the map.",
  "People learn something from my tour."
 ],
 "must": {
  "build": "1 floor map and 1 robot tour with {n} stops.",
  "files": [
   [
    "video",
    "Video of the full tour with no cuts"
   ],
   [
    "link",
    "Link to your Sphero Edu program"
   ],
   [
    "image",
    "Photo of your map from above"
   ],
   [
    "sheet",
    "Table: seconds and cm, from your tests"
   ]
  ],
  "pass": [
   "The ball stops at {n} places. It is less than 30 cm from each mark (Pro: 15 cm).",
   "Each stop has a picture or text on the lights, and 1 fact.",
   "Nobody touches the ball during the tour.",
   "You made the map."
  ],
  "not": "You drove the ball by hand with the app."
 },
 "safe": [
  "Keep the floor free. Nobody should step on the ball."
 ],
 "kit": [
  "hand",
  [
   "circle-dot",
   "Sphero BOLT or BOLT+",
   "It has the 8 x 8 lights.",
   "Another Sphero ball works. Put a small sign at each stop in place of the lights. Ask your host. Share a school kit with a team, and take turns."
  ],
  [
   "map",
   "Big paper or cloth",
   "1 and a half meters wide or more.",
   "Tape 12 sheets of paper together."
  ],
  [
   "ruler",
   "Ruler and protractor",
   "For cm and degrees.",
   "Use the heading wheel in the app."
  ]
 ]
};
