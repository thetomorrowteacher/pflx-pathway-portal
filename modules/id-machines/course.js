/* Made by scripts/modules/build.mjs. Edit scripts/modules/courses instead. */
window.COURSE={
 "pw": "Industrial Designer",
 "id": "id-machines",
 "look": {
  "bg": "lk-toys",
  "logo": [
   "lk-logo-makers",
   "Maker’s Space"
  ],
  "v": {
   "frame": "#ffd24a",
   "fr": "255,210,74",
   "line": "rgba(255,210,74,.38)",
   "mag": "#ff9ccb",
   "lb": "255,156,203",
   "rec": "#6fe6cd",
   "sup": "#6fe6cd",
   "bt": "111,230,205",
   "supSoft": "rgba(111,230,205,.14)",
   "recInk": "#120a1e",
   "h": "#a3247c",
   "hs": "#ffffff",
   "soft": "rgba(44,29,64,.82)",
   "soft2": "rgba(255,210,74,.22)",
   "bg": "#120a1e",
   "nv": "18,10,30",
   "mute": "#d6cbe6"
  }
 },
 "t": "Moving Machines",
 "lead": "Turn a handle. Make a tiny world move. No batteries.",
 "ic": "cog",
 "badge": "Innovative Creator",
 "tab": "3d",
 "save": "world",
 "noun": "moving machine",
 "film": 1,
 "make": "You build a tiny world in a box. A handle moves {n} things.",
 "eg": "A little city where a robot plants trees when you turn the handle.",
 "parts": {
  "n": "6 parts of a moving machine",
  "i": [
   [
    "rotate-cw",
    "Crank",
    "The handle that you turn",
    "Where is the handle?",
    [
     "On the right",
     "On the left",
     "At the back"
    ]
   ],
   [
    "minus",
    "Axle",
    "A stick that turns inside the box",
    "What is your axle?",
    [
     "A wood stick",
     "A straw",
     "A pencil"
    ]
   ],
   [
    "circle",
    "Cam",
    "A shape on the axle that pushes things up",
    "What shape is it?",
    [
     "An egg",
     "A circle, off center",
     "A snail"
    ]
   ],
   [
    "arrow-up",
    "Follower",
    "It sits on the cam and goes up and down",
    "What sits on top?",
    [
     "A bird",
     "A robot",
     "A wave"
    ]
   ],
   [
    "cog",
    "Gear",
    "A wheel with teeth that turns another wheel",
    "What does it change?",
    [
     "The speed",
     "The direction",
     "I do not use one"
    ]
   ],
   [
    "box",
    "Frame",
    "The box that holds it all",
    "How strong is it?",
    [
     "One layer",
     "Two layers",
     "Corners with tape"
    ]
   ]
  ]
 },
 "sk": [
  "Draw the scene on top of the box. What moves?",
  "Draw the inside. Put in the axle and the cams.",
  "Draw arrows: up and down, or round and round."
 ],
 "order": [
  "Build a moving box",
  [
   [
    "box",
    "Make the frame"
   ],
   [
    "minus",
    "Add the axle"
   ],
   [
    "circle",
    "Add a cam"
   ],
   [
    "arrow-up",
    "Add the follower"
   ],
   [
    "rotate-cw",
    "Turn the handle"
   ],
   [
    "palette",
    "Add your scene"
   ]
  ]
 ],
 "spot": [
  [
   "The bird does not go up.",
   [
    "Make the cam more like an egg",
    "Paint the bird",
    "Turn slower"
   ]
  ],
  [
   "The follower falls off the cam.",
   [
    "Make the follower wider than the cam",
    "Make the cam bigger than the box",
    "Use no follower"
   ]
  ],
  [
   "The box bends when you turn.",
   [
    "Add corners to make it strong",
    "Take off the sides",
    "Turn faster"
   ]
  ],
  [
   "The cam slides on the axle.",
   [
    "Glue it after you test it",
    "Add water",
    "Hold it with your hand"
   ]
  ]
 ],
 "quiz": [
  [
   "A cam changes round movement into…",
   [
    "Up and down movement",
    "Light",
    "Sound only"
   ]
  ],
  [
   "Why test before you glue?",
   [
    "You can still move the parts",
    "Glue costs a lot",
    "It looks better"
   ]
  ],
  [
   "Two gears touch. They turn…",
   [
    "In opposite directions",
    "In the same direction",
    "Never"
   ]
  ],
  [
   "A small gear turns a big gear. The big gear is…",
   [
    "Slower and stronger",
    "Faster",
    "Always stuck"
   ]
  ]
 ],
 "own": [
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
  "For each student: 1 small strong box (about 15 cm), thick cardboard, 2 wood sticks, 2 straws, glue and tape.",
  "An adult uses the hot glue gun and the sharp knife. Students use scissors.",
  "Do you have a laser cutter or a 3D printer? Students can make the cams and gears there. An adult runs the machine.",
  "Ideas: the Exploratorium has a free guide. Search for “Exploratorium cardboard automata”."
 ],
 "nx": [
  [
   "safe",
   "Get ready to build",
   "Safe hands make good things.",
   [
    "Put your cutting mat on the table. Cut away from your fingers.",
    "Hot glue and sharp knives are for an adult.",
    "Lay out your box, sticks, straws and cardboard."
   ]
  ],
  [
   [
    "tabs",
    "page"
   ],
   "Plan your scene",
   "Who lives on top of the box?",
   [
    "Open <b>Nexus Studio</b>. Tap <b>Art</b>. Draw your scene.",
    "Color the {n} things that move.",
    "Draw the inside of the box next to it."
   ],
   0,
   1
  ],
  [
   "build",
   "Make the frame",
   "A strong box does not bend.",
   [
    "Cut off the top and the bottom. Keep the 4 sides.",
    "Tape a small triangle in each corner.",
    "Push on it. Does it bend? Add more triangles."
   ]
  ],
  [
   "cut",
   "Cut your cams",
   "The shape makes the movement.",
   [
    "Draw an egg shape on thick cardboard. Cut it out.",
    "Cut a circle for the follower. Make it a little bigger than the cam.",
    "Make a hole in the cam. Is the hole in the center? It should not be."
   ]
  ],
  [
   "build",
   "Put it together",
   "Do not glue yet!",
   [
    "Push the axle through one side, the cam, and the other side.",
    "Put a straw in the top. Push a stick with the follower through it.",
    "Turn the axle. Does the stick go up and down?"
   ]
  ],
  [
   "test",
   "Test, then glue",
   "Turn it 20 times.",
   [
    "Move the cam until it pushes the follower well.",
    "Does it fall off? Make the follower bigger or heavier.",
    "Now glue the cam. Add a handle."
   ]
  ],
  [
   "build",
   "Bring your world to life",
   "{n} things must move.",
   [
    "Glue your scene on top of the sticks.",
    "Add a background on the box.",
    "Turn the handle and film it from the front."
   ]
  ]
 ],
 "n": [
  1,
  2,
  4
 ],
 "pro": [
  "{n} things move with one handle.",
  "2 kinds of movement: up and down, and round and round.",
  "It turns 50 times and does not break.",
  "The scene tells a story about your client’s city.",
  "Most parts are used or recycled.",
  "One part is laser cut or 3D printed, or cut with great care."
 ],
 "up": [
  [
   [
    "tabs",
    "look"
   ],
   "Make a real gear",
   "Real makers use exact sizes.",
   [
    "Open <b>3D & Games</b>. Tap the menu button with 3 lines. Tap <b>Add</b>. Tap <b>Part Forge</b>.",
    "Pick a gear. Type your sizes. Make 2 that fit.",
    "Save the file. Ask your host to print it."
   ],
   0,
   1
  ],
  [
   "build",
   "Make it spin",
   "Up and down is not all.",
   [
    "Put the cam at one side of the follower, not under the center.",
    "Turn the handle. The follower spins now!",
    "Use it for a dancer, a fan or a planet."
   ]
  ],
  [
   "build",
   "Add a motor",
   "Let a robot turn the handle.",
   [
    "Use one VEX or LEGO motor.",
    "Join the motor to your axle. Code it to turn slowly.",
    "What is better: hand or motor? Ask 2 people."
   ]
  ]
 ],
 "upq": [
  [
   "You want it to spin and go up. You move the cam…",
   [
    "To one side of the follower",
    "Out of the box",
    "Into water"
   ]
  ]
 ],
 "vid": "design",
 "apps": [
  "automata",
  "tinkercad",
  "slicer"
 ],
 "test": "Let them turn the handle. Ask: what story do you see?",
 "crit": [
  "My machine moves well when I turn the handle.",
  "I can explain how each part moves the next part."
 ],
 "must": {
  "build": "1 tiny world in a box. One handle moves {n} things.",
  "files": [
   [
    "video",
    "Video from the front and from the back, 10 turns each"
   ],
   [
    "photo",
    "Photo of the cams inside"
   ],
   [
    "image",
    "Plan with sizes"
   ]
  ],
  "pass": [
   "{n} things move when the handle turns.",
   "It turns 10 times and nothing falls (Pro: 50).",
   "You explain which part moves which part."
  ],
  "not": "Fingers move the scene, not the handle."
 },
 "safe": [
  "Put your cutting mat on the table. Cut away from your fingers.",
  "Hot glue and sharp knives are for an adult.",
  "Cut off the top and the bottom. Keep the 4 sides.",
  "Draw an egg shape on thick cardboard. Cut it out."
 ],
 "kit": [
  "hand",
  [
   "box",
   "A strong small box",
   "About 15 cm wide. It is the body of your machine.",
   "Cut down a bigger box. Use a shoe box."
  ],
  [
   "minus",
   "2 wood sticks and 2 straws",
   "The sticks turn inside the straws.",
   "Roll paper very tight. Use a pencil as a stick."
  ],
  [
   "printer",
   "3D printer",
   "It can make a cam or a gear. You make an STL file. An adult runs the machine.",
   "Draw the cam with a cup or a compass. Glue 2 layers of cardboard and cut with care.",
   1,
   "pro"
  ],
  [
   "zap",
   "Laser cutter",
   "It cuts round gears and cams. You make an SVG cut file. An adult runs the machine.",
   "Cut them by hand from thick cardboard. Sand the edge.",
   1,
   "pro"
  ]
 ]
};
