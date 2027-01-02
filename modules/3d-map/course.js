/* Made by scripts/modules/build.mjs. Edit scripts/modules/courses instead. */
window.COURSE={
 "pw": "3D Modeler",
 "id": "3d-map",
 "t": "3D Map Project",
 "lead": "Pick any place. Build a 3D map that helps people find their way.",
 "ic": "map",
 "badge": "Master Collaborator",
 "tab": "3d",
 "save": "world",
 "noun": "3D map",
 "make": "You pick a place and build a 3D map of it with {n} or more labeled places.",
 "eg": "A visitor can find the best food in my market.",
 "parts": {
  "n": "6 parts of a map",
  "i": [
   [
    "ruler",
    "Scale",
    "A small step here is a big step there",
    "How big is 1 block?",
    [
     "1 meter",
     "2 meters",
     "5 meters"
    ]
   ],
   [
    "navigation",
    "You are here",
    "The place where people start",
    "Where do people start?",
    [
     "The main gate",
     "The bus stop",
     "The town square"
    ]
   ],
   [
    "tag",
    "Label",
    "The name of a place",
    "Which places need a name?",
    [
     "Shops and food",
     "Parks and paths",
     "Every room"
    ]
   ],
   [
    "landmark",
    "Landmark",
    "A thing everyone knows",
    "What does everyone know?",
    [
     "The big tree",
     "The tower",
     "The bridge"
    ]
   ],
   [
    "route",
    "Route",
    "The way from A to B",
    "Which way is most important?",
    [
     "Gate to center",
     "Home to park",
     "A tour of the best places"
    ]
   ],
   [
    "accessibility",
    "Access",
    "A way for everyone, also with wheels",
    "Where are the ramps and lifts?",
    [
     "At the gate",
     "Next to the stairs",
     "I will find out"
    ]
   ]
  ]
 },
 "sk": [
  "Pick your place: your town, a park, a museum, a market, or a world you invent.",
  "Draw it from above. Use steps, photos or an online map to get the sizes.",
  "Mark the start and 3 landmarks."
 ],
 "order": [
  "Make a map",
  [
   [
    "footprints",
    "Explore and measure"
   ],
   [
    "pencil",
    "Draw it from above"
   ],
   [
    "box",
    "Build the big blocks"
   ],
   [
    "tag",
    "Add labels"
   ],
   [
    "users",
    "Test it with a new person"
   ]
  ]
 ],
 "spot": [
  [
   "The park is smaller than a house on your map.",
   [
    "Check the scale",
    "Add a door",
    "Paint it"
   ]
  ],
  [
   "You want to show your home address on the map.",
   [
    "Never. Keep it private",
    "Yes, in big letters",
    "Yes, but small"
   ]
  ],
  [
   "A visitor with a wheelchair uses your map.",
   [
    "Show the ramps and lifts",
    "Show only stairs",
    "Tell them to ask"
   ]
  ],
  [
   "A visitor looks at your map. They ask: where am I?",
   [
    "Add “You are here”",
    "Add more rooms",
    "Make it bigger"
   ]
  ]
 ],
 "quiz": [
  [
   "Scale tells you…",
   [
    "How big it is in real life",
    "The color",
    "Who made it"
   ]
  ],
  [
   "A landmark is…",
   [
    "Something easy to see and remember",
    "A secret room",
    "A small label"
   ]
  ],
  [
   "What must you leave out?",
   [
    "Home addresses, codes and private places",
    "The park",
    "The bridge"
   ]
  ],
  [
   "Who is the best tester?",
   [
    "A person who does not know the place",
    "You",
    "Nobody"
   ]
  ]
 ],
 "nx": [
  "new3d",
  [
   "world",
   "Build the big blocks",
   "No details yet.",
   [
    "Tap <b>Cube</b>. Make one block for each building.",
    "Use <b>Scale</b>. Check your numbers.",
    "Use <b>Duplicate</b> for rooms that look the same."
   ]
  ],
  [
   "world",
   "Add paths and places outside",
   "Show how people move.",
   [
    "Open <b>Assets</b>. Tap <b>Structure</b>. Add <b>Floor Panel</b>, <b>Stairs</b> and <b>Ramp</b>.",
    "Tap <b>Nature</b>. Add trees.",
    "Add your landmarks."
   ]
  ],
  [
   "world",
   "Name the places",
   "Short labels. Big letters.",
   [
    "Tap <b>Sign</b>. Write the name.",
    "Label {n} or more places.",
    "Add “You are here”."
   ]
  ],
  "walk3d",
  "view3d"
 ],
 "n": [
  5,
  10,
  18
 ],
 "pro": [
  "{n} or more labeled places.",
  "The sizes match the real place, or the rules of your world.",
  "A route for wheels, with no stairs.",
  "A tour: 3 saved views or a guide who moves.",
  "No home addresses or other private information.",
  "A flat plan that matches the 3D map."
 ],
 "up": [
  "plan2d",
  "array",
  "prefab"
 ],
 "upq": [
  [
   "A plan from above helps people see…",
   [
    "How rooms connect",
    "What music plays",
    "Who is absent"
   ]
  ]
 ],
 "vid": "model",
 "apps": [
  "tinkercad",
  "sketchup"
 ],
 "test": "Give them one place to find. Say nothing. Time them.",
 "crit": [
  "My map has the right sizes, labels and landmarks.",
  "A new person can use it to find a place."
 ],
 "deck": {
  "title": "",
  "dept": "dk-3d-dept",
  "deptName": "The Third Dimension",
  "bg": "dk-3d-grid"
 }
};
