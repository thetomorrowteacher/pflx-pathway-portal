/* Made by scripts/modules/build.mjs. Edit scripts/modules/courses instead. */
window.COURSE={
 "pw": "CS/AI Specialist",
 "id": "cs-robot-office",
 "t": "The Robot Office",
 "lead": "Be the boss of a robot team. They do the work. You keep them safe.",
 "ic": "briefcase",
 "badge": "Innovative Creator",
 "tab": "3d",
 "save": "world",
 "noun": "robot office",
 "sig": [
  [
   "Agent Boss",
   "I built a team of robot helpers. Each one has one job, and they pass the work on to finish a task."
  ],
  [
   "Trust Keeper",
   "My robots stop and ask a person before anything that costs money, goes out, or cannot be undone."
  ]
 ],
 "make": "You build a robot office with {n} or more robots that work as a team.",
 "eg": "A planner, a maker and a checker run a birthday party shop. You say yes before the cake is sent.",
 "parts": {
  "n": "6 parts of an AI agent team",
  "i": [
   [
    "target",
    "Goal",
    "The job you give the team",
    "What does your office do?",
    [
     "Plan a party",
     "Run a lost-pet desk",
     "Make a school newspaper"
    ]
   ],
   [
    "list-checks",
    "Plan",
    "Small steps to reach the goal",
    "What is step 1?",
    [
     "Ask the visitor",
     "Look at the calendar",
     "Count the guests"
    ]
   ],
   [
    "wrench",
    "Tools",
    "What a robot may use",
    "What may your robots use?",
    [
     "The calendar",
     "The calculator",
     "The printer"
    ]
   ],
   [
    "message-circle",
    "Hand-off",
    "One robot gives the work to the next",
    "What does robot 1 say to robot 2?",
    [
     "“The plan is ready”",
     "“Please check this”",
     "“I need help”"
    ]
   ],
   [
    "search-check",
    "Checker",
    "A robot that looks for mistakes",
    "What does the checker look for?",
    [
     "Wrong numbers",
     "Missing names",
     "Things that are not safe"
    ]
   ],
   [
    "hand",
    "Human yes",
    "A person must say yes",
    "What needs your yes?",
    [
     "Spending money",
     "Sending a message",
     "Deleting something"
    ]
   ]
  ]
 },
 "sk": [
  "Draw 3 robots. Write one job on each.",
  "Draw arrows. Who gives the work to whom?",
  "Draw a red hand where a person must say yes."
 ],
 "order": [
  "How the team works",
  [
   [
    "target",
    "You give the goal"
   ],
   [
    "list-checks",
    "The planner makes steps"
   ],
   [
    "wrench",
    "The maker does the work"
   ],
   [
    "search-check",
    "The checker looks for mistakes"
   ],
   [
    "hand",
    "You say yes or no"
   ]
  ]
 ],
 "spot": [
  [
   "The planner robot wants to buy 500 balloons.",
   [
    "Stop. A person must say yes first",
    "Let it buy them",
    "Buy 1,000"
   ]
  ],
  [
   "Two robots do the same job.",
   [
    "Give each robot one clear job",
    "Add a third one",
    "Let them fight"
   ]
  ],
  [
   "The checker finds a mistake.",
   [
    "Send the work back to the maker",
    "Send it out anyway",
    "Turn off the checker"
   ]
  ],
  [
   "Your robot can read everyone’s private messages.",
   [
    "Give it only the tools it needs",
    "Give it more",
    "Do not tell anyone"
   ]
  ]
 ],
 "quiz": [
  [
   "A chatbot answers. An agent…",
   [
    "Does steps to finish a job",
    "Only says hello",
    "Sleeps"
   ]
  ],
  [
   "Why add a checker?",
   [
    "Agents make mistakes",
    "It looks nice",
    "To go slower"
   ]
  ],
  [
   "Which one needs a human yes?",
   [
    "Sending money",
    "Counting to 10",
    "Reading the plan"
   ]
  ],
  [
   "A good robot job is…",
   [
    "Small and clear",
    "“Do everything”",
    "A secret"
   ]
  ]
 ],
 "nx": [
  [
   "brain",
   "Plan your office",
   "One robot. One job.",
   [
    "Write your goal in the middle of the board.",
    "Add a note for each robot: name, job, tools.",
    "Mark each step that needs a human yes in red."
   ]
  ],
  [
   "world",
   "Build the office",
   "Give each robot a desk.",
   [
    "Tap <b>3D &amp; Games</b>. Add {n} or more robots, like <b>Robot Buddy</b>, <b>Crew Member</b> and <b>Scientist</b>.",
    "Add a <b>Desk</b> for each one. Add a <b>Sign Board</b> with the job.",
    "Add a <b>Button Pad</b> at the front. That is where you start the work."
   ]
  ],
  [
   "vibe",
   "Pass the work on",
   "A broadcast is a message that the other robots can hear.",
   [
    "Open <b>Code</b>. Tap <b>Vibe</b>. Write the first two jobs.",
    "Change the words to fit your office.",
    "Tap <b>Run</b>. Click the button. Who talks first?"
   ],
   0,
   "when Button Pad is clicked\n  Robot Buddy says \"Plan: a party for 12 people.\" for 3s\n  broadcast \"plan ready\"\n\nwhen I hear \"plan ready\"\n  Crew Member says \"I made 10 cupcakes.\" for 3s\n  broadcast \"please check\""
  ],
  [
   "vibe",
   "Check, then ask the boss",
   "The checker finds the mistake. You decide.",
   [
    "Add 2 <b>Button Pads</b>. Name them Fix Button and Send Button in <b>Inspector</b>.",
    "Put the checker under your other rules.",
    "Nothing goes out until a person presses a button."
   ],
   0,
   "when I hear \"please check\"\n  Scientist says \"Stop! 12 people, but 10 cupcakes.\" for 3s\n  say \"Boss, press Fix or Send.\" for 3s\n\nwhen Fix Button is clicked\n  Crew Member says \"Now there are 12.\" for 3s\n  play sound win\n\nwhen Send Button is clicked\n  say \"2 people got no cupcake!\" for 3s\n  play sound alarm"
  ],
  [
   "notes",
   "Write the office rules",
   "Good bosses write rules before something goes wrong.",
   [
    "Write 3 rules: what robots may do, what they must ask, what they may never do.",
    "Put the rules on a big sign in the office.",
    "Try to break your own rules. Fix what you find."
   ]
  ]
 ],
 "n": [
  3,
  4,
  6
 ],
 "pro": [
  "{n} or more robots, each with one clear job.",
  "The work is passed on by messages, from start to end.",
  "A checker that finds a real mistake and sends it back.",
  "A human yes before anything that costs money or goes out."
 ],
 "vid": "agents",
 "apps": [
  "scratch",
  "python"
 ],
 "test": "Let a friend be the boss. Do they know when to say yes, and when to say no?",
 "crit": [
  "My robots each have one job, and they finish a task as a team.",
  "My robots ask a person before anything risky."
 ],
 "credit": "Video: Swami Sivasubramanian at TED, 2025 (CC BY-NC-ND).",
 "notes": [
  [
   "Tools and ages",
   "Only Nexus Studio. The robots follow rules that the student writes. They are a model of an AI agent team, not real agents. No AI account is needed."
  ],
  [
   "Real agents",
   "Most AI agent tools are made for adults. Show one on your own screen if you like. Students do not need an account."
  ],
  [
   "Idea spark",
   "“My AI agents have a better office than me” by Bekhruz on Instagram: <a href=\"https://www.instagram.com/p/DfJiHrmipzE/\" target=\"_blank\" rel=\"noopener\">see the post</a>. For hosts only."
  ]
 ]
};
