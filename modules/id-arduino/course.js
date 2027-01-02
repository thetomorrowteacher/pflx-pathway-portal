/* Made by scripts/modules/build.mjs. Edit scripts/modules/courses instead. */
window.COURSE={
 "pw": "Industrial Designer",
 "id": "id-arduino",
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
 "t": "Arduino: Smart Gate",
 "lead": "A car comes. The gate sees it, and opens. Build it like a real engineer.",
 "ic": "cpu",
 "badge": "Problem Solver",
 "tab": "3d",
 "save": "world",
 "noun": "smart gate",
 "film": 1,
 "make": "You build a model gate. It lets in {n} cars by itself.",
 "eg": "A gate for a school car park. Red means wait. Green means go.",
 "parts": {
  "n": "6 parts of a smart gate",
  "i": [
   [
    "cpu",
    "Arduino UNO",
    "The board that runs your code",
    "Where do you hide it?",
    [
     "Under the road",
     "In a small house",
     "At the back"
    ]
   ],
   [
    "radar",
    "Ultrasonic sensor",
    "It sends a sound and waits for it to come back",
    "How near is a car?",
    [
     "5 cm",
     "10 cm",
     "15 cm"
    ]
   ],
   [
    "rotate-cw",
    "Servo",
    "A motor that turns to an angle",
    "How far does your gate open?",
    [
     "90 degrees",
     "70 degrees",
     "I will test it"
    ]
   ],
   [
    "traffic-cone",
    "2 LEDs",
    "Red and green lights",
    "When is it green?",
    [
     "Gate is open",
     "A car is near",
     "Always"
    ]
   ],
   [
    "shield",
    "Resistors",
    "They protect the LEDs",
    "How many do you need?",
    [
     "1 for each LED",
     "1 for all",
     "None"
    ]
   ],
   [
    "plug",
    "5V and GND",
    "Plus and minus from the board",
    "Which wire color is plus?",
    [
     "Red",
     "Black",
     "Blue"
    ]
   ]
  ]
 },
 "sk": [
  "Draw the road from above. Mark the gate and the sensor.",
  "Draw the gate closed and open.",
  "Draw the wires. Use red for 5V and black for GND."
 ],
 "order": [
  "A car comes in",
  [
   [
    "radar",
    "The sensor sees the car"
   ],
   [
    "git-branch",
    "The code asks: is it near?"
   ],
   [
    "arrow-up",
    "The gate opens"
   ],
   [
    "lightbulb",
    "The light turns green"
   ],
   [
    "car",
    "The car goes in"
   ],
   [
    "arrow-down",
    "The gate closes"
   ]
  ]
 ],
 "spot": [
  [
   "The gate opens and closes again and again.",
   [
    "Wait a little before it closes",
    "Take the gate off",
    "Add a car"
   ]
  ],
  [
   "The servo makes a noise and does not move.",
   [
    "Turn off the power. Look for something in the way",
    "Push it with your hand",
    "Wait for an hour"
   ]
  ],
  [
   "It works on the screen. It does not work on the table.",
   [
    "Check each wire against your drawing",
    "Blame the computer",
    "Write new code"
   ]
  ],
  [
   "The sensor does not see a small car.",
   [
    "Move the sensor lower",
    "Make the car louder",
    "Use more light"
   ]
  ]
 ],
 "quiz": [
  [
   "How does an ultrasonic sensor know how far?",
   [
    "It measures the time of a sound",
    "It takes a photo",
    "It asks the car"
   ]
  ],
  [
   "Why test on the screen first?",
   [
    "Nothing can burn",
    "It is more fun",
    "The screen is bigger"
   ]
  ],
  [
   "5V touches GND with no part between. This is…",
   [
    "A short circuit. Pull out the cable",
    "A good start",
    "A loop"
   ]
  ],
  [
   "The board can’t turn a big motor because…",
   [
    "Big motors need more power than it can give",
    "It is shy",
    "It is blue"
   ]
  ]
 ],
 "own": [
  {
   "n": "Arduino IDE",
   "btn": "Get Arduino IDE",
   "url": "https://www.arduino.cc/en/software",
   "need": "Kit: Arduino UNO with USB cable. Parts: breadboard, ultrasonic sensor, small servo, 2 LEDs, 2 resistors, wires. Software: Arduino IDE on a computer, and Tinkercad Circuits in your browser.",
   "tut": [
    "ardu",
    "ardu2"
   ],
   "map": [
    "1.7fr 1fr",
    "\"bar bar\" \"code table\" \"mon table\"",
    {
     "bar": "Check, Upload, board and port",
     "code": "Your code",
     "mon": "Serial Monitor",
     "table": "The real circuit"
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
  "Kit for each team of 2: 1 Arduino UNO (R3 or R4) with USB cable, a breadboard, 1 HC-SR04 ultrasonic sensor, 1 small SG90 servo, 1 red and 1 green LED, 2 resistors of 220 ohm, jumper wires. Most starter kits have these. Check yours.",
  "Software: Tinkercad Circuits in the browser (free, class code), then Arduino IDE 2 on a computer, or Arduino Cloud in the browser on a Chromebook.",
  "Power: only the USB cable from a computer. Never the wall plug. Use 1 small servo only.",
  "Gate and road: cardboard, a wood stick and toy cars. Pro: design the gate for a laser cutter or a 3D printer, with a trained adult.",
  "Pins in this course: trigger 7, echo 6, servo 9, green 4, red 3.",
  "Nobody tried these steps with your parts yet. Run them one time before class."
 ],
 "nx": [
  [
   [
    "board",
    "parts"
   ],
   "Build it on the screen",
   "Nothing can burn here.",
   [
    "Open <b>Tinkercad Circuits</b>. Add an <b>Arduino Uno</b>, a 4-pin ultrasonic sensor and a micro servo.",
    "Sensor: VCC to 5V, GND to GND, TRIG to pin 7, ECHO to pin 6.",
    "Servo: power to 5V, ground to GND, signal to pin 9."
   ],
   0,
   1
  ],
  [
   [
    "sim",
    "board"
   ],
   "Code it with blocks",
   "If a car is near, open.",
   [
    "Tap <b>Code</b>. Add an <b>if then else</b> block.",
    "Is the distance on pins 7 and 6 less than 10 cm? Turn the servo on pin 9 to 90.",
    "Else: wait 2 seconds and turn it to 0. Tap <b>Start Simulation</b>. Move the sensor’s circle."
   ],
   0,
   1
  ],
  [
   [
    "board",
    "parts"
   ],
   "Add the lights",
   "Tell the driver.",
   [
    "Add a green LED on pin 4 and a red LED on pin 3. Give each one its own 220 ohm resistor.",
    "Open: green on, red off. Closed: red on, green off.",
    "Test it. Take a screenshot of your circuit."
   ],
   0,
   1
  ],
  [
   "table",
   "Wire the real one",
   "Cable out. Then wires.",
   [
    "Pull out the USB cable before you touch a wire.",
    "Copy your screen, wire by wire. Red is 5V. Black is GND.",
    "A partner checks each wire with the screenshot. 5V and GND never touch."
   ]
  ],
  [
   [
    "bar",
    "code"
   ],
   "Send the code",
   "From the screen to the board.",
   [
    "In Tinkercad, show the <b>Text</b> code. Download it. Open it in the <b>Arduino IDE</b>.",
    "Plug in the board. Pick your board and its port at the top.",
    "Tap <b>Upload</b>. Hold your hand in front. Does the servo turn?"
   ]
  ],
  [
   "mon",
   "See what the sensor sees",
   "Numbers tell the truth.",
   [
    "Add <b>Serial.begin(9600);</b> in <b>setup</b>. Print your distance in <b>loop</b>.",
    "Open the <b>Serial Monitor</b>. Move a car near and far.",
    "Pick the best number for your gate. Change it in the code."
   ]
  ],
  [
   [
    "build",
    "cut"
   ],
   "Build the road and the gate",
   "Light gate. Strong base.",
   [
    "Pull out the USB cable. Cut the road and the gate. Cut away from your fingers.",
    "Fix a light stick on the servo. Hide the wires.",
    "Plug it in. Keep your fingers away from the gate when it moves."
   ],
   0,
   2
  ],
  [
   [
    "bar",
    "mon"
   ],
   "Let in {n} cars",
   "Is it good enough for a real car park?",
   [
    "Drive {n} cars in, one after the other. Write: opened or not.",
    "Did it close on a car? Change the wait time.",
    "Save your code and your screenshot in your Google Drive."
   ]
  ]
 ],
 "n": [
  5,
  10,
  20
 ],
 "pro": [
  "It lets in {n} cars in a row with no mistake.",
  "It never closes on a car.",
  "It counts the cars and shows the number.",
  "When the car park is full, the gate stays closed.",
  "You designed a part for the laser cutter or the 3D printer.",
  "A new team can build it from your drawing."
 ],
 "up": [
  [
   "code",
   "Count the cars",
   "A full car park says no.",
   [
    "Make a number: <b>int cars = 0;</b>. Add 1 each time the gate opens.",
    "Is <b>cars</b> 5? Keep the gate closed. Turn on red.",
    "Print the number in the Serial Monitor."
   ]
  ],
  [
   "code",
   "Never close on a car",
   "Safety first.",
   [
    "Before the gate closes, measure again.",
    "A car is still there: wait. No car: close.",
    "Test it with a car that stops under the gate."
   ]
  ]
 ],
 "upq": [
  [
   "The gate must never close on a person. This is…",
   [
    "A safety rule in the code",
    "Too much work",
    "The driver’s problem"
   ]
  ]
 ],
 "vid": "think",
 "apps": [
  "arduinohelp",
  "circuits"
 ],
 "test": "Give them a car. Say nothing. Do they know when to go and when to wait?",
 "crit": [
  "My gate opens for each car and never closes on one.",
  "My wires match my drawing."
 ],
 "must": {
  "build": "1 working model gate with a sensor, a servo and 2 lights. It lets in {n} cars.",
  "files": [
   [
    "video",
    "Video of {n} cars with no cuts"
   ],
   [
    "code",
    "Arduino file (.ino)"
   ],
   [
    "image",
    "Screenshot of your Tinkercad circuit"
   ],
   [
    "sheet",
    "Table: {n} cars, opened or not"
   ]
  ],
  "pass": [
   "It opens by itself when a car is near.",
   "Green means go and red means wait. The lights are right each time.",
   "It works for 8 of 10 cars (Pro: all {n}).",
   "Each LED has its own resistor."
  ],
  "not": "It works only in Tinkercad."
 },
 "safe": [
  "Pull out the USB cable before you touch a wire.",
  "A partner checks each wire with the screenshot. 5V and GND never touch.",
  "Pull out the USB cable. Cut the road and the gate. Cut away from your fingers.",
  "Plug it in. Keep your fingers away from the gate when it moves."
 ],
 "kit": [
  "hand",
  [
   "cpu",
   "Arduino UNO",
   "R3 or R4.",
   "Another board that fits the UNO is OK. No board? Build it in Tinkercad Circuits and share a school kit for the real gate."
  ],
  [
   "cable",
   "USB data cable",
   "It sends your code. Some cables only charge.",
   "Try another cable. Ask your host for one that sends data."
  ],
  [
   "radar",
   "Ultrasonic sensor (HC-SR04) and 1 small servo",
   "The eye and the muscle of the gate.",
   "Ask your host. A button can take the place of the sensor for the first test only."
  ],
  [
   "grid-3x3",
   "Breadboard, wires, 2 LEDs, 2 resistors of 220 ohms",
   "For the lights and the circuit.",
   "330 ohms is OK too."
  ],
  [
   "car",
   "A toy car",
   "It tests the gate.",
   "Make one from a small box."
  ],
  [
   "printer",
   "3D printer",
   "It can make the arm that holds the servo. You make an STL file. An adult runs the machine.",
   "Use tape and a light wood stick.",
   1,
   "pro"
  ],
  [
   "zap",
   "Laser cutter",
   "It can cut the gate and the small house. You make an SVG cut file. An adult runs the machine.",
   "Cut them by hand from cardboard.",
   1,
   "pro"
  ]
 ]
};
