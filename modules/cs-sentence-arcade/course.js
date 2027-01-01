/* Made by scripts/modules/build.mjs. Edit scripts/modules/courses instead. */
window.COURSE={
 "pw": "CS/AI Specialist",
 "id": "cs-sentence-arcade",
 "t": "One-Sentence Arcade",
 "lead": "Write one sentence. Turn it into a game you can play.",
 "ic": "joystick",
 "badge": "Innovative Creator",
 "tab": "3d",
 "save": "world",
 "noun": "one-sentence game",
 "sig": [
  [
   "Idea Coder",
   "I turned a plain sentence into a game that works, and I can explain every rule in it."
  ]
 ],
 "make": "You build a mini game with {n} or more rules, each written as a sentence.",
 "eg": "“A sleepy robot must catch 5 stars before the alarm rings.”",
 "parts": {
  "n": "6 steps from words to game",
  "i": [
   [
    "quote",
    "One sentence",
    "Who, what to do, and what is hard",
    "Who is your hero?",
    [
     "A sleepy robot",
     "A lost astronaut",
     "A hungry alien"
    ]
   ],
   [
    "target",
    "Goal",
    "How you win",
    "How do you win?",
    [
     "Get 5 stars",
     "Reach the flag",
     "Stay alive for 30 seconds"
    ]
   ],
   [
    "triangle-alert",
    "Problem",
    "What makes it hard",
    "What stops the hero?",
    [
     "Lasers",
     "The clock",
     "A hole in the floor"
    ]
   ],
   [
    "list-tree",
    "Plan",
    "The sentence, cut into small rules",
    "What is your first rule?",
    [
     "When you touch a star, get 1 point",
     "When time ends, you lose",
     "When you get 5, you win"
    ]
   ],
   [
    "list-checks",
    "Accept or change",
    "You decide if a line stays",
    "What will you change first?",
    [
     "The speed",
     "The words",
     "The score"
    ]
   ],
   [
    "bug",
    "Test",
    "Play it and find what breaks",
    "Who will break your game?",
    [
     "My friend",
     "My brother",
     "My teacher"
    ]
   ]
  ]
 },
 "sk": [
  "Write your game in one sentence.",
  "Draw the first second of the game.",
  "Draw how you win. Draw how you lose."
 ],
 "order": [
  "Words become a game",
  [
   [
    "quote",
    "Write one sentence"
   ],
   [
    "list-tree",
    "Cut it into small rules"
   ],
   [
    "code",
    "Write each rule as code"
   ],
   [
    "play",
    "Run it"
   ],
   [
    "pencil",
    "Change one line. Run it again"
   ]
  ]
 ],
 "spot": [
  [
   "Your sentence is “Make a fun game”.",
   [
    "Say who, what to do, and what is hard",
    "Add “very, very fun”",
    "Write it in capitals"
   ]
  ],
  [
   "An AI helper writes 40 lines. You do not understand 10 of them.",
   [
    "Ask what they do, or take them out",
    "Keep them. It looks smart",
    "Add 40 more"
   ]
  ],
  [
   "You change 5 things. Now it is broken.",
   [
    "Go back. Change one thing at a time",
    "Change 5 more",
    "Start a new project"
   ]
  ],
  [
   "The game works, but nobody can win.",
   [
    "Play it yourself and make it fair",
    "Say they are bad players",
    "Hide the goal"
   ]
  ]
 ],
 "quiz": [
  [
   "A good game sentence says…",
   [
    "Who, the goal, and the problem",
    "Only the name",
    "How long you worked"
   ]
  ],
  [
   "The tool gives you a suggestion. You…",
   [
    "Read it. Then keep it or change it",
    "Always keep it",
    "Never read it"
   ]
  ],
  [
   "A plan is…",
   [
    "Small steps before the code",
    "The end of the game",
    "A picture"
   ]
  ],
  [
   "It broke after a change. First…",
   [
    "Look at the last thing you changed",
    "Delete everything",
    "Blame the computer"
   ]
  ]
 ],
 "nx": [
  [
   "notes",
   "Write the sentence",
   "One sentence. Three parts.",
   [
    "Open <b>Notes</b>. Write: [who] must [do what] before [what goes wrong].",
    "Read it to a friend. Can they draw your game?",
    "Cut it into {n} or more small rules. Start each with “When”."
   ]
  ],
  [
   "world",
   "Build the place",
   "Add only what your sentence needs.",
   [
    "Tap <b>3D &amp; Games</b>. Add a <b>Player Start</b> and a floor.",
    "Add what the player touches, like <b>Energy Coin</b> and <b>Goal Flag</b>.",
    "Add one problem, like a <b>Laser Hazard</b>."
   ]
  ],
  [
   "vibe",
   "Turn rules into code",
   "In Vibe, a rule looks like a sentence.",
   [
    "Open <b>Code</b>. Tap <b>Vibe</b>. Write your first rule only. Tap <b>Run</b>.",
    "Does it work? Add the next rule.",
    "Stop when your whole sentence is true."
   ],
   0,
   "when game starts\n  set score to 0\n  say \"Catch the coin. Then find the flag!\" for 3s\n\nwhen player touches Energy Coin\n  hide Energy Coin\n  add 1 to score\n  play sound coin\n\nwhen player touches Goal Flag\n  if score is at least 1\n    win \"You made it!\"\n  else\n    say \"Get the coin first!\" for 2s"
  ],
  [
   "code",
   "Look under your words",
   "Your sentences became real code.",
   [
    "Tap <b>JavaScript</b>. Find the line that adds the score.",
    "Tap <b>Vibe</b>. Change one number.",
    "Look again. What changed?"
   ]
  ],
  [
   "vibe",
   "Remix it",
   "One new word can make a new game.",
   [
    "Change one part of your sentence: the hero, the goal or the problem.",
    "Change only the rules that need it.",
    "Play both. Which one is more fun?"
   ]
  ],
  "arcade"
 ],
 "n": [
  4,
  7,
  12
 ],
 "pro": [
  "{n} or more rules. Each one came from your sentence.",
  "You can explain every line.",
  "A remix: one part of the sentence changed.",
  "You can win it, and you can lose it."
 ],
 "vid": "anyonecodes",
 "apps": [
  "scratch",
  "makecode"
 ],
 "test": "Show only your sentence. Then let them play. Is it the same game?",
 "crit": [
  "My game does what my sentence says, from start to end.",
  "I can explain every rule, and what I changed after testing."
 ],
 "credit": "Video: Thomas Dohmke at TED, 2024 (CC BY-NC-ND).",
 "notes": [
  [
   "Tools and ages",
   "Only Nexus Studio. Vibe turns plain sentences into code with fixed rules. It needs no AI account. Nexus Studio also has AI buttons in that tab. This course does not need them."
  ],
  [
   "Extra, if your school allows it",
   "A student who may use an AI helper can paste the sentence and ask for a plan, not code. Gemini and ChatGPT start at 13. Claude is for adults."
  ],
  [
   "Video note",
   "We skip 1:20 to 4:15 because of mild swearing. Our stops jump over it. If you play the whole talk in class, skip it too."
  ],
  [
   "Idea spark",
   "“One sentence into an app” by The AI Automation Society on Instagram: <a href=\"https://www.instagram.com/p/DgKt2prFSyQ/\" target=\"_blank\" rel=\"noopener\">see the post</a>. For hosts only."
  ]
 ]
};
