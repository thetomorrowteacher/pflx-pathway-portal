const PRG=require('../programs.js');
module.exports={pw:'Game Designer',m:[
{id:'gd-intro',t:'Intro to Game Design',lead:'Learn why games are fun. Design a board game people can play today.',ic:'dices',badge:'Critical Thinker',tab:'design',save:'design',noun:'board game',xc:200,
 make:'You design a digital board game with {n} or more spaces.',eg:'Players share clean water and race to save the reef.',
 parts:{n:'5 parts of a great game',i:[
  ['user','Characters','Who the player can be','Who can players be?',['Divers','Robots','Animals']],
  ['flag','Goals','What the player wants to do','How do you win?',['Reach the end first','Save 5 trees','Work as one team']],
  ['git-branch','Decisions','A choice that matters','What must players choose?',['The safe way or the fast way','Keep it or share it','Move or build']],
  ['gift','Rewards','What you get when you do well','What do players get?',['Coins','A new power','A secret card']],
  ['sparkles','Immersion','You feel like you are there','What makes it feel real?',['The story','The sounds','The art']]]},
 sk:['Draw the start and the end.','Draw the path with spaces.','Mark 3 special spaces.'],
 order:['One turn of a game',[['user','It is your turn'],['git-branch','Make a choice'],['dices','See what happens'],['gift','Get a reward or a problem'],['refresh-cw','Next player']]],
 spot:[['Players only roll and move. They never choose.',['Add a choice','Add more spaces','Use a bigger dice']],['One player is far ahead. The others stop caring.',['Give players a way to catch up','End the game','Give the winner more']],['A player loses and wants to try again right away.',['Good. That is freedom to fail','Bad. Stop them','Make it harder']],['Nobody understands the rules.',['Write them in 3 short steps','Write 3 more pages','Say nothing']]],
 quiz:[['Freedom to fail means…',['You can lose, learn and try again','You always win','The game is broken']],['A good choice in a game…',['Changes what happens next','Changes nothing','Is always hidden']],['Immersion means…',['You feel like you are in the game','You are under water','You read the rules']],['Who should test your game?',['People who did not make it','Only you','Nobody']]],
 nx:['dsize',['design','Draw your board','A path from start to finish.',['Use <b>Rectangle</b> or <b>Circle</b> for each space.','Make {n} or more spaces.','Write Start and Finish on the board.']],'dcolor',['design','Make your cards','Cards bring surprises.',['Tap <b>+ Page</b>. Draw one card.','Tap <b>Copy page</b>. Change the words.','Make 6 or more cards.']],['design','Write the rules','3 short steps.',['Tap <b>+ Page</b>. Tap <b>Heading</b>. Write: How to play.','Write 3 short steps.','Write how you win.']],'dpresent'],n:[12,20,30],
 pro:['{n} or more spaces and 12 or more cards.','Use all 5 parts of a great game.','A real choice on every turn.','Rules that fit on one page.','You played it 2 times and changed it.','A small screen version with a title screen.'],
 up:[['game2d','Try it as a screen game','Same goal. New form.',['Tap <b>3D &amp; Games</b>. Tap the menu button with 3 lines. Tap <b>File</b>. Tap <b>New 2D game</b>.','Paint 1 level about your board game.','Tap <b>Run</b>. Is it still the same goal?']],'gmap'],
 upq:[['A title screen…',['Is the first thing players see','Is the last level','Is a board game card']]],
 vid:'game',apps:['canva','scratch'],test:'Give them the rules and play. Do not help.',crit:['My game has a goal, real choices and rewards.','New players can play it with only the rules.']},

{id:'gd-gamedev',t:'Game Dev',lead:'Build a small 2D game from start to finish.',ic:'gamepad-2',badge:'Digital Tool Master',tab:'3d',save:'world',noun:'2D game',xc:200,
 make:'You build a 2D game with {n} or more levels.',eg:'You are a seed. Jump over the trash and reach the sun.',
 parts:{n:'6 parts of game development',i:[
  ['refresh-cw','Core loop','What the player does again and again','What does the player do again and again?',['Run, jump, collect','Hide, look, move','Build, test, fix']],
  ['gamepad-2','Controls','How the player moves','How do players move?',['Arrow keys','Jump and run','One button']],
  ['bot','Obstacle','What stands in the way','What stops the player?',['Spikes','A robot','A wide hole']],
  ['trending-up','Difficulty','How hard it gets','How does it get harder?',['Faster enemies','Bigger jumps','Less time']],
  ['message-circle','Feedback','The game shows you what happened','What happens when you win a coin?',['A sound','It spins','The score goes up']],
  ['bug','Bug','A mistake in the game','What will you check first?',['Can I win?','Can I get stuck?','Can I fall out?']]]},
 sk:['Draw level 1 from left to right.','Mark the start, the coins and the goal.','Mark the hardest jump.'],
 order:['Make a game',[['lightbulb','Write the core loop'],['pencil','Draw level 1'],['box','Build it'],['play','Play it'],['bug','Fix the bugs'],['users','Let others play']]],
 spot:[['Players die 20 times on the first jump.',['Make the first jump easy','Add more spikes','Take the goal away']],['The player gets a coin. Nothing happens.',['Add feedback: a sound or a score','Add 100 coins','Make it smaller']],['You can fall into a hole and never get out.',['Fix it. That is a bug','Call it a secret','Leave it']],['Level 1 and level 5 feel the same.',['Make it harder step by step','Change the background only','Delete level 5']]],
 quiz:[['A core loop is…',['What you do again and again','The end song','A round level']],['Feedback in a game tells the player…',['What just happened','The price','Your name']],['The first level should be…',['Easy, so players learn','The hardest','Empty']],['A bug is…',['A mistake in the game','An enemy','A reward']]],
 nx:['rgame','g2new','g2ground','g2goal','g2hard',['game2d','Make {n} levels','Teach. Then test. Then surprise.',['Tap <b>Add level</b>.','Level 1 teaches the jump. Level 2 is harder.','Tap <b>Run</b>. Play them all.']],'arcade'],n:[1,3,5],
 pro:['{n} or more levels that get harder.','An enemy, a checkpoint and a key with a locked door.','You play from start to end with no bugs.','It is in the Arcade with a clear “how to play”.','A Game Map with a title, a win screen and a lose screen.'],
 up:['par','gmap','gtest'],
 upq:[['Far mountains in a 2D game should move…',['Slowly','Very fast','Up and down']],['A Game Map shows…',['How the screens and levels connect','Where you live','The music']]],
 vid:'game',apps:['scratch','makecode','godot'],test:'Let them play. Say nothing. Watch where they fail.',crit:['My game has a clear core loop, a goal and a fair challenge.','A new player can finish it with no bugs.']},

{id:'gd-scratch',t:'Scratch',lead:'Code a game with blocks in Scratch.',ic:'blocks',badge:'Digital Tool Master',tab:'3d',save:'world',noun:'block game',xc:200,
 make:'You code a game with {n} or more block scripts.',eg:'Catch the falling trash before it lands in the river.',
 parts:{n:'6 block coding ideas',i:[
  ['zap','Event','It starts the code','What starts your game?',['The green flag','A key press','A click']],
  ['repeat','Loop','Do it again and again','What repeats?',['The enemy moves','The clock counts','Trash falls']],
  ['git-branch','If','Do it only when it is true','What does your game check?',['If you touch the enemy','If time is 0','If you have 10 points']],
  ['hash','Variable','A box that keeps a number or a word','What will you count?',['Score','Lives','Time']],
  ['move','Motion','Blocks that move things','What moves?',['The hero','The enemy','The clouds']],
  ['radio','Message','One part tells another part to act','Who sends a message?',['The door','The boss','The timer']]]},
 sk:['Draw the game screen.','Write what each thing does.','Circle the one that needs a loop.'],
 order:['When you touch a coin',[['zap','The game starts'],['gamepad-2','The player moves'],['circle-help','Is the player touching the coin?'],['hash','Add 1 to the score'],['eye-off','Hide the coin']]],
 spot:[['The enemy moves one time, then stops.',['Put it in a loop','Add a sound','Make it red']],['The score goes up when you touch nothing.',['Check the “if” block','Add more score','Remove the coin']],['The score is still 40 when you start again.',['Set the score to 0 at the start','Hide the score','Start at 100']],['Two things must start at the same time.',['Use the same event','Use two games','Wait']]],
 quiz:[['A loop…',['Repeats code','Stops the game','Is a color']],['A variable can keep…',['The score','A person','The screen']],['“If” checks…',['If something is true','The time of day only','Your name']],['An event…',['Starts the code','Ends the code','Fixes the code']]],
 own:[PRG.scratch],setup:['Scratch runs in the browser on a computer, a Chromebook or a tablet.','No account? Students can save the game to the computer and open it again. A Scratch teacher account lets you make student accounts.','The Share button puts a game on the public Scratch website. Decide first if students may use it.'],
 nx:[
  ['','Open Scratch','You make your game here.',['Open <b>Scratch</b>.','Tap the name box at the top. Write the name of your game.','Close the help window if you see one.']],
  [['list','stage'],'Set your stage','A hero and a thing to catch.',['Tap <b>Choose a Sprite</b>. Pick your hero. Delete the cat if you don’t need it.','Add 1 more sprite. This is the thing to catch.','Tap <b>Choose a Backdrop</b>. Pick a place.']],
  [['blocks','code'],'Move the hero','Your first script.',['Tap your hero. Open <b>Events</b>. Drag out <b>when right arrow key pressed</b>.','Open <b>Motion</b>. Put <b>change x by 10</b> under it.','Do it again for the left arrow. Use <b>-10</b>. Test both keys.']],
  [['blocks','code'],'Make it fall','A loop does it again and again.',['Tap the thing to catch. Use <b>when green flag clicked</b>, then <b>forever</b>.','Put <b>change y by -5</b> in the loop.','Add <b>if</b>. When <b>y position</b> is less than -150, set y to 160 and set x to <b>pick random -200 to 200</b>.']],
  [['blocks','code'],'Keep the score','Players like to count.',['Open <b>Variables</b>. Tap <b>Make a Variable</b>. Name it score.','Use <b>when green flag clicked</b>. Add <b>set score to 0</b>.','In the forever loop, add <b>if touching</b> your hero, then <b>change score by 1</b> and <b>set y to 160</b>.']],
  [['code','go'],'Win or lose','Every game needs an end.',['Make a variable. Name it time. Set it to 30 at the start.','Use <b>repeat until time = 0</b>. Put in <b>wait 1 seconds</b> and <b>change time by -1</b>.','Add <b>say</b> with the score. Then add <b>stop all</b>.']],
  [['go','code'],'Test and fix','All coders do this.',['Tap the green flag. Play 3 times.','Something is wrong? Change 1 thing. Test again.','Count your scripts. Do you have {n} or more?']],
  ['tabs','Save your game','Keep it safe. You need it at the end.',['Open <b>File</b>. Tap <b>Save to your computer</b>.','Put the file in your Google Drive.','Test it. Tap <b>File</b>, then <b>Load from your computer</b>. Ask your host before you tap <b>Share</b>.']]],n:[3,6,10],
 pro:['{n} or more scripts.','A loop, an if and a variable.','A start, a way to win and a way to lose.','The score goes back to 0 when you play again.','One object has its own blocks.'],
 up:[
  [['blocks','code'],'Make many with clones','One sprite. Many copies.',['Open <b>Control</b>. In a forever loop, use <b>create clone of myself</b> and <b>wait 1 seconds</b>.','Move your falling code under <b>when I start as a clone</b>.','Use <b>delete this clone</b> when you catch it. Hide the first sprite.']],
  [['blocks','code'],'Send a message','One sprite tells another to act.',['In <b>Events</b>, use <b>broadcast</b>. Make a new message. Name it level 2.','Send it when the score is 10.','In another sprite, use <b>when I receive level 2</b>. Make it faster.']],
  ['tabs','Draw and add sound','Make it look and sound like you.',['Tap <b>Costumes</b>. Draw your own hero. Use 2 costumes.','Use <b>next costume</b> when it moves.','Tap <b>Sounds</b>. Add a sound for a catch.']]],
 upq:[['In Scratch, a sprite is…',['A thing that can have code','A cold drink','The green flag']],['A clone is…',['A copy made while you play','The end of the game','A backdrop']]],
 vid:'game',apps:['scratch','makecode'],test:'Let them play. Do not explain it. Then ask: what is the goal?',crit:['My code uses events, loops and if.','My game has a score and a way to win or lose.']},

{id:'gd-makecode',t:'MakeCode Arcade',lead:'Make an old-school arcade game with pixel art.',ic:'joystick',badge:'Digital Tool Master',tab:'3d',save:'world',noun:'arcade game',xc:200,
 make:'You make an arcade game with {n} or more enemies or traps.',eg:'A tiny drone brings light to a dark city before time runs out.',
 parts:{n:'6 arcade words',i:[
  ['grid-3x3','Sprite','A small picture that moves','What is your main sprite?',['A drone','A cat','A diver']],
  ['layout-grid','Tilemap','A level made of small squares','What are your tiles?',['Grass and stone','Roof and sky','Ice and water']],
  ['triangle-alert','Overlap','Two sprites touch','What happens when they touch?',['You lose a life','You get a point','It opens']],
  ['heart','Lives','How many tries you have','How many lives?',['3','5','1']],
  ['timer','Countdown','The clock runs down','How much time?',['30 seconds','60 seconds','No clock']],
  ['trophy','High score','The best score yet','What gives points?',['Coins','Enemies','Time that is left']]]},
 sk:['Draw your sprite in a 16 by 16 grid.','Draw one screen of your game.','Mark what gives points.'],
 order:['One arcade game',[['play','Press start'],['gamepad-2','Move and collect'],['triangle-alert','Touch an enemy'],['heart-crack','Lose a life'],['trophy','See your score']]],
 spot:[['The player loses a life 5 times in 1 second.',['Give a short safe time after a hit','Take the lives away','Add an enemy']],['Pixel art looks blurry.',['Use a small grid and few colors','Make it bigger','Add a photo']],['There is no reason to play again.',['Add a high score','Add a longer start','Remove points']],['The game runs, but it never ends.',['Add lives or a clock','Add more levels','Turn it off']]],
 quiz:[['A sprite is…',['A picture that moves in the game','A drink','A level']],['Overlap means…',['Two sprites touch','The game is over','A new level']],['A tilemap is made of…',['Small squares','One photo','Words']],['Arcade games are often…',['Easy to learn, hard to master','Very long','Without a score']]],
 own:[PRG.arcade],setup:['MakeCode Arcade runs in the browser on a computer or a Chromebook. Nothing to install.','Games are saved in that browser. Students must use the same computer, or save the file.','The Share button makes a link that anybody can open. Decide first if students may use it.'],
 nx:[
  ['','Open MakeCode Arcade','You make your game here.',['Open <b>MakeCode Arcade</b>.','Tap <b>New Project</b>. Write a name. Tap <b>Create</b>.','Find the <b>on start</b> block. Your code begins there.']],
  [['tools','code'],'Draw your hero','Your own pixel art.',['Open <b>Sprites</b>. Drag <b>set mySprite to sprite of kind Player</b> into <b>on start</b>.','Tap the gray box. Draw your hero. Use few colors.','Tap <b>Done</b>. Look at the simulator.']],
  [['tools','sim'],'Move your hero','One block does it.',['Open <b>Controller</b>. Add <b>move mySprite with buttons</b>.','Test it in the simulator. Use the arrow keys.','Tap the + on the block. Change the speed. Which one feels best?']],
  [['tools','code'],'Build your level','Small squares make a big place.',['Open <b>Scene</b>. Add <b>set tilemap to</b>. Tap the gray box.','Paint your floor. Then use the wall tool, so your hero can’t walk through walls.','Add <b>camera follow sprite mySprite</b>.']],
  [['tools','code'],'Add points','Now there is something to get.',['Make a new sprite. Change its kind to <b>Food</b>. Put it in the level with <b>set position</b>.','In <b>Sprites</b>, take <b>on sprite of kind Player overlaps otherSprite of kind Food</b>.','Put in <b>change score by 1</b> from <b>Info</b>. Then <b>destroy otherSprite</b>.']],
  [['tools','code'],'Add danger','Every arcade game needs it.',['Put <b>set life to 3</b> from <b>Info</b> in <b>on start</b>.','Make a sprite of kind <b>Enemy</b>. Add <b>set follow</b>, so it follows your hero. Add {n} or more enemies or traps.','Player overlaps Enemy? Use <b>change life by -1</b>. Then <b>destroy otherSprite</b>.']],
  [['tools','code'],'Add a goal','Players must know when they win.',['Open <b>Logic</b>. Add an <b>if</b> after the score goes up.','Is the score 10? Use <b>game over WIN</b> from <b>Game</b>.','Too easy? Add <b>start countdown</b> from <b>Info</b>.']],
  [['sim','low'],'Test and save','Keep it safe. You need it at the end.',['Play 3 times. Fix 1 thing each time.','Tap the save button next to the name. You get a file.','Put the file in your Google Drive. Ask your host before you tap <b>Share</b>.']]],n:[2,5,8],
 pro:['Your own pixel hero.','{n} or more enemies or traps.','Lives, points and a goal.','Players want to try again right away.','A title screen and a game over screen.'],
 up:[
  [['tools','code'],'Send in new enemies','The game gets harder.',['Open <b>Game</b>. Take <b>on game update every 500 ms</b>. Change it to 2000.','Make an Enemy sprite in it.','Use <b>set position</b> with <b>pick random</b> from <b>Math</b>. Now it comes from a new place each time.']],
  [['tools','code'],'Make it move','A little motion helps a lot.',['Open <b>Animation</b>. Add <b>animate mySprite</b>.','Draw 2 to 4 frames. Change 1 small thing in each.','Turn <b>loop</b> on. Test it.']],
  [['tools','code'],'Start screen and sound','Tell players what to do.',['Put <b>splash</b> from <b>Game</b> first in <b>on start</b>. Write the name and the goal.','Open <b>Music</b>. Add a sound when you get a point.','Add another sound when you lose a life.']]],
 upq:[['You want 3 tries in your game. Use…',['Set life to 3','Set score to 3','3 cameras']]],
 vid:'game',apps:['makecode','scratch'],test:'Let them play 3 times. Did the score go up?',crit:['My game has my own pixel art, points and lives.','It is easy to learn and fun to play again.']},

{id:'gd-godot',t:'Godot',lead:'Build a jumping game in Godot, a free game engine.',ic:'footprints',badge:'Resilient Learner',tab:'3d',save:'world',noun:'platformer',xc:200,
 make:'You build a platformer in Godot with {n} or more levels.',eg:'Climb the last tower to turn the lights back on.',
 parts:{n:'6 parts of a platformer',i:[
  ['arrow-up','Jump','How high, how far, how fast','How does your jump feel?',['Light, like the moon','Fast and short','Big and heavy']],
  ['minus','Platform','A place to stand','What are your platforms?',['Clouds','Roofs','Leaves']],
  ['box','Collision','The game knows when things touch','What must be solid?',['The floor','The walls','The doors']],
  ['bot','Enemy pattern','How the enemy moves','How do enemies move?',['Left and right','Up and down','They wait, then jump']],
  ['flag','Checkpoint','Where you come back','Where do players come back?',['Before the hard jump','In the middle','At every door']],
  ['layers','Node','In Godot, every part of a game is a node','Which nodes do you need?',['Player, ground, camera','Enemy, coin','All of them']]]},
 sk:['Draw your level like a long hill.','Mark safe places and danger.','Mark the checkpoint.'],
 order:['Teach the player a new trap',[['eye','Show it in a safe place'],['footprints','Let them try it'],['trending-up','Make it harder'],['shuffle','Mix it with another trap'],['flag','Give them a checkpoint']]],
 spot:[['The player jumps and lands on a trap they could not see.',['Show the trap first','Add another one','Make it smaller']],['The hero falls through the floor.',['Fix the collision','Change the color','Jump higher']],['After you lose, you walk for 2 minutes to try again.',['Add a checkpoint','Add more road','Take the enemy away']],['The gap is wider than the jump.',['Make the gap smaller','Add spikes','Leave it']]],
 quiz:[['Collision tells the game…',['When two things touch','Which song to play','Who won']],['A good trap is…',['Fair. You can see it','Hidden','Everywhere']],['In Godot, a game is made of…',['Nodes and scenes','Pages','Slides']],['A checkpoint…',['Saves your place','Ends the game','Gives a coin']]],
 own:[PRG.godot],setup:['Put Godot 4 (the standard version) on each computer. It is free and small, and it needs no account.','It does not run well on a phone, a tablet or a Chromebook. Use a Windows, Mac or Linux computer.'],
 nx:[
  ['','Open Godot','You make your game here.',['Open <b>Godot</b>.','Tap <b>Create</b>. Write a name. Make the project.','At the top, tap <b>2D</b>.']],
  [['tree','look'],'Make the ground','Godot builds all things from nodes.',['In <b>Scene</b>, tap <b>2D Scene</b>. Name it Level. Press Ctrl + S. Save it as level_1.','Tap + (Add Child Node). Add a <b>StaticBody2D</b>. Name it Ground. Tap + again. Add a <b>CollisionShape2D</b>.','In <b>Inspector</b>, tap <b>Shape</b>. Pick <b>New RectangleShape2D</b>. Drag the dots to make it long.']],
  [['tree','view'],'Show the ground','A collision is invisible. Give it color.',['Tap Ground. Add a <b>ColorRect</b>.','Drag it. Make it cover the blue shape.','Pick a <b>Color</b> in <b>Inspector</b>.']],
  [['tree','files'],'Make the player','A body that can jump.',['Tap Level. Add a <b>CharacterBody2D</b>. Name it Player.','Add a <b>Sprite2D</b> to it. Drag <b>icon.svg</b> from <b>FileSystem</b> to <b>Texture</b>. Make it smaller.','Add a <b>CollisionShape2D</b> to Player. Make it the same size as the picture. Move Player above the ground.']],
  [['tree','play'],'Move and jump','Godot gives you the first code.',['Tap Player with the right mouse button. Tap <b>Attach Script</b>.','Check that <b>Template</b> says <b>CharacterBody2D: Basic Movement</b>. Tap <b>Create</b>.','Press F5. Tap <b>Select Current</b>. Use the arrow keys and Space.']],
  ['view','Feel the jump','Small numbers change a lot.',['In the script, find <b>JUMP_VELOCITY</b>. Try -500. Then try -300.','Change <b>SPEED</b> too.','Press F5 each time. Keep the jump that feels best.']],
  ['view','Add platforms','Make each jump possible.',['Tap <b>2D</b>. Tap Ground. Press Ctrl + D to copy it.','Move the copy up. Make 5 or more.','Add a <b>Camera2D</b> to Player. Press F5. Can you reach them all?']],
  [['tree','look'],'Add danger','Fair danger. Players can see it.',['Add an <b>Area2D</b> to Level. Name it Danger. Add a <b>CollisionShape2D</b> and a red <b>ColorRect</b>.','Tap Danger. <b>Attach Script</b>. Delete all of it. Paste this code. Save.','Press F5. Touch it. Does the level start again?'],['danger.gd',`extends Area2D

func _ready():
\tbody_entered.connect(_on_touch)

func _on_touch(body):
\tif body is CharacterBody2D:
\t\tget_tree().call_deferred("reload_current_scene")`]],
  [['tree','look'],'Add a goal','It opens the next level.',['Add an <b>Area2D</b>. Name it Goal. Add a shape and a green <b>ColorRect</b>. Attach a script. Paste this code.','Open the <b>Scene</b> menu. Tap <b>Save Scene As</b>. Save level_2. Change the level. Make {n} or more levels.','In each level, tap Goal. In <b>Inspector</b>, pick the <b>Next Level</b>. Leave the last one empty.'],['goal.gd',`extends Area2D

@export_file("*.tscn") var next_level: String

func _ready():
\tbody_entered.connect(_on_touch)

func _on_touch(body):
\tif body is CharacterBody2D:
\t\tif next_level:
\t\t\tget_tree().call_deferred("change_scene_to_file", next_level)
\t\telse:
\t\t\tprint("You win!")`]],
  ['tree','Save your game','Keep it safe. You need it at the end.',['Open the <b>Scene</b> menu. Tap <b>Save All Scenes</b>.','Find your project folder. Copy it to your Google Drive.','Close Godot. Open it again. Is your game there?']]],n:[1,3,5],
 pro:['{n} or more levels. Each one teaches something new.','2 kinds of danger. One moves.','Short levels, so nobody walks far to try again.','A background made with tiles.','You change SPEED and JUMP_VELOCITY and can say why.','An exported game your testers can open.'],
 up:[
  [['tree','look'],'Make the danger move','Learn the pattern. Then beat it.',['Open danger.gd. Paste this new code. Save.','Tap Danger. In <b>Inspector</b>, change <b>Distance</b> and <b>Speed</b>.','Press F5. Can you pass it? Is it fair?'],['danger.gd',`extends Area2D

@export var distance = 150.0
@export var speed = 2.0
var start_x = 0.0
var time = 0.0

func _ready():
\tstart_x = position.x
\tbody_entered.connect(_on_touch)

func _process(delta):
\ttime += delta
\tposition.x = start_x + sin(time * speed) * distance

func _on_touch(body):
\tif body is CharacterBody2D:
\t\tget_tree().call_deferred("reload_current_scene")`]],
  ['low','Paint with tiles','Paint a background with small squares.',['Add a <b>TileMapLayer</b>. In <b>Inspector</b>, tap <b>Tile Set</b>. Pick <b>New TileSet</b>.','Drag a tile picture into the <b>TileSet</b> panel. Say <b>Yes</b>.','Open the <b>TileMap</b> panel. Pick a tile. Paint. Drag this node to the top of the list, so it is behind.']],
  ['top','Export your game','Testers can play without Godot.',['Open <b>Project</b>. Tap <b>Export</b>. Tap <b>Add</b>. Pick your kind of computer.','Red words? Tap the link to get the export templates.','Tap <b>Export Project</b>. Pick a new folder. Open your game.']]],
 upq:[['In Godot, one small part with one job is a…',['Node','Note','Coin']],['GDScript is…',['The code language in Godot','A drawing tool','A level']]],
 vid:'game',apps:['godot','makecode'],test:'Let them play. Say nothing. Mark each place where they fail.',crit:['My jumps and my dangers feel fair.','Each level teaches one new thing.']},

{id:'gd-unity',t:'Unity',lead:'Build a small 3D game in Unity, the app many game makers use.',ic:'box',badge:'Resilient Learner',tab:'3d',save:'world',noun:'3D game',xc:200,
 make:'You build a 3D game in Unity. Players collect {n} or more things.',eg:'Find 5 seeds in a burned forest and bring the green back.',
 parts:{n:'6 words of a game engine',i:[
  ['box','Game object','Everything in the game is one','What are your main objects?',['Player, coins, walls','A robot, doors, keys','A car, a road']],
  ['puzzle','Component','A skill you give to an object','What skill does your object need?',['It can move','It is solid','It makes a sound']],
  ['layout-grid','Scene','One level or one screen','How many scenes?',['1','2','A menu and a level']],
  ['zap','Trigger','A zone that starts something','What starts when you walk in?',['A door opens','An alarm','A new area']],
  ['copy','Prefab','A copy you can use many times','What will you use many times?',['Coins','Trees','Enemies']],
  ['code','Script','Code that tells an object what to do','What needs a script?',['The door','The score','The enemy']]]},
 sk:['Draw your level from above.','Mark where the player starts.','Mark each thing to collect.'],
 order:['Make a coin work',[['box','Add the coin'],['zap','Make it a trigger'],['circle-help','Did the player touch it?'],['hash','Add 1 to the score'],['trash-2','Remove the coin']]],
 spot:[['You need 50 trees that look the same.',['Make one prefab. Copy it','Draw 50 trees','Use 1 tree']],['The player walks through the wall.',['Make the wall solid','Paint the wall','Add a second wall']],['The door must open when you come near.',['Use a trigger','Use a poster','Use a light']],['The game feels empty and too big.',['Make the level smaller','Add more floor','Run slower']]],
 quiz:[['A prefab is…',['A copy you can use many times','A bug','The first level']],['A trigger starts something when…',['The player goes in','The game is off','You save']],['A component gives an object…',['A skill','A name','A price']],['Unity scripts are written in…',['C#','English','HTML']]],
 own:[PRG.unity],setup:['Put Unity Hub and one Unity 6 Editor on each computer. It is a big download, so do it before class.','Each student needs a Unity account. Check the age rules for accounts first.','No computer that can run Unity? Students can work in pairs on one that can.'],
 nx:[
  ['','Open Unity','You make your game here.',['Open <b>Unity Hub</b>. Sign in.','Tap <b>New project</b>. Pick <b>Universal 3D</b>.','Write a name. Tap <b>Create project</b>. Wait. The first time is slow.']],
  [['view','look'],'Look around','Learn the window first.',['Hold the right mouse button in <b>Scene</b>. Use W A S D to fly.','Tap <b>Main Camera</b> in <b>Hierarchy</b>. Its settings are in <b>Inspector</b>.','Press <b>Play</b>. Press it again to stop. Changes you make in Play are lost!']],
  [['tree','look'],'Build your level','Small and full is better than big and empty.',['Open the <b>GameObject</b> menu. Tap <b>3D Object</b>. Tap <b>Plane</b>. This is your floor.','In <b>Inspector</b>, set <b>Scale</b> to 3, 1, 3.','Add 4 <b>Cube</b> objects. Make them long. Put them on the edges as walls.']],
  ['look','Make the player','A ball that can roll.',['<b>GameObject</b>, <b>3D Object</b>, <b>Sphere</b>. Name it Player.','Set <b>Position</b> to 0, 1, 0.','Tap <b>Add Component</b>. Write <b>Rigidbody</b>. Tap it.']],
  ['look','Move the player','Your first C# script.',['Tap Player. Tap <b>Add Component</b>. Write PlayerMove. Tap <b>New script</b>. Tap <b>Create and Add</b>.','Tap the script 2 times to open it. Delete all of it. Paste this code. Save.','Press <b>Play</b>. Tap the game. Roll with W A S D.'],['PlayerMove',`using UnityEngine;
using UnityEngine.InputSystem;

public class PlayerMove : MonoBehaviour
{
    public float speed = 10f;
    Rigidbody body;

    void Start()
    {
        body = GetComponent<Rigidbody>();
    }

    void FixedUpdate()
    {
        var keys = Keyboard.current;
        if (keys == null) return;
        float x = keys.dKey.ReadValue() - keys.aKey.ReadValue();
        float z = keys.wKey.ReadValue() - keys.sKey.ReadValue();
        body.AddForce(new Vector3(x, 0, z) * speed);
    }
}`]],
  [['tree','look'],'Set the camera','Players must see the level.',['Tap <b>Main Camera</b>.','Set <b>Position</b> to 0, 18, -18. Set <b>Rotation</b> to 45, 0, 0.','Press <b>Play</b>. Can you see it all?']],
  [['files','tree'],'Make a prefab','Build one gem. Use it many times.',['Add a <b>Cube</b>. Name it Gem. Set <b>Scale</b> to 0.5, 0.5, 0.5.','In <b>Box Collider</b>, tick <b>Is Trigger</b>. Now the player can go through it.','Drag Gem from <b>Hierarchy</b> to <b>Project</b>. Then drag {n} or more gems into your level.']],
  [['look','files'],'Collect the gems','Now there is a goal.',['Tap Player. Add a new script. Name it Collect. Paste this code. Save.','Press <b>Play</b>. Touch a gem.','Open the <b>Console</b> tab. Do you see your score?'],['Collect',`using UnityEngine;

public class Collect : MonoBehaviour
{
    public int goal = {n};
    int score = 0;

    void OnTriggerEnter(Collider other)
    {
        if (other.name.StartsWith("Gem"))
        {
            Destroy(other.gameObject);
            score++;
            Debug.Log("Score: " + score);
            if (score == goal) Debug.Log("You win!");
        }
        if (other.name.StartsWith("Danger"))
        {
            transform.position = new Vector3(0, 1, 0);
            Debug.Log("Ouch! Back to the start.");
        }
    }
}`]],
  ['files','Save your game','Keep it safe. You need it at the end.',['Press Ctrl + S. On a Mac, press Command + S.','Close Unity. Open it again from <b>Unity Hub</b>. Is your game there?','Use the same computer next time. Your game is saved on it.']]],n:[5,10,15],
 pro:['{n} or more gems, all from one prefab.','A danger that sends you back to the start.','A goal you can win. The Console says so.','Something falls or rolls with a Rigidbody.','You change 2 numbers in your C# and can say what they do.','A build your testers can open.'],
 up:[
  ['look','Add danger','A game needs a little risk.',['Add a <b>Cube</b>. Name it Danger. Tick <b>Is Trigger</b>.','Put it near the gems. Use <b>Duplicate</b> (Ctrl + D) for more.','Press <b>Play</b>. Touch it. Do you go back to the start?']],
  ['files','Give it color','A material is the skin of an object.',['In <b>Project</b>, tap the right mouse button. Tap <b>Create</b>, then <b>Material</b>.','Pick a color in <b>Base Map</b>.','Drag it onto an object. Make one for gems and one for danger.']],
  ['look','Make things fall','Physics makes it feel real.',['Stack 5 cubes in the way.','Pick them all. <b>Add Component</b>, <b>Rigidbody</b>.','Press <b>Play</b>. Push them. Change <b>Mass</b>. What is different?']],
  ['play','Make a file to share','Testers can play without Unity.',['Open <b>File</b>. Tap <b>Build Profiles</b>.','Tap <b>Add Open Scenes</b> if you see it.','Tap <b>Build</b>. Pick a new folder. Open your game.']]],
 upq:[['You change one gem. Now all gems must change. Use a…',['Prefab','Camera','Floor']],['In Unity, a Rigidbody lets a thing…',['Fall and roll','Talk','Change its name']]],
 vid:'game',apps:['unity','godot'],test:'Let them play. Do not help. Did they find the goal?',crit:['My game has a goal, danger and things to collect.','I can explain objects, triggers and scripts.']},

{id:'gd-unreal',t:'Unreal Engine',lead:'Build a world that looks like a movie in Unreal Engine.',ic:'mountain',badge:'Innovative Creator',tab:'3d',save:'world',noun:'game world',xc:200,
 make:'You build a game world in Unreal Engine with {n} or more places to discover.',eg:'A quiet valley where the trees glow when you come close.',
 parts:{n:'6 parts of world building',i:[
  ['mountain','Landscape','The shape of the land','What is the land like?',['High mountains','Flat ice','Deep valleys']],
  ['sun','Lighting','Light that tells a story','What time is it?',['Sunrise','Night','A storm']],
  ['cloud-fog','Atmosphere','Fog, dust, color in the air','What is in the air?',['Blue fog','Gold dust','Smoke']],
  ['landmark','Focal point','The place your eye goes first','Where do we look first?',['A tower','A giant tree','A light']],
  ['book-open','Environment story','The place tells what happened','What happened here?',['People left fast','A party','A flood']],
  ['git-branch','Blueprint','Code with boxes and lines, in Unreal','What should react?',['A door','A light','A bridge']]]},
 sk:['Draw the land with one line.','Draw the focal point.','Draw what is close and what is far.'],
 order:['Build a world',[['mountain','Shape the land'],['landmark','Place the focal point'],['route','Make a path to it'],['sun','Set the light'],['book-open','Add small story things']]],
 spot:[['The world is pretty. Players do not know where to go.',['Add a focal point and a path','Add more rocks','Make it darker']],['You want to tell us a family lived here.',['Put toys and cups in the house','Write a long text','Add music only']],['Everything is bright. It is a horror story.',['Turn down the light. Add fog','Add flowers','Make it bigger']],['It runs very slowly.',['Use fewer parts','Add more light','Add more trees']]],
 quiz:[['A focal point is…',['Where the eye goes first','The end of the map','A camera button']],['Fog can make a place feel…',['Deep and mysterious','Smaller and flat','Loud']],['In Unreal, Blueprints are…',['Code with boxes and lines','Blue paper','Houses']],['Environment story means…',['The place tells us what happened','A person tells us','There is no story']]],
 own:[PRG.unreal],setup:['Put the Epic Games Launcher and Unreal Engine 5 on each computer. It is a very big download.','Epic recommends 32 GB of memory and a graphics card with 8 GB for Unreal Engine 5. Try one computer first.','Each student needs an Epic account. Check the age rules for accounts first.','Students can work in pairs if only some computers are strong enough.'],
 nx:[
  ['','Open Unreal Engine','You make your world here.',['Open the <b>Epic Games Launcher</b>. Tap <b>Launch</b>.','Tap <b>Games</b>. Pick <b>Third Person</b>.','Write a name with no spaces. Tap <b>Create</b>. Wait. The first time is slow.']],
  [['view','bar'],'Walk around','Play first. Then build.',['Tap <b>Play</b>. Walk with W A S D. Jump with Space. Press Esc to stop.','Now fly: hold the right mouse button. Use W A S D.','Tap a wall. See its name in <b>Outliner</b>. See its settings in <b>Details</b>.']],
  ['view','Start your own world','A clean, empty place.',['Open <b>File</b>. Tap <b>New Level</b>. Pick <b>Basic</b>.','Press Ctrl + S. Name it MyWorld.','Tap <b>Play</b>. Can you walk? If not, add a <b>Player Start</b> from the add button.']],
  [['bar','view'],'Shape the land','Big shapes first.',['Open the mode menu (it says <b>Selection</b>). Tap <b>Landscape</b>. Tap <b>Create</b>.','Pick <b>Sculpt</b>. Drag on the land to make hills. Hold Shift to go down.','Leave a flat path. Then go back to <b>Selection</b>.']],
  [['bar','view'],'Add places to discover','Each one has a small story.',['Tap the add button (a box with +). Tap <b>Shapes</b>. Add cubes, cones and cylinders.','Press W to move, E to turn, R to change the size.','Build {n} or more places. Ask: what happened here?']],
  [['list','look'],'Set the light','Light tells the story.',['Tap <b>DirectionalLight</b> in <b>Outliner</b>. This is the sun.','Press E. Turn it. Low sun makes long shadows.','In <b>Details</b>, change <b>Light Color</b> and <b>Intensity</b>.']],
  [['list','look'],'Add fog','Fog makes a place feel deep.',['Tap <b>ExponentialHeightFog</b> in <b>Outliner</b>. Not there? Add it from <b>Visual Effects</b>.','In <b>Details</b>, move <b>Fog Density</b> a little.','Tap <b>Volumetric Fog</b>. Look at the light now.']],
  ['files','Save your world','Keep it safe. You need it at the end.',['Open <b>File</b>. Tap <b>Save All</b>.','Take a screenshot of your best view. Put it in your Google Drive.','Use the same computer next time. Your world is saved on it.']]],n:[2,4,6],
 pro:['{n} or more places, each with a story.','One focal point you can see from the start.','Light and fog that fit the mood.','2 materials you made.','A Blueprint: something reacts when you come close.','You can say what each box in your Blueprint does.'],
 up:[
  ['files','Make a material','Stone, metal, glass: you choose.',['Open <b>Content Drawer</b>. Tap the right mouse button. Tap <b>Material</b>. Name it. Open it.','Hold 3 and tap the empty space. Pick a color. Connect it to <b>Base Color</b>.','Tap <b>Save</b>. Drag your material onto an object.']],
  ['files','A light that wakes up: make it','Your first Blueprint.',['In <b>Content Drawer</b>, tap the right mouse button. <b>Blueprint Class</b>. <b>Actor</b>. Name it WakeLight. Open it.','Tap <b>Add</b>. Add a <b>Point Light</b>. Add a <b>Box Collision</b>. Make the box big.','Tap <b>Point Light</b>. In <b>Details</b>, turn off <b>Visible</b>.']],
  ['look','A light that wakes up: code it','Connect the boxes.',['Tap <b>Box</b>. In <b>Details</b>, find <b>On Component Begin Overlap</b>. Tap +.','Drag <b>Point Light</b> into the graph. Pull a line from it. Write <b>Set Visibility</b>. Tick <b>New Visibility</b>.','Connect the white arrows. Tap <b>Compile</b>. Save. Drag WakeLight into your world. Tap <b>Play</b>.']]],
 upq:[['In Unreal, a light, a rock and a camera are all…',['Actors','Songs','Maps']],['A material makes a surface look like…',['Stone, metal or wood','A sound','A score']]],
 vid:'model',apps:['unreal','blender','unity'],test:'Let them explore for 2 minutes. Then ask: what happened here?',crit:['My world has a clear mood and a focal point.','The place tells a story without words.']},

{id:'gd-gimkit',kit:['team'],t:'Gimkit Creative',lead:'Turn learning into a game that a whole class can play.',ic:'graduation-cap',badge:'Master Collaborator',tab:'3d',save:'world',noun:'learning game',xc:200,
 make:'You make a learning game with {n} or more questions.',eg:'Answer questions about the sea to open the gates and save the whale.',
 parts:{n:'5 parts of a learning game',i:[
  ['target','Learning goal','What players know at the end','What will players learn?',['5 facts about water','How to spot fake news','New words']],
  ['circle-help','Question','A fair, clear question','What is your first question?',['How much of the sea is safe?','Is this true?','What is this word?']],
  ['zap','Energy','Right answers let you play','What do right answers give?',['Energy','Coins','A key']],
  ['users','Teams','Play with or against others','How do they play?',['Two teams','All together','Alone']],
  ['map','Map','The place where they play','Where do they play?',['The sea floor','A space ship','A forest']]]},
 sk:['Write 5 questions with short answers.','Draw the map from above.','Mark where each question is.'],
 order:['How it works',[['circle-help','See a question'],['check','Answer it'],['zap','Get energy'],['footprints','Move on the map'],['trophy','Your team wins']]],
 spot:[['Players win and never read a question.',['Make answers open the way','Remove the questions','Add more music']],['A question has two right answers.',['Fix the question','Leave it','Give no points']],['The question has 60 words.',['Make it short','Add a picture and 20 more words','Read it fast']],['One player is new to English.',['Use simple words and pictures','Use harder words','Tell them to wait']]],
 quiz:[['A learning goal says…',['What players will know','How long it takes','Who made it']],['A good question is…',['Short and clear','A trick','Very long']],['Right answers should…',['Help you in the game','Do nothing','Stop the game']],['How do you know it works?',['Players know more after the game','It is loud','It is long']]],
 own:[PRG.gimkit],setup:['Each student who builds needs a Gimkit account. Check the age rules and your school’s rules first.','A free teacher account can host only a few players in Creative at one time. Check your plan before the test day. You can also test in small groups.','Students do not need to publish. Publishing puts a map on the open web, and it costs GimBucks. Play it live in class.'],
 nx:[
  ['','Write your questions','Questions come first.',['Open <b>Gimkit</b>. Sign in.','Make a new <b>Kit</b>. A kit is a set of questions.','Write {n} or more questions. Keep them short. Check every answer.']],
  ['','Make your map','A map is your game world.',['Open <b>Gimkit Creative</b>.','Make a new map. Write a name. Pick a top-down style.','Move around. Zoom in and out.']],
  [['add','world'],'Build the place','A path with a start and an end.',['Open <b>Add</b>. Pick <b>Terrain</b>. Paint the floor.','Paint walls around it. Make a path, not a big empty room.','Add <b>Props</b> that fit your topic.']],
  [['add','world'],'Add the start','Devices make the game work.',['Open <b>Add</b>. Pick <b>Devices</b>. Find <b>Spawn Pad</b>.','Put it at the start of your path.','Start the game. Do you begin in the right place?']],
  [['add','set'],'Ask the questions','Players answer here.',['Add a <b>Questioner</b>. Put it on the path.','Tap it. In its settings, pick your kit.','Start the game. Answer 1 question.']],
  [['add','world'],'Open the way','Right answers must matter.',['Add a <b>Barrier</b>. Close the path with it.','Add a <b>Wire</b> from the Questioner to the Barrier.','Pick: when a question is answered <b>correctly</b>, <b>deactivate</b> the barrier. Test it.']],
  [['add','set'],'Give a reward','Learning feels good.',['Add an <b>Item Granter</b>. Pick an item and how many.','Wire it: question answered <b>correctly</b>, <b>grant item</b>.','Give a wrong answer. Do you get nothing? Good.']],
  [['add','world'],'Make an end','Players must know when they win.',['Add an <b>End Game</b> device at the end of the path.','Add a <b>Button</b>. Wire it to End Game.','Play from start to end. Can you finish?']],
  ['','Keep proof of your game','You need it at the end.',['Your map is saved in your Gimkit account. Close it. Open it again. Is it there?','Record your screen while you play. 1 minute is enough.','Put the video in your Google Drive. Do not publish the map. Ask your host first.']]],n:[4,8,12],
 pro:['{n} or more clear questions about one goal.','Wrong answers teach something.','A map that fits the topic.','A start and an end that work every time.','Wires or channels that you can explain.','Players know more after they play. Show it with a before and after quiz.'],
 up:[
  [['add','set'],'Use a channel','A wire with no line.',['Open the Questioner settings. Find the part about <b>channels</b>.','On a correct answer, send on a channel. Name it door1.','In the Barrier, <b>deactivate when receiving on</b> door1. Delete the wire. Test it.']],
  [['add','set'],'Use a key','Players must plan.',['Give a key with the <b>Item Granter</b>.','Add a <b>Vending Machine</b>. It takes the key as the price.','Wire it to a new Barrier. Now a bought key opens the way.']],
  ['world','Play as a class','Real players find real problems.',['Ask your host to start your game live.','Watch. Do not help. Where do players stop?','Fix 2 things. Play again.']]],
 upq:[['You test a game with friends. You want to see…',['What they learn and where they stop','Only who wins','The time of day']],['In Gimkit Creative, a wire…',['Lets one device start another','Paints the floor','Is a question']]],
 vid:'game',apps:['gimkit','scratch'],test:'Ask 3 questions first. Let them play. Ask the same 3 again.',crit:['My questions are clear and teach one goal.','Right answers matter in the game.']},

{id:'gd-project-bac',t:'Project BAC',lead:'Design a full Checkpoint that other players can play in PFLX.',ic:'flag',badge:'Self Directed Player',tab:'3d',save:'world',noun:'Checkpoint',xc:200,
 make:'You build a Checkpoint with {n} or more tasks and a playable world.',eg:'Players fix a broken city in 4 tasks, then face the final test.',
 parts:{n:'6 parts of a Checkpoint',i:[
  ['book-open','Story','Why the player must act','What is the problem in the story?',['The city has no power','A signal is lost','The forest is quiet']],
  ['target','Skill','What the player learns','Which skill do they learn?',['Video','3D design','Teamwork']],
  ['list-checks','Task','One small step','What is the first task?',['Watch and find a clue','Draw a plan','Ask 3 people']],
  ['shield-check','Success check','How we know it is done','How do you check the work?',['A list of 3 points','A test by 2 people','A short video']],
  ['gift','Reward','What the player earns','What do you suggest as a reward?',['X-Coin','A badge','A new area']],
  ['trophy','Final test','The big moment','What is the final test?',['A boss level','A show','A team challenge']]]},
 sk:['Draw the player’s way from start to end.','Draw a box for each task.','Mark the final test with a star.'],
 order:['Design a Checkpoint',[['target','Pick the skill'],['book-open','Write the story'],['list-checks','Write the tasks'],['box','Build the world'],['users','Test it with players'],['send','Send it for approval']]],
 spot:[['A task says: “Be creative.”',['Say what to make and how much','Add three stars','Make the text bigger']],['Players finish everything in 2 minutes.',['Add a task that needs the skill','Add a clock','Say well done']],['The story and the tasks do not fit.',['Change the tasks so they help the story','Cut the skill','Add a new story']],['You want to give 10,000 X-Coin.',['Suggest a fair reward. A host decides','Give it now','Hide it']]],
 quiz:[['A success check tells players…',['When the work is good and done','Who is best','The time']],['A task should be…',['Small and clear','A big surprise','Very long']],['Who decides the real reward?',['A PFLX host','The player','The clock']],['Why test it with players?',['To find what is not clear','To win','To save time']]],
 nx:[['plan','Plan your Checkpoint','Start with the skill.',['Tap <b>Pre-Production</b>.','Tap <b>Brainstorm</b>. Add your story, skill and tasks.','Put the tasks in order.']],['world','Build the world','This is where they play.',['Tap <b>3D &amp; Games</b>. Start a new project.','Open <b>Assets</b>. Build one area for each task.','Add a <b>Sign</b> with short steps.']],['world','Add gates and rewards','Finish a task to move on.',['Add a <b>Question Gate</b> or a <b>Checkpoint Ring</b> after each task.','Build {n} or more task areas.','Put a <b>Treasure Chest</b> at the end.']],['blocks','Make the final test','Use all the skills.',['Open <b>Code</b>. Tap <b>Blocks</b>.','Make something that reacts when the player wins.','Tap <b>Run</b>. Can you win?']],'arcade'],n:[3,4,6],
 pro:['{n} or more tasks with success checks.','A story that needs the skill.','A playable world with a final test.','A title screen and a short story scene.','3 testers finished it. You fixed what they found.','A suggested reward with a reason.'],
 up:['gmap','gcut','door','together'],
 upq:[['A story scene at the start tells players…',['Why the mission matters','The price','The code']]],
 vid:'game',apps:['gimkit','scratch','unity'],test:'Let them play the whole Checkpoint. Do not help.',crit:['My tasks teach one real skill and have clear success checks.','Players can finish my Checkpoint without my help.']}
]};
