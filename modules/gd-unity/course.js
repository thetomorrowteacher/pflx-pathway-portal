/* Made by scripts/modules/build.mjs. Edit scripts/modules/courses instead. */
window.COURSE={
 "pw": "Game Designer",
 "id": "gd-unity",
 "t": "Unity",
 "lead": "Build a small 3D game in Unity, the app many game makers use.",
 "ic": "box",
 "badge": "Resilient Learner",
 "tab": "3d",
 "save": "world",
 "noun": "3D game",
 "make": "You build a 3D game in Unity. Players collect {n} or more things.",
 "eg": "Find 5 seeds in a burned forest and bring the green back.",
 "parts": {
  "n": "6 words of a game engine",
  "i": [
   [
    "box",
    "Game object",
    "Everything in the game is one",
    "What are your main objects?",
    [
     "Player, coins, walls",
     "A robot, doors, keys",
     "A car, a road"
    ]
   ],
   [
    "puzzle",
    "Component",
    "A skill you give to an object",
    "What skill does your object need?",
    [
     "It can move",
     "It is solid",
     "It makes a sound"
    ]
   ],
   [
    "layout-grid",
    "Scene",
    "One level or one screen",
    "How many scenes?",
    [
     "1",
     "2",
     "A menu and a level"
    ]
   ],
   [
    "zap",
    "Trigger",
    "A zone that starts something",
    "What starts when you walk in?",
    [
     "A door opens",
     "An alarm",
     "A new area"
    ]
   ],
   [
    "copy",
    "Prefab",
    "A copy you can use many times",
    "What will you use many times?",
    [
     "Coins",
     "Trees",
     "Enemies"
    ]
   ],
   [
    "code",
    "Script",
    "Code that tells an object what to do",
    "What needs a script?",
    [
     "The door",
     "The score",
     "The enemy"
    ]
   ]
  ]
 },
 "sk": [
  "Draw your level from above.",
  "Mark where the player starts.",
  "Mark each thing to collect."
 ],
 "order": [
  "Make a coin work",
  [
   [
    "box",
    "Add the coin"
   ],
   [
    "zap",
    "Make it a trigger"
   ],
   [
    "circle-help",
    "Did the player touch it?"
   ],
   [
    "hash",
    "Add 1 to the score"
   ],
   [
    "trash-2",
    "Remove the coin"
   ]
  ]
 ],
 "spot": [
  [
   "You need 50 trees that look the same.",
   [
    "Make one prefab. Copy it",
    "Draw 50 trees",
    "Use 1 tree"
   ]
  ],
  [
   "The player walks through the wall.",
   [
    "Make the wall solid",
    "Paint the wall",
    "Add a second wall"
   ]
  ],
  [
   "The door must open when you come near.",
   [
    "Use a trigger",
    "Use a poster",
    "Use a light"
   ]
  ],
  [
   "The game feels empty and too big.",
   [
    "Make the level smaller",
    "Add more floor",
    "Run slower"
   ]
  ]
 ],
 "quiz": [
  [
   "A prefab is…",
   [
    "A copy you can use many times",
    "A bug",
    "The first level"
   ]
  ],
  [
   "A trigger starts something when…",
   [
    "The player goes in",
    "The game is off",
    "You save"
   ]
  ],
  [
   "A component gives an object…",
   [
    "A skill",
    "A name",
    "A price"
   ]
  ],
  [
   "Unity scripts are written in…",
   [
    "C#",
    "English",
    "HTML"
   ]
  ]
 ],
 "own": [
  {
   "n": "Unity",
   "btn": "Get Unity",
   "url": "https://unity.com/download",
   "need": "It needs a computer. It does not run on a Chromebook or an iPad. No computer? Ask your host.",
   "tut": [
    "unity",
    "unity2"
   ],
   "map": [
    "1fr 1.7fr 1.2fr",
    "\"play play play\" \"tree view look\" \"files files look\"",
    {
     "play": "Play button",
     "tree": "Hierarchy",
     "view": "Scene",
     "look": "Inspector",
     "files": "Project and Console"
    }
   ]
  }
 ],
 "setup": [
  "Put Unity Hub and one Unity 6 Editor on each computer. It is a big download, so do it before class.",
  "Each student needs a Unity account. Check the age rules for accounts first.",
  "No computer that can run Unity? Students can work in pairs on one that can."
 ],
 "nx": [
  [
   "",
   "Open Unity",
   "You make your game here.",
   [
    "Open <b>Unity Hub</b>. Sign in.",
    "Tap <b>New project</b>. Pick <b>Universal 3D</b>.",
    "Write a name. Tap <b>Create project</b>. Wait. The first time is slow."
   ]
  ],
  [
   [
    "view",
    "look"
   ],
   "Look around",
   "Learn the window first.",
   [
    "Hold the right mouse button in <b>Scene</b>. Use W A S D to fly.",
    "Tap <b>Main Camera</b> in <b>Hierarchy</b>. Its settings are in <b>Inspector</b>.",
    "Press <b>Play</b>. Press it again to stop. Changes you make in Play are lost!"
   ]
  ],
  [
   [
    "tree",
    "look"
   ],
   "Build your level",
   "Small and full is better than big and empty.",
   [
    "Open the <b>GameObject</b> menu. Tap <b>3D Object</b>. Tap <b>Plane</b>. This is your floor.",
    "In <b>Inspector</b>, set <b>Scale</b> to 3, 1, 3.",
    "Add 4 <b>Cube</b> objects. Make them long. Put them on the edges as walls."
   ]
  ],
  [
   "look",
   "Make the player",
   "A ball that can roll.",
   [
    "<b>GameObject</b>, <b>3D Object</b>, <b>Sphere</b>. Name it Player.",
    "Set <b>Position</b> to 0, 1, 0.",
    "Tap <b>Add Component</b>. Write <b>Rigidbody</b>. Tap it."
   ]
  ],
  [
   "look",
   "Move the player",
   "Your first C# script.",
   [
    "Tap Player. Tap <b>Add Component</b>. Write PlayerMove. Tap <b>New script</b>. Tap <b>Create and Add</b>.",
    "Tap the script 2 times to open it. Delete all of it. Paste this code. Save.",
    "Press <b>Play</b>. Tap the game. Roll with W A S D."
   ],
   [
    "PlayerMove",
    "using UnityEngine;\nusing UnityEngine.InputSystem;\n\npublic class PlayerMove : MonoBehaviour\n{\n    public float speed = 10f;\n    Rigidbody body;\n\n    void Start()\n    {\n        body = GetComponent<Rigidbody>();\n    }\n\n    void FixedUpdate()\n    {\n        var keys = Keyboard.current;\n        if (keys == null) return;\n        float x = keys.dKey.ReadValue() - keys.aKey.ReadValue();\n        float z = keys.wKey.ReadValue() - keys.sKey.ReadValue();\n        body.AddForce(new Vector3(x, 0, z) * speed);\n    }\n}"
   ]
  ],
  [
   [
    "tree",
    "look"
   ],
   "Set the camera",
   "Players must see the level.",
   [
    "Tap <b>Main Camera</b>.",
    "Set <b>Position</b> to 0, 18, -18. Set <b>Rotation</b> to 45, 0, 0.",
    "Press <b>Play</b>. Can you see it all?"
   ]
  ],
  [
   [
    "files",
    "tree"
   ],
   "Make a prefab",
   "Build one gem. Use it many times.",
   [
    "Add a <b>Cube</b>. Name it Gem. Set <b>Scale</b> to 0.5, 0.5, 0.5.",
    "In <b>Box Collider</b>, tick <b>Is Trigger</b>. Now the player can go through it.",
    "Drag Gem from <b>Hierarchy</b> to <b>Project</b>. Then drag {n} or more gems into your level."
   ]
  ],
  [
   [
    "look",
    "files"
   ],
   "Collect the gems",
   "Now there is a goal.",
   [
    "Tap Player. Add a new script. Name it Collect. Paste this code. Save.",
    "Press <b>Play</b>. Touch a gem.",
    "Open the <b>Console</b> tab. Do you see your score?"
   ],
   [
    "Collect",
    "using UnityEngine;\n\npublic class Collect : MonoBehaviour\n{\n    public int goal = {n};\n    int score = 0;\n\n    void OnTriggerEnter(Collider other)\n    {\n        if (other.name.StartsWith(\"Gem\"))\n        {\n            Destroy(other.gameObject);\n            score++;\n            Debug.Log(\"Score: \" + score);\n            if (score == goal) Debug.Log(\"You win!\");\n        }\n        if (other.name.StartsWith(\"Danger\"))\n        {\n            transform.position = new Vector3(0, 1, 0);\n            Debug.Log(\"Ouch! Back to the start.\");\n        }\n    }\n}"
   ]
  ],
  [
   "files",
   "Save your game",
   "Keep it safe. You need it at the end.",
   [
    "Press Ctrl + S. On a Mac, press Command + S.",
    "Close Unity. Open it again from <b>Unity Hub</b>. Is your game there?",
    "Use the same computer next time. Your game is saved on it."
   ]
  ]
 ],
 "n": [
  5,
  10,
  15
 ],
 "pro": [
  "{n} or more gems, all from one prefab.",
  "A danger that sends you back to the start.",
  "A goal you can win. The Console says so.",
  "Something falls or rolls with a Rigidbody.",
  "You change 2 numbers in your C# and can say what they do.",
  "A build your testers can open."
 ],
 "up": [
  [
   "look",
   "Add danger",
   "A game needs a little risk.",
   [
    "Add a <b>Cube</b>. Name it Danger. Tick <b>Is Trigger</b>.",
    "Put it near the gems. Use <b>Duplicate</b> (Ctrl + D) for more.",
    "Press <b>Play</b>. Touch it. Do you go back to the start?"
   ]
  ],
  [
   "files",
   "Give it color",
   "A material is the skin of an object.",
   [
    "In <b>Project</b>, tap the right mouse button. Tap <b>Create</b>, then <b>Material</b>.",
    "Pick a color in <b>Base Map</b>.",
    "Drag it onto an object. Make one for gems and one for danger."
   ]
  ],
  [
   "look",
   "Make things fall",
   "Physics makes it feel real.",
   [
    "Stack 5 cubes in the way.",
    "Pick them all. <b>Add Component</b>, <b>Rigidbody</b>.",
    "Press <b>Play</b>. Push them. Change <b>Mass</b>. What is different?"
   ]
  ],
  [
   "play",
   "Make a file to share",
   "Testers can play without Unity.",
   [
    "Open <b>File</b>. Tap <b>Build Profiles</b>.",
    "Tap <b>Add Open Scenes</b> if you see it.",
    "Tap <b>Build</b>. Pick a new folder. Open your game."
   ]
  ]
 ],
 "upq": [
  [
   "You change one gem. Now all gems must change. Use a…",
   [
    "Prefab",
    "Camera",
    "Floor"
   ]
  ],
  [
   "In Unity, a Rigidbody lets a thing…",
   [
    "Fall and roll",
    "Talk",
    "Change its name"
   ]
  ]
 ],
 "vid": "game",
 "apps": [
  "unity",
  "godot"
 ],
 "test": "Let them play. Do not help. Did they find the goal?",
 "crit": [
  "My game has a goal, danger and things to collect.",
  "I can explain objects, triggers and scripts."
 ]
};
