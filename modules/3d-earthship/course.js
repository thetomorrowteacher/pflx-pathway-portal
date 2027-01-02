/* Made by scripts/modules/build.mjs. Edit scripts/modules/courses instead. */
window.COURSE={
 "pw": "3D Modeler",
 "id": "3d-earthship",
 "t": "Earthship Colony",
 "lead": "Design a home that makes its own power, water and food.",
 "ic": "house",
 "badge": "Problem Solver",
 "tab": "3d",
 "save": "world",
 "noun": "Earthship",
 "make": "You build an Earthship and label {n} or more of its systems.",
 "eg": "A family can live here when the city has no power.",
 "parts": {
  "n": "6 systems of an Earthship",
  "i": [
   [
    "cloud-rain",
    "Water",
    "Catch rain. Use it more than once",
    "Where do you catch the rain?",
    [
     "On the roof",
     "In a tank",
     "In a pond"
    ]
   ],
   [
    "sun",
    "Power",
    "Make power from sun or wind",
    "How do you make power?",
    [
     "Solar panels",
     "A wind turbine",
     "Both"
    ]
   ],
   [
    "sprout",
    "Food",
    "Grow food at home",
    "Where does food grow?",
    [
     "A glass room",
     "On the roof",
     "In a water garden"
    ]
   ],
   [
    "recycle",
    "Waste water",
    "Plants help to clean used water",
    "Where does used water go?",
    [
     "To the plants",
     "To a small garden",
     "To a clean tank"
    ]
   ],
   [
    "thermometer",
    "Heat and cool",
    "Thick walls keep it warm or cool",
    "What keeps the home cool?",
    [
     "Earth on the walls",
     "Shade",
     "Windows that open"
    ]
   ],
   [
    "package",
    "Recycled walls",
    "Build with old things, like tires and bottles",
    "What old things will you use?",
    [
     "Tires",
     "Bottles",
     "Cans"
    ]
   ]
  ]
 },
 "sk": [
  "Draw the home from the side.",
  "Draw the sun and the rain with arrows.",
  "Mark each system with a number."
 ],
 "order": [
  "How water moves",
  [
   [
    "cloud-rain",
    "Rain falls on the roof"
   ],
   [
    "database",
    "A tank keeps it"
   ],
   [
    "droplets",
    "You wash your hands"
   ],
   [
    "sprout",
    "The used water feeds the plants"
   ],
   [
    "leaf",
    "The plants help to clean it"
   ]
  ]
 ],
 "spot": [
  [
   "The home is in a hot desert. All the walls are glass.",
   [
    "Add shade and thick walls",
    "Add more glass",
    "Paint it black"
   ]
  ],
  [
   "There is no wind here, but a lot of sun.",
   [
    "Use solar panels",
    "Use a wind turbine",
    "Use no power"
   ]
  ],
  [
   "Used water runs into the street.",
   [
    "Send it to plants",
    "Make a bigger pipe",
    "Leave it"
   ]
  ],
  [
   "Someone wants to buy new bricks.",
   [
    "Look for old things to use first",
    "Buy more",
    "Stop building"
   ]
  ]
 ],
 "quiz": [
  [
   "Off-grid means…",
   [
    "It makes its own power and water",
    "It has no roof",
    "It is in a game"
   ]
  ],
  [
   "Why use old tires in a wall?",
   [
    "They are strong and we reuse them",
    "They smell good",
    "They are shiny"
   ]
  ],
  [
   "Solar panels need…",
   [
    "Sunlight",
    "Rain",
    "Soil"
   ]
  ],
  [
   "Thick earth walls help to…",
   [
    "Keep the inside temperature steady",
    "Make noise",
    "Grow taller"
   ]
  ]
 ],
 "nx": [
  "new3d",
  [
   "world",
   "Build the home",
   "Walls, roof, door, windows.",
   [
    "Use <b>Cube</b> for thick walls.",
    "Open <b>Assets</b>. Tap <b>Structure</b>. Add a <b>Window Wall</b> and a <b>Doorway</b>.",
    "Add a roof that can catch rain."
   ]
  ],
  [
   "world",
   "Add power and water",
   "Show how the home works.",
   [
    "Open <b>Assets</b>. Tap <b>Tech</b>. Add a <b>Solar Panel</b> or a <b>Wind Turbine</b>.",
    "Use a <b>Cylinder</b> for a water tank.",
    "Tap <b>Nature</b>. Add a <b>Pond</b>."
   ]
  ],
  [
   "world",
   "Grow food",
   "Fresh food, right at home.",
   [
    "Open <b>Assets</b>. Tap <b>Tech</b>. Add a <b>Hydroponics Rack</b>.",
    "Tap <b>Nature</b>. Add plants.",
    "Put them where the sun comes in."
   ]
  ],
  [
   "world",
   "Label each system",
   "Teach your visitors.",
   [
    "Tap <b>Sign</b>. Write the name of the system.",
    "Put it next to the part.",
    "Label {n} or more systems."
   ]
  ],
  "mood3d",
  "walk3d",
  "view3d"
 ],
 "n": [
  4,
  6,
  6
 ],
 "pro": [
  "All 6 systems, with labels.",
  "The design fits one real place and its weather.",
  "{n} or more labels.",
  "2 rooms or more that people can walk in.",
  "A system that moves, like a wind turbine.",
  "Hills or ground that protect the home."
 ],
 "up": [
  "land",
  "scatter",
  "mlab"
 ],
 "upq": [
  [
   "Why put a home partly under a hill?",
   [
    "The ground keeps it warm or cool",
    "It looks angry",
    "It makes it louder"
   ]
  ]
 ],
 "vid": "model",
 "apps": [
  "tinkercad",
  "sketchup"
 ],
 "test": "Let them walk through it. Then ask: how does this home get water and power?",
 "crit": [
  "My home shows how it gets power, water and food.",
  "My design fits a real place and its weather."
 ],
 "deck": {
  "title": "dk-3d-earthship",
  "dept": "dk-3d-dept",
  "deptName": "The Third Dimension",
  "bg": "dk-3d-grid"
 }
};
