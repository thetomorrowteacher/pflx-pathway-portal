/* Made by scripts/modules/build.mjs. Edit scripts/modules/courses instead. */
window.COURSE={
 "pw": "Game Designer",
 "id": "gd-feel",
 "kit": [
  "phones"
 ],
 "t": "Game Sound and Feel",
 "lead": "Add music, sounds and sparkles. Make a game feel great.",
 "ic": "audio-waveform",
 "badge": "Innovative Creator",
 "tab": "3d",
 "save": "world",
 "noun": "game with sound",
 "make": "You make a 2D game with your own tune and {n} or more sound effects.",
 "eg": "Each clean drop of water makes a soft bell sound.",
 "parts": {
  "n": "6 parts of game feel",
  "i": [
   [
    "music",
    "Music",
    "It tells you how to feel",
    "How should players feel?",
    [
     "Brave",
     "Calm",
     "A little scared"
    ]
   ],
   [
    "volume-2",
    "Sound effect",
    "A short sound for one action",
    "What makes a sound?",
    [
     "A jump",
     "A coin",
     "A door"
    ]
   ],
   [
    "sparkles",
    "Sparkle",
    "A small show when you do well",
    "When do you see it?",
    [
     "You get a coin",
     "You win",
     "You land"
    ]
   ],
   [
    "timer",
    "Timing",
    "The sound comes at the right moment",
    "When does it play?",
    [
     "At the same time",
     "A little after",
     "Before the danger"
    ]
   ],
   [
    "volume-x",
    "Quiet",
    "No sound can be strong too",
    "Where is it quiet?",
    [
     "Before the boss",
     "Under water",
     "At the end"
    ]
   ],
   [
    "heart",
    "Feeling",
    "What the player remembers",
    "What will they remember?",
    [
     "The happy tune",
     "The big boom",
     "The soft rain"
    ]
   ]
  ]
 },
 "sk": [
  "Draw your level. Mark each sound.",
  "Draw what you see when you get a coin.",
  "Draw how the player should feel."
 ],
 "order": [
  "Add sound to a game",
  [
   [
    "play",
    "Play with no sound"
   ],
   [
    "list",
    "List every action"
   ],
   [
    "volume-2",
    "Make a sound for each one"
   ],
   [
    "music",
    "Add a tune"
   ],
   [
    "ear",
    "Listen. Is it too loud?"
   ]
  ]
 ],
 "spot": [
  [
   "The music is louder than everything.",
   [
    "Make the music quiet",
    "Make it louder",
    "Take away the coin sound"
   ]
  ],
  [
   "Jump and Hurt have the same sound.",
   [
    "Make them very different",
    "Keep them",
    "Use no sounds"
   ]
  ],
  [
   "The tune is fast and happy. The level is sad.",
   [
    "Make the tune slow and low",
    "Make it faster",
    "Use more coins"
   ]
  ],
  [
   "The coin sound comes 1 second late.",
   [
    "Play it at the same time",
    "Play it later",
    "Play it 2 times"
   ]
  ]
 ],
 "quiz": [
  [
   "A sound effect should be…",
   [
    "Short and clear",
    "3 minutes long",
    "Always loud"
   ]
  ],
  [
   "A high sound that goes up feels like…",
   [
    "You did well",
    "You lost",
    "Night"
   ]
  ],
  [
   "A tune that plays again and again is a…",
   [
    "Loop",
    "Script",
    "Map"
   ]
  ],
  [
   "Quiet before a boss makes players feel…",
   [
    "Something will happen",
    "Nothing",
    "Hungry"
   ]
  ]
 ],
 "nx": [
  "g2new",
  "g2ground",
  "g2goal",
  [
   "tune",
   "Make a game tune",
   "Old games had small, happy tunes.",
   [
    "Tap <b>Chiptune</b> at the top. Tap <b>Music</b>.",
    "Tap squares to add notes. Tap <b>Play</b>.",
    "Change <b>Speed</b>. Give your tune a name."
   ]
  ],
  [
   "tune",
   "Make your sound effects",
   "Every action needs a sound.",
   [
    "Tap <b>Chiptune</b>. Tap <b>Sound effects</b>.",
    "Tap <b>Jump</b>, <b>Coin</b> or <b>Boom</b>.",
    "Move the sliders. Make it yours. Make {n} sounds."
   ]
  ],
  [
   "lvl",
   "Put the tune in your level",
   "Each level can have its own music.",
   [
    "Tap <b>Level settings</b>.",
    "Open <b>Music</b>. Pick your chiptune.",
    "Tap <b>Run</b>. Play 1 minute. Is it too loud or too fast?"
   ]
  ],
  [
   "bot",
   "Ask the Playtest bot",
   "It checks if your level can be won.",
   [
    "Press <b>Ctrl</b> and <b>K</b>. Write <b>playtest</b>. Press <b>Enter</b>.",
    "Read what it found. Tap <b>Show me</b>.",
    "Fix it. Tap <b>Check again</b>."
   ]
  ]
 ],
 "n": [
  3,
  5,
  8
 ],
 "pro": [
  "{n} or more of your own sound effects.",
  "2 tunes: one calm, one for danger.",
  "Every action has a sound or a sparkle.",
  "A quiet moment before something big.",
  "You played it with no sound and wrote what was missing."
 ],
 "up": [
  [
   "blocks",
   "Play the sound in your game",
   "Now the sound has a job.",
   [
    "Open <b>Code</b>. Tap <b>Blocks</b>. Open <b>Events</b>. Drag out <b>when … touches</b>.",
    "Open <b>Sound</b>. Snap <b>play sound</b> under it. Pick your sound.",
    "Tap <b>Run</b>. Touch the thing. Did you hear it?"
   ]
  ],
  [
   "blocks",
   "Add sparkles",
   "Show players that it worked.",
   [
    "Open <b>Code</b>. Tap <b>Blocks</b>. Use the same <b>when … touches</b> block.",
    "Open <b>Game</b>. Snap <b>play effect</b> under it. Write <b>sparkle</b>.",
    "Tap <b>Run</b>. Does it feel better now?"
   ]
  ],
  "hero2d",
  "par"
 ],
 "upq": [
  [
   "Sparkles help because…",
   [
    "Players see that it worked",
    "They hide the coin",
    "They make the file small"
   ]
  ]
 ],
 "vid": "fsound",
 "apps": [
  "bandlab",
  "fl"
 ],
 "test": "Let them play with no sound. Then with sound. What is different?",
 "crit": [
  "My sounds fit each action.",
  "My tune fits the feeling of my level."
 ]
};
