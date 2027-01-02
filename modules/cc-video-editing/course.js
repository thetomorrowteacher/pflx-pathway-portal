/* Made by scripts/modules/build.mjs. Edit scripts/modules/courses instead. */
window.COURSE={
 "pw": "Content Creator",
 "id": "cc-video-editing",
 "kit": [
  "camera",
  "phones"
 ],
 "t": "Video Editing",
 "lead": "Cut your clips into a video people want to finish.",
 "ic": "scissors",
 "badge": "Digital Tool Master",
 "tab": "video",
 "save": "video",
 "noun": "video",
 "make": "You edit a 60-second video with {n} or more cuts.",
 "eg": "A 60-second video that shows how trash turns into money.",
 "must": {
  "build": "You film or collect your own clips. You edit them into 1 finished 60-second video with {n} or more cuts.",
  "files": [
   [
    "video",
    "My finished video (not my timeline)"
   ]
  ],
  "pass": [
   "It is 45 to 75 seconds long.",
   "It has {n} or more cuts.",
   "B-roll plays over a voice in 1 place or more.",
   "1 J-cut, montage or match cut, on purpose.",
   "A title, captions, and music that is quieter than the voice."
  ],
  "not": "You watched the videos and passed the quiz, but you did not export a video."
 },
 "parts": {
  "n": "6 editing words",
  "i": [
   [
    "scissors",
    "Cut",
    "Go from one clip to the next",
    "Where is your first cut?",
    [
     "When she stands up",
     "When the door opens",
     "On the beat"
    ]
   ],
   [
    "film",
    "B-roll",
    "Extra clips that show what you talk about",
    "What extra clips do you need?",
    [
     "Hands at work",
     "The street",
     "A close-up"
    ]
   ],
   [
    "volume-2",
    "J-cut",
    "You hear the next clip before you see it",
    "Where can the sound come first?",
    [
     "The school bell",
     "A voice",
     "The sea"
    ]
   ],
   [
    "fast-forward",
    "Montage",
    "Many short clips that show time passing",
    "What takes a long time?",
    [
     "Building it",
     "A long walk",
     "Learning a skill"
    ]
   ],
   [
    "type",
    "Title",
    "Words on the screen",
    "What does your title say?",
    [
     "The Last Forest",
     "One Day in Lagos",
     "How We Fixed It"
    ]
   ],
   [
    "eye",
    "Continuity",
    "Things match from shot to shot",
    "What must stay the same?",
    [
     "The clothes",
     "The light",
     "The cup on the table"
    ]
   ]
  ]
 },
 "sk": [
  "Draw a long line. This is your timeline.",
  "Write your clips on it, in order.",
  "Mark where music starts and stops."
 ],
 "order": [
  "Edit a video",
  [
   [
    "folder-open",
    "Bring in the clips"
   ],
   [
    "list-ordered",
    "Put them in order"
   ],
   [
    "scissors",
    "Cut the bad parts"
   ],
   [
    "type",
    "Add titles"
   ],
   [
    "music",
    "Add sound"
   ],
   [
    "send",
    "Export"
   ]
  ]
 ],
 "spot": [
  [
   "She has a hat. In the next shot she has no hat.",
   [
    "A continuity mistake",
    "A J-cut",
    "A montage"
   ]
  ],
  [
   "He talks for 40 seconds. It is boring to look at.",
   [
    "Put B-roll over his voice",
    "Make him bigger",
    "Add 5 effects"
   ]
  ],
  [
   "You want to show 3 weeks of work in 10 seconds.",
   [
    "A montage",
    "One long shot",
    "A black screen"
   ]
  ],
  [
   "You used 7 different transitions.",
   [
    "Use plain cuts. Keep 1",
    "Add 1 more",
    "Make them slower"
   ]
  ]
 ],
 "quiz": [
  [
   "B-roll is…",
   [
    "Extra clips that show the topic",
    "A kind of music",
    "The last cut"
   ]
  ],
  [
   "When is a good time to cut?",
   [
    "When someone moves",
    "When it is quiet and still for no reason",
    "At a random time"
   ]
  ],
  [
   "The best editing is often…",
   [
    "Hard to notice",
    "Very loud",
    "Full of effects"
   ]
  ],
  [
   "Why add captions?",
   [
    "Many people watch with no sound",
    "To fill space",
    "To hide mistakes"
   ]
  ]
 ],
 "nx": [
  "vimp",
  "vcut",
  [
   "video",
   "Add B-roll",
   "Show it. Do not just say it.",
   [
    "Find a part where someone only talks.",
    "Put another clip on the <b>Overlay</b> track above it.",
    "Play it. Can you still hear the voice?"
   ]
  ],
  "vtext",
  "vtrans",
  "vaudio"
 ],
 "n": [
  6,
  12,
  20
 ],
 "pro": [
  "60 seconds. {n} or more cuts.",
  "B-roll over a voice.",
  "One J-cut, montage or match cut, on purpose.",
  "Titles, captions and a clean mix.",
  "One color look on every clip."
 ],
 "up": [
  "vtakes",
  "vlook",
  "vmatte"
 ],
 "bridge": [
  "Premiere Pro",
  [
   [
    "film",
    "Overlay track",
    "Video track V2",
    "A clip that plays on top."
   ],
   [
    "scissors",
    "Split",
    "Razor Tool",
    "It cuts one clip into two."
   ],
   [
    "type",
    "Lower third",
    "Graphics",
    "A name or title on the video."
   ],
   [
    "palette",
    "Looks",
    "Lumetri Color",
    "One color style for your film."
   ],
   [
    "download",
    "Export video",
    "Export",
    "It makes the final file."
   ]
  ]
 ],
 "upq": [
  [
   "A take is…",
   [
    "One try at filming a moment",
    "A title",
    "A kind of music"
   ]
  ]
 ],
 "vid": [
  "edit",
  "cuts"
 ],
 "apps": [
  "capcut",
  "resolve",
  "sound"
 ],
 "crit": [
  "My cuts are smooth and every clip has a job.",
  "My sound is clear, with titles and captions."
 ],
 "i18n": [
  "ko",
  "ja",
  "zh",
  "th",
  "sw"
 ]
};
