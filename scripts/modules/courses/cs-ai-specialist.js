const PRG=require('../programs.js');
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
 pro:['{n} or more rules.','It asks questions and gives different answers.','It says “I am not sure” when it does not know.','A sign that explains the data and one possible bias.','A character that reacts to the player.'],
 up:['objb','chase'],
 upq:[['A computer character reacts. It uses…',['Rules','Feelings','Magic']]],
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
 pro:['{n} or more prompts, each with before and after.','Use all 6 parts.','Each one was tested and changed 2 times.','One page about safe and honest use.','One prompt saved in 3 versions.'],
 up:['pdes','pver'],
 upq:[['Your prompt did not work. What do you change?',['One part, then test again','All of it at once','Nothing']],['What must never go in a prompt?',['Your full name, address or password','The goal','The format']]],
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
 pro:['{n} or more pages with one look.','A true fact with a source.','A clear action on every page.','You showed it to a real group, like a class.','A chart with a source people can check.'],
 up:['chart','phone'],
 upq:[['A true chart needs…',['A source','Many colors','A sticker']]],
 vid:'foot',apps:['canva','slides'],test:'Show it for 5 seconds. Ask: what should I do now?',crit:['My campaign gives clear and correct advice.','I checked my facts and I may use every picture.']},

{id:'cs-codeorg',t:'Code.org Express',lead:'Learn how coders think. Then build something that runs.',ic:'code',badge:'Resilient Learner',tab:'3d',save:'world',noun:'program',xc:200,
 make:'You learn with Code.org Express. Then you build your own program with {n} or more blocks in the right order.',eg:'A bird that flies to 3 houses and brings light to each one.',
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
 own:[PRG.codeorg],setup:['Make a class section on Code.org. Give it the Express course.','Students build their own program in Sprite Lab, in Code.org projects.','Students under 13 can’t share a project until you turn on sharing in your section settings.'],
 nx:[
  ['','Open Code.org','You learn here first.',['Open <b>Code.org</b>. Sign in.','Open your <b>Express</b> course. Finish the lessons your level asks for.','Write 1 idea for your own program.']],
  ['top','Start your own program','This one is all yours.',['Open <b>Projects</b>. Pick <b>Sprite Lab</b>.','Tap the name. Write a new one.','Find the <b>when run</b> block. Your code begins there.']],
  [['tools','play'],'Set the scene','Sprites and a place.',['Put a block under <b>when run</b> that sets the background.','Add a block that makes a new sprite. Pick a picture for it.','Add 3 more sprites. These are the places to visit. Tap <b>Run</b>.']],
  [['tools','code'],'Write the steps','One step at a time.',['Write your steps on paper first.','Open <b>Events</b>. Take a <b>when key pressed</b> block. Put a move block in it.','Do it for 4 arrow keys. Tap <b>Run</b> after each one.']],
  [['tools','code'],'Make things happen','If this, then that.',['Take an event for <b>when</b> 2 sprites <b>touch</b>.','Pick your hero and the first place.','What changes? Make the sprite say something or look different.']],
  [['tools','code'],'Use a loop','Less code. More power.',['Find steps that are the same.','Put 1 of them in a <b>repeat</b> block.','Count your blocks. Use {n} or more in all.']],
  [['play','code'],'Fix it','All coders do this.',['Run it 3 times. Does it work every time?','Something is wrong? Change 1 thing. Run it again.','Write down 1 bug and how you fixed it.']],
  ['top','Save and share','Keep it safe. You need it at the end.',['Your project saves to your account. Close it. Open it again. Is it there?','Tap <b>Share</b>. Copy the link.','Can’t share? Ask your host. Or record your screen and put the video in Google Drive.']]],n:[6,12,20],
 pro:['{n} or more blocks.','A loop, a condition and an event.','A function that you made.','You can explain each part.','You fixed 2 bugs and wrote down how.','You finish the Express lessons your host picks.'],
 up:[
  [['tools','code'],'Count with a variable','A box that keeps a number.',['Open <b>Variables</b>. Make one. Name it score.','Set it to 0 under <b>when run</b>.','Add 1 when your hero touches a place. Show the score.']],
  [['tools','code'],'Teach a new word','A function keeps code short.',['Open <b>Functions</b>. Make one. Give it a clear name.','Put 3 or more blocks in it.','Use it 2 times in your program.']]],
 upq:[['A function is…',['A group of steps with a name','A picture','The Run button']]],
 vid:'think',apps:['codeorg','scratch'],test:'Read your steps to them. Can they act it out?',crit:['My program runs and does what I planned.','I use a loop, a condition and can explain them.']},

