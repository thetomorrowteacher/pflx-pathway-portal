/* Made by scripts/modules/build.mjs. Edit scripts/modules/courses instead. */
window.COURSE={
 "pw": "3D Modeler",
 "id": "3d-character",
 "t": "Character Creator",
 "lead": "Build a 3D character that tells a story without words.",
 "ic": "person-standing",
 "badge": "Innovative Creator",
 "tab": "3d",
 "save": "world",
 "noun": "character",
 "make": "You build a 3D character with {n} or more parts.",
 "eg": "A small guide with a big lantern who helps lost people.",
 "parts": {
  "n": "6 parts of character design",
  "i": [
   [
    "user",
    "Silhouette",
    "The outside shape. You know them from the shadow",
    "What shape is the body?",
    [
     "Round and soft",
     "Tall and thin",
     "Square and strong"
    ]
   ],
   [
    "ruler",
    "Proportions",
    "How big each part is",
    "Which part is extra big?",
    [
     "The head",
     "The hands",
     "The feet"
    ]
   ],
   [
    "smile",
    "Expression",
    "What the face tells us",
    "What does the face say?",
    [
     "Kind",
     "Worried",
     "Funny"
    ]
   ],
   [
    "shirt",
    "Costume",
    "What they wear",
    "What do they wear?",
    [
     "A long coat",
     "A helmet",
     "Boots"
    ]
   ],
   [
    "wrench",
    "Prop",
    "A thing they carry",
    "What do they carry?",
    [
     "A lantern",
     "A map",
     "A tool box"
    ]
   ],
   [
    "activity",
    "Pose",
    "How they stand",
    "How do they stand?",
    [
     "Ready to run",
     "Arms open",
     "Looking up"
    ]
   ]
  ]
 },
 "sk": [
  "Draw 3 shadows. Pick the best one.",
  "Draw your character from the front.",
  "Draw the side. Add the prop."
 ],
 "order": [
  "Build a character",
  [
   [
    "user",
    "Pick a shape"
   ],
   [
    "box",
    "Build the body"
   ],
   [
    "smile",
    "Add the head and the face"
   ],
   [
    "shirt",
    "Add the costume"
   ],
   [
    "wrench",
    "Add the prop"
   ],
   [
    "activity",
    "Set the pose"
   ]
  ]
 ],
 "spot": [
  [
   "In the shadow, your hero looks like every other hero.",
   [
    "Change the outside shape",
    "Change the eye color",
    "Add a button"
   ]
  ],
  [
   "The character is shy. They stand like a king.",
   [
    "Change the pose",
    "Make them taller",
    "Add gold"
   ]
  ],
  [
   "You move the body. The hat stays in the air.",
   [
    "Group the parts",
    "Delete the hat",
    "Move faster"
   ]
  ],
  [
   "Every part is the same size. It looks stiff.",
   [
    "Make one part bigger",
    "Make all parts smaller",
    "Add a sign"
   ]
  ]
 ],
 "quiz": [
  [
   "A silhouette is…",
   [
    "The outside shape",
    "The eye color",
    "The name"
   ]
  ],
  [
   "Round shapes often feel…",
   [
    "Friendly",
    "Dangerous",
    "Sharp"
   ]
  ],
  [
   "A prop tells us…",
   [
    "What the person does",
    "The price",
    "The date"
   ]
  ],
  [
   "Proportions means…",
   [
    "How big each part is next to the others",
    "The colors",
    "The story"
   ]
  ]
 ],
 "nx": [
  "new3d",
  [
   "world",
   "Build the body",
   "Use simple shapes.",
   [
    "Tap <b>Sphere</b> for a head. Tap <b>Cube</b> or <b>Cylinder</b> for a body.",
    "Use <b>Scale</b> to make one part extra big.",
    "Add arms and legs."
   ]
  ],
  [
   "world",
   "Make both sides match",
   "Two eyes. Two arms.",
   [
    "Tap an arm. Tap <b>Duplicate</b>.",
    "Move the copy to the other side. Tap <b>Flip</b>.",
    "Do the same for the eyes."
   ]
  ],
  [
   "world",
   "Add the costume and the prop",
   "They tell the story.",
   [
    "Use small shapes for a hat, a bag or a tool.",
    "Open <b>Materials</b>. Pick 3 main colors.",
    "Use {n} or more parts in all."
   ]
  ],
  "group",
  [
   "anim",
   "Bring them to life",
   "A little movement is enough.",
   [
    "Tap your character. Open <b>Animate</b>.",
    "Find <b>Add behaviour</b>. Pick sway or float.",
    "Turn on <b>Live preview</b>."
   ]
  ]
 ],
 "n": [
  8,
  15,
  25
 ],
 "pro": [
  "{n} or more parts, in clean groups.",
  "You know them from the shadow.",
  "A face, a costume and a prop that fit the story.",
  "2 poses or one movement.",
  "A skeleton and 2 recorded poses."
 ],
 "up": [
  "sculpt",
  "paint3d",
  "rig"
 ],
 "bridge": [
  "Blender",
  [
   [
    "circle",
    "Smooth",
    "Subdivision Surface",
    "It makes a shape round and soft."
   ],
   [
    "copy",
    "Mirror",
    "Mirror",
    "Build half. Get both sides. Same name!"
   ],
   [
    "box",
    "Round edges",
    "Bevel",
    "It cuts the sharp edge off."
   ],
   [
    "pencil",
    "Sculpt",
    "Sculpt Mode",
    "Push and pull it like clay."
   ],
   [
    "user",
    "Skeleton",
    "Armature",
    "Bones that move the model."
   ],
   [
    "palette",
    "Paint on model",
    "Texture Paint",
    "Paint right on the shape."
   ]
  ]
 ],
 "upq": [
  [
   "What does a skeleton do?",
   [
    "It lets the character bend and pose",
    "It makes the file smaller",
    "It adds music"
   ]
  ],
  [
   "Which tool makes a rough part soft?",
   [
    "Smooth",
    "Pull",
    "Sticker"
   ]
  ]
 ],
 "vid": "model",
 "apps": [
  "blender",
  "tinkercad"
 ],
 "test": "Show it with no name. Ask: who is this? What do they want?",
 "crit": [
  "We know who my character is from the shape, costume and prop.",
  "The parts are clean and move together."
 ],
 "deck": {
  "title": "dk-3d-character",
  "dept": "dk-3d-dept",
  "deptName": "The Third Dimension",
  "bg": "dk-3d-grid"
 }
};
