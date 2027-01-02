/* Made by scripts/modules/build.mjs. Edit scripts/modules/courses instead. */
window.COURSE={
 "pw": "3D Modeler",
 "id": "3d-3dprint",
 "kit": [
  "printer"
 ],
 "t": "3D Printing",
 "lead": "Design a small object. Then get it ready for a real 3D printer.",
 "ic": "printer",
 "badge": "Digital Tool Master",
 "tab": "3d",
 "save": "world",
 "noun": "3D print",
 "must": {
  "build": "You design an object that solves a problem. It passes {n} print rules. Then it is printed on a 3D printer, and you hold it in your hand.",
  "files": [
   [
    "link",
    "My model in Tinkercad (share link)"
   ],
   [
    "image",
    "A photo of my real print (or my card model at the real size)"
   ]
  ],
  "pass": [
   "It solves a real problem for your client.",
   "It passes all {n} print rules.",
   "You write the real size in millimeters.",
   "You sliced it. Show the Preview, the time and the grams.",
   "The real object works. Show it in your hand."
  ],
  "not": "You only have a picture of the model on the screen."
 },
 "make": "You design a print in Tinkercad. You check {n} print rules. Then you slice it in Flash Studio.",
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
 "own": [
  {
   "n": "Tinkercad",
   "btn": "Open Tinkercad",
   "url": "https://www.tinkercad.com/",
   "need": "It is free. It runs in your browser. Ask your host for the class code.",
   "tut": [
    "tinker"
   ],
   "map": [
    "1fr 2.2fr 1.1fr",
    "\"view plane top\" \"view plane shapes\"",
    {
     "top": "Group and Export",
     "view": "Turn the view",
     "plane": "Workplane",
     "shapes": "Shapes"
    }
   ]
  },
  {
   "n": "Flash Studio",
   "btn": "Open the guide",
   "url": "https://wiki.flashforge.com/en/Flash-Studio/Desktop/quick-start-guide",
   "need": "It needs a Windows or Mac computer. Its old name is Orca-Flashforge.",
   "tut": [],
   "map": [
    "1.1fr 2.2fr",
    "\"tabs go\" \"set tools\" \"set plate\"",
    {
     "tabs": "Prepare and Preview",
     "go": "Slice and export",
     "set": "Printer, filament, process",
     "tools": "Tools",
     "plate": "The plate"
    }
   ]
  }
 ],
 "setup": [
  "Make a class in Tinkercad and give students the class code.",
  "Put Flash Studio Desktop (its old name is Orca-Flashforge) on the computers near the printer. It is made for the Adventurer 5M series. Check it for your other Flashforge printer.",
  "Check the printer, nozzle and filament settings one time before class.",
  "An adult starts each print. The nozzle and the plate are hot."
 ],
 "nx": [
  [
   "",
   "Open Tinkercad",
   "You build your model here.",
   [
    "Open <b>Tinkercad</b>. Sign in. Use the class code from your host.",
    "Tap <b>Create</b>. Tap <b>3D Design</b>.",
    "Write a name for your design."
   ]
  ],
  [
   [
    "shapes",
    "plane"
   ],
   "Build the shape",
   "Use real sizes. 10 mm is 1 cm.",
   [
    "Drag a <b>Box</b> onto the <b>Workplane</b>.",
    "Tap it. Tap a white number. Write the real size in mm.",
    "Add more shapes. Hold the right mouse button to turn the view."
   ]
  ],
  [
   [
    "shapes",
    "top"
   ],
   "Make a hole",
   "A hole cuts a shape.",
   [
    "Drag a <b>Cylinder</b> into your model.",
    "Tap <b>Hole</b>. Now it is see-through.",
    "Pick both shapes. Tap <b>Group</b>."
   ]
  ],
  [
   "plane",
   "Make it one piece",
   "All parts must touch.",
   [
    "Press D. The shape drops to the Workplane.",
    "Move the parts so they go into each other a little.",
    "Pick them all. Tap <b>Group</b>. Turn the view. Look for gaps."
   ]
  ],
  [
   "plane",
   "Check your print",
   "Check {n} print rules.",
   [
    "Is the bottom flat? Is every wall 2 mm or more?",
    "Does anything hang in the air?",
    "Fix it now. It is faster than a bad print."
   ]
  ],
  [
   "top",
   "Export it",
   "Now a slicer can read it.",
   [
    "Tap <b>Export</b>.",
    "Tap <b>.STL</b>.",
    "Find the file on your computer."
   ]
  ],
  [
   "",
   "Open the slicer",
   "It turns your model into layers.",
   [
    "Open <b>Flash Studio</b> on the computer near the printer.",
    "Is it new? Pick your printer. Pick the 0.4 nozzle.",
    "Pick the filament that is in the printer. Ask your host."
   ],
   0,
   1
  ],
  [
   [
    "plate",
    "tools"
   ],
   "Put it on the plate",
   "The flat side goes down.",
   [
    "Drag your STL file onto the plate.",
    "Tap your model. Tap the <b>Lay on face</b> tool. Tap the flat side.",
    "Check the size. Is it right in mm?"
   ],
   0,
   1
  ],
  [
   [
    "go",
    "tabs"
   ],
   "Slice it",
   "Look before you print.",
   [
    "Does a part hang in the air? Turn on <b>Support</b>.",
    "Tap <b>Slice plate</b>. Look at the <b>Preview</b>.",
    "Move the layer slider up and down. Write the time and the grams."
   ],
   0,
   1
  ],
  [
   "go",
   "Save your print file",
   "Your host starts the printer.",
   [
    "Tap the small arrow next to the print button. Export the sliced file.",
    "Save it on a USB drive or in your Google Drive. Save a screenshot of the Preview too.",
    "Show your host. An adult starts the print. Never touch the hot nozzle."
   ],
   0,
   1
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
  "You slice it 2 ways and pick the better one.",
  "Your sliced file is ready for the printer."
 ],
 "up": [
  [
   "plane",
   "Make 2 parts that fit",
   "A tight fit needs a small gap.",
   [
    "Make a box and a lid in Tinkercad.",
    "Make the lid 0.3 mm bigger on each side.",
    "Will it slide on? Print a small test first."
   ]
  ],
  [
   "set",
   "Make it strong",
   "Inside, a print is not solid.",
   [
    "In Flash Studio, find <b>Infill</b>.",
    "Slice it with 15%. Write the time. Now try 40%.",
    "Which one is best for your object? Why?"
   ],
   0,
   1
  ],
  [
   [
    "tools",
    "go"
   ],
   "Turn it. Save plastic.",
   "Less support is faster.",
   [
    "Turn your model a new way. Slice it again.",
    "Look at the support in <b>Preview</b>. Is there less?",
    "Keep the way with less time and less plastic."
   ],
   0,
   1
  ]
 ],
 "upq": [
  [
   "Infill is…",
   [
    "How full a print is inside",
    "The color",
    "The price"
   ]
  ],
  [
   "What does the Preview show?",
   [
    "Each layer of your print",
    "Your sketch",
    "A video"
   ]
  ]
 ],
 "vid": "model",
 "apps": [
  "tinkercad",
  "slicer",
  "blender"
 ],
 "test": "Show the model from all sides. Ask: what will break?",
 "crit": [
  "My model has a flat base, thick walls and no loose parts.",
  "I sliced it, and the file is ready for the printer."
 ],
 "deck": {
  "title": "dk-3d-3dprint",
  "dept": "dk-3d-dept",
  "deptName": "The Third Dimension",
  "bg": "dk-3d-grid"
 }
};
