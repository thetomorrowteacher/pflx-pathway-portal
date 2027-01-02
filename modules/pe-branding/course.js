/* Made by scripts/modules/build.mjs. Edit scripts/modules/courses instead. */
window.COURSE={
 "pw": "Professional Entrepreneur",
 "id": "pe-branding",
 "flow": "guide",
 "part": "alterego",
 "guide": {
  "project": "alter-ego",
  "own": [
   "T1",
   "T2"
  ],
  "links": {
   "portfolio": "https://www.canva.com/design/DAHRff57HDw/11Zx6zoAvCgOhC8q4VpAiA/view?mode=preview",
   "forge": "https://gemini.google.com/gem/b3f8b96ef0e5",
   "bbvideo": "https://youtu.be/aKzcVQe1Avs?t=104",
   "bbdone": "https://drive.google.com/file/d/1b8A7aFW5lC73jjIxM3Hx3lUo1LLo-Unp/view",
   "briefing": "https://docs.google.com/presentation/d/e/2PACX-1vQ72bPxm9Kn5lMdnE4g_Tf1evJn3ZcV7yW7zj4U9HdlRwOwahnOZZ0fa0Wl9tEgl40GlRA8JNQwL23S/pub",
   "clientcall": "https://gemini.google.com/gem/1lHxVbRQKPZKU7iJrimTMvNiOCmCgVeYp",
   "logovideo": "https://www.youtube.com/watch?v=RBTiTcHm_ac&t=17s",
   "profile": "https://canva.link/g3swbn7quo6ywr4",
   "sparklab": "https://pflxsparklab.my.canva.site/",
   "form": "https://canva.link/6vwh7opmw3fzubf",
   "thinktable": "https://gemini.google.com/gem/008e61cf5816",
   "protodev": "https://gemini.google.com/gem/13hACoHOicvsImpHROFAjDKWCJTNYTqs-",
   "feedforward": "https://drive.google.com/file/d/1LHRX_Doaf0BB-k6u7mJ8RGsnfvOw0Vjb/view"
  },
  "ai": {
   "forge": {
    "n": "Character Forge",
    "ic": "theater",
    "d": "It turns your traits into a character.",
    "u": "forge",
    "gem": 1,
    "in": [
     "alterego"
    ]
   },
   "clientcall": {
    "n": "ClientCall",
    "ic": "message-circle",
    "d": "Talk to your client. Ask what they need.",
    "u": "clientcall",
    "gem": 1,
    "in": [
     "brandbuilder"
    ]
   },
   "thinktable": {
    "n": "ThinkTable",
    "ic": "lightbulb",
    "d": "It helps your team make bad ideas good.",
    "u": "thinktable",
    "gem": 1,
    "in": [
     "sparklab"
    ]
   },
   "protodev": {
    "n": "ProtoDev",
    "ic": "wrench",
    "d": "Your build coach. It makes your Build Map.",
    "u": "protodev",
    "gem": 1,
    "in": [
     "workshop",
     "feedforward",
     "exhibit"
    ]
   },
   "feedforward": {
    "n": "FeedForward",
    "ic": "users",
    "d": "It helps you ask testers good questions. Put the file in your AI chat.",
    "u": "feedforward",
    "b": "Get the FeedForward file",
    "in": [
     "feedforward"
    ]
   }
  },
  "seasons": [
   [
    "Season 1",
    [
     [
      "Alpha",
      "Beta",
      "The Alter Ego"
     ],
     [
      "Gamma",
      "Epsilon",
      "The Digital Citizen"
     ]
    ]
   ],
   [
    "Season 2",
    [
     [
      "Zeta",
      "",
      "BrandBuilder"
     ],
     [
      "Theta",
      "Iota",
      "SparkLab"
     ],
     [
      "Kappa",
      "Lambda",
      "Pitch Stage"
     ]
    ]
   ],
   [
    "Season 3",
    [
     [
      "Nu",
      "Pi",
      "Developer’s Workshop 1"
     ],
     [
      "Rho",
      "",
      "FeedForward"
     ],
     [
      "Sigma",
      "",
      "Developer’s Workshop 2, Part 1"
     ]
    ]
   ],
   [
    "Season 4",
    [
     [
      "Tau",
      "Chi",
      "Developer’s Workshop 2, Part 2"
     ],
     [
      "Xi",
      "Omega",
      "Creator’s Showdown"
     ],
     [
      "Omega",
      "",
      "Final Reload"
     ]
    ]
   ]
  ],
  "cps": [
   {
    "id": "T1",
    "t": "alter-ego.t1",
    "l": "Alpha",
    "p": "The Alter Ego",
    "n": "Character"
   },
   {
    "id": "T2",
    "t": "alter-ego.t2",
    "l": "Beta",
    "p": "The Alter Ego",
    "n": "Brand Board"
   },
   {
    "id": "T3",
    "t": "brandbuilder-1.t1",
    "l": "Zeta",
    "p": "BrandBuilder",
    "n": "Client Profile and Empathy Map"
   },
   {
    "id": "T4",
    "t": "sparklab.t1",
    "l": "Theta",
    "p": "SparkLab",
    "n": "3 Rounds form"
   },
   {
    "id": "T5",
    "t": "sparklab.t2",
    "l": "Iota",
    "p": "SparkLab",
    "n": "Project Development Infographic"
   },
   {
    "id": "T6",
    "t": "developers-workshop-1.t1",
    "l": "Nu",
    "p": "Developer’s Workshop 1",
    "n": "Start building",
    "s": 3
   },
   {
    "id": "T7",
    "t": "developers-workshop-1.t2",
    "l": "Omicron",
    "p": "Developer’s Workshop 1",
    "n": "Keep building",
    "s": 3
   },
   {
    "id": "T8",
    "t": "developers-workshop-1.t3",
    "l": "Pi",
    "p": "Developer’s Workshop 1",
    "n": "First version",
    "s": 3
   },
   {
    "id": "T9",
    "t": "feedforward.t1",
    "l": "Rho",
    "p": "FeedForward",
    "n": "One full round with 4 testers",
    "s": 1
   },
   {
    "id": "T10",
    "t": "developers-workshop-2.t1",
    "l": "Sigma",
    "p": "Developer’s Workshop 2",
    "n": "Exhibit Plan",
    "s": 3
   },
   {
    "id": "T11",
    "t": "developers-workshop-2.t2",
    "l": "Tau",
    "p": "Developer’s Workshop 2",
    "n": "Posters",
    "s": 3
   },
   {
    "id": "T12",
    "t": "developers-workshop-2.t3",
    "l": "Chi",
    "p": "Developer’s Workshop 2",
    "n": "Exhibit Ready",
    "s": 1
   }
  ]
 },
 "t": "Personal Branding: The Alter Ego Project",
 "lead": "Find out who you are. Turn it into a brand.",
 "ic": "fingerprint",
 "badge": "Personal Branding (Level 1)",
 "tab": "design",
 "save": "design",
 "noun": "personal brand",
 "self": true,
 "match": 6,
 "credit": "The nine questions come from the “Personal Brand” poster by Kenny Song, © Ken Ray Communications. The words here are our own.",
 "need": [
  "a brand that shows the real me",
  "people should know what I can do"
 ],
 "make": "You make a brand sheet for you and your alter ego, with {n} or more pages.",
 "eg": "Nova is the brave side of me. She turns quiet ideas into loud art.",
 "parts": {
  "n": "9 questions of a personal brand",
  "i": [
   [
    "fingerprint",
    "Who are you?",
    "You, not only your grades or your job",
    "Who are you, in 3 words?",
    [
     "Curious, calm, brave",
     "Funny, fast, kind",
     "Quiet, smart, strong"
    ]
   ],
   [
    "heart",
    "What do you stand for?",
    "What you believe in",
    "What matters most to you?",
    [
     "Fairness",
     "Nature",
     "Family"
    ]
   ],
   [
    "smile",
    "What is your style?",
    "How you talk, look and act",
    "How do you sound?",
    [
     "Warm and funny",
     "Cool and short",
     "Full of energy"
    ]
   ],
   [
    "search",
    "What is your focus?",
    "The thing you want to be good at",
    "What do you want to be known for?",
    [
     "Animation",
     "Music",
     "Fixing problems"
    ]
   ],
   [
    "megaphone",
    "Who do you talk to?",
    "The people you make things for",
    "Who are your people?",
    [
     "Students like me",
     "Gamers",
     "Young artists"
    ]
   ],
   [
    "zap",
    "What makes you different?",
    "Something only you bring",
    "What do only you have?",
    [
     "I speak 3 languages",
     "I mix art and code",
     "I never give up"
    ]
   ],
   [
    "gem",
    "What do you give?",
    "How you help others",
    "How do you help people?",
    [
     "I make hard things easy",
     "I make people laugh",
     "I bring people together"
    ]
   ],
   [
    "eye",
    "How do people see you?",
    "What they say after they meet you",
    "What should they say about you?",
    [
     "“You can trust them.”",
     "“So creative!”",
     "“They get it done.”"
    ]
   ],
   [
    "pencil",
    "What is your story?",
    "What made you who you are",
    "What moment changed you?",
    [
     "A move to a new place",
     "A thing I lost",
     "My first win"
    ]
   ]
  ]
 },
 "sk": [
  "Draw a mask. Your alter ego wears it.",
  "Write 3 words on the mask.",
  "Draw one symbol for you."
 ],
 "order": [
  "Build a personal brand",
  [
   [
    "fingerprint",
    "Know yourself"
   ],
   [
    "theater",
    "Make your alter ego"
   ],
   [
    "palette",
    "Pick a look"
   ],
   [
    "pencil",
    "Write your story"
   ],
   [
    "eye",
    "Ask how people see you"
   ],
   [
    "send",
    "Share it"
   ]
  ]
 ],
 "spot": [
  [
   "You copy the style of a famous star.",
   [
    "Find what is true for you",
    "Copy it better",
    "Use their name"
   ]
  ],
  [
   "Your brand says “kind”. Your comments are mean.",
   [
    "Act like your brand",
    "Delete the word kind",
    "Hide it"
   ]
  ],
  [
   "You want to put your home address on your brand sheet.",
   [
    "Never. Use a safe contact",
    "Yes, small",
    "Yes, on page 2"
   ]
  ],
  [
   "Your logo has 7 colors and 5 fonts.",
   [
    "Keep 3 colors and 2 fonts",
    "Add a font",
    "Make it bigger"
   ]
  ]
 ],
 "quiz": [
  [
   "A personal brand is…",
   [
    "What people know and feel about you",
    "Your clothes only",
    "A price tag"
   ]
  ],
  [
   "An alter ego is…",
   [
    "Another side of you that you design",
    "A fake account to trick people",
    "A friend"
   ]
  ],
  [
   "The best brand is…",
   [
    "True",
    "Loud",
    "Copied"
   ]
  ],
  [
   "A brand kit keeps your…",
   [
    "Colors and fonts the same",
    "Passwords",
    "Homework"
   ]
  ]
 ],
 "nx": [
  [
   "design",
   "Set up your page",
   "Your brand sheet starts here.",
   [
    "Open <b>Size</b>. Pick <b>Poster</b> or <b>Slide</b>.",
    "Tap things you do not need. Press <b>Delete</b>.",
    "Add your brand name with <b>Heading</b>."
   ]
  ],
  [
   "design",
   "Make your brand kit",
   "3 colors. 2 fonts.",
   [
    "Open <b>Brand kit</b>.",
    "Pick colors that feel like your 3 words.",
    "Use only these colors on every page."
   ]
  ],
  [
   "art",
   "Draw your alter ego",
   "A mask, a hero or a symbol.",
   [
    "Tap <b>Art</b>. Tap <b>New drawing</b>.",
    "Draw your alter ego with simple shapes.",
    "Open <b>Send or save…</b> Tap <b>Save PNG</b>."
   ]
  ],
  [
   "design",
   "Tell your story",
   "Short and true.",
   [
    "Tap <b>Design</b>. Add your art with <b>Picture from file</b>.",
    "Write 3 sentences: before, the change, now.",
    "Add your tagline."
   ]
  ],
  "dpages",
  "dpresent"
 ],
 "n": [
  2,
  3,
  4
 ],
 "pro": [
  "{n} or more pages: who I am, my alter ego, my look, my story.",
  "All 9 questions have an answer.",
  "A brand kit with 3 colors and 2 fonts.",
  "A logo or symbol that works in black.",
  "You asked 3 people how they see you. You changed something."
 ],
 "vid": "brand",
 "apps": [
  "canva",
  "photopea",
  "inkscape"
 ],
 "test": "Show your brand sheet for 10 seconds. Ask: which 3 words fit me?",
 "crit": [
  "My brand is true to me and answers the 9 questions.",
  "My colors, fonts and symbol are the same on every page."
 ]
};
