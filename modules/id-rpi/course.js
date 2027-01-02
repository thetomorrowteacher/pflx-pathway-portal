/* Made by scripts/modules/build.mjs. Edit scripts/modules/courses instead. */
window.COURSE={
 "pw": "Industrial Designer",
 "id": "id-rpi",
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
 "t": "Raspberry Pi: Time-Lapse Camera",
 "lead": "Build a camera that waits. See a flower open in 10 seconds.",
 "ic": "camera",
 "badge": "Innovative Creator",
 "tab": "3d",
 "save": "world",
 "noun": "time-lapse camera",
 "film": 1,
 "make": "You build a camera with a stand. It takes {n} photos by itself.",
 "eg": "A camera that shows how ice melts, for a climate project.",
 "parts": {
  "n": "6 parts of your camera",
  "i": [
   [
    "cpu",
    "Raspberry Pi",
    "A small but full computer",
    "Where does it stand?",
    [
     "Near a window",
     "On a desk",
     "On a shelf"
    ]
   ],
   [
    "camera",
    "Camera Module",
    "A camera on a flat cable",
    "What does it look at?",
    [
     "A plant",
     "Ice",
     "The sky"
    ]
   ],
   [
    "hard-drive",
    "microSD card",
    "It holds the system and your photos",
    "What is the name of your folder?",
    [
     "plant",
     "ice",
     "sky"
    ]
   ],
   [
    "code",
    "Python",
    "The language for your camera",
    "How many seconds between 2 photos?",
    [
     "10",
     "60",
     "600"
    ]
   ],
   [
    "box",
    "Case and stand",
    "They hold the camera still",
    "What is it made of?",
    [
     "Cardboard",
     "Wood",
     "A 3D print"
    ]
   ],
   [
    "shield",
    "Privacy",
    "Photos of people need a “yes”",
    "What will you do?",
    [
     "No people in my photos",
     "I ask first",
     "I put up a sign"
    ]
   ]
  ]
 },
 "sk": [
  "Draw what the camera sees: the first photo and the last photo.",
  "Draw the stand. How high is it? How does it stay still?",
  "Write the math: photos x seconds = how long?"
 ],
 "order": [
  "From photos to a film",
  [
   [
    "camera",
    "Aim the camera"
   ],
   [
    "aperture",
    "Take 1 test photo"
   ],
   [
    "timer",
    "Choose the seconds"
   ],
   [
    "play",
    "Start the code"
   ],
   [
    "images",
    "Look at the photos"
   ],
   [
    "film",
    "Make the film"
   ]
  ]
 ],
 "spot": [
  [
   "All your photos are black.",
   [
    "Check the light and the camera cap",
    "Take more photos",
    "Change the folder"
   ]
  ],
  [
   "The film shakes.",
   [
    "Fix the stand and do not touch it",
    "Add music",
    "Play it faster"
   ]
  ],
  [
   "The camera is not found.",
   [
    "Turn it off. Check the flat cable",
    "Pull the cable while it is on",
    "Use a phone"
   ]
  ],
  [
   "People walk through your photo.",
   [
    "Turn the camera to the plant only",
    "Keep the faces",
    "Post it online"
   ]
  ]
 ],
 "quiz": [
  [
   "60 photos at 10 photos each second. How long is the film?",
   [
    "6 seconds",
    "60 seconds",
    "1 second"
   ]
  ],
  [
   "Before you touch the camera cable, you…",
   [
    "Shut down and pull out the power",
    "Close the window",
    "Hold your breath"
   ]
  ],
  [
   "A plant is slow. Ice is faster. For ice you need…",
   [
    "Less time between photos",
    "More time between photos",
    "No light"
   ]
  ],
  [
   "Is a camera in a classroom OK?",
   [
    "Only if it sees no people, or they say yes",
    "Always",
    "Only at night"
   ]
  ]
 ],
 "own": [
  {
   "n": "the Raspberry Pi",
   "btn": "Open the guide",
   "url": "https://www.raspberrypi.com/documentation/computers/getting-started.html",
   "need": "Kit: Raspberry Pi 4 or 5 with its power supply and microSD card. Parts: Camera Module, screen, keyboard, mouse. Software on it: Thonny and Picamera2.",
   "tut": [
    "rpi",
    "rpi2"
   ],
   "map": [
    "1.6fr 1fr",
    "\"bar bar\" \"code cam\" \"film stand\"",
    {
     "bar": "Menu, folders, Shutdown",
     "code": "Thonny: your Python code",
     "cam": "Your photos",
     "film": "Terminal: make the film",
     "stand": "Camera, stand and light"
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
  "Kit for each team of 2 or 3: 1 Raspberry Pi 4 or 5, its own power supply, a microSD card, a Camera Module with the right flat cable, a screen, a keyboard and a mouse. The Pi 5 uses a smaller camera plug.",
  "Before class: put Raspberry Pi OS on the card with Raspberry Pi Imager. Start it one time. Take 1 test photo.",
  "Software on the Pi: Thonny and Picamera2. Both come with the full desktop system. Check that the ffmpeg command works too.",
  "Power: use the Raspberry Pi power supply, not a phone charger. Keep water and melting ice in a dish, away from the Pi.",
  "No students’ faces in the photos. Aim at plants, ice, clouds, mold in a closed box or a build.",
  "Nobody tried these steps with your parts yet. Run them one time before class."
 ],
 "nx": [
  [
   "",
   "Start your Raspberry Pi",
   "It is a full computer.",
   [
    "Power is off. Push the camera cable in softly. The metal lines look the way your host shows you.",
    "Join the screen, keyboard and mouse. Power goes in last.",
    "Wait for the desktop. Make a folder with your name."
   ]
  ],
  [
   "cam",
   "Take 1 photo",
   "First test the camera.",
   [
    "Open <b>Thonny</b> from the menu. Type <b>from picamera2 import Picamera2</b>",
    "Type <b>cam = Picamera2()</b>",
    "Type <b>cam.start_and_<wbr>capture_file(<wbr>\"test.jpg\")</b>. Tap <b>Run</b>. Open the photo."
   ]
  ],
  [
   "stand",
   "Build the stand",
   "A good film needs a still camera.",
   [
    "Use cardboard, wood or a 3D print. Cut away from your fingers.",
    "Hold the camera at the right height. Let air get to the Pi.",
    "Knock on the table. Does the camera move? Make it stronger."
   ]
  ],
  [
   "stand",
   "Set the scene",
   "Light makes the film.",
   [
    "Put your plant, ice or model in front. Water stays in a dish, far from the Pi.",
    "Use the same light all the time. A lamp is better than the sun.",
    "Take 1 test photo. Is it sharp? Are there no people in it?"
   ]
  ],
  [
   "code",
   "Do the math",
   "Plan before you wait.",
   [
    "How long does the change take? Write it in seconds.",
    "Divide it by {n}. This is your time between 2 photos.",
    "10 photos make 1 second of film. How long is your film?"
   ]
  ],
  [
   "code",
   "Let it take {n} photos",
   "Now you can walk away.",
   [
    "Type <b>cam.start_and_<wbr>capture_files(<wbr>\"pic{:03d}.jpg\", num_files={n}, delay=10)</b>. Change 10 to your number.",
    "Test it with 5 photos first. Look in your folder.",
    "Start the real one. Put up a sign: “Camera at work. Do not touch.”"
   ]
  ],
  [
   "film",
   "Make the film",
   "From photos to a story.",
   [
    "Open the <b>Terminal</b>. Go to your folder.",
    "Type <b>ffmpeg -framerate 10 -i pic%03d.jpg -vf scale=1280:-2 -pix_fmt yuv420p film.mp4</b>",
    "Watch <b>film.mp4</b>. Too fast? Change 10 to 5."
   ]
  ],
  [
   "bar",
   "Save your work",
   "You need it at the end.",
   [
    "Put the film and your code in your Google Drive.",
    "Add a title and 1 fact that the film shows.",
    "Tap <b>Shutdown</b>. Wait for the light. Then pull out the power."
   ]
  ]
 ],
 "n": [
  60,
  120,
  240
 ],
 "pro": [
  "{n} photos, and the camera never moves.",
  "The film shows a change that you can’t see with your eyes.",
  "You did it 2 times and changed 1 thing between them.",
  "The code puts the date in the name of the folder.",
  "The stand fits the Pi and the camera. It opens with no tools.",
  "You add a title, a fact and the real time that passed."
 ],
 "up": [
  [
   "code",
   "Add a start button in code",
   "Make it easy for other people.",
   [
    "Use <b>input(\"Press Enter to start\")</b> before the photos.",
    "Ask for the seconds too: <b>gap = int(input(\"Seconds? \"))</b>",
    "Use <b>delay=gap</b>. Give it to a friend."
   ]
  ],
  [
   "cam",
   "Compare 2 films",
   "Science needs 2.",
   [
    "Change 1 thing: more light, more salt, less water.",
    "Keep the camera and the time the same.",
    "Play both films. Write what is different, with a number."
   ]
  ]
 ],
 "upq": [
  [
   "You change the light AND the water. What do you learn?",
   [
    "Not much. You don’t know which one did it",
    "Everything",
    "That plants are slow"
   ]
  ]
 ],
 "vid": "anim",
 "apps": [
  "rpihelp",
  "python"
 ],
 "test": "Play the film with no title. Ask: what do you see? How long did it take?",
 "crit": [
  "My camera takes all its photos with no help.",
  "My film shows a real change."
 ],
 "must": {
  "build": "1 Raspberry Pi camera with a stand that you made, and the film from its {n} photos.",
  "files": [
   [
    "video",
    "The time-lapse film from your {n} photos"
   ],
   [
    "code",
    "Your Python file"
   ],
   [
    "photo",
    "Photo of the camera and its stand"
   ],
   [
    "doc",
    "Plan: seconds between photos, total time, 1 fact"
   ]
  ],
  "pass": [
   "The camera took {n} photos by itself.",
   "The film is still. The change is easy to see.",
   "You built the stand.",
   "No person is in the photos without a “yes”."
  ],
  "not": "The film was made with a phone."
 },
 "safe": [
  "Power is off. Push the camera cable in softly. The metal lines look the way your host shows you.",
  "Join the screen, keyboard and mouse. Power goes in last.",
  "Use cardboard, wood or a 3D print. Cut away from your fingers.",
  "Put your plant, ice or model in front. Water stays in a dish, far from the Pi.",
  "Tap <b>Shutdown</b>. Wait for the light. Then pull out the power."
 ],
 "kit": [
  "hand",
  [
   "cpu",
   "Raspberry Pi 4 or 5",
   "With its own power supply and a microSD card with Raspberry Pi OS.",
   "Ask your host. Share a school kit with a team, and take turns. No Pi at school? Do “Pico: Reaction Game”."
  ],
  [
   "camera",
   "Camera Module and its flat cable",
   "The Pi 5 has a smaller plug. Check the cable.",
   "A USB camera works too, but the code is different. Ask your host."
  ],
  [
   "monitor",
   "Screen, keyboard and mouse",
   "You need them to start the Pi.",
   "Use the ones from a school computer."
  ],
  [
   "leaf",
   "Something that changes",
   "A plant, ice, clouds or shadows.",
   "Use the shadow of a pencil. It moves all day."
  ],
  [
   "printer",
   "3D printer",
   "It can make the case and the stand. You make an STL file. An adult runs the machine.",
   "Build the stand from cardboard, wood or LEGO.",
   1
  ],
  [
   "zap",
   "Laser cutter",
   "It can cut the parts of a stand. You make an SVG cut file. An adult runs the machine.",
   "Cut them by hand from thick cardboard.",
   1
  ]
 ]
};
