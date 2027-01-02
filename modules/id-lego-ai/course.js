/* Made by scripts/modules/build.mjs. Edit scripts/modules/courses instead. */
window.COURSE={
 "pw": "Industrial Designer",
 "id": "id-lego-ai",
 "look": {
  "bg": "lk-robots",
  "logo": [
   "lk-logo-autoworld",
   "AutoWorld"
  ],
  "v": {
   "frame": "#ff5a52",
   "fr": "255,90,82",
   "line": "rgba(255,90,82,.38)",
   "mag": "#ffa08c",
   "lb": "255,160,140",
   "rec": "#ff8478",
   "sup": "#ff8478",
   "bt": "255,132,120",
   "supSoft": "rgba(255,132,120,.14)",
   "recInk": "#12090c",
   "h": "#a8121a",
   "hs": "#ffffff",
   "soft": "rgba(44,23,27,.82)",
   "soft2": "rgba(255,90,82,.22)",
   "bg": "#12090c",
   "nv": "18,9,12",
   "mute": "#d8c8c8"
  }
 },
 "t": "LEGO AI: Move It with Your Body",
 "lead": "No buttons. Train an AI to read your pose, and a LEGO machine obeys.",
 "ic": "person-standing",
 "badge": "Critical Thinker",
 "tab": "3d",
 "save": "world",
 "noun": "pose machine",
 "film": 1,
 "make": "You build a LEGO machine. It knows {n} poses.",
 "eg": "A door for a person who can’t use their hands. They lift their chin, and it opens.",
 "parts": {
  "n": "6 words for pose AI",
  "i": [
   [
    "camera",
    "Camera",
    "The computer’s camera looks at you",
    "Who is in the picture?",
    [
     "Only me",
     "Me and a friend",
     "Nobody"
    ]
   ],
   [
    "person-standing",
    "Pose",
    "How your body is at one moment",
    "What is your first pose?",
    [
     "Hand up",
     "Arms wide",
     "Head to the side"
    ]
   ],
   [
    "tags",
    "Class",
    "A name for 1 kind of pose",
    "What is the name of your class?",
    [
     "Open",
     "Stop",
     "Go"
    ]
   ],
   [
    "database",
    "Training data",
    "Examples that the AI learns from",
    "How many for each class?",
    [
     "10",
     "20",
     "More than 20"
    ]
   ],
   [
    "gauge",
    "Confidence",
    "How sure the AI is",
    "When does the machine move?",
    [
     "Over 60%",
     "Over 80%",
     "Over 90%"
    ]
   ],
   [
    "cog",
    "Motor",
    "It moves your machine",
    "What does it move?",
    [
     "A door",
     "An arm",
     "A wheel"
    ]
   ]
  ]
 },
 "sk": [
  "Draw your client. Which moves are easy for them?",
  "Draw each pose. Are they very different?",
  "Draw the machine: off and on."
 ],
 "order": [
  "From a pose to a move",
  [
   [
    "user",
    "Meet your client"
   ],
   [
    "tags",
    "Name the poses"
   ],
   [
    "camera",
    "Record the examples"
   ],
   [
    "graduation-cap",
    "Train the AI"
   ],
   [
    "code",
    "Join each pose to a move"
   ],
   [
    "accessibility",
    "Test it with other bodies"
   ]
  ]
 ],
 "spot": [
  [
   "2 poses look almost the same. The AI mixes them up.",
   [
    "Choose poses that are very different",
    "Train at night",
    "Use more LEGO"
   ]
  ],
  [
   "It works for you. It does not work for a taller friend.",
   [
    "Add examples from more people",
    "Ask them to be small",
    "Take it away"
   ]
  ],
  [
   "A friend walks behind you. The machine moves.",
   [
    "Keep 1 person in the picture and use a higher confidence",
    "Tell the friend to dance",
    "Cover the LEGO"
   ]
  ],
  [
   "Your client can’t lift their arm.",
   [
    "Use a pose that they can do",
    "Tell them to try",
    "Build a bigger arm"
   ]
  ]
 ],
 "quiz": [
  [
   "The AI learns a pose from…",
   [
    "Many examples",
    "A book",
    "The LEGO color"
   ]
  ],
  [
   "Only you trained it. The AI may be…",
   [
    "Unfair to other bodies",
    "Perfect for all",
    "Tired"
   ]
  ],
  [
   "The AI is 40% sure. The machine should…",
   [
    "Do nothing",
    "Move fast",
    "Guess"
   ]
  ],
  [
   "You finish your work with the camera. You…",
   [
    "Close the program, so the camera goes off",
    "Leave it on",
    "Turn the computer around"
   ]
  ]
 ],
 "own": [
  {
   "n": "Coding Canvas",
   "btn": "Open the LEGO site",
   "url": "https://teach.legoeducation.com/en-us/computer-science/",
   "need": "Kit: LEGO Education Computer Science & AI. Parts: bricks, 1 motor. Software: Coding Canvas in your browser or on an iPad. You need a camera. Ask your host for the link.",
   "tut": [
    "legoai",
    "legoai2"
   ],
   "map": [
    ".9fr 1.5fr 1fr",
    "\"bar bar bar\" \"blocks code cam\" \"blocks code lego\"",
    {
     "bar": "Project, Play, Stop, connect",
     "blocks": "Blocks",
     "code": "Your code",
     "cam": "Camera, classes, confidence",
     "lego": "Your LEGO machine"
    }
   ]
  }
 ],
 "setup": [
  "Kit: LEGO Education Computer Science & AI, grades 6 to 8 (45522), 1 for each group of up to 4. It has a Double Motor, a Single Motor, a Color Sensor and a Controller.",
  "Software: LEGO Education Coding Canvas, in the browser or on an iPad. The computer needs a camera. Start from the LEGO Teacher Portal.",
  "Do you have SPIKE or EV3, not this kit? Use the course LEGO Robot Trainer. You can add AI with Teachable Machine.",
  "LEGO says that pictures are not saved or shared, only pose data on the computer. Check your school rules and get a “yes” for the camera.",
  "Every student can choose a pose that fits their body: a hand, the head or the shoulders.",
  "Nobody tried these steps with your kits yet. Names on the screen can be different. Run them one time before class."
 ],
 "nx": [
  [
   "",
   "Open Coding Canvas",
   "You code and train here.",
   [
    "Open <b>Coding Canvas</b> from your host’s link. Make a new project.",
    "Connect your motor. Follow the steps on the screen.",
    "Ask each person in the picture: is the camera OK for you?"
   ]
  ],
  [
   "lego",
   "Build a small machine",
   "1 motor. 1 clear move.",
   [
    "Build a door, a flag, an arm or a hand. Use 1 motor.",
    "Turn it softly. Does it move with no stop?",
    "Keep fingers and hair away from the gears."
   ]
  ],
  [
   [
    "blocks",
    "code"
   ],
   "Move it with code",
   "First with no AI.",
   [
    "Add a motor block. Make the machine move one way.",
    "Add a second block. Make it go back.",
    "Find the best angle. Write the number."
   ]
  ],
  [
   "cam",
   "Try the camera",
   "What does it see?",
   [
    "Turn on the camera. Stand so your body is in the picture.",
    "Use the trained poses that come with the program.",
    "Look at the confidence. When does it go down?"
   ]
  ],
  [
   "cam",
   "Train your own poses",
   "{n} poses, and “nothing”.",
   [
    "Make a class for each pose. Give it a name.",
    "Record 20 examples for each one. Move a little each time.",
    "Add 1 more class: <b>nothing</b>. Stand or sit as you like."
   ]
  ],
  [
   [
    "blocks",
    "code"
   ],
   "Join pose and move",
   "Your body is the button.",
   [
    "Use an <b>if</b> block: do you see my pose?",
    "Put a motor block in it. Do it for each pose.",
    "“Nothing” means: the machine stops."
   ]
  ],
  [
   "cam",
   "Make it fair",
   "Test other bodies.",
   [
    "Ask 3 people to try: tall, small, sitting.",
    "Write how many times it is right. 10 tries for each pose.",
    "Add their examples if they say yes. Train again. Is it better?"
   ]
  ],
  [
   "bar",
   "Save your work",
   "You need it at the end.",
   [
    "Save your project. Film the machine, not faces.",
    "Close the program. Is the camera light off?",
    "Put all the parts back in the box. Count the motors."
   ]
  ]
 ],
 "n": [
  2,
  3,
  4
 ],
 "pro": [
  "It knows {n} poses and “nothing”.",
  "It is right in 9 of 10 tries.",
  "It works for 3 different bodies. One of them sits.",
  "It never moves when it is not sure.",
  "Your client helps you choose the poses.",
  "You say who can see the data, and when it is gone."
 ],
 "up": [
  [
   "cam",
   "Break your AI",
   "Find the weak place.",
   [
    "Change the light, the clothes and the distance. Write the score each time.",
    "Which change is the worst?",
    "Add examples for it. Train again."
   ]
  ],
  [
   "code",
   "Ask 2 times",
   "A safe machine is not too fast.",
   [
    "Wait 1 second. Look for the pose again.",
    "Move only if it is still there.",
    "Count the wrong moves before and after."
   ]
  ]
 ],
 "upq": [
  [
   "The machine opens a real door. What is worse?",
   [
    "It opens when nobody asked",
    "It waits 1 second",
    "It is yellow"
   ]
  ]
 ],
 "vid": "ai2",
 "apps": [
  "legoaihelp",
  "teach"
 ],
 "test": "Show them the poses one time. Can they use the machine? Who can’t?",
 "crit": [
  "My AI knows each pose for more than 1 body.",
  "My machine helps a person who can’t use buttons."
 ],
 "must": {
  "build": "1 LEGO machine that obeys {n} poses that you trained.",
  "files": [
   [
    "video",
    "Video of each pose and its move. Film hands, shoulders or from the back, not faces"
   ],
   [
    "file",
    "Coding Canvas project file or link"
   ],
   [
    "sheet",
    "Test table: 3 people, 10 tries for each pose"
   ]
  ],
  "pass": [
   "It does the right move for each of the {n} poses in 7 of 10 tries (Pro: 9 of 10).",
   "It stops when it sees “nothing”.",
   "You trained the poses. Not only the ones in the program.",
   "You say how you made it fairer."
  ],
  "not": "It moves with the Controller or a button."
 },
 "safe": [
  "Ask each person in the picture: is the camera OK for you?",
  "Keep fingers and hair away from the gears."
 ],
 "kit": [
  "camera",
  [
   "blocks",
   "LEGO Education Computer Science & AI kit",
   "Bricks, a motor and the connection card.",
   "Ask your host. Share a school kit with a team, and take turns. You have SPIKE or EV3? Do “LEGO Robot Trainer”."
  ],
  [
   "users",
   "A “yes” for the camera",
   "Each person in the picture says yes.",
   "Film only your hands and shoulders. Or train with a doll or a puppet."
  ]
 ]
};
