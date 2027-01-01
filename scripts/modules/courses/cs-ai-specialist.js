module.exports={pw:'CS/AI Specialist',m:[
{id:'cs-intro',t:'Intro to CS/AI',lead:'See how machines learn. Build a small helper with your own rules.',ic:'brain-circuit',badge:'Critical Thinker',tab:'3d',save:'world',noun:'helper bot',xc:200,
 make:'You build a helper bot with {n} or more rules.',eg:'A robot that tells people if the water is safe to drink.',
 parts:{n:'6 words of AI',i:[
  ['database','Data','Facts that the machine learns from','What does your bot need to know?',['Water levels','Kinds of trash','Bus times']],
  ['graduation-cap','Training','It sees many examples and finds a pattern','What examples does it need?',['Photos','Words','Sounds']],
  ['shapes','Pattern','Something that comes again and again','What pattern will it find?',['Dirty water is brown','Rain comes at night','People ask the same thing']],
  ['target','Prediction','A smart guess','What does it guess?',['Safe or not safe','Which bin','How long to wait']],
  ['scale','Bias','It is unfair because the data is unfair','Who could be left out?',['Young kids','People with another language','People who can’t see']],
  ['user-check','Human check','A person checks the answer','Who checks it?',['A teacher','A doctor','The user']]]},
 sk:['Draw your bot.','Write: IF this, THEN that.','Write what it does when it is not sure.'],
 order:['How a machine learns',[['database','Collect examples'],['tag','Give each one a label'],['graduation-cap','Train it'],['target','It makes a guess'],['user-check','A person checks it']]],
 spot:[['The bot only saw photos of white cats. It says a black cat is not a cat.',['That is bias. Add more kinds of photos','The bot is right','Take the cats away']],['AI gives you a fact. You are not sure.',['Check it in another place','Share it now','Trust it']],['An app wants your home address to answer a question.',['Do not give it','Give it','Give a friend’s address']],['The bot does not know the answer.',['It should say “I am not sure”','It should make something up','It should stop forever']]],
 quiz:[['AI learns from…',['Data','Dreams','Luck']],['A prediction is…',['A guess from patterns','Always true','A command']],['Bias in data makes AI…',['Unfair','Faster','Cheaper']],['Who should check important answers?',['A person','The same AI','Nobody']]],
 nx:['new3d',['world','Build your bot','Give it a friendly face.',['Open <b>Assets</b>. Tap <b>Characters</b>. Add <b>Robot Buddy</b>. Or build your own.','Tap <b>Sign</b>. Write what it can do.','Build the place where it works.']],['blocks','Write your rules','A rule is IF and THEN.',['Tap your bot. Open <b>Code</b>. Tap <b>Blocks</b>.','Use a click block from <b>Events</b>.','Use an if block from <b>Control</b>. Write {n} or more rules.']],['blocks','Let it ask','A good helper asks first.',['Open <b>Questions</b>.','Add a question for the user.','Make a new answer for each choice.']],['blocks','What if it does not know?','Honest bots say so.',['Add one more answer: I am not sure.','Tell the user who can help.','Tap <b>Run</b>. Test each choice.']],'fix'],n:[2,4,7],
 pro:['{n} or more rules.','It asks questions and gives different answers.','It says “I am not sure” when it does not know.','A sign that explains the data and one possible bias.'],
 vid:'ai1',apps:['codeorg','python'],test:'Let them ask your bot 3 things. Did it help?',crit:['My bot has clear rules that work.','I can explain data, bias and why a person must check.']},

{id:'cs-prompt',t:'AI Prompt Engineering',lead:'Learn to ask so well that people and machines understand you.',ic:'message-square-code',badge:'Critical Thinker',tab:'design',save:'design',noun:'prompt guide',xc:200,
 make:'You make a prompt guide with {n} or more tested prompts.',eg:'A guide that helps new students ask for help in a new language.',
 parts:{n:'6 parts of a good prompt',i:[
  ['user','Role','Who should answer','Who should answer?',['A kind teacher','A news writer','A science guide']],
  ['target','Task','What you want','What is the task?',['Explain','Make a list','Fix my text']],
  ['info','Context','What it needs to know','What must it know?',['I am 13','It is for a poster','English is new for me']],
  ['layout-list','Format','How the answer should look','How should it look?',['5 short points','A table','2 sentences']],
  ['ban','Limits','What it must not do','What is not allowed?',['No hard words','No names','No more than 50 words']],
  ['refresh-cw','Iterate','Look, change, ask again','What will you change first?',['More context','A new format','A shorter task']]]},
 sk:['Write a bad prompt. 3 words.','Add who, what and how.','Circle the part that changed the answer most.'],
 order:['Make a prompt better',[['pencil','Write a first try'],['eye','Read the answer'],['search','Find what is wrong'],['info','Add context or limits'],['refresh-cw','Try again'],['check','Check the facts']]],
 spot:[['Prompt: “Write about water.”',['Say for who, how long and why','Write it in capitals','Say please 5 times']],['The answer has words you do not know.',['Ask for simple words','Copy it','Ask for a longer one']],['You want help with a friend’s problem.',['Leave out names and private things','Write the full name and address','Add a photo']],['Homework says: use your own words.',['Use AI for ideas, then write it yourself. Say you used it','Copy the answer','Change 2 words']]],
 quiz:[['Context means…',['What it needs to know','A text with no end','The price']],['The format tells it…',['How the answer should look','Who you are','To stop']],['AI can be wrong. So you…',['Check the facts','Trust it more','Never read it']],['What never goes in a prompt?',['Your password or address','Your question','Your age group']]],
 nx:[['notes','Write your prompts','Use all 6 parts.',['Tap <b>Pre-Production</b>. Tap <b>Notes</b>.','Write {n} or more prompts for your client.','Color or mark the role, the task and the format.']],['vibe','Test a prompt in code','Words can build things.',['Tap <b>3D &amp; Games</b>. Open <b>Code</b>. Tap <b>Vibe</b>.','Write one clear sentence. Tap <b>Run</b>.','Change 1 word. What is different?']],['notes','Test it on a person','A friend can be the machine.',['Read your prompt to a friend. Say nothing else.','They do only what it says.','Fix the part that went wrong.']],['design','Design your guide','Show before and after.',['Tap <b>Design</b>. Pick a page.','Put a weak prompt on the left. Put the better one on the right.','Tap <b>Copy page</b> for the next one.']],'dcolor','dpresent'],n:[3,5,8],
 pro:['{n} or more prompts, each with before and after.','Use all 6 parts.','Each one was tested and changed 2 times.','One page about safe and honest use.'],
 vid:'ai2',apps:['canva','sheets'],test:'Give them one of your prompts. Do they get what you wanted?',crit:['My prompts have a role, a task, context, a format and limits.','I show how each prompt got better, and how to use it safely.']},

{id:'cs-digital-citizen',t:'Digital Citizen & Age of Tech',lead:'Be safe, kind and smart online. Then teach others.',ic:'shield-check',badge:'Digital Citizen',tab:'design',save:'design',noun:'campaign',xc:200,
 make:'You make a campaign with {n} or more posts or pages.',eg:'Posters that help kids stop a rumor before it spreads.',
 parts:{n:'6 parts of digital citizenship',i:[
  ['footprints','Footprint','What you leave behind online','What should people find about you?',['My art','My projects','Nothing private']],
  ['lock','Privacy','What you keep to yourself','What do you never share?',['Passwords','My address','My school timetable']],
  ['heart-handshake','Kindness','Real people read your words','What will you write to help?',['“Are you OK?”','“Good work!”','“That is not kind. Stop.”']],
  ['search-check','Check facts','Is it true? Who says so?','How will you check?',['Look for the source','Look at the date','Ask a teacher']],
  ['copyright','Credit','Say who made it','What do you do with a photo you found?',['Name the person','Use a free one','Ask first']],
  ['hourglass','Balance','Time with and without a screen','When is your phone away?',['At dinner','At night','In class']]]},
 sk:['Draw your footprint. Write what is in it.','Draw one problem you see online.','Draw the one thing people can do.'],
 order:['Before you share',[['hand','Stop'],['search-check','Is it true?'],['heart','Is it kind?'],['lock','Is it private?'],['send','Share it, or not']]],
 spot:[['A friend posts a photo of you. You do not like it.',['Ask them to take it down. Tell an adult if they do not','Post a bad one of them','Do nothing and feel bad']],['A message: “You won! Send your password.”',['Do not answer. Delete and report it','Send it','Send it to friends']],['Kids are mean to someone in a chat.',['Support them. Tell an adult','Laugh','Join in']],['A story sounds crazy. It has no source.',['Check it first','Share it fast','Believe it']]],
 quiz:[['A digital footprint is…',['What you leave online','A shoe','A game level']],['A strong password is…',['Long and only yours','1234','Your name']],['You see someone get bullied online. You…',['Support them and tell an adult','Look away','Share it']],['Before you use a picture, you…',['Check that you may use it','Crop the name','Make it smaller']]],
 nx:[['design','Pick your page','Where will people see it?',['Open <b>Size</b> at the top.','Pick <b>Poster</b>, <b>Square post</b> or <b>Tall story</b>.','Tap things you do not need. Press <b>Delete</b>.']],['design','Write your message','One page. One rule.',['Tap <b>Heading</b>. Write what to do. 5 words or fewer.','Tap <b>Text</b>. Say why, in 1 sentence.','Say what to do, not only what is bad.']],'dcolor','dshape','dpages','dpresent'],n:[2,4,6],
 pro:['{n} or more pages with one look.','A true fact with a source.','A clear action on every page.','You showed it to a real group, like a class.'],
 vid:'foot',apps:['canva','slides'],test:'Show it for 5 seconds. Ask: what should I do now?',crit:['My campaign gives clear and correct advice.','I checked my facts and I may use every picture.']},

{id:'cs-codeorg',t:'Code.org Express',lead:'Learn how coders think. Then build something that runs.',ic:'code',badge:'Resilient Learner',tab:'3d',save:'world',noun:'program',xc:200,
 make:'You build a program with {n} or more commands in the right order.',eg:'A drone that flies to 3 houses and brings light to each one.',
 parts:{n:'6 ways a coder thinks',i:[
  ['list-ordered','Algorithm','Steps in the right order','What are your first steps?',['Start, move, stop','Look, turn, go','Ask, check, answer']],
  ['split','Break it down','Make a big problem small','What is the first small part?',['Move the drone','Turn on one light','Make the map']],
  ['shapes','Find patterns','What is the same?','What happens again and again?',['It flies to a house','It turns','It checks']],
  ['repeat','Loop','Repeat with less code','What will you repeat?',['3 houses','4 turns','10 steps']],
  ['git-branch','Condition','If this, then that','What does it check?',['Is it dark?','Is there a wall?','Is it done?']],
  ['bug','Debug','Find the mistake and fix it','How will you find bugs?',['Run it step by step','Read it out loud','Ask a friend']]]},
 sk:['Write the steps on paper.','Act it out with your body.','Circle steps that repeat.'],
 order:['Fix a bug',[['play','Run it'],['eye','See what goes wrong'],['search','Find the step'],['wrench','Change 1 thing'],['refresh-cw','Run it again']]],
 spot:[['The drone turns, then moves. You want it to move first.',['Change the order','Add a loop','Buy a drone']],['You wrote “move” 20 times.',['Use a loop','Write it 20 more times','Delete it all']],['The program does nothing.',['Check if it has a start event','Wait 1 hour','Change the color']],['You changed 5 things. Now it is worse.',['Go back. Change 1 thing at a time','Change 5 more','Start a new game']]],
 quiz:[['An algorithm is…',['Steps in order','A robot','A number']],['A loop saves you…',['Writing the same thing again','Money','Pictures']],['To debug is to…',['Find and fix mistakes','Add insects','Start over']],['A big problem is easier when you…',['Break it into small parts','Look away','Rush']]],
 nx:['new3d',['world','Set the scene','A thing that moves and places to go.',['Open <b>Assets</b>. Tap <b>Tech</b>. Add a <b>Drone</b>.','Add 3 places it must visit.','Name each part.']],['blocks','Write the steps','One step at a time.',['Tap the drone. Open <b>Code</b>. Tap <b>Blocks</b>.','Drag a start block from <b>Events</b>.','Add blocks from <b>Motion</b>. Tap <b>Run</b>.']],['blocks','Use a loop and an if','Less code. More power.',['Open <b>Control</b>. Put a repeat block around steps that are the same.','Add one if block.','Use {n} or more commands in all.']],'js','fix'],n:[6,12,20],
 pro:['{n} or more commands.','A loop, a condition and an event.','You can explain each part.','You fixed 2 bugs and wrote down how.','You also finish one Code.org hour.'],
 vid:'think',apps:['codeorg','scratch'],test:'Read your steps to them. Can they act it out?',crit:['My program runs and does what I planned.','I use a loop, a condition and can explain them.']},

{id:'cs-karel',t:'Intro to Programming with Karel',lead:'Teach a dog to solve puzzles with code.',ic:'dog',badge:'Critical Thinker',tab:'3d',save:'world',noun:'puzzle',xc:200,
 make:'You learn with Karel in CodeHS. Then you build your own puzzle with {n} or more steps.',eg:'A robot dog puts a light on every step so nobody falls.',
 parts:{n:'6 Karel ideas',i:[
  ['terminal','Command','One word that makes Karel act','What can your dog do?',['Move','Turn left','Put a ball']],
  ['package','Function','Teach Karel a new word','What new word will you teach?',['turnRight','climbStep','makeRow']],
  ['repeat','For loop','Do it a set number of times','What do you do 5 times?',['Move','Put a ball','Climb']],
  ['git-branch','If','Do it only if it is true','What does your dog check?',['Is there a ball?','Is the way clear?','Am I facing north?']],
  ['rotate-cw','While loop','Do it until something changes','What does it do until the end?',['Walk to the wall','Take all the balls','Turn']],
  ['list-tree','Plan top-down','Write the big steps first','What are your big steps?',['Go up, go across, go down','Row 1, row 2, row 3','Find it, take it, bring it']]]},
 sk:['Draw a grid. 5 by 5.','Draw where the dog starts and ends.','Write each command in order.'],
 order:['Karel turns right',[['play','Start'],['rotate-ccw','turnLeft()'],['rotate-ccw','turnLeft() again'],['rotate-ccw','turnLeft() one more time'],['check','Now Karel faces right']]],
 spot:[['Karel can’t turn right. What do you do?',['Turn left 3 times','Move back','Ask for a cat']],['Karel hits a wall and the program stops.',['Check if the front is clear','Move faster','Take the wall away']],['The row can be 5 or 50 long.',['Use a while loop','Write move 50 times','Use an if one time']],['You use the same 4 lines in 6 places.',['Make a function','Copy it 6 times','Delete 5']]],
 quiz:[['A function is…',['A new word you teach the computer','A wall','A ball']],['A for loop repeats…',['A set number of times','Never','Forever']],['A while loop repeats…',['While something is true','2 times','Only on Monday']],['move() makes Karel…',['Go 1 step','Jump','Turn']]],
 nx:[['world','Practice in CodeHS first','Karel lives there.',['Open CodeHS from your class.','Finish the Karel lessons your level asks for.','Come back here with 1 idea for your own puzzle.']],'new3d',['world','Build your grid','This is your puzzle.',['Use <b>Floor Panel</b> to make a path.','Open <b>Assets</b>. Tap <b>Characters</b>. Add <b>Robo Dog</b>.','Add walls and a goal.']],['blocks','Code your dog','Same ideas. New place.',['Tap the dog. Open <b>Code</b>. Tap <b>Blocks</b>.','Use <b>Motion</b> to move and turn.','Use <b>Control</b> to repeat. Write {n} or more steps.']],'js','fix'],n:[6,12,20],
 pro:['Finish the Karel challenges in CodeHS.','{n} or more steps in your own puzzle.','A loop, an if and a part you use 2 times.','A friend can solve your puzzle.'],
 vid:'think',apps:['codehs','scratch'],test:'Show the puzzle. Ask them to write the steps on paper.',crit:['My dog solves the puzzle every time.','I use loops and an if, and I can explain them.']},

{id:'cs-webdev',t:'Web Dev',lead:'Design and build a web page that works on every screen.',ic:'app-window',badge:'Digital Tool Master',tab:'design',save:'design',noun:'web page',xc:200,
 make:'You build a web page with {n} or more sections.',eg:'One page that shows people the safe way home tonight.',
 parts:{n:'6 parts of a web page',i:[
  ['code','HTML','What is on the page','What must be on the page?',['A title, a map, a button','Photos','A form']],
  ['paintbrush','CSS','How it looks','What is the look?',['Dark and bright blue','Clean and white','Fun colors']],
  ['zap','JavaScript','What it does','What happens when you click?',['A menu opens','It shows more','It says thank you']],
  ['compass','Navigation','How people find things','What is in the menu?',['Home, About, Help','Map, News, Contact','Only 3 buttons']],
  ['smartphone','Responsive','It fits phones and computers','What is most important on a phone?',['The button','The map','The title']],
  ['accessibility','For everyone','Big text, clear colors, words for pictures','What helps everyone?',['Dark words on light','Text for each picture','Big buttons']]]},
 sk:['Draw the page like boxes.','Draw it again for a phone.','Circle the one button that matters.'],
 order:['Make a web page',[['heart','Know your visitor'],['pencil','Draw a wireframe'],['app-window','Build the sections'],['paintbrush','Style it'],['smartphone','Test it on a phone'],['shield-check','A teacher checks it. Then share']]],
 spot:[['On a phone the words are tiny.',['Make it responsive','Tell people to zoom','Use a longer page']],['There are 9 buttons with the same size.',['Make the main one stand out','Add one more','Hide them all']],['Red words on a green page.',['Change the colors. Many people can’t read it','Make it brighter','Add a line']],['You want to put your phone number on the page.',['Do not. Ask a teacher for a safe way','Yes, very big','Yes, at the bottom']]],
 quiz:[['HTML is for…',['What is on the page','The colors','The sound']],['CSS is for…',['How it looks','How it thinks','The internet bill']],['Responsive means…',['It fits every screen','It answers you','It is fast to make']],['Before a page goes on the open web…',['A teacher must say yes','You tell nobody','You add your address']]],
 nx:[['dweb','Start a web page','Pick the page size first.',['Open <b>Size</b>. Pick <b>Web page (desktop)</b>.','Find the web sections.','Tap <b>Hero</b>. This is the top of your page.']],['dweb','Add your sections','One job for each section.',['Add <b>Gallery</b>, <b>Contact form</b> or <b>Footer</b>.','Change the words. Make them yours.','Add {n} or more sections.']],'dcolor','dpic',['dweb','Make it click','Now it is a real page.',['Open <b>Prototype</b>.','Join a button to a page or a section.','Tap <b>Present</b>. Click everything.']],['code','Look at real code','This is what the browser reads.',['Open any web page on a computer. Click the right button. Pick View page source.','Find h1, p and img.','Write what each one does.']]],n:[3,5,7],
 pro:['{n} or more sections and 2 or more pages.','It works on a computer and a phone.','Good color contrast and text for each picture.','You write a small HTML page by hand too.'],
 vid:'web',apps:['codehs','sites'],test:'Give them one thing to find. Say nothing. Count the clicks.',crit:['Visitors find the main thing fast.','My page works on a phone and is easy to read.']},

{id:'cs-python',t:'Intro to Python with Tracy',lead:'Write real Python. Make a turtle draw your art.',ic:'turtle',badge:'Resilient Learner',tab:'3d',save:'world',noun:'code art',xc:200,
 make:'You learn with Tracy in CodeHS. Then you build code art with {n} or more shapes.',eg:'A pattern of waves that gets bigger each time.',
 parts:{n:'6 Python ideas',i:[
  ['turtle','Command','Tell the turtle what to do','What does the turtle draw first?',['A square','A star','A circle']],
  ['move','Coordinates','Two numbers that say where','Where do you start?',['In the middle (0, 0)','At the top left','At the bottom']],
  ['repeat','For loop','for i in range(4):','What will you repeat?',['4 sides','36 circles','8 leaves']],
  ['hash','Variable','A name for a value','What do you name?',['size','color','sides']],
  ['package','Function','def draw_star():','What function will you write?',['draw_star','draw_wave','draw_house']],
  ['indent-increase','Indent','Spaces show what is inside','What goes inside your loop?',['Forward and turn','Circle and move','Change the color']]]},
 sk:['Draw one shape on grid paper.','Write how far and how much to turn.','Draw what happens when you repeat it.'],
 order:['Draw a square',[['repeat','for i in range(4):'],['arrow-up','forward(100)'],['corner-up-right','left(90)'],['refresh-cw','It repeats 4 times'],['square','You see a square']]],
 spot:[['Your square is open. It has 3 sides.',['Use range(4)','Use range(3)','Use a new color']],['Python says: IndentationError.',['Fix the spaces at the start of the line','Turn off the computer','Add more code']],['A triangle needs a turn of…',['120','90','60 and a jump']],['You want to change the size in 1 place.',['Use a variable','Change 40 numbers','Draw it again']]],
 quiz:[['range(4) repeats…',['4 times','40 times','Never']],['A variable is…',['A name for a value','A turtle','A mistake']],['In Python, indents…',['Show what is inside','Are only pretty','Are wrong']],['A full circle is…',['360 degrees','100 degrees','90 degrees']]],
 nx:[['code','Practice in CodeHS first','Tracy lives there.',['Open CodeHS from your class.','Finish the Tracy lessons your level asks for.','Come back with 1 shape you like.']],'new3d',['world','Make one shape','One part of your pattern.',['Use <b>Cube</b>, <b>Sphere</b> or <b>Cylinder</b>.','Think: what would the turtle draw?','Give it a name.']],['blocks','Repeat it with code','Same idea as range().',['Open <b>Code</b>. Tap <b>Blocks</b>.','Use a repeat block from <b>Control</b>.','Move and turn a little each time. Make {n} or more shapes.']],['code','Compare the code','Two languages. One idea.',['Tap <b>JavaScript</b>. Find the loop.','Look at your Python loop.','Write 1 thing that is the same and 1 that is different.']],'fix'],n:[8,24,60],
 pro:['Finish the Tracy challenges in CodeHS.','{n} or more shapes, made with a loop.','A variable that changes the size or color.','Your own function in Python.','A picture of your Python art next to your Nexus Studio work.'],
 vid:'think',apps:['codehs','python'],test:'Show the art. Ask: what repeats? What changes?',crit:['My code uses a loop and a variable.','I can explain the same idea in Python and in Nexus Studio.']},

{id:'cs-video-ad',node:'cs-new-mpobgg8k',t:'CS/AI Brand Video Ad',lead:'Make a short ad for an app or a bot that solves a real problem.',ic:'monitor-play',badge:'Entrepreneurial Spirit',tab:'video',save:'video',noun:'video ad',xc:300,
 make:'You make a 30 to 60 second ad with {n} or more shots.',eg:'An ad for a bot that helps new students find a friend at lunch.',
 parts:{n:'6 parts of a tech ad',i:[
  ['frown','Problem','What is hard today?','What is hard for people?',['They get lost','They wait too long','They feel alone']],
  ['cpu','Solution','What your tech does','What does it do?',['It shows the way','It answers fast','It finds a match']],
  ['monitor-play','Demo','Show it. Do not only talk','What do we see on the screen?',['One tap','The bot answers','A map lights up']],
  ['shield-check','Trust','Is it safe and fair?','Why can we trust it?',['It keeps data private','A person checks','It says when it is not sure']],
  ['quote','Tagline','A few words to remember','What is your tagline?',['Never lost again','Ask. Know. Go.','Small bot, big help']],
  ['megaphone','Call to action','What people do next','What should they do?',['Try it','Scan the code','Tell a friend']]]},
 sk:['Draw the problem.','Draw your app or bot.','Draw the happy person at the end.'],
 order:['A 30-second ad',[['zap','Hook'],['frown','Problem'],['cpu','Solution'],['monitor-play','Demo'],['megaphone','Call to action']]],
 spot:[['Your ad says: “Our AI is never wrong.”',['Take it out. It is not true','Say it louder','Add stars']],['We see your logo for 10 seconds.',['Show the problem first','Make it 20 seconds','Add a second logo']],['The ad explains the code for 25 seconds.',['Show what it does for people','Add more code','Speak fast']],['You film a friend’s phone. Their messages are on it.',['Hide private things','Leave it','Zoom in']]],
 quiz:[['A good ad starts with…',['The problem or a hook','The credits','The price of code']],['A demo…',['Shows how it works','Is a long text','Is the music']],['In an ad you must…',['Tell the truth','Say you are the best','Hide the problem']],['A tagline is…',['Short and easy to remember','A long story','The file name']]],
 nx:['shots',['world','Build your demo','A bot or an app screen we can see.',['Tap <b>3D &amp; Games</b>. Build a small scene. Or tap <b>Design</b>. Pick <b>Phone screen</b>.','Show the one thing it does.','Record it.']],'vimp','vcut','vtext','vaudio'],n:[4,6,10],
 pro:['30 to 60 seconds. {n} or more shots.','A working demo, not only words.','One line about safe and fair tech.','Captions, clean sound and a tagline.'],
 vid:'edit',apps:['capcut','resolve','canva'],test:'Show it once. Ask: what does it do? Would you try it?',crit:['My ad shows a real problem and how my tech helps.','Everything I say is true, and my demo is clear.']},

/* ---------- new AI courses: the AI skill is learned inside something fun to build. sig = signature badges (Levels 1 to 3). ---------- */
{id:'cs-hand-magic',t:'Hand Magic',lead:'Cast spells with your hands. Train an AI to know your signs.',ic:'wand-sparkles',badge:'Innovative Creator',tab:'3d',save:'world',noun:'magic room',xc:200,
 sig:[['Gesture Wizard','I trained an AI to tell my hand signs apart, and each sign starts its own spell.'],['Data Trainer','I made my AI better by giving it more kinds of examples, and I can show before and after.']],
 make:'You build a magic room with {n} or more hand spells.',eg:'A dark cave. Three hand signs turn on the light, the stars and a friendly robot.',
 parts:{n:'6 words of computer vision',i:[
  ['grid-3x3','Pixel','A tiny square of color. To a computer it is a number','What will the camera see?',['My open hand','My fist','Two fingers up']],
  ['image','Sample','One example picture you give the AI','How will you make your samples different?',['Near and far','Left and right','Bright and dark']],
  ['tag','Class','The name for one group of samples','What are your spell names?',['Light','Storm','Friend']],
  ['graduation-cap','Training','The AI looks for patterns in your samples','Who will help you make samples?',['Only me','Me and a friend','My whole table']],
  ['gauge','Confidence','How sure the AI is, in percent','How sure must it be before you cast?',['More than 70%','More than 80%','More than 90%']],
  ['hand','Rest sign','A class for “no spell now”','What is your rest sign?',['Empty table','Hand down','Flat hand']]]},
 sk:['Draw your hand signs. Make them look very different.','Write the spell next to each sign.','Draw the room where the magic happens.'],
 order:['From hand to magic',[['camera','Take samples of each sign'],['tag','Name each class'],['graduation-cap','Train the model'],['gauge','Test it. Read the percent'],['zap','Cast the spell in your world']]],
 spot:[['The AI mixes up your fist and your open hand in the dark.',['Add samples in the dark for both signs','Shout the spell','Use only one sample']],['It works for you, but not for your friend.',['Add samples of your friend’s hand','Tell your friend to stop','Make the room bigger']],['With no hand there, it still says “Storm”.',['Add a rest class with no hand','Delete the storm spell','Turn off the light']],['Your face is in every picture.',['Move the camera so it sees only your hand','Keep it. It looks good','Send the pictures to everyone']]],
 quiz:[['To a computer, a picture is…',['Many numbers','A memory','A feeling']],['The AI learns your signs from…',['Many samples','The spell names','The room']],['92% confidence means…',['It is very sure, but it can be wrong','It is always right','It is broken']],['Your friend’s hand does not work. You need…',['More kinds of samples','A faster computer','Fewer samples']]],
 nx:[['','Teach the AI your signs','Your camera looks at your hand. Keep your face out.',['Open <b>Teachable Machine</b>. Pick <b>Image Project</b>, then <b>Standard image model</b>.','Make one class for each sign, and one rest class. Hold <b>Webcam</b> to take 50 or more samples each.','Tap <b>Train Model</b>. Show each sign. Read the percent.'],['Open Teachable Machine','https://teachablemachine.withgoogle.com/train']],['world','Build your magic room','Every spell needs something to change.',['Open <b>Assets</b>. Add a <b>Lantern</b>, a <b>Crystal Cluster</b> and a <b>Robot Buddy</b>.','Open <b>World</b>. Make it dark, so magic shows.','Build {n} or more things that a spell can change.']],['vibe','Write your spells','Your AI reads the sign. Your friend presses the key. The room does the magic.',['Open <b>Code</b>. Tap <b>Vibe</b>. Write this spell, or your own.','Make one key for each sign: 1, 2, 3…','Tap <b>Run</b>. Try every key.'],0,`when key 1 is pressed
  say "Light!" for 2s
  Lantern glows 3
  play sound powerup

when key 2 is pressed
  start dance on Robot Buddy`],['world','Cast together','One person is the wizard. One person is the spell reader.',['Put Teachable Machine and your room side by side.','The wizard shows a sign. The reader says the name and presses the key.','Cast only when the AI is more sure than your number.']],['notes','Make your AI better','Good trainers test, then add what is missing.',['Ask a friend to try each sign 5 times. Count the right ones.','Add samples for the sign that fails. Train again.','Test again. Write both scores in <b>Notes</b>.']]],n:[2,3,5],
 pro:['{n} or more hand spells and a rest sign, trained by you.','A score before and after you added samples.','It works for 2 or more different people.','Your room shows each spell in its own way.'],
 vid:'vision',apps:['teachable','scratch'],test:'Let a friend be the wizard. Count how many spells work out of 10.',crit:['My AI tells my hand signs apart, and each sign starts a spell.','I can show how more kinds of samples made it better.'],
 credit:'Video by Code.org (CC BY-NC-SA 4.0). Teachable Machine is made by Google.',
 notes:[['Tools and ages','Teachable Machine runs in the browser and we saw no account step. Its help page says samples stay on the device unless the student saves to Google Drive. Ask students to keep faces out, and not to upload or publish a model. Check your school’s rule on cameras.'],['No camera? No problem','A friend plays the AI. Give the friend 10 drawn example cards for each sign. The friend may use only those cards to guess. Then add new cards and test again. The build in Nexus Studio stays the same.'],['Idea spark','A hand-gesture computer demo by Declann Drostan Tan on Instagram: <a href="https://www.instagram.com/p/DftDigQox0F/" target="_blank" rel="noopener">see the post</a>. For hosts only. Students do not need it.']]},

{id:'cs-fool-the-robot',t:'Fool the Robot',lead:'Can you trick an AI? Find what it gets wrong. Then fix it.',ic:'theater',badge:'Critical Thinker',tab:'3d',save:'world',noun:'trick gallery',xc:200,
 sig:[['Robot Fooler','I found pictures that trick an AI, and I can explain why each one works.'],['Bias Detective','I found who or what was missing from the data, and I fixed it with better examples.']],
 make:'You build a trick gallery with {n} or more things that fool an AI.',eg:'A gallery where a red shoe is “an apple”. Each sign tells you why.',
 parts:{n:'6 clues for an AI detective',i:[
  ['database','Training data','The examples the AI learned from','What two things will your AI learn?',['Cups and shoes','Pens and spoons','Leaves and paper']],
  ['eye-off','Blind spot','Something the AI never saw','What will you leave out first?',['Anything red','Small ones','Things upside down']],
  ['link','Shortcut','A wrong clue the AI uses','What wrong clue could it use?',['The background','The color','The light']],
  ['scale','Bias','It works for some, and not for others','What will it be bad at?',['Dark things','Old things','Big things']],
  ['target','Edge case','A strange example, right on the line','What strange thing will you try?',['A cup with a face','A shoe made of paper','Half a spoon']],
  ['wrench','Fix','New examples that fill the gap','What will you add to fix it?',['More colors','More angles','New backgrounds']]]},
 sk:['Draw the two things your AI will learn.','Draw 3 tricks that could fool it.','Draw your gallery. Where does each trick stand?'],
 order:['Find it. Fix it',[['graduation-cap','Train the AI on two things'],['theater','Try to trick it'],['search','Ask why it was wrong'],['layers','Add the missing examples'],['repeat','Test the same trick again']]],
 spot:[['All your cup photos are on a blue table. A shoe on the blue table is now “a cup”.',['It learned the table. Change the background','It learned cups very well','Paint the shoe']],['An X-ray AI learned only from men.',['It may miss things in women. Add their X-rays','It is fine for everyone','Use fewer X-rays']],['Your AI is right 10 times out of 10, on photos it already knows.',['Test it with new photos','Stop. It is perfect','Delete the photos']],['Your trick works. The AI is wrong.',['Write down why. Then fix the data','Laugh and close it','Say AI is useless']]],
 quiz:[['Bias in AI often starts in…',['The training data','The screen','The battery']],['A good test uses…',['New examples','The same training photos','No photos']],['Two good questions: is there enough data, and…',['Does it show everyone fairly?','Is it my favorite color?','Is it short?']],['You find a blind spot. You…',['Add examples that were missing','Hide it','Make the AI louder']]],
 nx:[['','Train a robot eye','Use things, not people.',['Open <b>Teachable Machine</b>. Pick <b>Image Project</b>, then <b>Standard image model</b>.','Make 2 classes, like Cup and Shoe. Take 30 samples each. Use one color and one background.','Tap <b>Train Model</b>. Test it. It should work.'],['Open Teachable Machine','https://teachablemachine.withgoogle.com/train']],['sheets','Hunt for tricks','Write down each try.',['Tap <b>Design</b>. Tap <b>Sheets</b>. Make 4 columns: trick, what it is, what the AI said, how sure.','Try new colors, angles, light and backgrounds.','Find {n} or more that fool it.']],['world','Build your gallery','Each trick gets its own stand.',['Tap <b>3D &amp; Games</b>. Use <b>Pillar</b> and <b>Spot Light</b> from <b>Assets</b>.','Build or add one object for each trick.','Add a <b>Sign Board</b>. Write what the AI said.']],['vibe','Let visitors guess first','A good gallery asks before it tells.',['Open <b>Code</b>. Tap <b>Vibe</b>. Add a <b>Robot Buddy</b> as your guide.','Add 2 <b>Button Pads</b>, one for each guess. Name them in <b>Inspector</b>.','Do this for each trick.'],0,`when Robot Buddy is clicked
  Robot Buddy says "What did the AI see here?" for 3s

when Shoe Button is clicked
  Robot Buddy says "No! It said apple. Why?" for 3s
  play sound hit

when Apple Button is clicked
  Robot Buddy says "Yes! It only saw red apples." for 3s
  play sound win`],['notes','Fix the robot','Now be the teacher.',['Add samples that show what was missing. Train again.','Try the same tricks. How many still work?','Write before and after on your last sign.']]],n:[3,5,8],
 pro:['{n} or more tricks, each with what the AI said and how sure it was.','Each trick names the blind spot or the wrong clue.','A fix: new samples, and a score before and after.','Visitors must guess before they see the answer.'],
 vid:'fairdata',apps:['teachable','sheets'],test:'Let a friend walk through. Can they say why each trick works?',crit:['My tricks really fool the AI, and I explain why.','I fixed a blind spot with better data, and I can show it.'],
 credit:'Video by Code.org (CC BY-NC-SA 4.0). Teachable Machine is made by Google.',
 notes:[['Tools and ages','Same tool as Hand Magic: Teachable Machine, in the browser, with no account step that we saw. Students use objects only. No photos of people.'],['No camera? No problem','One student is the AI. They learn “fleb” and “not fleb” from 6 drawn cards that share a hidden wrong clue, like the same border. The class draws new cards to trick them.'],['Good to talk about','Who could be hurt when a real AI has a blind spot? The video uses the X-ray example.']]},

{id:'cs-snack-match',t:'Snack Matchmaker',lead:'Build a robot that guesses your next favorite snack.',ic:'heart-handshake',badge:'Critical Thinker',tab:'3d',save:'world',noun:'snack matchmaker',xc:200,
 sig:[['Taste Matcher','I built a matchmaker that learns what a person likes, and its guess gets better when I change the weights.']],
 make:'You build a snack shop robot that picks from {n} or more snacks.',eg:'A space café. The robot knows you trust Mina’s taste more than Leo’s.',
 parts:{n:'6 parts of a matchmaker',i:[
  ['door-open','Input','What goes in','What does your robot ask?',['How sweet?','How crunchy?','How spicy?']],
  ['star','Rating','A number that says how much you like it','Who will give ratings?',['3 friends','My family','My table']],
  ['sliders-horizontal','Weight','How much one answer counts','Whose taste is most like yours?',['My best friend','My cousin','Nobody yet']],
  ['cpu','Neuron','It adds up the inputs and gives one answer','What does it add up?',['Ratings times weights','Votes','Points']],
  ['target','Output','The answer that comes out','What does your robot say?',['“Try this one!”','“You will love it”','“Not for you”']],
  ['refresh-cw','Update','Change the weights after each answer','When will you change the weights?',['After each snack','After 3 snacks','When it is wrong']]]},
 sk:['Draw 3 friends. Draw a line from each one to your robot.','Make the line thick for the friend with your taste.','Draw your snack shop.'],
 order:['How it learns your taste',[['star','Friends rate the snacks'],['sliders-horizontal','Give each friend the same weight'],['target','The robot makes a guess'],['smile','You say how good it was'],['refresh-cw','Change the weights. Try again']]],
 spot:[['You love a snack. Mina gave it 5. Leo gave it 1.',['Give Mina more weight','Give Leo more weight','Delete Mina']],['The robot picks peanut cookies. Your friend is allergic to nuts.',['Do not serve them. A person always checks','The robot knows best','Serve a small one']],['It always picks the same snack.',['Try new snacks and add new ratings','That is perfect','Turn it off']],['Only your 2 best friends gave ratings.',['Ask people with different tastes too','2 is enough for the whole school','Make up the rest']]],
 quiz:[['A weight tells the neuron…',['How much an input counts','How heavy the snack is','How old you are']],['At the start, the weights can be…',['The same','Secret','Gone']],['You loved it, and Casey rated it high. So Casey’s weight goes…',['Up','Down','Away']],['A real neural network has…',['Many neurons in layers','One button','A tiny person inside']]],
 nx:[['sheets','Collect the ratings','This is your data.',['Tap <b>Design</b>. Tap <b>Sheets</b>. Put snacks in column A, from row 2. Use {n} or more.','Write 3 friends in B1, C1 and D1. Write “Score” in E1.','Each friend rates each snack from 1 to 5.']],['sheets','Build your neuron','One formula does the thinking.',['In H1, H2 and H3, write a weight for each friend. Start with 1, 1 and 1.','In E2, write the formula below. Write it again in each row, with the new row number.','The biggest score is your robot’s guess.'],0,'=B2*H1+C2*H2+D2*H3'],['sheets','Teach it your taste','Learning means changing the weights.',['Pick a snack you know well. Who rated it like you? Add 1 to that friend’s weight.','Who rated it very differently? Take away 0.5.','Do this 3 times. Write the new guess each time.']],['world','Open your snack shop','Now give your matchmaker a face.',['Tap <b>3D &amp; Games</b>. Add a <b>Counter</b>, a <b>Robot Buddy</b> and a <b>Big Screen</b>.','Build your top 3 snacks from shapes.','Add a <b>Sign Board</b> with your 3 weights.']],['vibe','Let the robot choose','Each button adds its weight. The robot picks.',['Add a <b>Button Pad</b> for each clue. Name them in <b>Inspector</b>, like Sweet Button.','Open <b>Code</b>. Tap <b>Vibe</b>. Write this. Use your own clues, weights and snacks.','Tap <b>Run</b>. Press some buttons. Then click the robot.'],0,`when game starts
  set taste to 0

when Sweet Button is clicked
  change taste by 1
  say "You like it sweet." for 2s

when Mina Button is clicked
  change taste by 3
  say "You trust Mina. She loves mango." for 2s

when Robot Buddy is clicked
  if taste is at least 3
    Robot Buddy says "Try mango sticky rice!" for 3s
  else
    Robot Buddy says "Try salty seaweed!" for 3s
  set taste to 0`]],n:[4,6,10],
 pro:['{n} or more snacks, rated by 3 or more people.','A working formula with weights you changed 3 times.','Each guess is written down, so we see it get better.','The robot warns people: ask a person about allergies.'],
 vid:'weights',apps:['sheets','python'],test:'Let a friend answer. Was the guess good? Change one weight and try again.',crit:['My matchmaker uses ratings and weights to make a guess.','I can show how changing the weights made the guess better.'],
 credit:'Video by Code.org (CC BY-NC-SA 4.0).',
 notes:[['Tools and ages','Only Nexus Studio. No AI account and no camera.'],['Keep it kind','Talk about taste, never about weight, calories or “good” and “bad” food. Check allergies before anyone brings real snacks. Music, games or books work just as well.'],['Check the math','With ratings 5, 4 and 1 and weights 1, 1 and 1, the score is 10. With weights 2, 1 and 0.5, it is 14.5.']]},

{id:'cs-talk-dragon',t:'Talk to a Dragon',lead:'Make a dragon that talks. It picks each word like a chatbot does.',ic:'flame',badge:'Innovative Creator',tab:'3d',save:'world',noun:'talking dragon',xc:200,
 sig:[['Dragon Talker','I built a character that picks its words by chance, and its words still fit who it is.'],['Word Predictor','I made a next-word table from real sentences, and I can show why the next word is a guess.']],
 make:'You build a talking dragon that knows {n} or more sentence starts.',eg:'A shy dragon. It starts “I am afraid of…” and ends it in a new way each time.',
 parts:{n:'6 secrets of a chatbot',i:[
  ['book-open','Training text','The words it learned from','What does your dragon read?',['Cookbooks','Pirate stories','Weather news']],
  ['puzzle','Token','A word, or a part of a word','What words does it say a lot?',['Fire','Treasure','Nap']],
  ['dices','Probability','How likely each next word is','What word comes most of the time?',['Gold','Soup','Friends']],
  ['message-circle','Context','The words that came before','What is the talk about?',['Food','Flying','Homework']],
  ['user-check','Human feedback','People mark good and bad answers','What may your dragon never say?',['Mean words','Secrets','Lies about safety']],
  ['circle-help','Not sure','It can sound right and be wrong','What does it say when it does not know?',['“I am not sure”','“Ask a human”','“Let me think”']]]},
 sk:['Draw your dragon. Show its mood.','Write 3 starts, like “I love to eat…”','Write 3 ends for each start. Circle the most likely one.'],
 order:['How a chatbot talks',[['message-circle','Read the words so far'],['list','List the words that could come next'],['dices','Give each one a chance'],['hand','Pick one'],['repeat','Do it again for the next word']]],
 spot:[['Your dragon says “The moon is made of cheese”.',['It sounds right, but it is wrong. Check facts','It is true. It said so','Ask it again until you like it']],['It always says the same end.',['Give other words a chance too','It is perfect','Delete the dragon']],['It learned only from pirate stories. Someone asks about math.',['It will talk like a pirate. It needs other text','It is a math expert','It will stop working']],['A little kid asks the dragon a scary question.',['It answers kindly, and says: ask an adult','It tells a scary story','It laughs']]],
 quiz:[['A chatbot picks the next word by…',['Chance, from likely words','Asking a person','Magic']],['More context helps because…',['It knows what the talk is about','It runs faster','It uses less power']],['A token is…',['A word or part of a word','A gold coin','A password']],['A chatbot sounds very sure. That means…',['It can still be wrong','It is right','A person wrote it']]],
 nx:[['notes','Write your dragon’s book','This is your training text.',['Open <b>Notes</b>. Write 12 short sentences your dragon would say.','Use the same start many times, like “I love…”.','Keep it kind. No real names.']],['sheets','Count the next words','Now you think like a chatbot.',['Tap <b>Design</b>. Tap <b>Sheets</b>. Write one start, like “I love”, in A1.','List every word that comes next. Count each one.','Give the numbers on a dice to your words. More counts, more numbers.']],['world','Build your dragon','A dragon can start as a robo dog.',['Tap <b>3D &amp; Games</b>. Add a <b>Robo Dog</b>. Add wings and a tail from shapes.','Pick all the parts. Tap <b>Group</b> (or look in <b>More tools</b>). Name it <b>Dragon</b> in <b>Inspector</b>.','Build its cave. Add a <b>Treasure Chest</b> and a <b>Cloud</b>.']],['vibe','Teach it to talk','It rolls a dice for each answer.',['Open <b>Code</b>. Tap <b>Vibe</b>. Write this. Then use your own words and numbers.','Add {n} or more starts.','Tap <b>Run</b>. Click the dragon 10 times. Which end comes most?'],0,`when Dragon is clicked
  set roll to random 1 to 6
  if roll is at most 3
    Dragon says "I love gold!" for 2s
  else if roll is at most 5
    Dragon says "I love soup!" for 2s
  else
    Dragon says "I love homework!" for 2s`],['vibe','Give it context','Now it listens first.',['Click a thing in the cave first. That sets the topic.','Put this in place of your first rule. Add a word list for each topic.','Keep one honest answer: “I am not sure. Ask a human.”'],0,`when game starts
  set topic to 0

when Treasure Chest is clicked
  set topic to 1

when Cloud is clicked
  set topic to 2

when Dragon is clicked
  if topic is 1
    Dragon says "I love shiny gold." for 2s
  else if topic is 2
    Dragon says "I love to fly in the rain." for 2s
  else
    Dragon says "I am not sure. Ask a human." for 3s`]],n:[2,4,6],
 pro:['{n} or more sentence starts, each with 3 or more ends by chance.','A table that shows how you counted the chances.','It changes its words for each topic.','It says “I am not sure” when it should.'],
 vid:'chatbots',apps:['scratch','python'],test:'Let a friend talk to it 10 times. What does it say most? Does it match your table?',crit:['My dragon picks its words by chance, from a table I made.','I can explain why a chatbot can sound right and be wrong.'],
 credit:'Video by Code.org (CC BY-NC-SA 4.0).',
 notes:[['Tools and ages','Only Nexus Studio. Students do not need a chatbot account. That makes it safe for every age.'],['If you want to show a real chatbot','Do it on your own screen. Ask the same question twice. Compare the answers with the dragon.'],['Different from AI Prompt Engineering','That course teaches how to ask. This one shows how the answer is made.']]},

{id:'cs-sentence-arcade',t:'One-Sentence Arcade',lead:'Write one sentence. Turn it into a game you can play.',ic:'joystick',badge:'Innovative Creator',tab:'3d',save:'world',noun:'one-sentence game',xc:200,
 sig:[['Idea Coder','I turned a plain sentence into a game that works, and I can explain every rule in it.']],
 make:'You build a mini game with {n} or more rules, each written as a sentence.',eg:'“A sleepy robot must catch 5 stars before the alarm rings.”',
 parts:{n:'6 steps from words to game',i:[
  ['quote','One sentence','Who, what to do, and what is hard','Who is your hero?',['A sleepy robot','A lost astronaut','A hungry alien']],
  ['target','Goal','How you win','How do you win?',['Get 5 stars','Reach the flag','Stay alive for 30 seconds']],
  ['triangle-alert','Problem','What makes it hard','What stops the hero?',['Lasers','The clock','A hole in the floor']],
  ['list-tree','Plan','The sentence, cut into small rules','What is your first rule?',['When you touch a star, get 1 point','When time ends, you lose','When you get 5, you win']],
  ['list-checks','Accept or change','You decide if a line stays','What will you change first?',['The speed','The words','The score']],
  ['bug','Test','Play it and find what breaks','Who will break your game?',['My friend','My brother','My teacher']]]},
 sk:['Write your game in one sentence.','Draw the first second of the game.','Draw how you win. Draw how you lose.'],
 order:['Words become a game',[['quote','Write one sentence'],['list-tree','Cut it into small rules'],['code','Write each rule as code'],['play','Run it'],['pencil','Change one line. Run it again']]],
 spot:[['Your sentence is “Make a fun game”.',['Say who, what to do, and what is hard','Add “very, very fun”','Write it in capitals']],['An AI helper writes 40 lines. You do not understand 10 of them.',['Ask what they do, or take them out','Keep them. It looks smart','Add 40 more']],['You change 5 things. Now it is broken.',['Go back. Change one thing at a time','Change 5 more','Start a new project']],['The game works, but nobody can win.',['Play it yourself and make it fair','Say they are bad players','Hide the goal']]],
 quiz:[['A good game sentence says…',['Who, the goal, and the problem','Only the name','How long you worked']],['The tool gives you a suggestion. You…',['Read it. Then keep it or change it','Always keep it','Never read it']],['A plan is…',['Small steps before the code','The end of the game','A picture']],['It broke after a change. First…',['Look at the last thing you changed','Delete everything','Blame the computer']]],
 nx:[['notes','Write the sentence','One sentence. Three parts.',['Open <b>Notes</b>. Write: [who] must [do what] before [what goes wrong].','Read it to a friend. Can they draw your game?','Cut it into {n} or more small rules. Start each with “When”.']],['world','Build the place','Add only what your sentence needs.',['Tap <b>3D &amp; Games</b>. Add a <b>Player Start</b> and a floor.','Add what the player touches, like <b>Energy Coin</b> and <b>Goal Flag</b>.','Add one problem, like a <b>Laser Hazard</b>.']],['vibe','Turn rules into code','In Vibe, a rule looks like a sentence.',['Open <b>Code</b>. Tap <b>Vibe</b>. Write your first rule only. Tap <b>Run</b>.','Does it work? Add the next rule.','Stop when your whole sentence is true.'],0,`when game starts
  set score to 0
  say "Catch the coin. Then find the flag!" for 3s

when player touches Energy Coin
  hide Energy Coin
  add 1 to score
  play sound coin

when player touches Goal Flag
  if score is at least 1
    win "You made it!"
  else
    say "Get the coin first!" for 2s`],['code','Look under your words','Your sentences became real code.',['Tap <b>JavaScript</b>. Find the line that adds the score.','Tap <b>Vibe</b>. Change one number.','Look again. What changed?']],['vibe','Remix it','One new word can make a new game.',['Change one part of your sentence: the hero, the goal or the problem.','Change only the rules that need it.','Play both. Which one is more fun?']],'arcade'],n:[4,7,12],
 pro:['{n} or more rules. Each one came from your sentence.','You can explain every line.','A remix: one part of the sentence changed.','You can win it, and you can lose it.'],
 vid:'anyonecodes',apps:['scratch','makecode'],test:'Show only your sentence. Then let them play. Is it the same game?',crit:['My game does what my sentence says, from start to end.','I can explain every rule, and what I changed after testing.'],
 credit:'Video: Thomas Dohmke at TED, 2024 (CC BY-NC-ND).',
 notes:[['Tools and ages','Only Nexus Studio. Vibe turns plain sentences into code with fixed rules. It needs no AI account. Nexus Studio also has AI buttons in that tab. This course does not need them.'],['Extra, if your school allows it','A student who may use an AI helper can paste the sentence and ask for a plan, not code. Gemini and ChatGPT start at 13. Claude is for adults.'],['Video note','We skip 1:20 to 4:15 because of mild swearing. Our stops jump over it. If you play the whole talk in class, skip it too.'],['Idea spark','“One sentence into an app” by The AI Automation Society on Instagram: <a href="https://www.instagram.com/p/DgKt2prFSyQ/" target="_blank" rel="noopener">see the post</a>. For hosts only.']]},

{id:'cs-boss-brain',t:'Boss Brain',lead:'Build a game boss that thinks. Then try to beat it.',ic:'swords',badge:'Resilient Learner',tab:'3d',save:'world',noun:'game boss',xc:200,
 sig:[['Boss Maker','I built a boss that scores its choices and picks the best one, and players can learn how to beat it.'],['Strategy Coder','I can draw the choices my boss has, give each one a number, and prove why it picks one.']],
 make:'You build a game boss with {n} or more choices.',eg:'A tired alien king. It attacks when it is strong, and naps when it is weak.',
 parts:{n:'6 parts of a boss brain',i:[
  ['eye','Sense','What the boss knows','What can your boss see?',['How near you are','How much energy it has','The time']],
  ['git-branch','Choices','All the things it could do','What can it do?',['Attack','Rest','Run away']],
  ['hash','Score','A number for each choice','What makes “attack” a high number?',['A lot of energy','You are close','You are slow']],
  ['trophy','Best move','It picks the highest number','What does it do most of the time?',['Attack','Hide','Trick you']],
  ['repeat','What if','It thinks: what will you do next?','What does it think you will do?',['Run','Jump','Hit it from behind']],
  ['scale','Fair','Players can learn to beat it','How can players win?',['Hit it when it naps','Hide behind a wall','Make it tired']]]},
 sk:['Draw your boss. Draw its weak spot.','Draw 3 choices as branches of a tree.','Write a number on each branch. Circle the biggest.'],
 order:['One boss thought',[['eye','Look at the game now'],['git-branch','List the choices'],['hash','Give each choice a number'],['trophy','Pick the biggest number'],['repeat','Look again']]],
 spot:[['Your boss never misses. Nobody can win.',['Add a rest time, so players get a chance','Make it faster','Hide the player']],['It always attacks. Players are bored.',['Give it more choices and a reason to change','Make it bigger','Add a longer name']],['Attack has 4 points. Rest has 7 points.',['The boss rests','The boss attacks','The boss does both']],['There are too many possible moves to check.',['Try some “what if” games and guess the best','Check them all, forever','Give up']]],
 quiz:[['A game AI gives each move…',['A number','A color','A song']],['Why are games good for training AI?',['You can see who wins','They are quiet','They are short']],['A good boss is…',['Hard, but fair','Not possible to beat','Always asleep']],['An AI that learns to play starts with…',['Random tries','A perfect plan','A human inside']]],
 nx:[['sheets','Plan the brain','Numbers first. Lasers later.',['Tap <b>Design</b>. Tap <b>Sheets</b>. Put {n} or more choices in row 1.','Put energy 5, 4, 3, 2, 1 and 0 in column A.','Write a score for each choice. Color the biggest in each row.']],['world','Build the arena','A boss needs a stage.',['Tap <b>3D &amp; Games</b>. Add a <b>Player Start</b>, a floor and 2 walls to hide behind.','Add an <b>Alien</b>, or build your own boss from shapes.','Add a <b>Button Pad</b>. That is how players hit the boss.']],['anim','Make it follow you','This is how it moves.',['Tap your boss. Open <b>Animate</b>. Find <b>Game behaviours</b>.','Tap <b>Follow player</b>. Change <b>Notices within</b> and <b>Speed</b>.','Tap <b>Run</b>. Can you run away?']],['vibe','Give it a brain','It scores its choices. It picks the biggest.',['Open <b>Code</b>. Tap <b>Vibe</b>. Write this. Use the name of your boss.','Change the numbers, so they match your table.','Add your other choices.'],0,`when game starts
  set energy to 5

every 3 seconds
  set attack to energy
  set rest to 4 - energy
  if attack is more than rest
    Alien says "Zap!" for 1s
    Alien glows 3
    change energy by -2
  else
    Alien says "I need a nap." for 2s
    Alien glows 0
    change energy by 1`],['vibe','Let players win','Find the weak moment.',['Put this under your boss rule. Players can hit only when the boss is tired.','Count the hits. Three hits win the game.','Play it 5 times. Change one number. Play again.'],0,`when Button Pad is clicked
  if energy is at most 2
    add 1 to score
    play sound hit
  else
    say "Too strong! Wait for the nap." for 2s
  if score is at least 3
    win "You beat the boss!"`]],n:[2,3,5],
 pro:['{n} or more choices, each with a score that changes.','A table or a tree that matches what the boss does.','Players can learn the pattern and win.','You tested with 3 people and changed the numbers.'],
 vid:'gametree',apps:['godot','unity'],test:'Let 2 friends fight it. Can they say how it thinks?',crit:['My boss scores its choices and picks the best one.','My boss is fair. Players can learn how to beat it.'],
 credit:'Video: Crash Course AI, hosted by Jabril Ashe, with PBS Digital Studios.',
 notes:[['Tools and ages','Only Nexus Studio. No AI account.'],['Say it in class','Most game bosses follow rules that a person wrote. They do not learn. The AI in the video, like MarI/O, learns by trying. Ask students which one they built.'],['Next step','Students who finish fast can add “what if”: the boss remembers where the player went last time.']]},

{id:'cs-robot-treats',t:'Treats for Robots',lead:'Train a robot with treats. Watch it cheat. Then fix your rules.',ic:'gift',badge:'Critical Thinker',tab:'3d',save:'world',noun:'robot training park',xc:200,
 sig:[['Robot Coach','I trained a robot with treats, and my reward rules lead it to the real goal.'],['Loophole Finder','I found how a robot could cheat my rules, and I closed the loophole.']],
 make:'You build a robot training park with {n} or more treat rules.',eg:'A robo dog gets a treat for each step. So it runs in circles. Oops!',
 parts:{n:'6 words for robot trainers',i:[
  ['flag','Goal','What you really want','What should your robot do?',['Clean the park','Cross the bridge','Water the plants']],
  ['gift','Reward','Points for doing something','What gives a treat?',['One step to the flag','One piece of trash','One happy visitor']],
  ['dices','Try','At first it does random things','What silly thing will it try first?',['Spin','Fall over','Walk into a wall']],
  ['triangle-alert','Loophole','A way to get points without the goal','How could it cheat?',['Run in circles','Drop trash and pick it up','Stand on the button']],
  ['octagon-x','Penalty','Points you lose','What takes a treat away?',['Hitting a plant','Going back','Too much time']],
  ['user-check','Coach check','A person watches what it really does','Who watches the robot?',['Me','The park guard','The visitors']]]},
 sk:['Draw the goal. Draw the robot far away from it.','Write your first treat rule.','Draw how the robot could cheat.'],
 order:['Train a robot',[['flag','Say the goal'],['gift','Make a reward rule'],['dices','Let it try random things'],['eye','Watch what it really does'],['wrench','Fix the rule']]],
 spot:[['You give a point for each piece of trash. The robot throws trash down and picks it up again.',['Give points for a clean park','Give more points','Add more trash']],['You say “move fast”. The robot does silly flips.',['Say how it may move','It is wrong to want speed','Turn up the music']],['You want a robot that helps old people cross the road. What do you reward?',['Each person safe on the other side','Each step','Each car horn']],['It got 100 points, and it never reached the flag.',['Your rule is wrong, not the robot','The robot is bad','100 points is good']]],
 quiz:[['An AI does…',['What you reward, not what you wish','What you think','Nothing new']],['At the start, a learning robot…',['Tries random things','Knows the best way','Asks for help']],['A loophole is…',['Points without the real goal','A hole in the floor','A robot arm']],['You find a loophole. You…',['Change the reward rule','Shout at the robot','Hide the score']]],
 nx:[['notes','Play it with people first','A friend is the robot. You may say only “treat”.',['Think of a secret goal, like “touch the door”. Do not say it.','Your friend moves. Say “treat” when they get closer.','How long did it take? What wrong thing did they learn?']],['world','Build the park','The robot needs a start and a goal.',['Tap <b>3D &amp; Games</b>. Add a <b>Robo Dog</b> and a <b>Goal Flag</b>.','Add 2 things in the way, like a <b>Rock</b> and a <b>Pond</b>.','Add a <b>Big Screen</b> and name your park.']],['vibe','Write a bad rule','Yes, bad! Now we see it cheat.',['Open <b>Code</b>. Tap <b>Vibe</b>. Write this. Tap <b>Run</b>.','Click the dog 10 times. It gets a treat for each step.','Does it reach the flag? Look at the score.'],0,`when game starts
  set score to 0

when Robo Dog is clicked
  set turn to random 1 to 4
  Robo Dog turns y turn * 90
  Robo Dog moves forward 1
  add 1 to score
  say "Treats: {score}" for 1s`],['vibe','Write a better rule','Now reward the real goal.',['Take out “add 1 to score” from the step rule.','Give treats only at the flag. Take one away at the pond.','Add more rules until you have {n}. Test each one.'],0,`when Robo Dog touches Goal Flag
  add 10 to score
  play sound win
  say "Good dog! Treats: {score}" for 2s

when Robo Dog touches Pond
  add -3 to score
  play sound hit`],['notes','Hunt the loophole','Think like a lazy robot.',['Give your rules to a friend. Ask: how can I get points and not do the job?','Write the loophole. Change one rule to close it.','Put both rules on signs in your park: before and after.']]],n:[2,4,6],
 pro:['{n} or more treat rules, with at least 1 penalty.','A loophole you found, and the rule that closed it.','A sign for each change: before and after.','One real example: what should a robot in your school be rewarded for?'],
 vid:'weirdai',apps:['scratch','python'],test:'Ask a friend to cheat your rules. Could they?',crit:['My treat rules lead the robot to the real goal.','I found a loophole, and I can explain how I closed it.'],
 credit:'Video: Janelle Shane at TED, 2019 (CC BY-NC-ND).',
 notes:[['Tools and ages','Only Nexus Studio. No AI account.'],['Be exact','The robo dog in the build does not learn by itself. It makes random moves, and the student changes the reward rules. That is the coach’s job in real training too.'],['Video note','We use 0:05 to 4:36 and 9:25 to the end. We skip the middle: it has rude paint names and a fatal car crash. If you play the whole talk, skip 5:19 to 9:25.']]},

{id:'cs-dream-museum',t:'The Dream Museum',lead:'Turn noise into dreams. Build a museum for art that AI helped to make.',ic:'cloud-fog',badge:'Innovative Creator',tab:'3d',save:'world',noun:'dream museum',xc:200,
 sig:[['Dream Curator','I built a museum that shows how a picture can grow out of noise, step by step.'],['Credit Keeper','Every work in my museum says who made it, what AI did, and whose art it learned from or copied.']],
 make:'You build a dream museum with {n} or more works, each with an honest label.',eg:'A room of fog. Walk closer, and the gray dots turn into your grandma’s house.',
 parts:{n:'6 words behind AI art',i:[
  ['cloud-fog','Noise','Random dots with no picture','What is hidden in your noise?',['A flying whale','My street at night','A door in the sky']],
  ['droplets','Diffusion','Take away noise, little by little','How many steps will you show?',['3','4','5']],
  ['eye','Detector','A second AI that says “real” or “made”','What gives a made picture away?',['Strange hands','Odd words','Wrong shadows']],
  ['image','Labeled images','Pictures with words that say what they show','What words fit your dream?',['Soft, blue, quiet','Loud, gold, fast','Cold, far, bright']],
  ['copyright','Credit','Say who made it, and what helped','Who do you thank?',['The artist','The photographer','My friend']],
  ['sparkles','Your idea','The part only you can bring','What did you dream?',['I could fly','My school under water','A city of cats']]]},
 sk:['Draw your dream in 1 minute.','Draw it again under many dots. Then with fewer dots.','Draw the museum map. What is the last room?'],
 order:['From noise to picture',[['cloud-fog','Start with noise'],['type','Read the words'],['droplets','Take away a little noise'],['repeat','Do it many times'],['image','A new picture']]],
 spot:[['An AI picture looks just like one living artist’s style.',['Say so on the label, and ask if it is fair','Write “made by me”','Sell it']],['Your label says only “AI”.',['Write who had the idea, what AI did, and what you did','That is enough','Take the label away']],['You want a friend’s drawing in your museum.',['Ask first, and write their name','Take it. It is online','Change one color']],['“The AI had a dream.”',['It did math. The dream is yours','Yes, it sleeps at night','It copied your brain']]],
 quiz:[['Diffusion starts with…',['Noise','A photo of you','A blank wall']],['It learned from…',['Many pictures with words','One painting','Its dreams']],['An honest label says…',['Who made it and what AI did','Only the price','Nothing']],['Many artists want…',['A say in how their work is used','No museums','Less color']]],
 nx:[['art','Draw your dream','Start with your own hand.',['Tap <b>Art</b>. Tap <b>New drawing</b>. Draw your dream in simple shapes.','Add a layer on top. Name it Noise.','Cover the picture with many small dots.']],['artc','Show it growing','This is diffusion, made by you.',['Save the picture with all the dots.','Take away some dots. Save again. Do this 4 times.','The last picture has no dots.']],['world','Build the museum','Dark room first. Clear room last.',['Tap <b>3D &amp; Games</b>. Use <b>Wall</b>, <b>Doorway</b> and <b>Spot Light</b> from <b>Assets</b>.','Put your pictures in order, from noise to clear.','Add more works, until you have {n}.']],['world','Write honest labels','A label has 3 lines.',['Add a <b>Sign Board</b> next to each work.','Write: who had the idea. What AI or a tool did. Who we thank.','Made it all by hand? Say that too. Be proud.']],['vibe','Make the noise clear','The room changes when you walk in.',['Put a <b>Portal</b> at the door of the last room, and a <b>Cloud</b> in front of the picture.','Open <b>Code</b>. Tap <b>Vibe</b>. Write this.','Ask your visitor a question at the end.'],0,`when player touches Portal
  narrate "It was only noise. Then a shape came."
  Cloud glides to (0, 8, 0) in 3s
  play sound whoosh
  ask "Who made this dream?" with "A person", "A machine", "Both" into answer
  say "You said: {answer}" for 3s`]],n:[2,4,7],
 pro:['{n} or more works, each with a 3-line honest label.','One picture shown in 4 or more steps, from noise to clear.','One work made with no AI at all.','A question that makes visitors think about credit.'],
 vid:'diffusion',apps:['krita','canva'],test:'Let a friend walk through. Ask: how does AI make a picture? Who should get credit?',crit:['My museum shows how a picture grows out of noise.','Every work has an honest label with credit.'],
 credit:'Video by Code.org (CC BY-NC-SA 4.0).',
 notes:[['Tools and ages','The whole course works with Nexus Studio and hand drawing. No AI account is needed.'],['If your school allows AI pictures','Adobe Express for Education and Canva for Education can make them, if your admin has turned that on. Use the school account. No photos of real people, and no “in the style of” a living artist.'],['Different from Digital Citizen','That course is about fake pictures of people. This one is about how AI art is made, and who gets credit.']]},

{id:'cs-whale-radio',t:'Whale Radio',lead:'Whales may have a secret code. Listen like an AI. Then make your own.',ic:'radio-tower',badge:'Critical Thinker',tab:'3d',save:'world',noun:'whale radio station',xc:200,
 sig:[['Signal Decoder','I found a pattern in sound, and I gave proof for what I think it means.'],['Code Composer','I made a click language with its own rules, and other people can learn to read it.']],
 make:'You build a whale radio station with {n} or more click messages.',eg:'A station under the sea. Click-click… click means “Come here. There is food.”',
 parts:{n:'6 ways to read a sound',i:[
  ['audio-lines','Spectrogram','A picture of sound. Time goes across, high and low go up','What shape does your sound make?',['A hill','A wave','Small dots']],
  ['hash','Coda','A short pattern of clicks','How many clicks are in your hello?',['3','5','7']],
  ['timer','Rhythm','The time between the clicks','Is your message fast or slow?',['Fast, then slow','Slow, then fast','All the same']],
  ['users','Dialect','One group says it in its own way','Which group do you belong to?',['Deep Blue','Coral City','Ice Family']],
  ['layers','Cluster','Sounds that are alike, put together','How will you sort the sounds?',['By speed','By number','By high and low']],
  ['circle-help','Guess or proof','What we think, and what we know','How will you check your guess?',['Listen 10 more times','Ask another team','See what whales do next']]]},
 sk:['Draw 3 click patterns with dots and spaces.','Write what each one means. Keep it secret!','Draw your radio station under the sea.'],
 order:['Decode a sound',[['headphones','Record many sounds'],['audio-lines','Turn sound into pictures'],['layers','Put the same ones together'],['search','Look for what happens next'],['circle-help','Guess what it means. Then check']]],
 spot:[['You hear a pattern one time. You say “It means hello!”',['Listen to many more first','Tell the news now','Make it a song']],['An AI puts 200 sounds in one group.',['People listen and check the group','The AI knows what they mean','Delete the 200']],['You could play whale sounds to real whales.',['Ask: could it scare them? Experts decide','Play it very loud','Do it every night']],['Your friend cannot read your code.',['Make the patterns more different','Say it louder','Tell them the answer']]],
 quiz:[['A coda is…',['A pattern of clicks','A whale’s name','A kind of boat']],['AI helps whale scientists to…',['Find patterns in many sounds','Swim faster','Talk for the whales']],['Do we know what whale codas mean?',['Not yet','Yes, all of them','They mean nothing']],['Two whale families can have…',['Different dialects','The same voice','No sounds']]],
 nx:[['','Hear the real whales','AI helps people look through thousands of hours of sound.',['Open <b>Pattern Radio</b>. Put on headphones. Tap <b>Start Exploring</b>.','Find 3 sounds that look the same. Listen to each one.','Draw their shape. Write what is the same.'],['Open Pattern Radio','https://patternradio.withgoogle.com/']],['steps','Make your code','Your clicks. Your rules.',['Tap <b>Sound</b>. Tap <b>Step Sequencer</b>.','Use one drum only. Make {n} or more click patterns. Each one means something.','Write the secret meaning in <b>Notes</b>.']],['world','Build the station','Put it deep under the sea.',['Tap <b>3D &amp; Games</b>. Add a <b>Comms Tower</b>, a <b>Control Console</b> and a <b>Beacon</b>.','Open <b>World</b>. Make it dark blue. Add fog.','Build a whale from shapes.']],['vibe','Send your message','A short wait and a long wait make a rhythm.',['Open <b>Code</b>. Tap <b>Vibe</b>. Write this. Change the waits to fit your code.','Use one object for each message.','Make each one glow when it plays, so people who cannot hear can read it too.'],0,`when Beacon is clicked
  repeat 2 times
    play sound click
    Beacon glows 4
    wait 0.2 seconds
    Beacon glows 0
    wait 0.2 seconds
  wait 0.8 seconds
  play sound click
  Beacon glows 4
  wait 0.3 seconds
  Beacon glows 0`],['sheets','Let others decode it','Now your friend is the scientist.',['A friend plays each message 5 times. They write down the clicks and waits.','Give one clue, like “This one is about food”. Can they guess the rest?','Write how many they got right. Which pattern was not clear?']]],n:[3,5,8],
 pro:['{n} or more messages that follow the same rules.','You can hear each one and see each one.','A decoder table made by your testers, and the score.','One line that says what scientists know, and what is still a guess.'],
 vid:'whales',apps:['patternradio','bandlab'],test:'Play 3 messages. Give 1 clue. Can they decode the others?',crit:['My messages follow clear rules, and other people can learn them.','I say what is proof and what is only a guess.'],
 credit:'Video by TED-Ed. Pattern Radio is made by Google and NOAA.',
 notes:[['Tools and ages','Pattern Radio opened in the browser with no account step that we saw. Everything else is in Nexus Studio.'],['No sound in the room?','Use lights or taps on the table for the clicks. The glow in the build works with no sound.'],['Be exact','Nobody can translate whales yet. The video says that too. Keep “might” and “maybe” in the students’ work.']]},

{id:'cs-robot-office',t:'The Robot Office',lead:'Be the boss of a robot team. They do the work. You keep them safe.',ic:'briefcase',badge:'Innovative Creator',tab:'3d',save:'world',noun:'robot office',xc:200,
 sig:[['Agent Boss','I built a team of robot helpers. Each one has one job, and they pass the work on to finish a task.'],['Trust Keeper','My robots stop and ask a person before anything that costs money, goes out, or cannot be undone.']],
 make:'You build a robot office with {n} or more robots that work as a team.',eg:'A planner, a maker and a checker run a birthday party shop. You say yes before the cake is sent.',
 parts:{n:'6 parts of an AI agent team',i:[
  ['target','Goal','The job you give the team','What does your office do?',['Plan a party','Run a lost-pet desk','Make a school newspaper']],
  ['list-checks','Plan','Small steps to reach the goal','What is step 1?',['Ask the visitor','Look at the calendar','Count the guests']],
  ['wrench','Tools','What a robot may use','What may your robots use?',['The calendar','The calculator','The printer']],
  ['message-circle','Hand-off','One robot gives the work to the next','What does robot 1 say to robot 2?',['“The plan is ready”','“Please check this”','“I need help”']],
  ['search-check','Checker','A robot that looks for mistakes','What does the checker look for?',['Wrong numbers','Missing names','Things that are not safe']],
  ['hand','Human yes','A person must say yes','What needs your yes?',['Spending money','Sending a message','Deleting something']]]},
 sk:['Draw 3 robots. Write one job on each.','Draw arrows. Who gives the work to whom?','Draw a red hand where a person must say yes.'],
 order:['How the team works',[['target','You give the goal'],['list-checks','The planner makes steps'],['wrench','The maker does the work'],['search-check','The checker looks for mistakes'],['hand','You say yes or no']]],
 spot:[['The planner robot wants to buy 500 balloons.',['Stop. A person must say yes first','Let it buy them','Buy 1,000']],['Two robots do the same job.',['Give each robot one clear job','Add a third one','Let them fight']],['The checker finds a mistake.',['Send the work back to the maker','Send it out anyway','Turn off the checker']],['Your robot can read everyone’s private messages.',['Give it only the tools it needs','Give it more','Do not tell anyone']]],
 quiz:[['A chatbot answers. An agent…',['Does steps to finish a job','Only says hello','Sleeps']],['Why add a checker?',['Agents make mistakes','It looks nice','To go slower']],['Which one needs a human yes?',['Sending money','Counting to 10','Reading the plan']],['A good robot job is…',['Small and clear','“Do everything”','A secret']]],
 nx:[['brain','Plan your office','One robot. One job.',['Write your goal in the middle of the board.','Add a note for each robot: name, job, tools.','Mark each step that needs a human yes in red.']],['world','Build the office','Give each robot a desk.',['Tap <b>3D &amp; Games</b>. Add {n} or more robots, like <b>Robot Buddy</b>, <b>Crew Member</b> and <b>Scientist</b>.','Add a <b>Desk</b> for each one. Add a <b>Sign Board</b> with the job.','Add a <b>Button Pad</b> at the front. That is where you start the work.']],['vibe','Pass the work on','A broadcast is a message that the other robots can hear.',['Open <b>Code</b>. Tap <b>Vibe</b>. Write the first two jobs.','Change the words to fit your office.','Tap <b>Run</b>. Click the button. Who talks first?'],0,`when Button Pad is clicked
  Robot Buddy says "Plan: a party for 12 people." for 3s
  broadcast "plan ready"

when I hear "plan ready"
  Crew Member says "I made 10 cupcakes." for 3s
  broadcast "please check"`],['vibe','Check, then ask the boss','The checker finds the mistake. You decide.',['Add 2 <b>Button Pads</b>. Name them Fix Button and Send Button in <b>Inspector</b>.','Put the checker under your other rules.','Nothing goes out until a person presses a button.'],0,`when I hear "please check"
  Scientist says "Stop! 12 people, but 10 cupcakes." for 3s
  say "Boss, press Fix or Send." for 3s

when Fix Button is clicked
  Crew Member says "Now there are 12." for 3s
  play sound win

when Send Button is clicked
  say "2 people got no cupcake!" for 3s
  play sound alarm`],['notes','Write the office rules','Good bosses write rules before something goes wrong.',['Write 3 rules: what robots may do, what they must ask, what they may never do.','Put the rules on a big sign in the office.','Try to break your own rules. Fix what you find.']]],n:[3,4,6],
 pro:['{n} or more robots, each with one clear job.','The work is passed on by messages, from start to end.','A checker that finds a real mistake and sends it back.','A human yes before anything that costs money or goes out.'],
 vid:'agents',apps:['scratch','python'],test:'Let a friend be the boss. Do they know when to say yes, and when to say no?',crit:['My robots each have one job, and they finish a task as a team.','My robots ask a person before anything risky.'],
 credit:'Video: Swami Sivasubramanian at TED, 2025 (CC BY-NC-ND).',
 notes:[['Tools and ages','Only Nexus Studio. The robots follow rules that the student writes. They are a model of an AI agent team, not real agents. No AI account is needed.'],['Real agents','Most AI agent tools are made for adults. Show one on your own screen if you like. Students do not need an account.'],['Idea spark','“My AI agents have a better office than me” by Bekhruz on Instagram: <a href="https://www.instagram.com/p/DfJiHrmipzE/" target="_blank" rel="noopener">see the post</a>. For hosts only.']]}
]};
