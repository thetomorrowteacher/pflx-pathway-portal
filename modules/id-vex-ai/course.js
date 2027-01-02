/* Made by scripts/modules/build.mjs. Edit scripts/modules/courses instead. */
window.COURSE={
 "pw": "Industrial Designer",
 "id": "id-vex-ai",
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
 "t": "Robot with Eyes",
 "lead": "Code a VEX AIM robot. It finds things with AI vision and brings them home.",
 "ic": "scan-eye",
 "badge": "Critical Thinker",
 "tab": "3d",
 "save": "world",
 "noun": "rescue robot",
 "film": 1,
 "make": "You code a robot that sees. It saves {n} barrels by itself.",
 "eg": "After a flood, a robot finds water barrels and takes them to the right house.",
 "parts": {
  "n": "6 words for robot vision",
  "i": [
   [
    "camera",
    "AI vision",
    "The robot uses a camera to know what it sees",
    "What must it find?",
    [
     "A blue barrel",
     "An orange barrel",
     "A ball"
    ]
   ],
   [
    "qr-code",
    "AprilTag",
    "A square code that tells the robot where it is",
    "What does your tag mean?",
    [
     "Home",
     "Hospital",
     "Danger"
    ]
   ],
   [
    "search",
    "Detect",
    "To find a thing in the picture",
    "Where will it look first?",
    [
     "To the left",
     "To the right",
     "All around"
    ]
   ],
   [
    "magnet",
    "Magnet",
    "It holds the barrel",
    "How will it let go?",
    [
     "A soft kick",
     "It drives back",
     "I will test both"
    ]
   ],
   [
    "gauge",
    "Confidence",
    "How sure the AI is",
    "How sure is sure enough?",
    [
     "50%",
     "70%",
     "90%"
    ]
   ],
   [
    "repeat",
    "Loop",
    "Code that runs again and again",
    "When does it end?",
    [
     "All barrels are home",
     "After 1 minute",
     "When I tap Stop"
    ]
   ]
  ]
 },
 "sk": [
  "Draw the field from above. Put in the robot, the barrels and the tags.",
  "Draw the way that the robot will take.",
  "Write what it does if it sees nothing."
 ],
 "order": [
  "How a robot finds a thing",
  [
   [
    "rotate-cw",
    "Turn and look"
   ],
   [
    "camera",
    "Take a picture"
   ],
   [
    "search",
    "Find the object"
   ],
   [
    "move",
    "Move to it"
   ],
   [
    "magnet",
    "Pick it up"
   ],
   [
    "house",
    "Bring it home"
   ]
  ]
 ],
 "spot": [
  [
   "The robot sees a red shoe. It thinks it is a barrel.",
   [
    "Clean the field and check again",
    "Paint the shoe",
    "Turn off the camera"
   ]
  ],
  [
   "It is dark. The robot finds nothing.",
   [
    "Add light",
    "Drive faster",
    "Add more barrels"
   ]
  ],
  [
   "The robot looks forever.",
   [
    "Tell it what to do if it sees nothing",
    "Wait for an hour",
    "Hide the tag"
   ]
  ],
  [
   "It goes to the wrong tag.",
   [
    "Check the tag number in your code",
    "Add a hat",
    "Make the tag dirty"
   ]
  ]
 ],
 "quiz": [
  [
   "How does this robot know a barrel?",
   [
    "AI learned from many pictures",
    "It can smell it",
    "It asks a friend"
   ]
  ],
  [
   "An AprilTag helps a robot to…",
   [
    "Know a place",
    "Charge",
    "Sing"
   ]
  ],
  [
   "Can robot eyes be wrong?",
   [
    "Yes. So we test them",
    "No, never",
    "Only on Monday"
   ]
  ],
  [
   "What should a rescue robot do when it is not sure?",
   [
    "Stop and ask a person",
    "Guess and go fast",
    "Turn off"
   ]
  ]
 ],
 "own": [
  {
   "n": "VEXcode AIM",
   "btn": "Open VEXcode AIM",
   "url": "https://codeaim.vex.com/",
   "need": "It runs in your browser. Use Chrome or Edge. You also need a VEX AIM robot, 2 barrels and the AprilTags from the kit. Ask your host.",
   "tut": [
    "vaim"
   ],
   "map": [
    "1fr 1.9fr 1fr",
    "\"bar bar bar\" \"blocks code mon\"",
    {
     "bar": "File, robot, Run",
     "blocks": "Blocks",
     "code": "Your code",
     "mon": "Monitor: what the robot sees"
    }
   ]
  }
 ],
 "setup": [
  "Charge the VEX AIM robots. Check that each robot joins to a computer in VEXcode AIM.",
  "Each team needs 1 robot, 4 barrels, and AprilTags 0 and 1. Make a clear field on the floor.",
  "Keep bright sun and other orange or blue things off the field.",
  "Try the steps one time yourself. Block names can change after an update."
 ],
 "nx": [
  [
   "",
   "Open VEXcode AIM",
   "You code your robot here.",
   [
    "Open <b>VEXcode AIM</b>. Make a new <b>Blocks</b> project.",
    "Turn on your robot. Connect it.",
    "Give your project a name."
   ]
  ],
  [
   "mon",
   "See what it sees",
   "Look through the robot’s eyes.",
   [
    "Open the <b>Monitor</b>. Find the <b>AI Vision Dashboard</b>.",
    "Put a barrel in front. What name does it show?",
    "Move it far away. When does the robot lose it?"
   ]
  ],
  [
   [
    "blocks",
    "code"
   ],
   "Find a barrel",
   "Turn until you see one.",
   [
    "Under <b>when started</b>, add a <b>turn until object</b> block.",
    "Pick the color of your barrel.",
    "Run it 3 times. Start from a new place each time."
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
    "Add a <b>get object</b> block. Pick the same barrel.",
    "Run it. Does the barrel stay on the robot?",
    "Too fast? Make the speed lower."
   ]
  ],
  [
   [
    "blocks",
    "code"
   ],
   "Bring it home",
   "The tag is the house.",
   [
    "Add <b>turn until object</b>. Pick your AprilTag.",
    "Add <b>move to object</b>. Pick the same tag.",
    "Add a soft kick from the <b>Kicker</b> blocks. Now the barrel is free."
   ]
  ],
  [
   "code",
   "Save {n} barrels",
   "Do it again and again.",
   [
    "Put your blocks in a <b>repeat</b> loop. Write {n}.",
    "After each barrel, drive back a little.",
    "Run it. Write how many barrels get home."
   ]
  ],
  [
   "bar",
   "Save your code",
   "Keep it safe. You need it at the end.",
   [
    "Save your project. Put the file in your Google Drive.",
    "Take a screenshot of your blocks.",
    "Film one full rescue."
   ]
  ]
 ],
 "n": [
  1,
  2,
  4
 ],
 "pro": [
  "It saves {n} barrels with no help.",
  "Blue goes to one tag. Orange goes to the other tag.",
  "It knows what to do when it sees nothing.",
  "You test it in 2 kinds of light and write the scores.",
  "A person can stop it fast.",
  "You can say one thing that this AI must never decide alone."
 ],
 "up": [
  [
   "code",
   "Sort by color",
   "Two colors. Two homes.",
   [
    "Use an <b>if then</b> block. Ask: do I see a blue barrel?",
    "Yes: take it to tag 0. No: look for orange.",
    "Take orange to tag 1."
   ]
  ],
  [
   "mon",
   "Try to fool it",
   "Find what it gets wrong.",
   [
    "Show it 5 things that are not barrels.",
    "Write what it says for each one.",
    "Change your field or your code so it makes fewer mistakes."
   ]
  ],
  [
   "code",
   "Look at the Python",
   "Blocks have a secret language.",
   [
    "Find the button that shows the <b>Python</b> code.",
    "Find the line for <b>move to object</b>.",
    "Change one number. What happens?"
   ]
  ]
 ],
 "upq": [
  [
   "You test the robot in new light. Why?",
   [
    "The real world changes",
    "To save power",
    "For a nice photo"
   ]
  ]
 ],
 "vid": "ai1",
 "apps": [
  "vexaim",
  "vexvr",
  "teach"
 ],
 "test": "Let them move the barrels first. Ask: when should a person take over?",
 "crit": [
  "My robot finds the right thing and brings it home.",
  "I know when its eyes are wrong, and I planned for it."
 ],
 "must": {
  "build": "1 VEX AIM program that saves {n} barrels.",
  "files": [
   [
    "video",
    "Video of 1 full rescue with no cuts"
   ],
   [
    "file",
    "VEXcode AIM project file"
   ],
   [
    "sheet",
    "Run table: 5 runs, with the light in the room"
   ]
  ],
  "pass": [
   "It finds, picks up and brings home {n} barrels with no hands.",
   "A person can stop it.",
   "You name 1 time its eyes were wrong, and how you fixed it."
  ],
  "not": "A person moved the robot or a barrel during the run."
 },
 "kit": [
  [
   "bot",
   "VEX AIM robot",
   "It has the camera and the magnet.",
   "Ask your host. Share a school kit with a team, and take turns. No robot? Do “AI Recycling Sorter”. It needs only a camera."
  ],
  [
   "package",
   "Barrels and AprilTags",
   "They come with the robot. You need up to 4 barrels and 2 tags.",
   "Borrow barrels from another team. Ask your host to print the tags."
  ],
  [
   "square",
   "Clear floor",
   "About 2 meters by 2 meters, with tape for the lines.",
   "Use a big table with a wall of books around it, or a hall."
  ]
 ]
};
