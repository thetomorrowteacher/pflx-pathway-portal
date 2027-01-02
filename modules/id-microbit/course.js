/* Made by scripts/modules/build.mjs. Edit scripts/modules/courses instead. */
window.COURSE={
 "pw": "Industrial Designer",
 "id": "id-microbit",
 "look": {
  "bg": "lk-steam",
  "logo": [
   "lk-logo-makers",
   "Maker’s Space"
  ],
  "v": {
   "frame": "#ffb64a",
   "fr": "255,182,74",
   "line": "rgba(255,182,74,.38)",
   "mag": "#8fe0c8",
   "lb": "143,224,200",
   "rec": "#ffc35c",
   "sup": "#ffc35c",
   "bt": "255,195,92",
   "supSoft": "rgba(255,195,92,.14)",
   "recInk": "#0a120d",
   "h": "#22603f",
   "hs": "#ffe29a",
   "soft": "rgba(31,44,36,.82)",
   "soft2": "rgba(255,182,74,.22)",
   "bg": "#0a120d",
   "nv": "10,18,13",
   "mute": "#c9d6c8"
  }
 },
 "t": "micro:bit: Call for Help",
 "lead": "Press here. It rings there. No phone. No internet.",
 "ic": "radio",
 "badge": "Critical Thinker",
 "tab": "3d",
 "save": "world",
 "noun": "help system",
 "film": 1,
 "make": "You build 2 small radios. They send {n} different messages.",
 "eg": "A grandmother presses a button in her room. A light and a sound start in the kitchen.",
 "parts": {
  "n": "6 words for radio",
  "i": [
   [
    "radio",
    "Radio",
    "It sends a message through the air",
    "How far must it work?",
    [
     "In 1 room",
     "In 2 rooms",
     "Across the school"
    ]
   ],
   [
    "users",
    "Group",
    "The secret number that both micro:bits share",
    "Which number is yours?",
    [
     "My team number",
     "A number over 50",
     "My host gives it"
    ]
   ],
   [
    "send",
    "Sender",
    "The one that asks for help",
    "Who holds it?",
    [
     "A grandparent",
     "A student",
     "A teacher"
    ]
   ],
   [
    "bell",
    "Receiver",
    "The one that rings",
    "Where is it?",
    [
     "In the kitchen",
     "On a desk",
     "On a belt"
    ]
   ],
   [
    "check",
    "Answer",
    "A message back: “I am coming!”",
    "How does it feel to wait with no answer?",
    [
     "Scary",
     "OK",
     "I don’t know"
    ]
   ],
   [
    "battery",
    "Battery pack",
    "2 AAA batteries. Now it can move",
    "How do you know it is empty?",
    [
     "The lights are weak",
     "It tells me",
     "I check each day"
    ]
   ]
  ]
 },
 "sk": [
  "Draw the 2 places. Who is here? Who is there?",
  "Draw each message: button, icon, sound.",
  "Draw the case. Can an old hand press it?"
 ],
 "order": [
  "A call for help",
  [
   [
    "hand",
    "Press the button"
   ],
   [
    "send",
    "Send the message"
   ],
   [
    "bell",
    "It rings"
   ],
   [
    "eye",
    "A person reads it"
   ],
   [
    "reply",
    "They press “I am coming”"
   ],
   [
    "smile",
    "The first person knows"
   ]
  ]
 ],
 "spot": [
  [
   "Another team’s messages come to you.",
   [
    "Change your group number",
    "Shout at them",
    "Turn it off"
   ]
  ],
  [
   "The person can’t hear well.",
   [
    "Add a light and a big icon",
    "Make it ring once",
    "Call them"
   ]
  ],
  [
   "Nobody knows if the message came.",
   [
    "Send an answer back",
    "Press it 20 times",
    "Hope"
   ]
  ],
  [
   "It does not work behind the thick wall.",
   [
    "Test and write how far it works",
    "Say that it works everywhere",
    "Break the wall"
   ]
  ]
 ],
 "quiz": [
  [
   "2 micro:bits can talk when they have…",
   [
    "The same group number",
    "The same color",
    "The same owner"
   ]
  ],
  [
   "Why send a number and not a long text?",
   [
    "It is short and easy to check",
    "Numbers are pretty",
    "Text is not allowed"
   ]
  ],
  [
   "Your system helps people. Can it replace an emergency call?",
   [
    "No. In danger, call for real help",
    "Yes, always",
    "Only on Monday"
   ]
  ],
  [
   "Can another person read your radio message?",
   [
    "Yes. So send no secrets",
    "No, never",
    "Only at night"
   ]
  ]
 ],
 "own": [
  {
   "n": "MakeCode for micro:bit",
   "btn": "Open MakeCode",
   "url": "https://makecode.microbit.org/",
   "need": "Kit: 2 micro:bits. Parts: 2 battery packs, USB data cable, card or felt for 2 cases. Software: MakeCode in your browser. It is free. You do not need an account.",
   "tut": [
    "mbit",
    "mbit2"
   ],
   "map": [
    "1.1fr .9fr 1.7fr",
    "\"top top top\" \"sim blocks code\" \"low low low\"",
    {
     "top": "Home, Blocks, Python",
     "sim": "Simulator",
     "blocks": "Blocks",
     "code": "Your code",
     "low": "Download, name, Save"
    }
   ]
  },
  {
   "place": 1,
   "n": "the Maker Table",
   "need": "You need cardboard, tape, glue and scissors. Ask your host.",
   "tut": [
    "auto",
    "auto2"
   ],
   "map": [
    "1fr 1.4fr 1fr",
    "\"plan cut safe\" \"parts build test\"",
    {
     "plan": "Your sketch",
     "cut": "Cutting mat",
     "safe": "Safety",
     "parts": "Parts",
     "build": "Build",
     "test": "Test"
    }
   ]
  }
 ],
 "setup": [
  "Kit for each team of 2 or 3: 2 micro:bits, 2 battery packs with AAA batteries, 1 USB data cable. V2 has a speaker. With V1, use lights only or add headphones.",
  "Software: MakeCode for micro:bit, free in the browser. Chrome or Edge can send the code over the cable.",
  "Give each team its own radio group number from 1 to 255.",
  "Case: felt, cardboard or a 3D print. Pro: a laser cut box, with a trained adult at the machine.",
  "Batteries: do not mix old and new ones. Take them out after class. This is a school project, not a medical alarm.",
  "Nobody tried these steps with your parts yet. Run them one time before class."
 ],
 "nx": [
  [
   "",
   "Open MakeCode",
   "You code both micro:bits here.",
   [
    "Open <b>MakeCode for micro:bit</b>. Tap <b>New Project</b>. Name it.",
    "In <b>on start</b>, add <b>radio set group</b>. Write your team number.",
    "The same code goes on both micro:bits."
   ]
  ],
  [
   [
    "blocks",
    "code"
   ],
   "Send a call",
   "Button A asks for help.",
   [
    "Add <b>on button A pressed</b>.",
    "Put <b>radio send number</b> 1 in it.",
    "Show an icon, so the person knows: it is sent."
   ]
  ],
  [
   [
    "blocks",
    "code"
   ],
   "Get the call",
   "The other one must ring.",
   [
    "Add <b>on radio received receivedNumber</b>.",
    "Add an <b>if</b>: is <b>receivedNumber</b> equal to 1?",
    "Yes: show a big icon and play a sound."
   ]
  ],
  [
   "sim",
   "Test it on the screen",
   "2 micro:bits for free.",
   [
    "Press <b>A</b> on the small micro:bit on the screen. A second one comes.",
    "Press A again. Does the other one ring?",
    "Nothing? Check the group number."
   ]
  ],
  [
   [
    "low",
    "code"
   ],
   "Put it on the real ones",
   "Do it 2 times.",
   [
    "Plug in micro:bit 1. Tap <b>Download</b>. Then do the same with micro:bit 2.",
    "Pull out the USB cable. Then add the battery pack.",
    "Go to 2 rooms. Press A. Does it ring?"
   ]
  ],
  [
   [
    "blocks",
    "code"
   ],
   "Add more messages",
   "{n} messages in all.",
   [
    "Think with your client: water, help, come, all is good.",
    "Use button B, A+B or <b>on shake</b>. Send 2, 3 or 4.",
    "Give each one its own icon and sound."
   ]
  ],
  [
   [
    "blocks",
    "code"
   ],
   "Send an answer",
   "Nobody should wait alone.",
   [
    "Number 9 means “I am coming”.",
    "The receiver presses <b>B</b>. It sends 9.",
    "The sender shows a heart when 9 comes."
   ]
  ],
  [
   [
    "cut",
    "build"
   ],
   "Make 2 cases",
   "Design for real hands.",
   [
    "Use felt, cardboard or a 3D print. Cut away from your fingers.",
    "Make the button big. Can you press it with a glove on?",
    "No metal touches the back of the micro:bit."
   ],
   0,
   1
  ],
  [
   [
    "top",
    "low"
   ],
   "Test the distance",
   "How far is too far?",
   [
    "Walk away, 5 steps at a time. Press at each stop. Write yes or no.",
    "Test through 1 wall. Test through 2 walls.",
    "Save your project file in your Google Drive."
   ]
  ]
 ],
 "n": [
  2,
  3,
  4
 ],
 "pro": [
  "{n} messages, each with its own icon and sound.",
  "An answer comes back each time.",
  "It works for a person who can’t hear and for a person who can’t see.",
  "It rings again until somebody answers.",
  "You made a map that shows how far it works.",
  "Your client used it for 1 day, and you made it better."
 ],
 "up": [
  [
   [
    "blocks",
    "code"
   ],
   "Ring until they answer",
   "One small beep is easy to miss.",
   [
    "Make a variable. Name it <b>waiting</b>. Set it to 1 when a call comes.",
    "In <b>forever</b>: if waiting is 1, play the sound.",
    "When somebody presses B, set it to 0."
   ]
  ],
  [
   [
    "blocks",
    "code"
   ],
   "Feel a fall",
   "It asks: are you OK?",
   [
    "Add <b>on free fall</b> or <b>on shake</b>. Show “OK?” for 10 seconds.",
    "No button? Send the help number.",
    "Test it with a soft pillow. Drop the micro:bit, not a person."
   ]
  ]
 ],
 "upq": [
  [
   "Your alarm rings with no reason 5 times a day. What happens?",
   [
    "People stop listening to it",
    "People love it",
    "It gets better"
   ]
  ]
 ],
 "vid": "think",
 "apps": [
  "microbithelp",
  "microbit"
 ],
 "test": "Go to another room. Ask them to call for water. Can they do it with no help?",
 "crit": [
  "A call goes out, and an answer comes back.",
  "My cases are easy to hold and press for my client."
 ],
 "must": {
  "build": "2 micro:bits in cases that send {n} messages and an answer.",
  "files": [
   [
    "video",
    "Video with 2 phones or 2 parts: the call in room 1, the ring in room 2"
   ],
   [
    "code",
    "MakeCode file"
   ],
   [
    "sheet",
    "Distance table: steps, walls, yes or no"
   ]
  ],
  "pass": [
   "{n} messages work. Each one has its own icon.",
   "An answer comes back.",
   "Both work on batteries, in 2 rooms.",
   "Both have a case that fits your client."
  ],
  "not": "It works only on the screen, or there is only 1 micro:bit."
 },
 "safe": [
  "Pull out the USB cable. Then add the battery pack.",
  "Use felt, cardboard or a 3D print. Cut away from your fingers.",
  "No metal touches the back of the micro:bit.",
  "Test it with a soft pillow. Drop the micro:bit, not a person."
 ],
 "kit": [
  "hand",
  [
   "cpu",
   "2 micro:bits",
   "1 sends and 1 rings. V2 has a speaker.",
   "Share with another team: you have 1, they have 1. Test your code on the screen first."
  ],
  [
   "battery",
   "2 battery packs with AAA batteries",
   "Now they work in 2 rooms.",
   "Use 2 USB power banks."
  ],
  [
   "cable",
   "USB data cable",
   "It sends your code. Some cables only charge.",
   "Try another cable. Ask your host for one that sends data."
  ],
  [
   "printer",
   "3D printer",
   "It can make a case with a big button. You make an STL file. An adult runs the machine.",
   "Sew it from felt or fold it from card.",
   1
  ],
  [
   "zap",
   "Laser cutter",
   "It can cut a box. You make an SVG cut file. An adult runs the machine.",
   "Cut it by hand from cardboard.",
   1,
   "pro"
  ]
 ]
};
