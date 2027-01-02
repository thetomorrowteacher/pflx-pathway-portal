/* Made by scripts/modules/build.mjs. Edit scripts/modules/courses instead. */
window.COURSE={
 "pw": "3D Modeler",
 "id": "3d-park",
 "t": "Park of Tomorrow",
 "lead": "Plan a place where many people walk, play and live.",
 "ic": "ferris-wheel",
 "badge": "Master Collaborator",
 "tab": "3d",
 "save": "world",
 "noun": "place",
 "make": "You build a theme park or a city with {n} or more zones.",
 "eg": "A park that runs on wind and teaches kids about the sea.",
 "parts": {
  "n": "6 parts of a big place",
  "i": [
   [
    "map",
    "Zone",
    "An area with one idea",
    "What are your zones?",
    [
     "Water, forest, sky",
     "Old city, new city",
     "Quiet, loud, food"
    ]
   ],
   [
    "landmark",
    "Icon",
    "The big thing you see from far away",
    "What do we see first?",
    [
     "A tall wheel",
     "A tower",
     "A giant tree"
    ]
   ],
   [
    "route",
    "Path",
    "How people move",
    "How do the paths go?",
    [
     "In a big circle",
     "Like a star",
     "Along the water"
    ]
   ],
   [
    "ferris-wheel",
    "Attraction",
    "The reason people come",
    "What is the best thing here?",
    [
     "A ride",
     "A market",
     "A light show"
    ]
   ],
   [
    "trees",
    "Rest",
    "Shade, seats, water, toilets",
    "Where do people rest?",
    [
     "Under trees",
     "By the pond",
     "In a café"
    ]
   ],
   [
    "shield-check",
    "Safety",
    "Clear exits and safe rides",
    "How do people stay safe?",
    [
     "Fences",
     "Wide exits",
     "Signs"
    ]
   ]
  ]
 },
 "sk": [
  "Draw the place from above.",
  "Draw a circle for each zone.",
  "Draw one path that joins them all."
 ],
 "order": [
  "Plan a big place",
  [
   [
    "map",
    "Draw the zones"
   ],
   [
    "route",
    "Draw the paths"
   ],
   [
    "landmark",
    "Build the icon"
   ],
   [
    "ferris-wheel",
    "Add attractions"
   ],
   [
    "users",
    "Walk it like a visitor"
   ]
  ]
 ],
 "spot": [
  [
   "Every ride is at the front gate. The back is empty.",
   [
    "Spread them out",
    "Close the back",
    "Add a wall"
   ]
  ],
  [
   "It is 38 degrees. There is no shade.",
   [
    "Add trees and water",
    "Add more rides",
    "Paint it red"
   ]
  ],
  [
   "The path stops at a wall.",
   [
    "Join it to the next zone",
    "Add a sign: sorry",
    "Make it narrow"
   ]
  ],
  [
   "People can’t find the exit.",
   [
    "Add clear signs and wide exits",
    "Turn off the lights",
    "Hide the map"
   ]
  ]
 ],
 "quiz": [
  [
   "A zone is…",
   [
    "An area with one idea",
    "A kind of ticket",
    "A wall"
   ]
  ],
  [
   "An icon helps people…",
   [
    "Know where they are",
    "Buy food",
    "Sleep"
   ]
  ],
  [
   "A good path…",
   [
    "Takes you back to where you began",
    "Ends at a wall",
    "Is a secret"
   ]
  ],
  [
   "Why plan rest areas?",
   [
    "People get tired and hot",
    "To fill space",
    "To sell less"
   ]
  ]
 ],
 "nx": [
  "new3d",
  [
   "world",
   "Mark your zones",
   "One color for each zone.",
   [
    "Use flat <b>Cube</b> shapes for the ground.",
    "Give each zone its own color in <b>Materials</b>.",
    "Make {n} or more zones."
   ]
  ],
  [
   "world",
   "Build your icon",
   "People see it from everywhere.",
   [
    "Make it the tallest thing in your world.",
    "Use shapes and <b>Structure</b> parts.",
    "Tap <b>Group</b>."
   ]
  ],
  "parts3d",
  "move3d",
  "sign3d",
  "walk3d",
  "view3d"
 ],
 "n": [
  3,
  4,
  6
 ],
 "pro": [
  "{n} or more zones that people can walk to.",
  "One icon you can see from every zone.",
  "3 attractions. One of them moves.",
  "Shade, seats, signs and exits.",
  "Plants that look natural, not in a line."
 ],
 "up": [
  "scatter",
  "array",
  "prefab"
 ],
 "upq": [
  [
   "Trees look real when they are…",
   [
    "Different in size and place",
    "All the same",
    "In one straight line"
   ]
  ]
 ],
 "vid": "model",
 "apps": [
  "blender",
  "sketchup",
  "tinkercad"
 ],
 "test": "Let them walk around for 2 minutes. Then ask: where do you want to go back?",
 "crit": [
  "My place has clear zones, paths and one big icon.",
  "People can walk it, rest and stay safe."
 ],
 "deck": {
  "title": "dk-3d-park",
  "dept": "dk-3d-dept",
  "deptName": "The Third Dimension",
  "bg": "dk-3d-grid"
 }
};
