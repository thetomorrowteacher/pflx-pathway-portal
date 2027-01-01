/* Made by scripts/modules/build.mjs. Edit scripts/modules/courses instead. */
window.COURSE={
 "pw": "CS/AI Specialist",
 "id": "cs-dream-museum",
 "t": "The Dream Museum",
 "lead": "Turn noise into dreams. Build a museum for art that AI helped to make.",
 "ic": "cloud-fog",
 "badge": "Innovative Creator",
 "tab": "3d",
 "save": "world",
 "noun": "dream museum",
 "sig": [
  [
   "Dream Curator",
   "I built a museum that shows how a picture can grow out of noise, step by step."
  ],
  [
   "Credit Keeper",
   "Every work in my museum says who made it, what AI did, and whose art it learned from or copied."
  ]
 ],
 "make": "You build a dream museum with {n} or more works, each with an honest label.",
 "eg": "A room of fog. Walk closer, and the gray dots turn into your grandma’s house.",
 "parts": {
  "n": "6 words behind AI art",
  "i": [
   [
    "cloud-fog",
    "Noise",
    "Random dots with no picture",
    "What is hidden in your noise?",
    [
     "A flying whale",
     "My street at night",
     "A door in the sky"
    ]
   ],
   [
    "droplets",
    "Diffusion",
    "Take away noise, little by little",
    "How many steps will you show?",
    [
     "3",
     "4",
     "5"
    ]
   ],
   [
    "eye",
    "Detector",
    "A second AI that says “real” or “made”",
    "What gives a made picture away?",
    [
     "Strange hands",
     "Odd words",
     "Wrong shadows"
    ]
   ],
   [
    "image",
    "Labeled images",
    "Pictures with words that say what they show",
    "What words fit your dream?",
    [
     "Soft, blue, quiet",
     "Loud, gold, fast",
     "Cold, far, bright"
    ]
   ],
   [
    "copyright",
    "Credit",
    "Say who made it, and what helped",
    "Who do you thank?",
    [
     "The artist",
     "The photographer",
     "My friend"
    ]
   ],
   [
    "sparkles",
    "Your idea",
    "The part only you can bring",
    "What did you dream?",
    [
     "I could fly",
     "My school under water",
     "A city of cats"
    ]
   ]
  ]
 },
 "sk": [
  "Draw your dream in 1 minute.",
  "Draw it again under many dots. Then with fewer dots.",
  "Draw the museum map. What is the last room?"
 ],
 "order": [
  "From noise to picture",
  [
   [
    "cloud-fog",
    "Start with noise"
   ],
   [
    "type",
    "Read the words"
   ],
   [
    "droplets",
    "Take away a little noise"
   ],
   [
    "repeat",
    "Do it many times"
   ],
   [
    "image",
    "A new picture"
   ]
  ]
 ],
 "spot": [
  [
   "An AI picture looks just like one living artist’s style.",
   [
    "Say so on the label, and ask if it is fair",
    "Write “made by me”",
    "Sell it"
   ]
  ],
  [
   "Your label says only “AI”.",
   [
    "Write who had the idea, what AI did, and what you did",
    "That is enough",
    "Take the label away"
   ]
  ],
  [
   "You want a friend’s drawing in your museum.",
   [
    "Ask first, and write their name",
    "Take it. It is online",
    "Change one color"
   ]
  ],
  [
   "“The AI had a dream.”",
   [
    "It did math. The dream is yours",
    "Yes, it sleeps at night",
    "It copied your brain"
   ]
  ]
 ],
 "quiz": [
  [
   "Diffusion starts with…",
   [
    "Noise",
    "A photo of you",
    "A blank wall"
   ]
  ],
  [
   "It learned from…",
   [
    "Many pictures with words",
    "One painting",
    "Its dreams"
   ]
  ],
  [
   "An honest label says…",
   [
    "Who made it and what AI did",
    "Only the price",
    "Nothing"
   ]
  ],
  [
   "Many artists want…",
   [
    "A say in how their work is used",
    "No museums",
    "Less color"
   ]
  ]
 ],
 "nx": [
  [
   "art",
   "Draw your dream",
   "Start with your own hand.",
   [
    "Tap <b>Art</b>. Tap <b>New drawing</b>. Draw your dream in simple shapes.",
    "Add a layer on top. Name it Noise.",
    "Cover the picture with many small dots."
   ]
  ],
  [
   "artc",
   "Show it growing",
   "This is diffusion, made by you.",
   [
    "Save the picture with all the dots.",
    "Take away some dots. Save again. Do this 4 times.",
    "The last picture has no dots."
   ]
  ],
  [
   "world",
   "Build the museum",
   "Dark room first. Clear room last.",
   [
    "Tap <b>3D &amp; Games</b>. Use <b>Wall</b>, <b>Doorway</b> and <b>Spot Light</b> from <b>Assets</b>.",
    "Put your pictures in order, from noise to clear.",
    "Add more works, until you have {n}."
   ]
  ],
  [
   "world",
   "Write honest labels",
   "A label has 3 lines.",
   [
    "Add a <b>Sign Board</b> next to each work.",
    "Write: who had the idea. What AI or a tool did. Who we thank.",
    "Made it all by hand? Say that too. Be proud."
   ]
  ],
  [
   "vibe",
   "Make the noise clear",
   "The room changes when you walk in.",
   [
    "Put a <b>Portal</b> at the door of the last room, and a <b>Cloud</b> in front of the picture.",
    "Open <b>Code</b>. Tap <b>Vibe</b>. Write this.",
    "Ask your visitor a question at the end."
   ],
   0,
   "when player touches Portal\n  narrate \"It was only noise. Then a shape came.\"\n  Cloud glides to (0, 8, 0) in 3s\n  play sound whoosh\n  ask \"Who made this dream?\" with \"A person\", \"A machine\", \"Both\" into answer\n  say \"You said: {answer}\" for 3s"
  ]
 ],
 "n": [
  2,
  4,
  7
 ],
 "pro": [
  "{n} or more works, each with a 3-line honest label.",
  "One picture shown in 4 or more steps, from noise to clear.",
  "One work made with no AI at all.",
  "A question that makes visitors think about credit."
 ],
 "vid": "diffusion",
 "apps": [
  "krita",
  "canva"
 ],
 "test": "Let a friend walk through. Ask: how does AI make a picture? Who should get credit?",
 "crit": [
  "My museum shows how a picture grows out of noise.",
  "Every work has an honest label with credit."
 ],
 "credit": "Video by Code.org (CC BY-NC-SA 4.0).",
 "notes": [
  [
   "Tools and ages",
   "The whole course works with Nexus Studio and hand drawing. No AI account is needed."
  ],
  [
   "If your school allows AI pictures",
   "Adobe Express for Education and Canva for Education can make them, if your admin has turned that on. Use the school account. No photos of real people, and no “in the style of” a living artist."
  ],
  [
   "Different from Digital Citizen",
   "That course is about fake pictures of people. This one is about how AI art is made, and who gets credit."
  ]
 ]
};