{id:'cs-karel',t:'Intro to Programming with Karel',lead:'Teach a dog to solve puzzles with code in CodeHS.',ic:'dog',badge:'Critical Thinker',tab:'3d',save:'world',noun:'Karel program',xc:200,
 make:'You learn with Karel in CodeHS. Then you write your own program. Karel takes {n} or more steps.',eg:'A robot dog puts a light on every step so nobody falls.',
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
 own:[PRG.codehs],setup:['Make a class in CodeHS and give it the Karel course.','Students build their own program in the CodeHS Sandbox. Check that they can open it and that sharing is on.','Want students to draw their own Karel worlds? Add a creative Karel exercise to your class.','The code here is JavaScript Karel. If your class uses Python Karel, the commands look a little different.'],
 nx:[
  ['','Open CodeHS','Karel lives here.',['Open <b>CodeHS</b>. Sign in.','Go to your class. Finish the Karel lessons your level asks for.','Write 1 idea for your own Karel program.']],
  ['bar','Start your own program','This one is all yours.',['Open the <b>Sandbox</b>. Tap <b>Create Program</b>.','Write a name. Pick <b>JavaScript</b> and a <b>Karel</b> type.','Tap <b>Create Program</b>.']],
  [['code','world'],'First steps','One command on each line.',['Paste this code.','Tap <b>Run</b>. Watch Karel.','Change it. Make Karel put 3 balls.'],['Your program',`move();
putBall();
move();
putBall();
turnLeft();
move();`]],
  ['code','Teach Karel a new word','A function keeps code short.',['Karel can’t turn right. Teach it!','Paste this code. Tap <b>Run</b>.','Write 1 more function of your own. Give it a clear name.'],['Your program',`move();
turnRight();
move();

function turnRight() {
    turnLeft();
    turnLeft();
    turnLeft();
}`]],
  ['code','Repeat and check','Karel must not hit a wall.',['Paste this code. What does the <b>for</b> do? What does the <b>while</b> do?','Change the 3 to 5. Tap <b>Run</b>.','Add an <b>if</b>. Use it before a move.'],['Your program',`for (var i = 0; i < 3; i++) {
    putBall();
}

while (frontIsClear()) {
    move();
    if (noBallsPresent()) {
        putBall();
    }
}`]],
  [['code','world'],'Build your program','Your idea. Your code.',['Write the big steps first. Make each one a function.','Write the code. Karel takes {n} or more steps.','Tap <b>Run</b> after each small change.']],
  ['code','Fix it','All coders do this.',['Run it 3 times. Does it work every time?','Karel hits a wall? Use <b>frontIsClear()</b>.','Add 1 comment before each function. Start it with //']],
  ['bar','Save and share','Keep it safe. You need it at the end.',['Tap <b>Save</b>.','Tap <b>Share</b>. Copy the link. Can’t share? Ask your host.','Put the link in your notes. Give it to your testers.']]],n:[6,12,20],
 pro:['Finish the Karel challenges in CodeHS.','Karel takes {n} or more steps in your own program.','3 or more functions. The big steps come first.','A for loop, a while loop and an if.','A comment before each function.','A friend can read your code and say what Karel will do.'],
 up:[
  ['code','If and else','Karel can choose.',['Paste this code. Tap <b>Run</b>.','Put a ball in front of Karel first. What is different?','Use if and else in your own program.'],['Your program',`if (ballsPresent()) {
    takeBall();
} else {
    putBall();
}
move();`]],
  [['world','code'],'Paint with Ultra Karel','Make a picture with code.',['Make a new Sandbox program. Pick <b>UltraKarel</b>.','Paste this code. Tap <b>Run</b>.','Change the color. Paint a small picture.'],['Ultra Karel',`while (frontIsClear()) {
    paint(Color.blue);
    move();
}
paint(Color.red);`]]],
 upq:[['You want Karel to take a ball only if there is one. Use…',['An if','A longer name','A new color']]],
 vid:'think',apps:['codehs','codeorg'],test:'Run your program. Ask them to write the steps on paper.',crit:['Karel does the job every time.','I use loops and an if, and I can explain them.']},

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
 pro:['{n} or more sections and 2 or more pages.','It works on a computer and a phone.','Good color contrast and text for each picture.','You write a small HTML page by hand too.','The HTML file of your own page, with 3 tags you can explain.'],
 up:['phone','realweb'],
 bridge:['HTML',[['type','Heading','&lt;h1&gt;','The biggest words on the page.'],['file-text','Text','&lt;p&gt;','A normal paragraph.'],['image','Picture','&lt;img&gt;','A picture on the page.'],['link','Button or link','&lt;a&gt;','It takes you to a new place.'],['palette','Brand kit','CSS','The code for color, size and place.']]],
 upq:[['Which tag makes the biggest heading?',['h1','p','img']]],
 vid:'web',apps:['codehs','sites'],test:'Give them one thing to find. Say nothing. Count the clicks.',crit:['Visitors find the main thing fast.','My page works on a phone and is easy to read.']},

