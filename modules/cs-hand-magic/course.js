/* Made by scripts/modules/build.mjs. Edit scripts/modules/courses instead. */
window.COURSE={
 "pw": "CS/AI Specialist",
 "id": "cs-hand-magic",
 "t": "Hand Magic",
 "lead": "Cast spells with your hands. Train an AI to know your signs.",
 "ic": "wand-sparkles",
 "badge": "Innovative Creator",
 "tab": "3d",
 "save": "world",
 "noun": "magic room",
 "sig": [
  [
   "Gesture Wizard",
   "I trained an AI to tell my hand signs apart, and each sign starts its own spell."
  ],
  [
   "Data Trainer",
   "I made my AI better by giving it more kinds of examples, and I can show before and after."
  ]
 ],
 "make": "You build a magic room with {n} or more hand spells.",
 "eg": "A dark cave. Three hand signs turn on the light, the stars and a friendly robot.",
 "parts": {
  "n": "6 words of computer vision",
  "i": [
   [
    "grid-3x3",
    "Pixel",
    "A tiny square of color. To a computer it is a number",
    "What will the camera see?",
    [
     "My open hand",
     "My fist",
     "Two fingers up"
    ]
   ],
   [
    "image",
    "Sample",
    "One example picture you give the AI",
    "How will you make your samples different?",
    [
     "Near and far",
     "Left and right",
     "Bright and dark"
    ]
   ],
   [
    "tag",
    "Class",
    "The name for one group of samples",
    "What are your spell names?",
    [
     "Light",
     "Storm",
     "Friend"
    ]
   ],
   [
    "graduation-cap",
    "Training",
    "The AI looks for patterns in your samples",
    "Who will help you make samples?",
    [
     "Only me",
     "Me and a friend",
     "My whole table"
    ]
   ],
   [
    "gauge",
    "Confidence",
    "How sure the AI is, in percent",
    "How sure must it be before you cast?",
    [
     "More than 70%",
     "More than 80%",
     "More than 90%"
    ]
   ],
   [
    "hand",
    "Rest sign",
    "A class for “no spell now”",
    "What is your rest sign?",
    [
     "Empty table",
     "Hand down",
     "Flat hand"
    ]
   ]
  ]
 },
 "sk": [
  "Draw your hand signs. Make them look very different.",
  "Write the spell next to each sign.",
  "Draw the room where the magic happens."
 ],
 "order": [
  "From hand to magic",
  [
   [
    "camera",
    "Take samples of each sign"
   ],
   [
    "tag",
    "Name each class"
   ],
   [
    "graduation-cap",
    "Train the model"
   ],
   [
    "gauge",
    "Test it. Read the percent"
   ],
   [
    "zap",
    "Cast the spell in your world"
   ]
  ]
 ],
 "spot": [
  [
   "The AI mixes up your fist and your open hand in the dark.",
   [
    "Add samples in the dark for both signs",
    "Shout the spell",
    "Use only one sample"
   ]
  ],
  [
   "It works for you, but not for your friend.",
   [
    "Add samples of your friend’s hand",
    "Tell your friend to stop",
    "Make the room bigger"
   ]
  ],
  [
   "With no hand there, it still says “Storm”.",
   [
    "Add a rest class with no hand",
    "Delete the storm spell",
    "Turn off the light"
   ]
  ],
  [
   "Your face is in every picture.",
   [
    "Move the camera so it sees only your hand",
    "Keep it. It looks good",
    "Send the pictures to everyone"
   ]
  ]
 ],
 "quiz": [
  [
   "To a computer, a picture is…",
   [
    "Many numbers",
    "A memory",
    "A feeling"
   ]
  ],
  [
   "The AI learns your signs from…",
   [
    "Many samples",
    "The spell names",
    "The room"
   ]
  ],
  [
   "92% confidence means…",
   [
    "It is very sure, but it can be wrong",
    "It is always right",
    "It is broken"
   ]
  ],
  [
   "Your friend’s hand does not work. You need…",
   [
    "More kinds of samples",
    "A faster computer",
    "Fewer samples"
   ]
  ]
 ],
 "nx": [
  [
   "",
   "Teach the AI your signs",
   "Your camera looks at your hand. Keep your face out.",
   [
    "Open <b>Teachable Machine</b>. Pick <b>Image Project</b>, then <b>Standard image model</b>.",
    "Make one class for each sign, and one rest class. Hold <b>Webcam</b> to take 50 or more samples each.",
    "Tap <b>Train Model</b>. Show each sign. Read the percent."
   ],
   [
    "Open Teachable Machine",
    "https://teachablemachine.withgoogle.com/train"
   ]
  ],
  [
   "world",
   "Build your magic room",
   "Every spell needs something to change.",
   [
    "Open <b>Assets</b>. Add a <b>Lantern</b>, a <b>Crystal Cluster</b> and a <b>Robot Buddy</b>.",
    "Open <b>World</b>. Make it dark, so magic shows.",
    "Build {n} or more things that a spell can change."
   ]
  ],
  [
   "vibe",
   "Write your spells",
   "Your AI reads the sign. Your friend presses the key. The room does the magic.",
   [
    "Open <b>Code</b>. Tap <b>Vibe</b>. Write this spell, or your own.",
    "Make one key for each sign: 1, 2, 3…",
    "Tap <b>Run</b>. Try every key."
   ],
   0,
   "when key 1 is pressed\n  say \"Light!\" for 2s\n  Lantern glows 3\n  play sound powerup\n\nwhen key 2 is pressed\n  start dance on Robot Buddy"
  ],
  [
   "world",
   "Cast together",
   "One person is the wizard. One person is the spell reader.",
   [
    "Put Teachable Machine and your room side by side.",
    "The wizard shows a sign. The reader says the name and presses the key.",
    "Cast only when the AI is more sure than your number."
   ]
  ],
  [
   "notes",
   "Make your AI better",
   "Good trainers test, then add what is missing.",
   [
    "Ask a friend to try each sign 5 times. Count the right ones.",
    "Add samples for the sign that fails. Train again.",
    "Test again. Write both scores in <b>Notes</b>."
   ]
  ]
 ],
 "n": [
  2,
  3,
  5
 ],
 "pro": [
  "{n} or more hand spells and a rest sign, trained by you.",
  "A score before and after you added samples.",
  "It works for 2 or more different people.",
  "Your room shows each spell in its own way."
 ],
 "vid": "vision",
 "apps": [
  "teachable",
  "scratch"
 ],
 "test": "Let a friend be the wizard. Count how many spells work out of 10.",
 "crit": [
  "My AI tells my hand signs apart, and each sign starts a spell.",
  "I can show how more kinds of samples made it better."
 ],
 "credit": "Video by Code.org (CC BY-NC-SA 4.0). Teachable Machine is made by Google.",
 "notes": [
  [
   "Tools and ages",
   "Teachable Machine runs in the browser and we saw no account step. Its help page says samples stay on the device unless the student saves to Google Drive. Ask students to keep faces out, and not to upload or publish a model. Check your school’s rule on cameras."
  ],
  [
   "No camera? No problem",
   "A friend plays the AI. Give the friend 10 drawn example cards for each sign. The friend may use only those cards to guess. Then add new cards and test again. The build in Nexus Studio stays the same."
  ],
  [
   "Idea spark",
   "A hand-gesture computer demo by Declann Drostan Tan on Instagram: <a href=\"https://www.instagram.com/p/DftDigQox0F/\" target=\"_blank\" rel=\"noopener\">see the post</a>. For hosts only. Students do not need it."
  ]
 ]
};
