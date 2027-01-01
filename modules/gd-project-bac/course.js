/* Made by scripts/modules/build.mjs. Edit scripts/modules/courses instead. */
window.COURSE={
 "pw": "Game Designer",
 "id": "gd-project-bac",
 "t": "Project BAC",
 "lead": "Design a full Checkpoint that other players can play in PFLX.",
 "ic": "flag",
 "badge": "Self Directed Player",
 "tab": "3d",
 "save": "world",
 "noun": "Checkpoint",
 "make": "You build a Checkpoint with {n} or more tasks and a playable world.",
 "eg": "Players fix a broken city in 4 tasks, then face the final test.",
 "parts": {
  "n": "6 parts of a Checkpoint",
  "i": [
   [
    "book-open",
    "Story",
    "Why the player must act",
    "What is the problem in the story?",
    [
     "The city has no power",
     "A signal is lost",
     "The forest is quiet"
    ]
   ],
   [
    "target",
    "Skill",
    "What the player learns",
    "Which skill do they learn?",
    [
     "Video",
     "3D design",
     "Teamwork"
    ]
   ],
   [
    "list-checks",
    "Task",
    "One small step",
    "What is the first task?",
    [
     "Watch and find a clue",
     "Draw a plan",
     "Ask 3 people"
    ]
   ],
   [
    "shield-check",
    "Success check",
    "How we know it is done",
    "How do you check the work?",
    [
     "A list of 3 points",
     "A test by 2 people",
     "A short video"
    ]
   ],
   [
    "gift",
    "Reward",
    "What the player earns",
    "What do you suggest as a reward?",
    [
     "X-Coin",
     "A badge",
     "A new area"
    ]
   ],
   [
    "trophy",
    "Final test",
    "The big moment",
    "What is the final test?",
    [
     "A boss level",
     "A show",
     "A team challenge"
    ]
   ]
  ]
 },
 "sk": [
  "Draw the player’s way from start to end.",
  "Draw a box for each task.",
  "Mark the final test with a star."
 ],
 "order": [
  "Design a Checkpoint",
  [
   [
    "target",
    "Pick the skill"
   ],
   [
    "book-open",
    "Write the story"
   ],
   [
    "list-checks",
    "Write the tasks"
   ],
   [
    "box",
    "Build the world"
   ],
   [
    "users",
    "Test it with players"
   ],
   [
    "send",
    "Send it for approval"
   ]
  ]
 ],
 "spot": [
  [
   "A task says: “Be creative.”",
   [
    "Say what to make and how much",
    "Add three stars",
    "Make the text bigger"
   ]
  ],
  [
   "Players finish everything in 2 minutes.",
   [
    "Add a task that needs the skill",
    "Add a clock",
    "Say well done"
   ]
  ],
  [
   "The story and the tasks do not fit.",
   [
    "Change the tasks so they help the story",
    "Cut the skill",
    "Add a new story"
   ]
  ],
  [
   "Two people build the same area. Nobody writes the story.",
   [
    "Give each person a role",
    "Build it two times",
    "Skip the story"
   ]
  ],
  [
   "You want to give 10,000 X-Coin.",
   [
    "Suggest a fair reward. A host decides",
    "Give it now",
    "Hide it"
   ]
  ]
 ],
 "quiz": [
  [
   "A success check tells players…",
   [
    "When the work is good and done",
    "Who is best",
    "The time"
   ]
  ],
  [
   "A task should be…",
   [
    "Small and clear",
    "A big surprise",
    "Very long"
   ]
  ],
  [
   "Who decides the real reward?",
   [
    "A PFLX host",
    "The player",
    "The clock"
   ]
  ],
  [
   "Why test it with players?",
   [
    "To find what is not clear",
    "To win",
    "To save time"
   ]
  ]
 ],
 "nx": [
  [
   "plan",
   "Plan your Checkpoint",
   "Start with the skill.",
   [
    "Tap <b>Pre-Production</b>.",
    "Tap <b>Brainstorm</b>. Add your story, skill and tasks.",
    "Put the tasks in order."
   ]
  ],
  [
   "plroles",
   "Pick team roles",
   "Everyone has a job.",
   [
    "Tap <b>Schedule</b>. Tap <b>Add a step</b> for each job.",
    "In <b>Who</b>, write a role: Designer, Builder, Story Writer or Tester.",
    "Working alone? Do every role, one at a time."
   ]
  ],
  [
   "world",
   "Build the world",
   "This is where they play.",
   [
    "Tap <b>3D &amp; Games</b>. Start a new project.",
    "Open <b>Assets</b>. Build one area for each task.",
    "Add a <b>Sign</b> with short steps."
   ]
  ],
  [
   "world",
   "Add gates and rewards",
   "Finish a task to move on.",
   [
    "Add a <b>Question Gate</b> or a <b>Checkpoint Ring</b> after each task.",
    "Build {n} or more task areas.",
    "Put a <b>Treasure Chest</b> at the end."
   ]
  ],
  [
   "blocks",
   "Make the final test",
   "Use all the skills.",
   [
    "Open <b>Code</b>. Tap <b>Blocks</b>.",
    "Make something that reacts when the player wins.",
    "Tap <b>Run</b>. Can you win?"
   ]
  ],
  "arcade"
 ],
 "n": [
  3,
  4,
  6
 ],
 "pro": [
  "{n} or more tasks with success checks.",
  "A story that needs the skill.",
  "A playable world with a final test.",
  "3 testers finished it. You fixed what they found.",
  "A suggested reward with a reason.",
  "Every job on the Schedule has a role."
 ],
 "vid": "game",
 "apps": [
  "gimkit",
  "scratch",
  "unity"
 ],
 "test": "Let them play the whole Checkpoint. Do not help.",
 "crit": [
  "My tasks teach one real skill and have clear success checks.",
  "Players can finish my Checkpoint without my help."
 ]
};
