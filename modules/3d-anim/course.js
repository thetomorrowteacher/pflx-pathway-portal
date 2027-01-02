/* Made by scripts/modules/build.mjs. Edit scripts/modules/courses instead. */
window.COURSE={
 "pw": "3D Modeler",
 "id": "3d-anim",
 "t": "3D Animation",
 "lead": "Make 3D things walk, jump and feel alive.",
 "ic": "person-standing",
 "badge": "Resilient Learner",
 "tab": "3d",
 "save": "world",
 "noun": "3D animation",
 "make": "You animate {n} or more things in one 3D scene.",
 "eg": "A small robot finds a plant. It jumps because it is happy.",
 "parts": {
  "n": "6 rules of movement",
  "i": [
   [
    "key",
    "Key pose",
    "The most important moments",
    "What is your main pose?",
    [
     "Arms up",
     "Looking down",
     "Ready to jump"
    ]
   ],
   [
    "timer",
    "Timing",
    "How long a move takes",
    "Is it slow or fast?",
    [
     "Slow and heavy",
     "Fast and light",
     "Slow, then fast"
    ]
   ],
   [
    "arrow-left",
    "Get ready",
    "A small move before the big move",
    "What is the small move?",
    [
     "Bend the legs",
     "Look back",
     "Lean back"
    ]
   ],
   [
    "arrow-right",
    "Follow",
    "Parts stop a little later",
    "What stops late?",
    [
     "Hair",
     "A tail",
     "A bag"
    ]
   ],
   [
    "route",
    "Arc",
    "Living things move in curves",
    "What moves in a curve?",
    [
     "An arm",
     "A ball",
     "A head"
    ]
   ],
   [
    "heart",
    "Feeling",
    "Moves show feelings",
    "What is the feeling?",
    [
     "Happy",
     "Afraid",
     "Tired"
    ]
   ]
  ]
 },
 "sk": [
  "Draw pose 1: get ready.",
  "Draw pose 2: the big move.",
  "Draw pose 3: the end."
 ],
 "order": [
  "Animate a jump",
  [
   [
    "person-standing",
    "Stand"
   ],
   [
    "arrow-down",
    "Bend the legs"
   ],
   [
    "arrow-up",
    "Jump up"
   ],
   [
    "move-down",
    "Land and bend"
   ],
   [
    "smile",
    "Stand up again"
   ]
  ]
 ],
 "spot": [
  [
   "An elephant moves as fast as a fly.",
   [
    "Make it slower",
    "Make it faster",
    "Make it smaller"
   ]
  ],
  [
   "The jump starts with no warning.",
   [
    "Bend the legs first",
    "Add a title",
    "Jump higher"
   ]
  ],
  [
   "All things move at the same time.",
   [
    "Move 1 important thing",
    "Move more",
    "Stop the camera"
   ]
  ],
  [
   "The arm moves in a straight line, like a machine.",
   [
    "Add a key to make a curve",
    "Take away the arm",
    "Use red"
   ]
  ]
 ],
 "quiz": [
  [
   "A keyframe saves…",
   [
    "A pose at one time",
    "A song",
    "A color only"
   ]
  ],
  [
   "Before a jump, you…",
   [
    "Bend",
    "Fall",
    "Stop the game"
   ]
  ],
  [
   "Heavy things move…",
   [
    "Slowly",
    "Very fast",
    "Never"
   ]
  ],
  [
   "A skeleton lets a character…",
   [
    "Bend",
    "Sing",
    "Save"
   ]
  ]
 ],
 "nx": [
  "new3d",
  [
   "world",
   "Bring in a character",
   "You can build it, or use a ready one.",
   [
    "Open <b>Assets</b>. Tap <b>Characters</b>. Pick one.",
    "Or use the character you built.",
    "Put it in the middle of an empty space."
   ]
  ],
  [
   "keys",
   "Record 3 keys",
   "Start. Middle. End.",
   [
    "Tap your thing. Open <b>Animate</b>. Find <b>Keyframes</b>. Tap <b>Record key here</b>.",
    "Move <b>Time</b>. Move your thing. Tap <b>Record key here</b> again. Make 3 keys.",
    "Turn on <b>Play on Run</b>. Tap <b>Run</b>."
   ]
  ],
  [
   "keys",
   "Fix the timing",
   "Heavy is slow. Light is fast.",
   [
    "Watch it 3 times.",
    "Too fast? Make <b>Length (s)</b> bigger.",
    "Add a small move back before the big move."
   ]
  ],
  "rig",
  [
   "anim",
   "Animate {n} things",
   "A living scene has small moves too.",
   [
    "Big things: use keys.",
    "Small things: use <b>float</b>, <b>sway</b> or <b>spin</b>.",
    "Do not move all things at the same time."
   ]
  ]
 ],
 "n": [
  2,
  4,
  6
 ],
 "pro": [
  "{n} or more things that move.",
  "A pose before and after each big move.",
  "2 feelings that we can see with no words.",
  "Curves, not straight lines.",
  "A 10 to 20 second film of it."
 ],
 "up": [
  "scene3d",
  [
   "camshot",
   "Make a camera shot",
   "The camera moves for you.",
   [
    "Tap <b>Shots</b>. Turn the world to a good view. Tap <b>Add this view</b>.",
    "Turn to a new view. Tap <b>Add this view</b> again. Write how many seconds.",
    "Tap <b>Play shot</b>."
   ]
  ],
  [
   "camshot",
   "Film it",
   "Your shot becomes a video.",
   [
    "Tick <b>Run the world while filming</b>, so things move.",
    "Tap <b>Film to Video</b>. Do it for each shot.",
    "Tap <b>Video</b>. Put the clips in order."
   ]
  ],
  "objb"
 ],
 "upq": [
  [
   "To film your animation, use…",
   [
    "Shots",
    "Sheets",
    "Notes"
   ]
  ]
 ],
 "vid": "anim",
 "apps": [
  "blender",
  "flipaclip"
 ],
 "test": "Play it with no sound. Ask: What does the character feel?",
 "crit": [
  "My moves have good timing and show weight.",
  "You can see the feeling with no words."
 ]
};
