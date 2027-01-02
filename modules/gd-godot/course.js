/* Made by scripts/modules/build.mjs. Edit scripts/modules/courses instead. */
window.COURSE={
 "pw": "Game Designer",
 "id": "gd-godot",
 "t": "Godot",
 "lead": "Build a jumping game in Godot, a free game engine.",
 "ic": "footprints",
 "badge": "Resilient Learner",
 "tab": "3d",
 "save": "world",
 "noun": "platformer",
 "make": "You build a platformer in Godot with {n} or more levels.",
 "eg": "Climb the last tower to turn the lights back on.",
 "parts": {
  "n": "6 parts of a platformer",
  "i": [
   [
    "arrow-up",
    "Jump",
    "How high, how far, how fast",
    "How does your jump feel?",
    [
     "Light, like the moon",
     "Fast and short",
     "Big and heavy"
    ]
   ],
   [
    "minus",
    "Platform",
    "A place to stand",
    "What are your platforms?",
    [
     "Clouds",
     "Roofs",
     "Leaves"
    ]
   ],
   [
    "box",
    "Collision",
    "The game knows when things touch",
    "What must be solid?",
    [
     "The floor",
     "The walls",
     "The doors"
    ]
   ],
   [
    "bot",
    "Enemy pattern",
    "How the enemy moves",
    "How do enemies move?",
    [
     "Left and right",
     "Up and down",
     "They wait, then jump"
    ]
   ],
   [
    "flag",
    "Checkpoint",
    "Where you come back",
    "Where do players come back?",
    [
     "Before the hard jump",
     "In the middle",
     "At every door"
    ]
   ],
   [
    "layers",
    "Node",
    "In Godot, every part of a game is a node",
    "Which nodes do you need?",
    [
     "Player, ground, camera",
     "Enemy, coin",
     "All of them"
    ]
   ]
  ]
 },
 "sk": [
  "Draw your level like a long hill.",
  "Mark safe places and danger.",
  "Mark the checkpoint."
 ],
 "order": [
  "Teach the player a new trap",
  [
   [
    "eye",
    "Show it in a safe place"
   ],
   [
    "footprints",
    "Let them try it"
   ],
   [
    "trending-up",
    "Make it harder"
   ],
   [
    "shuffle",
    "Mix it with another trap"
   ],
   [
    "flag",
    "Give them a checkpoint"
   ]
  ]
 ],
 "spot": [
  [
   "The player jumps and lands on a trap they could not see.",
   [
    "Show the trap first",
    "Add another one",
    "Make it smaller"
   ]
  ],
  [
   "The hero falls through the floor.",
   [
    "Fix the collision",
    "Change the color",
    "Jump higher"
   ]
  ],
  [
   "After you lose, you walk for 2 minutes to try again.",
   [
    "Add a checkpoint",
    "Add more road",
    "Take the enemy away"
   ]
  ],
  [
   "The gap is wider than the jump.",
   [
    "Make the gap smaller",
    "Add spikes",
    "Leave it"
   ]
  ]
 ],
 "quiz": [
  [
   "Collision tells the game…",
   [
    "When two things touch",
    "Which song to play",
    "Who won"
   ]
  ],
  [
   "A good trap is…",
   [
    "Fair. You can see it",
    "Hidden",
    "Everywhere"
   ]
  ],
  [
   "In Godot, a game is made of…",
   [
    "Nodes and scenes",
    "Pages",
    "Slides"
   ]
  ],
  [
   "A checkpoint…",
   [
    "Saves your place",
    "Ends the game",
    "Gives a coin"
   ]
  ]
 ],
 "own": [
  {
   "n": "Godot",
   "btn": "Get Godot",
   "url": "https://godotengine.org/download/",
   "need": "It is free and small. You do not need an account. It needs a computer. It does not run on a Chromebook or an iPad. No computer? Ask your host.",
   "tut": [
    "godot",
    "godot2"
   ],
   "map": [
    "1fr 1.8fr 1.1fr",
    "\"top top play\" \"tree view look\" \"files view look\" \"low low low\"",
    {
     "top": "2D · 3D · Script",
     "play": "Run buttons",
     "tree": "Scene",
     "files": "FileSystem",
     "view": "Your level",
     "look": "Inspector",
     "low": "Bottom panel"
    }
   ]
  }
 ],
 "setup": [
  "Put Godot 4 (the standard version) on each computer. It is free and small, and it needs no account.",
  "It does not run well on a phone, a tablet or a Chromebook. Use a Windows, Mac or Linux computer."
 ],
 "nx": [
  [
   "",
   "Open Godot",
   "You make your game here.",
   [
    "Open <b>Godot</b>.",
    "Tap <b>Create</b>. Write a name. Make the project.",
    "At the top, tap <b>2D</b>."
   ]
  ],
  [
   [
    "tree",
    "look"
   ],
   "Make the ground",
   "Godot builds all things from nodes.",
   [
    "In <b>Scene</b>, tap <b>2D Scene</b>. Name it Level. Press Ctrl + S. Save it as level_1.",
    "Tap + (Add Child Node). Add a <b>StaticBody2D</b>. Name it Ground. Tap + again. Add a <b>CollisionShape2D</b>.",
    "In <b>Inspector</b>, tap <b>Shape</b>. Pick <b>New RectangleShape2D</b>. Drag the dots to make it long."
   ]
  ],
  [
   [
    "tree",
    "view"
   ],
   "Show the ground",
   "A collision is invisible. Give it color.",
   [
    "Tap Ground. Add a <b>ColorRect</b>.",
    "Drag it. Make it cover the blue shape.",
    "Pick a <b>Color</b> in <b>Inspector</b>."
   ]
  ],
  [
   [
    "tree",
    "files"
   ],
   "Make the player",
   "A body that can jump.",
   [
    "Tap Level. Add a <b>CharacterBody2D</b>. Name it Player.",
    "Add a <b>Sprite2D</b> to it. Drag <b>icon.svg</b> from <b>FileSystem</b> to <b>Texture</b>. Make it smaller.",
    "Add a <b>CollisionShape2D</b> to Player. Make it the same size as the picture. Move Player above the ground."
   ]
  ],
  [
   [
    "tree",
    "play"
   ],
   "Move and jump",
   "Godot gives you the first code.",
   [
    "Tap Player with the right mouse button. Tap <b>Attach Script</b>.",
    "Check that <b>Template</b> says <b>CharacterBody2D: Basic Movement</b>. Tap <b>Create</b>.",
    "Press F5. Tap <b>Select Current</b>. Use the arrow keys and Space."
   ]
  ],
  [
   "view",
   "Feel the jump",
   "Small numbers change a lot.",
   [
    "In the script, find <b>JUMP_VELOCITY</b>. Try -500. Then try -300.",
    "Change <b>SPEED</b> too.",
    "Press F5 each time. Keep the jump that feels best."
   ]
  ],
  [
   "view",
   "Add platforms",
   "Make each jump possible.",
   [
    "Tap <b>2D</b>. Tap Ground. Press Ctrl + D to copy it.",
    "Move the copy up. Make 5 or more.",
    "Add a <b>Camera2D</b> to Player. Press F5. Can you reach them all?"
   ]
  ],
  [
   [
    "tree",
    "look"
   ],
   "Add danger",
   "Fair danger. Players can see it.",
   [
    "Add an <b>Area2D</b> to Level. Name it Danger. Add a <b>CollisionShape2D</b> and a red <b>ColorRect</b>.",
    "Tap Danger. <b>Attach Script</b>. Delete all of it. Paste this code. Save.",
    "Press F5. Touch it. Does the level start again?"
   ],
   [
    "danger.gd",
    "extends Area2D\n\nfunc _ready():\n\tbody_entered.connect(_on_touch)\n\nfunc _on_touch(body):\n\tif body is CharacterBody2D:\n\t\tget_tree().call_deferred(\"reload_current_scene\")"
   ]
  ],
  [
   [
    "tree",
    "look"
   ],
   "Add a goal",
   "It opens the next level.",
   [
    "Add an <b>Area2D</b>. Name it Goal. Add a shape and a green <b>ColorRect</b>. Attach a script. Paste this code.",
    "Open the <b>Scene</b> menu. Tap <b>Save Scene As</b>. Save level_2. Change the level. Make {n} or more levels.",
    "In each level, tap Goal. In <b>Inspector</b>, pick the <b>Next Level</b>. Leave the last one empty."
   ],
   [
    "goal.gd",
    "extends Area2D\n\n@export_file(\"*.tscn\") var next_level: String\n\nfunc _ready():\n\tbody_entered.connect(_on_touch)\n\nfunc _on_touch(body):\n\tif body is CharacterBody2D:\n\t\tif next_level:\n\t\t\tget_tree().call_deferred(\"change_scene_to_file\", next_level)\n\t\telse:\n\t\t\tprint(\"You win!\")"
   ]
  ],
  [
   "tree",
   "Save your game",
   "Keep it safe. You need it at the end.",
   [
    "Open the <b>Scene</b> menu. Tap <b>Save All Scenes</b>.",
    "Find your project folder. Copy it to your Google Drive.",
    "Close Godot. Open it again. Is your game there?"
   ]
  ]
 ],
 "n": [
  1,
  3,
  5
 ],
 "pro": [
  "{n} or more levels. Each one teaches something new.",
  "2 kinds of danger. One moves.",
  "Short levels, so nobody walks far to try again.",
  "A background made with tiles.",
  "You change SPEED and JUMP_VELOCITY and can say why.",
  "An exported game your testers can open."
 ],
 "up": [
  [
   [
    "tree",
    "look"
   ],
   "Make the danger move",
   "Learn the pattern. Then beat it.",
   [
    "Open danger.gd. Paste this new code. Save.",
    "Tap Danger. In <b>Inspector</b>, change <b>Distance</b> and <b>Speed</b>.",
    "Press F5. Can you pass it? Is it fair?"
   ],
   [
    "danger.gd",
    "extends Area2D\n\n@export var distance = 150.0\n@export var speed = 2.0\nvar start_x = 0.0\nvar time = 0.0\n\nfunc _ready():\n\tstart_x = position.x\n\tbody_entered.connect(_on_touch)\n\nfunc _process(delta):\n\ttime += delta\n\tposition.x = start_x + sin(time * speed) * distance\n\nfunc _on_touch(body):\n\tif body is CharacterBody2D:\n\t\tget_tree().call_deferred(\"reload_current_scene\")"
   ]
  ],
  [
   "low",
   "Paint with tiles",
   "Paint a background with small squares.",
   [
    "Add a <b>TileMapLayer</b>. In <b>Inspector</b>, tap <b>Tile Set</b>. Pick <b>New TileSet</b>.",
    "Drag a tile picture into the <b>TileSet</b> panel. Say <b>Yes</b>.",
    "Open the <b>TileMap</b> panel. Pick a tile. Paint. Drag this node to the top of the list, so it is behind."
   ]
  ],
  [
   "top",
   "Export your game",
   "Testers can play without Godot.",
   [
    "Open <b>Project</b>. Tap <b>Export</b>. Tap <b>Add</b>. Pick your kind of computer.",
    "Red words? Tap the link to get the export templates.",
    "Tap <b>Export Project</b>. Pick a new folder. Open your game."
   ]
  ]
 ],
 "upq": [
  [
   "In Godot, one small part with one job is a…",
   [
    "Node",
    "Note",
    "Coin"
   ]
  ],
  [
   "GDScript is…",
   [
    "The code language in Godot",
    "A drawing tool",
    "A level"
   ]
  ]
 ],
 "vid": "game",
 "apps": [
  "godot",
  "makecode"
 ],
 "test": "Let them play. Say nothing. Mark each place where they fail.",
 "crit": [
  "My jumps and my dangers feel fair.",
  "Each level teaches one new thing."
 ]
};
