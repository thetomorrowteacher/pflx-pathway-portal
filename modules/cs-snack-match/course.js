/* Made by scripts/modules/build.mjs. Edit scripts/modules/courses instead. */
window.COURSE={
 "pw": "CS/AI Specialist",
 "id": "cs-snack-match",
 "t": "Snack Matchmaker",
 "lead": "Build a robot that guesses your next favorite snack.",
 "ic": "heart-handshake",
 "badge": "Critical Thinker",
 "tab": "3d",
 "save": "world",
 "noun": "snack matchmaker",
 "sig": [
  [
   "Taste Matcher",
   "I built a matchmaker that learns what a person likes, and its guess gets better when I change the weights."
  ]
 ],
 "make": "You build a snack shop robot that picks from {n} or more snacks.",
 "eg": "A space café. The robot knows you trust Mina’s taste more than Leo’s.",
 "parts": {
  "n": "6 parts of a matchmaker",
  "i": [
   [
    "door-open",
    "Input",
    "What goes in",
    "What does your robot ask?",
    [
     "How sweet?",
     "How crunchy?",
     "How spicy?"
    ]
   ],
   [
    "star",
    "Rating",
    "A number that says how much you like it",
    "Who will give ratings?",
    [
     "3 friends",
     "My family",
     "My table"
    ]
   ],
   [
    "sliders-horizontal",
    "Weight",
    "How much one answer counts",
    "Whose taste is most like yours?",
    [
     "My best friend",
     "My cousin",
     "Nobody yet"
    ]
   ],
   [
    "cpu",
    "Neuron",
    "It adds up the inputs and gives one answer",
    "What does it add up?",
    [
     "Ratings times weights",
     "Votes",
     "Points"
    ]
   ],
   [
    "target",
    "Output",
    "The answer that comes out",
    "What does your robot say?",
    [
     "“Try this one!”",
     "“You will love it”",
     "“Not for you”"
    ]
   ],
   [
    "refresh-cw",
    "Update",
    "Change the weights after each answer",
    "When will you change the weights?",
    [
     "After each snack",
     "After 3 snacks",
     "When it is wrong"
    ]
   ]
  ]
 },
 "sk": [
  "Draw 3 friends. Draw a line from each one to your robot.",
  "Make the line thick for the friend with your taste.",
  "Draw your snack shop."
 ],
 "order": [
  "How it learns your taste",
  [
   [
    "star",
    "Friends rate the snacks"
   ],
   [
    "sliders-horizontal",
    "Give each friend the same weight"
   ],
   [
    "target",
    "The robot makes a guess"
   ],
   [
    "smile",
    "You say how good it was"
   ],
   [
    "refresh-cw",
    "Change the weights. Try again"
   ]
  ]
 ],
 "spot": [
  [
   "You love a snack. Mina gave it 5. Leo gave it 1.",
   [
    "Give Mina more weight",
    "Give Leo more weight",
    "Delete Mina"
   ]
  ],
  [
   "The robot picks peanut cookies. Your friend is allergic to nuts.",
   [
    "Do not serve them. A person always checks",
    "The robot knows best",
    "Serve a small one"
   ]
  ],
  [
   "It always picks the same snack.",
   [
    "Try new snacks and add new ratings",
    "That is perfect",
    "Turn it off"
   ]
  ],
  [
   "Only your 2 best friends gave ratings.",
   [
    "Ask people with different tastes too",
    "2 is enough for the whole school",
    "Make up the rest"
   ]
  ]
 ],
 "quiz": [
  [
   "A weight tells the neuron…",
   [
    "How much an input counts",
    "How heavy the snack is",
    "How old you are"
   ]
  ],
  [
   "At the start, the weights can be…",
   [
    "The same",
    "Secret",
    "Gone"
   ]
  ],
  [
   "You loved it, and Casey rated it high. So Casey’s weight goes…",
   [
    "Up",
    "Down",
    "Away"
   ]
  ],
  [
   "A real neural network has…",
   [
    "Many neurons in layers",
    "One button",
    "A tiny person inside"
   ]
  ]
 ],
 "nx": [
  [
   "sheets",
   "Collect the ratings",
   "This is your data.",
   [
    "Tap <b>Design</b>. Tap <b>Sheets</b>. Put snacks in column A, from row 2. Use {n} or more.",
    "Write 3 friends in B1, C1 and D1. Write “Score” in E1.",
    "Each friend rates each snack from 1 to 5."
   ]
  ],
  [
   "sheets",
   "Build your neuron",
   "One formula does the thinking.",
   [
    "In H1, H2 and H3, write a weight for each friend. Start with 1, 1 and 1.",
    "In E2, write the formula below. Write it again in each row, with the new row number.",
    "The biggest score is your robot’s guess."
   ],
   0,
   "=B2*H1+C2*H2+D2*H3"
  ],
  [
   "sheets",
   "Teach it your taste",
   "Learning means changing the weights.",
   [
    "Pick a snack you know well. Who rated it like you? Add 1 to that friend’s weight.",
    "Who rated it very differently? Take away 0.5.",
    "Do this 3 times. Write the new guess each time."
   ]
  ],
  [
   "world",
   "Open your snack shop",
   "Now give your matchmaker a face.",
   [
    "Tap <b>3D &amp; Games</b>. Add a <b>Counter</b>, a <b>Robot Buddy</b> and a <b>Big Screen</b>.",
    "Build your top 3 snacks from shapes.",
    "Add a <b>Sign Board</b> with your 3 weights."
   ]
  ],
  [
   "vibe",
   "Let the robot choose",
   "Each button adds its weight. The robot picks.",
   [
    "Add a <b>Button Pad</b> for each clue. Name them in <b>Inspector</b>, like Sweet Button.",
    "Open <b>Code</b>. Tap <b>Vibe</b>. Write this. Use your own clues, weights and snacks.",
    "Tap <b>Run</b>. Press some buttons. Then click the robot."
   ],
   0,
   "when game starts\n  set taste to 0\n\nwhen Sweet Button is clicked\n  change taste by 1\n  say \"You like it sweet.\" for 2s\n\nwhen Mina Button is clicked\n  change taste by 3\n  say \"You trust Mina. She loves mango.\" for 2s\n\nwhen Robot Buddy is clicked\n  if taste is at least 3\n    Robot Buddy says \"Try mango sticky rice!\" for 3s\n  else\n    Robot Buddy says \"Try salty seaweed!\" for 3s\n  set taste to 0"
  ]
 ],
 "n": [
  4,
  6,
  10
 ],
 "pro": [
  "{n} or more snacks, rated by 3 or more people.",
  "A working formula with weights you changed 3 times.",
  "Each guess is written down, so we see it get better.",
  "The robot warns people: ask a person about allergies."
 ],
 "vid": "weights",
 "apps": [
  "sheets",
  "python"
 ],
 "test": "Let a friend answer. Was the guess good? Change one weight and try again.",
 "crit": [
  "My matchmaker uses ratings and weights to make a guess.",
  "I can show how changing the weights made the guess better."
 ],
 "credit": "Video by Code.org (CC BY-NC-SA 4.0).",
 "notes": [
  [
   "Tools and ages",
   "Only Nexus Studio. No AI account and no camera."
  ],
  [
   "Keep it kind",
   "Talk about taste, never about weight, calories or “good” and “bad” food. Check allergies before anyone brings real snacks. Music, games or books work just as well."
  ],
  [
   "Check the math",
   "With ratings 5, 4 and 1 and weights 1, 1 and 1, the score is 10. With weights 2, 1 and 0.5, it is 14.5."
  ]
 ]
};
