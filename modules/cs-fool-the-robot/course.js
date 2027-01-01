/* Made by scripts/modules/build.mjs. Edit scripts/modules/courses instead. */
window.COURSE={
 "pw": "CS/AI Specialist",
 "id": "cs-fool-the-robot",
 "t": "Fool the Robot",
 "lead": "Can you trick an AI? Find what it gets wrong. Then fix it.",
 "ic": "theater",
 "badge": "Critical Thinker",
 "tab": "3d",
 "save": "world",
 "noun": "trick gallery",
 "sig": [
  [
   "Robot Fooler",
   "I found pictures that trick an AI, and I can explain why each one works."
  ],
  [
   "Bias Detective",
   "I found who or what was missing from the data, and I fixed it with better examples."
  ]
 ],
 "make": "You build a trick gallery with {n} or more things that fool an AI.",
 "eg": "A gallery where a red shoe is “an apple”. Each sign tells you why.",
 "parts": {
  "n": "6 clues for an AI detective",
  "i": [
   [
    "database",
    "Training data",
    "The examples the AI learned from",
    "What two things will your AI learn?",
    [
     "Cups and shoes",
     "Pens and spoons",
     "Leaves and paper"
    ]
   ],
   [
    "eye-off",
    "Blind spot",
    "Something the AI never saw",
    "What will you leave out first?",
    [
     "Anything red",
     "Small ones",
     "Things upside down"
    ]
   ],
   [
    "link",
    "Shortcut",
    "A wrong clue the AI uses",
    "What wrong clue could it use?",
    [
     "The background",
     "The color",
     "The light"
    ]
   ],
   [
    "scale",
    "Bias",
    "It works for some, and not for others",
    "What will it be bad at?",
    [
     "Dark things",
     "Old things",
     "Big things"
    ]
   ],
   [
    "target",
    "Edge case",
    "A strange example, right on the line",
    "What strange thing will you try?",
    [
     "A cup with a face",
     "A shoe made of paper",
     "Half a spoon"
    ]
   ],
   [
    "wrench",
    "Fix",
    "New examples that fill the gap",
    "What will you add to fix it?",
    [
     "More colors",
     "More angles",
     "New backgrounds"
    ]
   ]
  ]
 },
 "sk": [
  "Draw the two things your AI will learn.",
  "Draw 3 tricks that could fool it.",
  "Draw your gallery. Where does each trick stand?"
 ],
 "order": [
  "Find it. Fix it",
  [
   [
    "graduation-cap",
    "Train the AI on two things"
   ],
   [
    "theater",
    "Try to trick it"
   ],
   [
    "search",
    "Ask why it was wrong"
   ],
   [
    "layers",
    "Add the missing examples"
   ],
   [
    "repeat",
    "Test the same trick again"
   ]
  ]
 ],
 "spot": [
  [
   "All your cup photos are on a blue table. A shoe on the blue table is now “a cup”.",
   [
    "It learned the table. Change the background",
    "It learned cups very well",
    "Paint the shoe"
   ]
  ],
  [
   "An X-ray AI learned only from men.",
   [
    "It may miss things in women. Add their X-rays",
    "It is fine for everyone",
    "Use fewer X-rays"
   ]
  ],
  [
   "Your AI is right 10 times out of 10, on photos it already knows.",
   [
    "Test it with new photos",
    "Stop. It is perfect",
    "Delete the photos"
   ]
  ],
  [
   "Your trick works. The AI is wrong.",
   [
    "Write down why. Then fix the data",
    "Laugh and close it",
    "Say AI is useless"
   ]
  ]
 ],
 "quiz": [
  [
   "Bias in AI often starts in…",
   [
    "The training data",
    "The screen",
    "The battery"
   ]
  ],
  [
   "A good test uses…",
   [
    "New examples",
    "The same training photos",
    "No photos"
   ]
  ],
  [
   "Two good questions: is there enough data, and…",
   [
    "Does it show everyone fairly?",
    "Is it my favorite color?",
    "Is it short?"
   ]
  ],
  [
   "You find a blind spot. You…",
   [
    "Add examples that were missing",
    "Hide it",
    "Make the AI louder"
   ]
  ]
 ],
 "nx": [
  [
   "",
   "Train a robot eye",
   "Use things, not people.",
   [
    "Open <b>Teachable Machine</b>. Pick <b>Image Project</b>, then <b>Standard image model</b>.",
    "Make 2 classes, like Cup and Shoe. Take 30 samples each. Use one color and one background.",
    "Tap <b>Train Model</b>. Test it. It should work."
   ],
   [
    "Open Teachable Machine",
    "https://teachablemachine.withgoogle.com/train"
   ]
  ],
  [
   "sheets",
   "Hunt for tricks",
   "Write down each try.",
   [
    "Tap <b>Design</b>. Tap <b>Sheets</b>. Make 4 columns: trick, what it is, what the AI said, how sure.",
    "Try new colors, angles, light and backgrounds.",
    "Find {n} or more that fool it."
   ]
  ],
  [
   "world",
   "Build your gallery",
   "Each trick gets its own stand.",
   [
    "Tap <b>3D &amp; Games</b>. Use <b>Pillar</b> and <b>Spot Light</b> from <b>Assets</b>.",
    "Build or add one object for each trick.",
    "Add a <b>Sign Board</b>. Write what the AI said."
   ]
  ],
  [
   "vibe",
   "Let visitors guess first",
   "A good gallery asks before it tells.",
   [
    "Open <b>Code</b>. Tap <b>Vibe</b>. Add a <b>Robot Buddy</b> as your guide.",
    "Add 2 <b>Button Pads</b>, one for each guess. Name them in <b>Inspector</b>.",
    "Do this for each trick."
   ],
   0,
   "when Robot Buddy is clicked\n  Robot Buddy says \"What did the AI see here?\" for 3s\n\nwhen Shoe Button is clicked\n  Robot Buddy says \"No! It said apple. Why?\" for 3s\n  play sound hit\n\nwhen Apple Button is clicked\n  Robot Buddy says \"Yes! It only saw red apples.\" for 3s\n  play sound win"
  ],
  [
   "notes",
   "Fix the robot",
   "Now be the teacher.",
   [
    "Add samples that show what was missing. Train again.",
    "Try the same tricks. How many still work?",
    "Write before and after on your last sign."
   ]
  ]
 ],
 "n": [
  3,
  5,
  8
 ],
 "pro": [
  "{n} or more tricks, each with what the AI said and how sure it was.",
  "Each trick names the blind spot or the wrong clue.",
  "A fix: new samples, and a score before and after.",
  "Visitors must guess before they see the answer."
 ],
 "vid": "fairdata",
 "apps": [
  "teachable",
  "sheets"
 ],
 "test": "Let a friend walk through. Can they say why each trick works?",
 "crit": [
  "My tricks really fool the AI, and I explain why.",
  "I fixed a blind spot with better data, and I can show it."
 ],
 "credit": "Video by Code.org (CC BY-NC-SA 4.0). Teachable Machine is made by Google.",
 "notes": [
  [
   "Tools and ages",
   "Same tool as Hand Magic: Teachable Machine, in the browser, with no account step that we saw. Students use objects only. No photos of people."
  ],
  [
   "No camera? No problem",
   "One student is the AI. They learn “fleb” and “not fleb” from 6 drawn cards that share a hidden wrong clue, like the same border. The class draws new cards to trick them."
  ],
  [
   "Good to talk about",
   "Who could be hurt when a real AI has a blind spot? The video uses the X-ray example."
  ]
 ]
};
