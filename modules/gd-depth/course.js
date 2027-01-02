/* Made by scripts/modules/build.mjs. Edit scripts/modules/courses instead. */
window.COURSE={
 "pw": "Game Designer",
 "id": "gd-depth",
 "t": "2D Worlds That Feel Deep",
 "lead": "A 2D game is flat. Learn 6 tricks that make it look deep.",
 "ic": "layers",
 "badge": "Innovative Creator",
 "tab": "3d",
 "save": "world",
 "noun": "2D level",
 "make": "You build a 2D level with {n} or more layers that move at different speeds.",
 "eg": "A small robot walks home in a night garden. The moon stays still. Big leaves rush by in front.",
 "depth": [
  [
   "Near things move fast. Far things move slowly.",
   "Change the speed of a layer. Look at both pictures."
  ],
  [
   "The camera comes closer. Near layers grow more.",
   "Move the zoom."
  ],
  [
   "Some things are in front of the player. They must not hide the player.",
   "Fade the leaves. Watch when the robot walks behind them."
  ],
  [
   "A big level has many pieces. Draw only the pieces near the player.",
   "Turn it on. Count the pieces."
  ],
  [
   "Air makes far things look pale.",
   "Add some haze."
  ],
  [
   "One picture repeats again and again. The two ends must fit.",
   "Find the broken hill. Then fix the join."
  ]
 ],
 "parts": {
  "n": "6 tricks that make 2D feel deep",
  "i": [
   [
    "gauge",
    "Scroll factor",
    "How fast a layer moves",
    "What is far away and slow?",
    [
     "Mountains",
     "City lights",
     "Planets"
    ]
   ],
   [
    "zoom-in",
    "Zoom parallax",
    "Near layers grow more when you zoom",
    "When will the camera zoom in?",
    [
     "Near the goal",
     "At a secret",
     "Before a jump"
    ]
   ],
   [
    "leaf",
    "Foreground layers",
    "Things in front of the player",
    "What is in front of the player?",
    [
     "Big leaves",
     "A fence",
     "Pipes"
    ]
   ],
   [
    "recycle",
    "Chunk recycling",
    "Draw only the pieces near the player",
    "How long is your level?",
    [
     "Short: 1 minute",
     "Medium: 2 minutes",
     "Long: 3 minutes"
    ]
   ],
   [
    "cloud-fog",
    "Atmospheric perspective",
    "Far things look pale",
    "What color is your air?",
    [
     "Soft pink",
     "Cold blue",
     "Warm gold"
    ]
   ],
   [
    "repeat",
    "Seamless tiling",
    "A picture that repeats with no line",
    "What will repeat?",
    [
     "Hills",
     "Trees",
     "Houses"
    ]
   ]
  ]
 },
 "sk": [
  "Draw a line for the ground. Put your player on it.",
  "Draw 2 or more things behind. Draw 1 thing in front.",
  "Write a speed on each layer: slow, medium or fast."
 ],
 "order": [
  "Put the layers in order. Start with the far one.",
  [
   [
    "moon",
    "Sky"
   ],
   [
    "mountain",
    "Hills"
   ],
   [
    "house",
    "Houses"
   ],
   [
    "person-standing",
    "Ground and player"
   ],
   [
    "leaf",
    "Front leaves"
   ]
  ]
 ],
 "spot": [
  [
   "The moon moves as fast as the trees.",
   [
    "Make the moon layer very slow",
    "Make the moon bigger",
    "Add more trees"
   ]
  ],
  [
   "A big bush hides the player.",
   [
    "Fade the bush when the player is behind it",
    "Make the player jump",
    "Make the level longer"
   ]
  ],
  [
   "You see a line in the hills again and again.",
   [
    "Make the picture seamless",
    "Make the hills faster",
    "Add a coin on the line"
   ]
  ],
  [
   "The far hills are as bright as the ground.",
   [
    "Add haze to the hills",
    "Add spikes to the hills",
    "Move the hills in front"
   ]
  ]
 ],
 "quiz": [
  [
   "Which layer moves the slowest?",
   [
    "The sky",
    "The ground",
    "The front leaves"
   ]
  ],
  [
   "Chunk recycling means…",
   [
    "Only the near pieces are drawn",
    "The level has no end",
    "Every piece is drawn all the time"
   ]
  ],
  [
   "A seamless picture…",
   [
    "Repeats with no line",
    "Has only one color",
    "Never moves"
   ]
  ],
  [
   "Why add haze to far layers?",
   [
    "Far things look pale in real air",
    "It makes the player faster",
    "It hides mistakes in the code"
   ]
  ]
 ],
 "nx": [
  "g2new",
  [
   "depth1",
   "Open Parallax layers",
   "Parallax means: near is fast, far is slow.",
   [
    "Find <b>Parallax layers</b> at the bottom. Tap it.",
    "Tap <b>Try the example</b>. You get 5 layers.",
    "Tap <b>Run</b>. Walk with A and D. What moves the fastest?"
   ]
  ],
  [
   "depth2",
   "Trick 1: Scroll factor",
   "This is the speed of a layer.",
   [
    "Tap <b>Stop</b>. Tap a layer in the list.",
    "Move <b>Scroll factor</b>. 0 stays still. 1 moves with the ground.",
    "Give each layer its own speed."
   ]
  ],
  [
   "depth3",
   "Make your own layers",
   "Now make it yours.",
   [
    "Draw a layer in <b>Art</b>. Leave the top empty.",
    "Go back. Tap <b>Add layer</b>. Pick <b>An Art frame</b>.",
    "Make {n} layers or more. Remove the ones you do not need."
   ]
  ],
  [
   "depth4",
   "Trick 2: Zoom parallax",
   "Use it for a big moment.",
   [
    "Find <b>Zoom parallax</b>. Move <b>Zoom amount</b>.",
    "Tap <b>Preview the zoom</b>.",
    "Tick <b>Zoom in near the goal flag</b>."
   ]
  ],
  [
   "depth5",
   "Trick 3: Foreground layers",
   "In front, but not in the way.",
   [
    "Tap your front layer. Make its <b>Scroll factor</b> more than 1.",
    "Tick <b>Fade when the player is behind it</b>.",
    "Tap <b>Run</b>. Can you always see the player?"
   ]
  ],
  [
   "depth6",
   "Trick 4: Chunk recycling",
   "Nexus Studio does this for you.",
   [
    "Find <b>Chunk recycling</b>. Tick <b>Show chunks</b>.",
    "Blue boxes are drawn. Gray boxes are resting.",
    "Tap <b>Run</b>. Watch the numbers change."
   ]
  ],
  [
   "depth7",
   "Trick 5: Atmospheric perspective",
   "Far things look pale.",
   [
    "Tick <b>Auto haze by distance</b>.",
    "Pick a <b>Haze colour</b> close to your sky.",
    "Move <b>Strength</b>. Stop when it looks right."
   ]
  ],
  [
   "depth8",
   "Trick 6: Seamless tiling",
   "Hide the line where pictures meet.",
   [
    "Tap a layer. Tap <b>Make seamless</b>.",
    "Look at the 3 copies. Can you see a line?",
    "Move <b>Blend width</b>. Tap <b>Apply</b>."
   ]
  ],
  "g2ground",
  "g2goal"
 ],
 "n": [
  3,
  5,
  7
 ],
 "pro": [
  "{n} or more layers. You made most of them in Art.",
  "All 6 tricks in one level.",
  "The same place at 2 times of day, in 2 levels.",
  "The player is always easy to see.",
  "Build 2 layers in Godot too. Write what was different."
 ],
 "vid": "game",
 "apps": [
  "godot",
  "unity",
  "scratch"
 ],
 "test": "Let them play. Then ask: what is far away? What is close?",
 "crit": [
  "My layers move at different speeds, and the level feels deep.",
  "The player is always easy to see. No lines show in the pictures."
 ]
};
