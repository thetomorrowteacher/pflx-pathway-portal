/* Made by scripts/modules/build.mjs. Edit scripts/modules/courses instead. */
window.COURSE={
 "pw": "Digital Artist",
 "id": "da-digitize",
 "kit": [
  "scan",
  "pen"
 ],
 "t": "Digitize Art",
 "lead": "Turn your paper drawing into clean digital art.",
 "ic": "scan-line",
 "badge": "Digital Tool Master",
 "tab": "art",
 "save": "art",
 "noun": "artwork",
 "make": "You turn a paper drawing into digital art with {n} or more layers.",
 "eg": "My drawing of the last reef, with glowing color.",
 "parts": {
  "n": "5 steps from paper to screen",
  "i": [
   [
    "scan-line",
    "Capture",
    "Take a clear photo or scan",
    "Where will you take the photo?",
    [
     "Next to a window",
     "On a flat table",
     "With the school scanner"
    ]
   ],
   [
    "sun",
    "Clean up",
    "Make the paper white and the lines dark",
    "What do you need to fix?",
    [
     "Gray paper",
     "Light lines",
     "A shadow"
    ]
   ],
   [
    "pen-tool",
    "Line art",
    "Draw clean lines on top",
    "What kind of lines?",
    [
     "Thin and neat",
     "Thick and bold",
     "Rough"
    ]
   ],
   [
    "paint-bucket",
    "Flat color",
    "Fill each shape with one color",
    "Which main colors?",
    [
     "Warm: red, orange",
     "Cool: blue, green",
     "Black and one color"
    ]
   ],
   [
    "moon",
    "Shading",
    "Light and dark make it look round",
    "Where does the light come from?",
    [
     "Top left",
     "Behind",
     "Below"
    ]
   ]
  ]
 },
 "sk": [
  "Draw your art on white paper.",
  "Make the lines dark with a pen.",
  "Erase what you do not need."
 ],
 "order": [
  "Paper to screen",
  [
   [
    "pencil",
    "Draw on paper"
   ],
   [
    "scan-line",
    "Take a clear photo"
   ],
   [
    "pen-tool",
    "Draw clean lines"
   ],
   [
    "paint-bucket",
    "Fill with flat color"
   ],
   [
    "moon",
    "Add shading"
   ]
  ]
 ],
 "spot": [
  [
   "Your photo has a dark shadow on it.",
   [
    "Take it again in soft light",
    "Draw over the shadow",
    "Use it anyway"
   ]
  ],
  [
   "You painted over your lines by mistake.",
   [
    "Use a new layer for color",
    "Start again on paper",
    "Use a bigger brush"
   ]
  ],
  [
   "The drawing looks flat.",
   [
    "Add shading",
    "Add a title",
    "Make it small"
   ]
  ],
  [
   "The light is on the left. Where is the shadow?",
   [
    "On the right",
    "On the left",
    "There is no shadow"
   ]
  ]
 ],
 "quiz": [
  [
   "Why put lines and color on different layers?",
   [
    "You can change one and keep the other",
    "It looks bigger",
    "It saves paper"
   ]
  ],
  [
   "The best photo of a drawing is…",
   [
    "Flat, bright and straight",
    "Dark and from the side",
    "Blurry"
   ]
  ],
  [
   "Flat color means…",
   [
    "One color in each shape",
    "No color",
    "A flat screen"
   ]
  ],
  [
   "Shading makes a drawing look…",
   [
    "Round and real",
    "Smaller",
    "Older"
   ]
  ]
 ],
 "nx": [
  "anew",
  "aphoto",
  [
   "artc",
   "Clean the paper",
   "White paper. Dark lines.",
   [
    "Open <b>Adjust</b>. Make it brighter.",
    "Add more contrast.",
    "Lower the layer’s <b>Opacity</b>. Now it is a guide."
   ]
  ],
  "alayer",
  "acolor",
  [
   "artc",
   "Add shading",
   "Pick one place for the light.",
   [
    "Add a new layer on top. Set <b>Blend</b> to <b>Multiply</b>.",
    "Paint soft gray where there is no light.",
    "Lower the <b>Opacity</b> until it looks right."
   ]
  ]
 ],
 "n": [
  3,
  5,
  8
 ],
 "pro": [
  "Start from your own paper drawing.",
  "{n} or more layers with clear names.",
  "Clean line art, flat color and shading.",
  "One clear light source.",
  "A scan with no shadows and straight edges."
 ],
 "up": [
  "scan",
  "adj"
 ],
 "upq": [
  [
   "What does an adjustment layer do?",
   [
    "It changes the look and keeps your art safe",
    "It deletes your art",
    "It adds a page"
   ]
  ]
 ],
 "apps": [
  "krita",
  "photopea"
 ],
 "crit": [
  "My lines are clean and my color stays inside.",
  "My shading shows where the light is."
 ]
};