{id:'cs-python',t:'Intro to Python with Tracy',lead:'Write real Python in CodeHS. Make a turtle draw your art.',ic:'turtle',badge:'Resilient Learner',tab:'3d',save:'world',noun:'code art',xc:200,
 make:'You learn with Tracy in CodeHS. Then you write your own Python art with {n} or more shapes.',eg:'A pattern of waves that gets bigger each time.',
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
 own:[{...PRG.codehs,tut:['py']}],setup:['Make a class in CodeHS and give it the Python with Tracy the Turtle course.','Students build their own art in the CodeHS Sandbox. Check that they can open it and that sharing is on.'],
 nx:[
  ['','Open CodeHS','Tracy lives here.',['Open <b>CodeHS</b>. Sign in.','Go to your class. Finish the Tracy lessons your level asks for.','Write down 1 shape you like.']],
  ['bar','Start your own program','This one is all yours.',['Open the <b>Sandbox</b>. Tap <b>Create Program</b>.','Write a name. Pick <b>Python (turtle)</b>.','Tap <b>Create Program</b>.']],
  [['code','world'],'Draw one shape','One part of your pattern.',['Paste this code. Tap <b>Run</b>.','Change 4 to 3, and 90 to 120. What do you see?','Draw the shape from your sketch.'],['main.py',`speed(0)

for i in range(4):
    forward(60)
    left(90)`]],
  ['code','Use a variable','Change the size in 1 place.',['Put <b>size = 60</b> at the top.','Write <b>forward(size)</b> in your loop.','Change the number. Tap <b>Run</b>. Try 20. Then try 100.']],
  [['code','world'],'Repeat the shape','Now it is art.',['Paste this code. Tap <b>Run</b>. It draws {n} shapes.','Put your own shape in the function.','Change a number. Then run it again.'],['main.py',`speed(0)
size = 60
shapes = {n}

def draw_shape():
    for i in range(4):
        forward(size)
        left(90)

for i in range(shapes):
    draw_shape()
    left(360 / shapes)`]],
  [['code','world'],'Add color','Color gives it a mood.',['Write <b>color("blue")</b> before your loop. Try more colors.','Write <b>pensize(3)</b>. The line gets thicker.','Pick colors that fit your client.']],
  ['code','Fix it','All coders do this.',['Read the red words. They tell you the line.','Check the spaces at the start of each line.','Add 1 comment before each part. Start it with #']],
  ['bar','Save and share','Keep it safe. You need it at the end.',['Tap <b>Save</b>.','Tap <b>Share</b>. Copy the link. Can’t share? Ask your host.','Take a screenshot of your art. Put it in your Google Drive.']]],n:[8,24,60],
 pro:['Finish the Tracy challenges in CodeHS.','{n} or more shapes, made with a loop.','A variable that changes the size or color.','2 functions of your own. One has a parameter.','Something changes each time it repeats.','A comment before each part.'],
 up:[
  [['code','world'],'Make it grow','Each shape is a little bigger.',['Paste this code. Tap <b>Run</b>.','Find the line that makes it grow. Change the 3.','Use this idea in your art.'],['main.py',`speed(0)

def draw_shape(size):
    for i in range(4):
        forward(size)
        left(90)

size = 10
for i in range(36):
    draw_shape(size)
    left(10)
    size = size + 3`]],
  [['code','world'],'Pick a surprise color','It is new every time.',['Paste this code. Tap <b>Run</b> 3 times.','Change the list of colors.','Use it in your art.'],['main.py',`import random

speed(0)
colors = ["red", "blue", "orange", "purple"]

for i in range(12):
    color(random.choice(colors))
    circle(50)
    left(30)`]]],
 upq:[['In Python, range(4) repeats…',['4 times','1 time','40 times']],['def draw_shape(size): What is size?',['A value you give the function','A color','A mistake']]],
 vid:'think',apps:['codehs','python'],test:'Show the art. Ask: what repeats? What changes?',crit:['My code uses a loop and a variable.','I can explain my function, line by line.']},

{id:'cs-video-ad',kit:['camera'],node:'cs-new-mpobgg8k',t:'CS/AI Brand Video Ad',lead:'Make a short ad for an app or a bot that solves a real problem.',ic:'monitor-play',badge:'Entrepreneurial Spirit',tab:'video',save:'video',noun:'video ad',xc:300,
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
 pro:['30 to 60 seconds. {n} or more shots.','A working demo, not only words.','One line about safe and fair tech.','Captions, clean sound and a tagline.','One smart title that names the problem.'],
 up:['vsmart','vtpl','expand'],
 upq:[['Your demo does not do one thing yet. In the ad you…',['Say what it can do today','Say it does everything','Hide it']]],
 vid:'edit',apps:['capcut','resolve','canva'],test:'Show it once. Ask: what does it do? Would you try it?',crit:['My ad shows a real problem and how my tech helps.','Everything I say is true, and my demo is clear.']}
]};
