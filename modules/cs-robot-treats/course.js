/* Made by scripts/modules/build.mjs. Edit scripts/modules/courses instead. */
window.COURSE={
 "pw": "CS/AI Specialist",
 "id": "cs-robot-treats",
 "t": "Treats for Robots",
 "lead": "Train a robot with treats. Watch it cheat. Then fix your rules.",
 "ic": "gift",
 "badge": "Critical Thinker",
 "tab": "3d",
 "save": "world",
 "noun": "robot training park",
 "sig": [
  [
   "Robot Coach",
   "I trained a robot with treats, and my reward rules lead it to the real goal."
  ],
  [
   "Loophole Finder",
   "I found how a robot could cheat my rules, and I closed the loophole."
  ]
 ],
 "make": "You build a robot training park with {n} or more treat rules.",
 "eg": "A robo dog gets a treat for each step. So it runs in circles. Oops!",
 "parts": {
  "n": "6 words for robot trainers",
  "i": [
   [
    "flag",
    "Goal",
    "What you really want",
    "What should your robot do?",
    [
     "Clean the park",
     "Cross the bridge",
     "Water the plants"
    ]
   ],
   [
    "gift",
    "Reward",
    "Points for doing something",
    "What gives a treat?",
    [
     "One step to the flag",
     "One piece of trash",
     "One happy visitor"
    ]
   ],
   [
    "dices",
    "Try",
    "At first it does random things",
    "What silly thing will it try first?",
    [
     "Spin",
     "Fall over",
     "Walk into a wall"
    ]
   ],
   [
    "triangle-alert",
    "Loophole",
    "A way to get points without the goal",
    "How could it cheat?",
    [
     "Run in circles",
     "Drop trash and pick it up",
     "Stand on the button"
    ]
   ],
   [
    "octagon-x",
    "Penalty",
    "Points you lose",
    "What takes a treat away?",
    [
     "Hitting a plant",
     "Going back",
     "Too much time"
    ]
   ],
   [
    "user-check",
    "Coach check",
    "A person watches what it really does",
    "Who watches the robot?",
    [
     "Me",
     "The park guard",
     "The visitors"
    ]
   ]
  ]
 },
 "sk": [
  "Draw the goal. Draw the robot far away from it.",
  "Write your first treat rule.",
  "Draw how the robot could cheat."
 ],
 "order": [
  "Train a robot",
  [
   [
    "flag",
    "Say the goal"
   ],
   [
    "gift",
    "Make a reward rule"
   ],
   [
    "dices",
    "Let it try random things"
   ],
   [
    "eye",
    "Watch what it really does"
   ],
   [
    "wrench",
    "Fix the rule"
   ]
  ]
 ],
 "spot": [
  [
   "You give a point for each piece of trash. The robot throws trash down and picks it up again.",
   [
    "Give points for a clean park",
    "Give more points",
    "Add more trash"
   ]
  ],
  [
   "You say “move fast”. The robot does silly flips.",
   [
    "Say how it may move",
    "It is wrong to want speed",
    "Turn up the music"
   ]
  ],
  [
   "You want a robot that helps old people cross the road. What do you reward?",
   [
    "Each person safe on the other side",
    "Each step",
    "Each car horn"
   ]
  ],
  [
   "It got 100 points, and it never reached the flag.",
   [
    "Your rule is wrong, not the robot",
    "The robot is bad",
    "100 points is good"
   ]
  ]
 ],
 "quiz": [
  [
   "An AI does…",
   [
    "What you reward, not what you wish",
    "What you think",
    "Nothing new"
   ]
  ],
  [
   "At the start, a learning robot…",
   [
    "Tries random things",
    "Knows the best way",
    "Asks for help"
   ]
  ],
  [
   "A loophole is…",
   [
    "Points without the real goal",
    "A hole in the floor",
    "A robot arm"
   ]
  ],
  [
   "You find a loophole. You…",
   [
    "Change the reward rule",
    "Shout at the robot",
    "Hide the score"
   ]
  ]
 ],
 "nx": [
  [
   "notes",
   "Play it with people first",
   "A friend is the robot. You may say only “treat”.",
   [
    "Think of a secret goal, like “touch the door”. Do not say it.",
    "Your friend moves. Say “treat” when they get closer.",
    "How long did it take? What wrong thing did they learn?"
   ]
  ],
  [
   "world",
   "Build the park",
   "The robot needs a start and a goal.",
   [
    "Tap <b>3D &amp; Games</b>. Add a <b>Robo Dog</b> and a <b>Goal Flag</b>.",
    "Add 2 things in the way, like a <b>Rock</b> and a <b>Pond</b>.",
    "Add a <b>Big Screen</b> and name your park."
   ]
  ],
  [
   "vibe",
   "Write a bad rule",
   "Yes, bad! Now we see it cheat.",
   [
    "Open <b>Code</b>. Tap <b>Vibe</b>. Write this. Tap <b>Run</b>.",
    "Click the dog 10 times. It gets a treat for each step.",
    "Does it reach the flag? Look at the score."
   ],
   0,
   "when game starts\n  set score to 0\n\nwhen Robo Dog is clicked\n  set turn to random 1 to 4\n  Robo Dog turns y turn * 90\n  Robo Dog moves forward 1\n  add 1 to score\n  say \"Treats: {score}\" for 1s"
  ],
  [
   "vibe",
   "Write a better rule",
   "Now reward the real goal.",
   [
    "Take out “add 1 to score” from the step rule.",
    "Give treats only at the flag. Take one away at the pond.",
    "Add more rules until you have {n}. Test each one."
   ],
   0,
   "when Robo Dog touches Goal Flag\n  add 10 to score\n  play sound win\n  say \"Good dog! Treats: {score}\" for 2s\n\nwhen Robo Dog touches Pond\n  add -3 to score\n  play sound hit"
  ],
  [
   "notes",
   "Hunt the loophole",
   "Think like a lazy robot.",
   [
    "Give your rules to a friend. Ask: how can I get points and not do the job?",
    "Write the loophole. Change one rule to close it.",
    "Put both rules on signs in your park: before and after."
   ]
  ]
 ],
 "n": [
  2,
  4,
  6
 ],
 "pro": [
  "{n} or more treat rules, with at least 1 penalty.",
  "A loophole you found, and the rule that closed it.",
  "A sign for each change: before and after.",
  "One real example: what should a robot in your school be rewarded for?"
 ],
 "vid": "weirdai",
 "apps": [
  "scratch",
  "python"
 ],
 "test": "Ask a friend to cheat your rules. Could they?",
 "crit": [
  "My treat rules lead the robot to the real goal.",
  "I found a loophole, and I can explain how I closed it."
 ],
 "credit": "Video: Janelle Shane at TED, 2019 (CC BY-NC-ND).",
 "notes": [
  [
   "Tools and ages",
   "Only Nexus Studio. No AI account."
  ],
  [
   "Be exact",
   "The robo dog in the build does not learn by itself. It makes random moves, and the student changes the reward rules. That is the coach’s job in real training too."
  ],
  [
   "Video note",
   "We use 0:05 to 4:36 and 9:25 to the end. We skip the middle: it has rude paint names and a fatal car crash. If you play the whole talk, skip 5:19 to 9:25."
  ]
 ]
};
