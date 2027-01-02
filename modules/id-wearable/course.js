/* Made by scripts/modules/build.mjs. Edit scripts/modules/courses instead. */
window.COURSE={
 "pw": "Industrial Designer",
 "id": "id-wearable",
 "look": {
  "bg": "lk-fashion",
  "logo": [
   "lk-logo-makers",
   "Maker’s Space"
  ],
  "v": {
   "frame": "#ff9bd3",
   "fr": "255,155,211",
   "line": "rgba(255,155,211,.38)",
   "mag": "#ffc978",
   "lb": "255,201,120",
   "rec": "#ffabd9",
   "sup": "#ffabd9",
   "bt": "255,171,217",
   "supSoft": "rgba(255,171,217,.14)",
   "recInk": "#170a24",
   "h": "#82277e",
   "hs": "#ffe3f4",
   "soft": "rgba(54,26,71,.82)",
   "soft2": "rgba(255,155,211,.22)",
   "bg": "#170a24",
   "nv": "23,10,36",
   "mute": "#e2cde6"
  }
 },
 "t": "Wearable Tech: Clothes That Glow",
 "lead": "Sew a circuit with metal thread. Make clothes that shine.",
 "ic": "sparkles",
 "badge": "Problem Solver",
 "tab": "art",
 "save": "art",
 "noun": "glowing wearable",
 "film": 1,
 "make": "You sew a circuit into cloth. It lights {n} LEDs.",
 "eg": "A bike band that helps drivers see you at night.",
 "parts": {
  "n": "6 parts of a sewn circuit",
  "i": [
   [
    "minus",
    "Conductive thread",
    "Thread with metal in it. Electricity can move in it",
    "What color is the thread?",
    [
     "Silver",
     "Gray",
     "I will look"
    ]
   ],
   [
    "lightbulb",
    "Sewable LED",
    "A small light with holes for thread",
    "How many do you want?",
    [
     "1",
     "3",
     "5"
    ]
   ],
   [
    "battery",
    "Battery holder",
    "It keeps the battery in place, and you can sew it on",
    "Where do you hide it?",
    [
     "In a pocket",
     "Under a patch",
     "On the back"
    ]
   ],
   [
    "toggle-left",
    "Snap switch",
    "It turns on when two metal snaps touch",
    "When does it turn on?",
    [
     "When I close it",
     "When I press it",
     "I use the switch on the holder"
    ]
   ],
   [
    "x",
    "Short circuit",
    "Plus and minus touch. The light goes off",
    "Where could they touch?",
    [
     "At the back",
     "At the knots",
     "Where lines cross"
    ]
   ],
   [
    "split",
    "Parallel",
    "Each light has its own way to the battery",
    "Why is it good?",
    [
     "All lights are bright",
     "It uses less cloth",
     "It is faster to sew"
    ]
   ]
  ]
 },
 "sk": [
  "Draw your piece. Mark each light.",
  "Draw a red line for plus and a black line for minus. They must never cross.",
  "Mark the battery. Can you take it out to wash the cloth?"
 ],
 "order": [
  "Sew a light",
  [
   [
    "pencil",
    "Draw the two lines"
   ],
   [
    "battery",
    "Sew on the holder"
   ],
   [
    "plus",
    "Sew the plus line"
   ],
   [
    "minus",
    "Sew the minus line"
   ],
   [
    "scissors",
    "Cut the long ends"
   ],
   [
    "lightbulb",
    "Test it"
   ]
  ]
 ],
 "spot": [
  [
   "The light goes off when you bend the cloth.",
   [
    "Look for loose thread that touches",
    "Never bend it",
    "Add a battery"
   ]
  ],
  [
   "The plus thread crosses the minus thread.",
   [
    "Sew it again. Keep them apart",
    "Add paint",
    "Use a longer thread"
   ]
  ],
  [
   "Only the first light is bright.",
   [
    "Make the thread shorter and the stitches tight",
    "Take off the first light",
    "Shake it"
   ]
  ],
  [
   "It is dirty. You want to wash it.",
   [
    "Take out the battery first. Wash it by hand",
    "Put it in the machine with the battery",
    "Never wash it"
   ]
  ]
 ],
 "quiz": [
  [
   "Conductive thread carries…",
   [
    "Electricity",
    "Water",
    "Sound"
   ]
  ],
  [
   "Plus and minus threads must…",
   [
    "Never touch",
    "Always cross",
    "Be the same thread"
   ]
  ],
  [
   "A small flat battery is dangerous if…",
   [
    "Somebody swallows it",
    "It is silver",
    "It is new"
   ]
  ],
  [
   "All lights are in parallel. One light breaks. The others…",
   [
    "Stay on",
    "Go off",
    "Change color"
   ]
  ]
 ],
 "own": [
  {
   "place": 1,
   "n": "the Fashion Studio",
   "need": "You need old clothes, fabric scissors, pins, a needle and thread. Ask your host.",
   "tut": [
    "stitch",
    "back",
    "croquis"
   ],
   "map": [
    "1fr 1.5fr 1fr",
    "\"safe safe fab\" \"cut form thread\" \"cut sew fit\"",
    {
     "safe": "Pins in the box. Count your needles",
     "fab": "Old clothes and fabric",
     "cut": "Cutting table",
     "form": "Pattern and pins",
     "thread": "Needle and thread",
     "sew": "Sew",
     "fit": "Try it on"
    }
   ]
  },
  {
   "n": "Nexus Studio",
   "btn": "Open Nexus Studio",
   "url": "https://nexusstudio.thetomorrowteacher.org/",
   "need": "Plan and draw here first. Sign in with your brand name or email, and your PIN.",
   "tut": [],
   "map": [
    "1fr 2fr 1fr",
    "\"tabs tabs tabs\" \"tools page look\"",
    {
     "tabs": "3D & Games, Design, Art, Pre-Production",
     "tools": "Tools",
     "page": "Your work",
     "look": "Settings"
    }
   ]
  }
 ],
 "setup": [
  "BATTERY SAFETY: small flat batteries can badly hurt or kill a child who swallows one. Count them out and count them back. Use holders that close with a screw if you can. If somebody swallows one, get emergency help at once.",
  "For each student: conductive thread (about 2 m), sewable LEDs, 1 battery holder with a switch, 1 flat battery (CR2032), felt, a needle and normal thread.",
  "Use one LED color in each piece. Mixed colors do not share the power well.",
  "Test one yourself first. Long thread makes the light weak, so keep the lines short.",
  "Conductive thread frays. Put a small drop of clear nail polish or fabric glue on each knot.",
  "Do “Fashion Design: Second Life” first, or let students practice 10 stitches."
 ],
 "nx": [
  [
   "safe",
   "Safety first",
   "Show your host before you start.",
   [
    "Get 1 battery from your host. You must give it back or show it in its holder.",
    "Never put a battery in your mouth. Keep it away from small children.",
    "Count your needles and pins. Write the number."
   ]
  ],
  [
   [
    "tabs",
    "page"
   ],
   "Draw your circuit map",
   "Two lines that never cross.",
   [
    "Open <b>Nexus Studio</b>. Tap <b>Art</b>. Draw your piece.",
    "Draw the plus line in red. Draw the minus line in black.",
    "Put in {n} LEDs. All plus sides look at the red line."
   ],
   0,
   1
  ],
  [
   [
    "fab",
    "form"
   ],
   "Get your cloth ready",
   "Felt is easy to sew.",
   [
    "Cut your shape. Copy your 2 lines on the cloth with chalk.",
    "Put the battery holder and the LEDs in their places.",
    "Look at every + and –. Do they match your map?"
   ]
  ],
  [
   "thread",
   "Sew the plus line",
   "One thread. No gaps.",
   [
    "Start at the + hole of the battery holder. Sew around it 3 times, tight.",
    "Use a small running stitch to the + side of each LED. Go around each hole 3 times.",
    "Make a knot. Cut the end short."
   ]
  ],
  [
   "thread",
   "Sew the minus line",
   "A new thread. Keep away from plus.",
   [
    "Start with a new thread at the – hole.",
    "Sew to the – side of each LED. Go around each hole 3 times.",
    "Look at the back. Does any thread touch the other line?"
   ]
  ],
  [
   "fit",
   "Turn it on",
   "The big moment.",
   [
    "Put in the battery. The + side looks up.",
    "Turn it on. No light? Take out the battery. Look for a loose stitch or a short circuit.",
    "Bend it and shake it. Does it stay on?"
   ]
  ],
  [
   "sew",
   "Make it beautiful",
   "Hide the tech. Show the light.",
   [
    "Sew the piece on clothes, a band or a bag. Use normal thread.",
    "Put thin white cloth over the lights. Now they look soft.",
    "Count your needles. Show your host the battery."
   ]
  ]
 ],
 "n": [
  1,
  3,
  5
 ],
 "pro": [
  "{n} LEDs in parallel. All are bright.",
  "A switch that is part of the clothes: a snap, a button or a pocket.",
  "It stays on when you move and bend.",
  "The battery comes out, so you can wash it.",
  "The light helps your client. It is not only pretty.",
  "A clear map of the circuit."
 ],
 "up": [
  [
   "sew",
   "Make a snap switch",
   "Close it. It lights up.",
   [
    "Cut a gap in the plus line.",
    "Sew one half of a metal snap on each side of the gap. Use conductive thread.",
    "Close the snap. The snap is now your switch."
   ]
  ],
  [
   "fit",
   "Test it like a pro",
   "Clothes have a hard life.",
   [
    "Bend it 20 times. Jump. Put it in a bag.",
    "Write when it goes off.",
    "Make the weak place strong with more stitches."
   ]
  ],
  [
   "fab",
   "Make it smart",
   "Add a tiny computer.",
   [
    "Do you have a micro:bit? Put it in a pocket of your piece.",
    "Code it in MakeCode: shake to show a heart.",
    "What should it know? Steps, light or sound?"
   ]
  ]
 ],
 "upq": [
  [
   "A snap switch lights up when…",
   [
    "The 2 metal parts touch",
    "It is wet",
    "You cut it"
   ]
  ]
 ],
 "vid": "design",
 "apps": [
  "etextile",
  "microbit",
  "circuits"
 ],
 "test": "Let them turn it on with no help. Ask: where would you wear this?",
 "crit": [
  "My lights turn on and stay on when I move it.",
  "Plus and minus never touch, and I can show it on my map."
 ],
 "must": {
  "build": "1 thing to wear with {n} sewn lights.",
  "files": [
   [
    "video",
    "Video: turn it on, then move for 10 seconds"
   ],
   [
    "photo",
    "Photo of the back, with the thread lines"
   ],
   [
    "image",
    "Circuit map with plus and minus"
   ]
  ],
  "pass": [
   "All {n} lights stay on when it moves.",
   "Plus and minus threads never touch.",
   "The battery comes out.",
   "An adult signed the safety check."
  ],
  "not": "The circuit is not sewn on cloth."
 },
 "safe": [
  "Get 1 battery from your host. You must give it back or show it in its holder.",
  "Never put a battery in your mouth. Keep it away from small children.",
  "Count your needles and pins. Write the number.",
  "Look at the back. Does any thread touch the other line?",
  "Put in the battery. The + side looks up.",
  "Turn it on. No light? Take out the battery. Look for a loose stitch or a short circuit.",
  "Count your needles. Show your host the battery."
 ],
 "kit": [
  [
   "lightbulb",
   "LEDs that you can sew",
   "Get 1 more than you need.",
   "Use normal LEDs. Bend the legs into small circles. Ask your host for the resistor."
  ],
  [
   "battery",
   "Coin battery in a holder that you sew",
   "Keep coin batteries away from small children.",
   "Ask your host. Never put a coin battery on skin."
  ],
  [
   "link-2",
   "Conductive thread and a needle",
   "Thread with metal. It carries electricity.",
   "Use thin wire or copper tape on felt."
  ],
  [
   "shirt",
   "Felt or old clothes",
   "Your circuit lives here.",
   "Use thick paper for the first try. Then find cloth."
  ],
  [
   "scissors",
   "Scissors and glue",
   "For shapes and for knots.",
   "Share with a team."
  ]
 ]
};
