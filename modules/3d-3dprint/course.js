/* Made by scripts/modules/build.mjs. Edit scripts/modules/courses instead. */
window.COURSE={
 "pw": "3D Modeler",
 "id": "3d-3dprint",
 "t": "3D Printing",
 "lead": "Design a small object that a 3D printer can really make.",
 "ic": "printer",
 "badge": "Digital Tool Master",
 "tab": "3d",
 "save": "world",
 "noun": "3D print",
 "make": "You design a print. You check {n} print rules.",
 "eg": "A clip that holds a light on a bike.",
 "parts": {
  "n": "6 rules of 3D printing",
  "i": [
   [
    "square",
    "Flat base",
    "It must sit flat on the printer",
    "Which side is flat?",
    [
     "The bottom",
     "The back",
     "I will add a base"
    ]
   ],
   [
    "triangle-alert",
    "Overhang",
    "A part that hangs in the air can fall",
    "What hangs in the air?",
    [
     "Nothing",
     "An arm",
     "A roof"
    ]
   ],
   [
    "ruler",
    "Wall thickness",
    "Thin walls break",
    "Where is it too thin?",
    [
     "The handle",
     "The edges",
     "Nowhere"
    ]
   ],
   [
    "move",
    "Real size",
    "Use millimeters",
    "How big is it?",
    [
     "30 mm",
     "60 mm",
     "100 mm"
    ]
   ],
   [
    "layers",
    "Layers",
    "The printer builds it from the bottom up",
    "Which side goes down?",
    [
     "The biggest flat side",
     "The smallest side",
     "The top"
    ]
   ],
   [
    "link",
    "Join",
    "All the parts must touch",
    "Do all parts touch?",
    [
     "Yes",
     "I will check",
     "One does not yet"
    ]
   ]
  ]
 },
 "sk": [
  "Draw your object. Write the real size.",
  "Draw the flat side at the bottom.",
  "Mark any part that hangs in the air."
 ],
 "order": [
  "From idea to print",
  [
   [
    "pencil",
    "Sketch and measure"
   ],
   [
    "box",
    "Build the 3D model"
   ],
   [
    "search",
    "Check the print rules"
   ],
   [
    "file-down",
    "Export the file"
   ],
   [
    "layers",
    "Slice it into layers"
   ],
   [
    "printer",
    "Print it"
   ]
  ]
 ],
 "spot": [
  [
   "Your model stands on one tiny point.",
   [
    "Give it a flat base",
    "Print it faster",
    "Make it taller"
   ]
  ],
  [
   "The arms go straight out into the air.",
   [
    "Turn it or add supports",
    "Make them thinner",
    "Do nothing"
   ]
  ],
  [
   "A wall is as thin as paper.",
   [
    "Make it thicker",
    "Make it longer",
    "Add color"
   ]
  ],
  [
   "A star floats above the box. It does not touch.",
   [
    "Join it to the box",
    "Print it anyway",
    "Make it bigger"
   ]
  ]
 ],
 "quiz": [
  [
   "A 3D printer builds…",
   [
    "Layer by layer, from the bottom",
    "All at once",
    "From the top down"
   ]
  ],
  [
   "An overhang is…",
   [
    "A part with nothing under it",
    "A flat base",
    "A kind of plastic"
   ]
  ],
  [
   "A slicer…",
   [
    "Turns your model into layers",
    "Cuts paper",
    "Paints the print"
   ]
  ],
  [
   "Never touch…",
   [
    "The hot nozzle",
    "The screen",
    "Your sketch"
   ]
  ]
 ],
 "nx": [
  "new3d",
  "shapes",
  "hole",
  [
   "world",
   "Make it one piece",
   "All parts must touch.",
   [
    "Move the parts so they go into each other a little.",
    "Pick them all. Tap <b>Group</b>.",
    "Turn the view. Look for gaps."
   ]
  ],
  [
   "world",
   "Check your print",
   "Check {n} or more rules.",
   [
    "Is the bottom flat?",
    "Is every wall thick enough? Does anything hang in the air?",
    "Fix it with <b>Scale</b> and <b>Rotate</b>."
   ]
  ],
  [
   "world",
   "Export it",
   "Now a printer can read it.",
   [
    "Tap the menu button with 3 lines. Tap <b>File</b>.",
    "Tap <b>Export for 3D printing</b>.",
    "Ask a teacher before you print."
   ]
  ]
 ],
 "n": [
  4,
  6,
  6
 ],
 "pro": [
  "It passes all {n} print rules.",
  "It solves a real problem for your client.",
  "It has a hole, a clip or a part that fits another part.",
  "You write the real size in millimeters.",
  "One part with exact sizes from Part Forge."
 ],
 "up": [
  "forge",
  "soft",
  "array"
 ],
 "upq": [
  [
   "2 gears fit together when they have…",
   [
    "The same tooth size",
    "The same color",
    "The same name"
   ]
  ]
 ],
 "vid": "model",
 "apps": [
  "tinkercad",
  "blender"
 ],
 "test": "Show the model from all sides. Ask: what will break?",
 "crit": [
  "My model has a flat base, thick walls and no loose parts.",
  "I exported a file that a 3D printer can use."
 ]
};
