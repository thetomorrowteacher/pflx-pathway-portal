/* Made by scripts/modules/build.mjs. Edit scripts/modules/courses instead. */
window.COURSE={
 "pw": "CS/AI Specialist",
 "id": "cs-whale-radio",
 "t": "Whale Radio",
 "lead": "Whales may have a secret code. Listen like an AI. Then make your own.",
 "ic": "radio-tower",
 "badge": "Critical Thinker",
 "tab": "3d",
 "save": "world",
 "noun": "whale radio station",
 "sig": [
  [
   "Signal Decoder",
   "I found a pattern in sound, and I gave proof for what I think it means."
  ],
  [
   "Code Composer",
   "I made a click language with its own rules, and other people can learn to read it."
  ]
 ],
 "make": "You build a whale radio station with {n} or more click messages.",
 "eg": "A station under the sea. Click-click… click means “Come here. There is food.”",
 "parts": {
  "n": "6 ways to read a sound",
  "i": [
   [
    "audio-lines",
    "Spectrogram",
    "A picture of sound. Time goes across, high and low go up",
    "What shape does your sound make?",
    [
     "A hill",
     "A wave",
     "Small dots"
    ]
   ],
   [
    "hash",
    "Coda",
    "A short pattern of clicks",
    "How many clicks are in your hello?",
    [
     "3",
     "5",
     "7"
    ]
   ],
   [
    "timer",
    "Rhythm",
    "The time between the clicks",
    "Is your message fast or slow?",
    [
     "Fast, then slow",
     "Slow, then fast",
     "All the same"
    ]
   ],
   [
    "users",
    "Dialect",
    "One group says it in its own way",
    "Which group do you belong to?",
    [
     "Deep Blue",
     "Coral City",
     "Ice Family"
    ]
   ],
   [
    "layers",
    "Cluster",
    "Sounds that are alike, put together",
    "How will you sort the sounds?",
    [
     "By speed",
     "By number",
     "By high and low"
    ]
   ],
   [
    "circle-help",
    "Guess or proof",
    "What we think, and what we know",
    "How will you check your guess?",
    [
     "Listen 10 more times",
     "Ask another team",
     "See what whales do next"
    ]
   ]
  ]
 },
 "sk": [
  "Draw 3 click patterns with dots and spaces.",
  "Write what each one means. Keep it secret!",
  "Draw your radio station under the sea."
 ],
 "order": [
  "Decode a sound",
  [
   [
    "headphones",
    "Record many sounds"
   ],
   [
    "audio-lines",
    "Turn sound into pictures"
   ],
   [
    "layers",
    "Put the same ones together"
   ],
   [
    "search",
    "Look for what happens next"
   ],
   [
    "circle-help",
    "Guess what it means. Then check"
   ]
  ]
 ],
 "spot": [
  [
   "You hear a pattern one time. You say “It means hello!”",
   [
    "Listen to many more first",
    "Tell the news now",
    "Make it a song"
   ]
  ],
  [
   "An AI puts 200 sounds in one group.",
   [
    "People listen and check the group",
    "The AI knows what they mean",
    "Delete the 200"
   ]
  ],
  [
   "You could play whale sounds to real whales.",
   [
    "Ask: could it scare them? Experts decide",
    "Play it very loud",
    "Do it every night"
   ]
  ],
  [
   "Your friend cannot read your code.",
   [
    "Make the patterns more different",
    "Say it louder",
    "Tell them the answer"
   ]
  ]
 ],
 "quiz": [
  [
   "A coda is…",
   [
    "A pattern of clicks",
    "A whale’s name",
    "A kind of boat"
   ]
  ],
  [
   "AI helps whale scientists to…",
   [
    "Find patterns in many sounds",
    "Swim faster",
    "Talk for the whales"
   ]
  ],
  [
   "Do we know what whale codas mean?",
   [
    "Not yet",
    "Yes, all of them",
    "They mean nothing"
   ]
  ],
  [
   "Two whale families can have…",
   [
    "Different dialects",
    "The same voice",
    "No sounds"
   ]
  ]
 ],
 "nx": [
  [
   "",
   "Hear the real whales",
   "AI helps people look through thousands of hours of sound.",
   [
    "Open <b>Pattern Radio</b>. Put on headphones. Tap <b>Start Exploring</b>.",
    "Find 3 sounds that look the same. Listen to each one.",
    "Draw their shape. Write what is the same."
   ],
   [
    "Open Pattern Radio",
    "https://patternradio.withgoogle.com/"
   ]
  ],
  [
   "steps",
   "Make your code",
   "Your clicks. Your rules.",
   [
    "Tap <b>Sound</b>. Tap <b>Step Sequencer</b>.",
    "Use one drum only. Make {n} or more click patterns. Each one means something.",
    "Write the secret meaning in <b>Notes</b>."
   ]
  ],
  [
   "world",
   "Build the station",
   "Put it deep under the sea.",
   [
    "Tap <b>3D &amp; Games</b>. Add a <b>Comms Tower</b>, a <b>Control Console</b> and a <b>Beacon</b>.",
    "Open <b>World</b>. Make it dark blue. Add fog.",
    "Build a whale from shapes."
   ]
  ],
  [
   "vibe",
   "Send your message",
   "A short wait and a long wait make a rhythm.",
   [
    "Open <b>Code</b>. Tap <b>Vibe</b>. Write this. Change the waits to fit your code.",
    "Use one object for each message.",
    "Make each one glow when it plays, so people who cannot hear can read it too."
   ],
   0,
   "when Beacon is clicked\n  repeat 2 times\n    play sound click\n    Beacon glows 4\n    wait 0.2 seconds\n    Beacon glows 0\n    wait 0.2 seconds\n  wait 0.8 seconds\n  play sound click\n  Beacon glows 4\n  wait 0.3 seconds\n  Beacon glows 0"
  ],
  [
   "sheets",
   "Let others decode it",
   "Now your friend is the scientist.",
   [
    "A friend plays each message 5 times. They write down the clicks and waits.",
    "Give one clue, like “This one is about food”. Can they guess the rest?",
    "Write how many they got right. Which pattern was not clear?"
   ]
  ]
 ],
 "n": [
  3,
  5,
  8
 ],
 "pro": [
  "{n} or more messages that follow the same rules.",
  "You can hear each one and see each one.",
  "A decoder table made by your testers, and the score.",
  "One line that says what scientists know, and what is still a guess."
 ],
 "vid": "whales",
 "apps": [
  "patternradio",
  "bandlab"
 ],
 "test": "Play 3 messages. Give 1 clue. Can they decode the others?",
 "crit": [
  "My messages follow clear rules, and other people can learn them.",
  "I say what is proof and what is only a guess."
 ],
 "credit": "Video by TED-Ed. Pattern Radio is made by Google and NOAA.",
 "notes": [
  [
   "Tools and ages",
   "Pattern Radio opened in the browser with no account step that we saw. Everything else is in Nexus Studio."
  ],
  [
   "No sound in the room?",
   "Use lights or taps on the table for the clicks. The glow in the build works with no sound."
  ],
  [
   "Be exact",
   "Nobody can translate whales yet. The video says that too. Keep “might” and “maybe” in the students’ work."
  ]
 ]
};
