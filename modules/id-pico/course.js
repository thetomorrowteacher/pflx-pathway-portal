/* Made by scripts/modules/build.mjs. Edit scripts/modules/courses instead. */
window.COURSE={
 "pw": "Industrial Designer",
 "id": "id-pico",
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
 "t": "Pico: Reaction Game",
 "lead": "Wire it. Code it. Put it in a box. Who is the fastest in your class?",
 "ic": "timer",
 "badge": "Digital Tool Master",
 "tab": "3d",
 "save": "world",
 "noun": "reaction game",
 "film": 1,
 "make": "You build a real game in a box. It plays {n} rounds.",
 "eg": "A box for a hospital waiting room. The light goes on. Hit the button!",
 "parts": {
  "n": "6 parts of your game",
  "i": [
   [
    "cpu",
    "Raspberry Pi Pico",
    "A tiny computer for lights and buttons",
    "What is your box made of?",
    [
     "Cardboard",
     "Wood",
     "A 3D print"
    ]
   ],
   [
    "grid-3x3",
    "Breadboard",
    "A board with holes. It joins parts with no solder",
    "Where does it go in the box?",
    [
     "On the floor",
     "On the lid",
     "At the side"
    ]
   ],
   [
    "lightbulb",
    "LED",
    "A small light. The long leg is plus",
    "Which color means GO?",
    [
     "Green",
     "Blue",
     "White"
    ]
   ],
   [
    "shield",
    "Resistor",
    "It protects the LED from too much current",
    "Which one will you use?",
    [
     "330 ohm",
     "220 ohm",
     "I will ask my host"
    ]
   ],
   [
    "circle-dot",
    "Button",
    "It tells the Pico: now!",
    "How big is your button?",
    [
     "Small",
     "As big as a coin",
     "As big as a hand"
    ]
   ],
   [
    "plug",
    "USB power",
    "It gives 5 volts to the Pico",
    "What gives the power?",
    [
     "A computer",
     "A power bank",
     "I will test both"
    ]
   ]
  ]
 },
 "sk": [
  "Draw your box. Mark the light and the button.",
  "Draw the wires: pin 15 to the light, pin 14 to the button.",
  "Write the rules of your game in 3 short sentences."
 ],
 "order": [
  "One round of the game",
  [
   [
    "hourglass",
    "Wait a secret time"
   ],
   [
    "lightbulb",
    "Turn on the light"
   ],
   [
    "timer",
    "Start the clock"
   ],
   [
    "hand",
    "The player hits the button"
   ],
   [
    "calculator",
    "Count the time"
   ],
   [
    "trophy",
    "Show the score"
   ]
  ]
 ],
 "spot": [
  [
   "The LED does not light up.",
   [
    "Turn it around. The long leg goes to plus",
    "Add more power",
    "Paint it"
   ]
  ],
  [
   "The Pico gets hot.",
   [
    "Pull out the USB cable at once",
    "Blow on it",
    "Wait for the end"
   ]
  ],
  [
   "A player holds the button before the light goes on.",
   [
    "Code a “too early” message",
    "Hide the button",
    "Let them win"
   ]
  ],
  [
   "The game works only with your computer.",
   [
    "Save the code on the Pico as main.py",
    "Buy a computer",
    "Use a longer cable"
   ]
  ]
 ],
 "quiz": [
  [
   "Why does an LED need a resistor?",
   [
    "So it gets less current",
    "So it looks better",
    "So it makes sound"
   ]
  ],
  [
   "Before you move a wire, you…",
   [
    "Pull out the USB cable",
    "Press the button",
    "Close Thonny only"
   ]
  ],
  [
   "A Pico pin can take…",
   [
    "3.3 volts",
    "12 volts",
    "230 volts"
   ]
  ],
  [
   "“main.py” is special because it…",
   [
    "Starts by itself",
    "Is the longest",
    "Has no errors"
   ]
  ]
 ],
 "own": [
  {
   "n": "Thonny",
   "btn": "Get Thonny",
   "url": "https://thonny.org/",
   "need": "Kit: Raspberry Pi Pico with pins. Parts: USB data cable, breadboard, LED, 330 ohm resistor, button, wires, power bank. Software: Thonny on a computer. It does not run on an iPad.",
   "tut": [
    "pico",
    "pico2"
   ],
   "map": [
    "1.7fr 1fr",
    "\"bar run\" \"code board\" \"shell board\"",
    {
     "bar": "New, Open, Save",
     "run": "Run and Stop",
     "code": "Your Python code",
     "shell": "Shell: answers and errors",
     "board": "Breadboard and box"
    }
   ]
  },
  {
   "n": "Tinkercad Circuits",
   "btn": "Open Tinkercad",
   "url": "https://www.tinkercad.com/circuits",
   "need": "It is free. It runs in your browser. Nothing can burn here. So test your circuit here first! Ask your host for the class code.",
   "tut": [
    "night"
   ],
   "map": [
    "2.2fr 1fr",
    "\"bar sim\" \"board parts\"",
    {
     "bar": "Turn, delete, wire color",
     "sim": "Start Simulation",
     "board": "Your circuit",
     "parts": "Parts"
    }
   ]
  }
 ],
 "setup": [
  "Kit for each team of 2: 1 Raspberry Pi Pico with pins (any model), 1 micro-USB data cable, 1 breadboard, LEDs, 330 ohm resistors, buttons, jumper wires. A Pico with pins needs no solder.",
  "Software: Thonny, free, on Windows, Mac or Linux. It does not run on an iPad. Install it before class.",
  "First time: hold BOOTSEL, plug in the Pico, and let Thonny install MicroPython. Do it before class to save 20 minutes.",
  "Power: only USB. Never connect a wall plug, a 9 volt battery or a charger with open wires.",
  "Box: cardboard, wood or a 3D print. An adult helps with the sharp knife.",
  "Nobody tried these steps with your parts yet. Run them one time before class."
 ],
 "nx": [
  [
   "",
   "Open Thonny",
   "You write Python here.",
   [
    "Hold <b>BOOTSEL</b> on the Pico. Plug in the cable. Let go.",
    "Open <b>Thonny</b>. At the bottom right, pick <b>MicroPython (Raspberry Pi Pico)</b>.",
    "Type <b>print(\"hello\")</b> in the Shell. Press Enter. Does it answer?"
   ]
  ],
  [
   "board",
   "Wire the light",
   "Cable out first. Always.",
   [
    "Pull out the USB cable before you touch a wire.",
    "Put the Pico in the breadboard. Join pin <b>GP15</b> to the resistor. Join the resistor to the long LED leg.",
    "Join the short LED leg to a <b>GND</b> pin. Check it with your partner. Plug in."
   ]
  ],
  [
   "code",
   "Turn on the light",
   "3 lines of Python.",
   [
    "Type <b>from machine import Pin</b>",
    "Type <b>led = Pin(15, Pin.OUT)</b>",
    "Type <b>led.on()</b> and tap <b>Run</b>. Then try <b>led.off()</b>."
   ]
  ],
  [
   "board",
   "Add the button",
   "A button joins 2 wires.",
   [
    "Pull out the USB cable. Put the button over the middle gap.",
    "Join one leg to <b>GP14</b>. Join the other side to <b>GND</b>.",
    "Type <b>button = Pin(14, Pin.IN, Pin.PULL_UP)</b>. Now <b>button.value()</b> is 0 when you press."
   ]
  ],
  [
   "code",
   "Wait a secret time",
   "Nobody knows when.",
   [
    "At the top, type <b>from time import sleep, ticks_ms, ticks_diff</b>",
    "Type <b>from random import uniform</b>",
    "Now type <b>sleep(uniform(2, 5))</b> before <b>led.on()</b>. Run it 3 times."
   ]
  ],
  [
   "code",
   "Count the time",
   "How fast is the hand?",
   [
    "After the light: <b>start = ticks_ms()</b>",
    "Wait for the button: <b>while button.value() == 1: pass</b>",
    "Then: <b>print(ticks_diff(ticks_ms(), start))</b>. 1000 means 1 second."
   ]
  ],
  [
   "code",
   "Play {n} rounds",
   "A game has a start and an end.",
   [
    "Put your round in a loop: <b>for r in range({n}):</b>. Use Tab for the lines inside.",
    "Turn the light off at the end of each round.",
    "Keep the best time. Blink the light when somebody beats it."
   ]
  ],
  [
   "run",
   "Make it work with no computer",
   "Now it is a real product.",
   [
    "Save your code on the Pico. Name it <b>main.py</b>.",
    "Pull out the cable. Plug it into a USB power bank. Does it start?",
    "Save a copy in your Google Drive."
   ]
  ],
  [
   "board",
   "Build the box",
   "People see the box first.",
   [
    "Pull out the USB cable. Cut holes for the light, the button and the cable. Cut away from your fingers.",
    "Put the board in. No metal touches the wires.",
    "Write the rules on the box. Plug it in. Play 10 games."
   ]
  ]
 ],
 "n": [
  3,
  5,
  10
 ],
 "pro": [
  "It plays {n} rounds and knows the best time.",
  "It sees a player who presses too early.",
  "It works for 2 players.",
  "It works on a power bank with no computer.",
  "A person who can’t hear can play it. A person who can’t see red can play it.",
  "The box opens, so you can fix it."
 ],
 "up": [
  [
   "code",
   "Catch the cheaters",
   "Too early is not fast.",
   [
    "Before the light goes on, look at <b>button.value()</b>.",
    "Is it 0? Print <b>Too early!</b> and start the round again.",
    "Ask a friend to try to cheat."
   ]
  ],
  [
   "board",
   "Add player 2",
   "Now it is a match.",
   [
    "Pull out the USB cable. Add a button on <b>GP13</b>. Add a light on <b>GP12</b> with its own resistor.",
    "In the loop, see which button is 0 first.",
    "Turn on the light of the winner."
   ]
  ],
  [
   [
    "bar",
    "code"
   ],
   "Ask for help the smart way",
   "Read the error. It is a clue.",
   [
    "Make 1 small mistake on purpose. Run it.",
    "Read the red text. Find the line number.",
    "Fix it. Write what the error said in your own words."
   ]
  ]
 ],
 "upq": [
  [
   "The red text says “line 8”. You…",
   [
    "Look at line 8 first",
    "Delete all the code",
    "Buy a new Pico"
   ]
  ]
 ],
 "vid": "game",
 "apps": [
  "picohelp",
  "python",
  "circuits"
 ],
 "test": "Give them the box. Say nothing. Do they know how to play?",
 "crit": [
  "My game works with no computer.",
  "A new player understands it from the box."
 ],
 "must": {
  "build": "1 reaction game in a box, with a light, a button and a Pico. It plays {n} rounds.",
  "files": [
   [
    "video",
    "Video of 1 full game: {n} rounds, on a power bank"
   ],
   [
    "code",
    "Your main.py file"
   ],
   [
    "photo",
    "Photo of the inside of the box"
   ],
   [
    "sheet",
    "Scores of 5 players"
   ]
  ],
  "pass": [
   "The light goes on at a new time in each round.",
   "It measures the time of the player.",
   "It plays {n} rounds with no computer.",
   "No loose wires. The cable comes out with no tools."
  ],
  "not": "The parts are on the table with no box, or it runs only from Thonny."
 },
 "safe": [
  "Pull out the USB cable before you touch a wire.",
  "Join the short LED leg to a <b>GND</b> pin. Check it with your partner. Plug in.",
  "Pull out the USB cable. Put the button over the middle gap.",
  "Pull out the USB cable. Cut holes for the light, the button and the cable. Cut away from your fingers.",
  "Put the board in. No metal touches the wires."
 ],
 "kit": [
  "hand",
  [
   "cpu",
   "Raspberry Pi Pico with pins",
   "Any model. With pins, you need no solder.",
   "Use a micro:bit: it has a light and a button. Or build the game in Tinkercad Circuits while you wait."
  ],
  [
   "cable",
   "USB data cable",
   "It sends your code. Some cables only charge.",
   "Try another cable. Ask your host for one that sends data."
  ],
  [
   "grid-3x3",
   "Breadboard, LED, button, wires",
   "And 1 resistor of 330 ohms for each LED.",
   "A resistor of 220 ohms is OK too. No button? Use 2 pieces of foil that touch."
  ],
  [
   "battery",
   "USB power bank",
   "Your game runs with no computer.",
   "Use the USB port of a computer that is on. Thonny stays closed."
  ],
  [
   "printer",
   "3D printer",
   "It can make the box. You make an STL file. An adult runs the machine.",
   "Make the box from cardboard or wood.",
   1
  ],
  [
   "zap",
   "Laser cutter",
   "It can cut a box that closes with no glue. You make an SVG cut file. An adult runs the machine.",
   "Cut it by hand from cardboard.",
   1
  ]
 ]
};
