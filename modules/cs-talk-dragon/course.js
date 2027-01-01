/* Made by scripts/modules/build.mjs. Edit scripts/modules/courses instead. */
window.COURSE={
 "pw": "CS/AI Specialist",
 "id": "cs-talk-dragon",
 "t": "Talk to a Dragon",
 "lead": "Make a dragon that talks. It picks each word like a chatbot does.",
 "ic": "flame",
 "badge": "Innovative Creator",
 "tab": "3d",
 "save": "world",
 "noun": "talking dragon",
 "sig": [
  [
   "Dragon Talker",
   "I built a character that picks its words by chance, and its words still fit who it is."
  ],
  [
   "Word Predictor",
   "I made a next-word table from real sentences, and I can show why the next word is a guess."
  ]
 ],
 "make": "You build a talking dragon that knows {n} or more sentence starts.",
 "eg": "A shy dragon. It starts “I am afraid of…” and ends it in a new way each time.",
 "parts": {
  "n": "6 secrets of a chatbot",
  "i": [
   [
    "book-open",
    "Training text",
    "The words it learned from",
    "What does your dragon read?",
    [
     "Cookbooks",
     "Pirate stories",
     "Weather news"
    ]
   ],
   [
    "puzzle",
    "Token",
    "A word, or a part of a word",
    "What words does it say a lot?",
    [
     "Fire",
     "Treasure",
     "Nap"
    ]
   ],
   [
    "dices",
    "Probability",
    "How likely each next word is",
    "What word comes most of the time?",
    [
     "Gold",
     "Soup",
     "Friends"
    ]
   ],
   [
    "message-circle",
    "Context",
    "The words that came before",
    "What is the talk about?",
    [
     "Food",
     "Flying",
     "Homework"
    ]
   ],
   [
    "user-check",
    "Human feedback",
    "People mark good and bad answers",
    "What may your dragon never say?",
    [
     "Mean words",
     "Secrets",
     "Lies about safety"
    ]
   ],
   [
    "circle-help",
    "Not sure",
    "It can sound right and be wrong",
    "What does it say when it does not know?",
    [
     "“I am not sure”",
     "“Ask a human”",
     "“Let me think”"
    ]
   ]
  ]
 },
 "sk": [
  "Draw your dragon. Show its mood.",
  "Write 3 starts, like “I love to eat…”",
  "Write 3 ends for each start. Circle the most likely one."
 ],
 "order": [
  "How a chatbot talks",
  [
   [
    "message-circle",
    "Read the words so far"
   ],
   [
    "list",
    "List the words that could come next"
   ],
   [
    "dices",
    "Give each one a chance"
   ],
   [
    "hand",
    "Pick one"
   ],
   [
    "repeat",
    "Do it again for the next word"
   ]
  ]
 ],
 "spot": [
  [
   "Your dragon says “The moon is made of cheese”.",
   [
    "It sounds right, but it is wrong. Check facts",
    "It is true. It said so",
    "Ask it again until you like it"
   ]
  ],
  [
   "It always says the same end.",
   [
    "Give other words a chance too",
    "It is perfect",
    "Delete the dragon"
   ]
  ],
  [
   "It learned only from pirate stories. Someone asks about math.",
   [
    "It will talk like a pirate. It needs other text",
    "It is a math expert",
    "It will stop working"
   ]
  ],
  [
   "A little kid asks the dragon a scary question.",
   [
    "It answers kindly, and says: ask an adult",
    "It tells a scary story",
    "It laughs"
   ]
  ]
 ],
 "quiz": [
  [
   "A chatbot picks the next word by…",
   [
    "Chance, from likely words",
    "Asking a person",
    "Magic"
   ]
  ],
  [
   "More context helps because…",
   [
    "It knows what the talk is about",
    "It runs faster",
    "It uses less power"
   ]
  ],
  [
   "A token is…",
   [
    "A word or part of a word",
    "A gold coin",
    "A password"
   ]
  ],
  [
   "A chatbot sounds very sure. That means…",
   [
    "It can still be wrong",
    "It is right",
    "A person wrote it"
   ]
  ]
 ],
 "nx": [
  [
   "notes",
   "Write your dragon’s book",
   "This is your training text.",
   [
    "Open <b>Notes</b>. Write 12 short sentences your dragon would say.",
    "Use the same start many times, like “I love…”.",
    "Keep it kind. No real names."
   ]
  ],
  [
   "sheets",
   "Count the next words",
   "Now you think like a chatbot.",
   [
    "Tap <b>Design</b>. Tap <b>Sheets</b>. Write one start, like “I love”, in A1.",
    "List every word that comes next. Count each one.",
    "Give the numbers on a dice to your words. More counts, more numbers."
   ]
  ],
  [
   "world",
   "Build your dragon",
   "A dragon can start as a robo dog.",
   [
    "Tap <b>3D &amp; Games</b>. Add a <b>Robo Dog</b>. Add wings and a tail from shapes.",
    "Pick all the parts. Tap <b>Group</b> (or look in <b>More tools</b>). Name it <b>Dragon</b> in <b>Inspector</b>.",
    "Build its cave. Add a <b>Treasure Chest</b> and a <b>Cloud</b>."
   ]
  ],
  [
   "vibe",
   "Teach it to talk",
   "It rolls a dice for each answer.",
   [
    "Open <b>Code</b>. Tap <b>Vibe</b>. Write this. Then use your own words and numbers.",
    "Add {n} or more starts.",
    "Tap <b>Run</b>. Click the dragon 10 times. Which end comes most?"
   ],
   0,
   "when Dragon is clicked\n  set roll to random 1 to 6\n  if roll is at most 3\n    Dragon says \"I love gold!\" for 2s\n  else if roll is at most 5\n    Dragon says \"I love soup!\" for 2s\n  else\n    Dragon says \"I love homework!\" for 2s"
  ],
  [
   "vibe",
   "Give it context",
   "Now it listens first.",
   [
    "Click a thing in the cave first. That sets the topic.",
    "Put this in place of your first rule. Add a word list for each topic.",
    "Keep one honest answer: “I am not sure. Ask a human.”"
   ],
   0,
   "when game starts\n  set topic to 0\n\nwhen Treasure Chest is clicked\n  set topic to 1\n\nwhen Cloud is clicked\n  set topic to 2\n\nwhen Dragon is clicked\n  if topic is 1\n    Dragon says \"I love shiny gold.\" for 2s\n  else if topic is 2\n    Dragon says \"I love to fly in the rain.\" for 2s\n  else\n    Dragon says \"I am not sure. Ask a human.\" for 3s"
  ]
 ],
 "n": [
  2,
  4,
  6
 ],
 "pro": [
  "{n} or more sentence starts, each with 3 or more ends by chance.",
  "A table that shows how you counted the chances.",
  "It changes its words for each topic.",
  "It says “I am not sure” when it should."
 ],
 "vid": "chatbots",
 "apps": [
  "scratch",
  "python"
 ],
 "test": "Let a friend talk to it 10 times. What does it say most? Does it match your table?",
 "crit": [
  "My dragon picks its words by chance, from a table I made.",
  "I can explain why a chatbot can sound right and be wrong."
 ],
 "credit": "Video by Code.org (CC BY-NC-SA 4.0).",
 "notes": [
  [
   "Tools and ages",
   "Only Nexus Studio. Students do not need a chatbot account. That makes it safe for every age."
  ],
  [
   "If you want to show a real chatbot",
   "Do it on your own screen. Ask the same question twice. Compare the answers with the dragon."
  ],
  [
   "Different from AI Prompt Engineering",
   "That course teaches how to ask. This one shows how the answer is made."
  ]
 ]
};
