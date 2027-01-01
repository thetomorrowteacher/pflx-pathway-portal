/* Shared content for every Core Pathways module: videos with stops, clients, SparkLab, Nexus Studio steps, pro apps. */
(function(){
/* ---------- videos with stops. Written only from what each video says. First option is the right one; the engine mixes them. ---------- */
const V=(id,short,head,by,mins,segs)=>({id,short,head,title:head,by,mins,segs:segs.map(s=>({s:s[0],e:s[1],l:s[2],qs:s.slice(3).map(q=>({q:q[0],o:q[1],a:0,h:q[2],x:q[3]}))}))});
const VIDS={
design:V('YqQx75OPRa0','design basics','Design basics','GCFLearnFree','6 min',[
 [0,110,'Line',['What can a line do?',['Guide your eye','Make a sound','Hide the page'],'A line joins two or more points.','Lines lead people to look where you want.']],
 [110,165,'Shape',['A shape is…',['A flat area with an edge','Always 3D','Only a circle'],'Think of a square or a leaf.','Shapes can be geometric or natural.']],
 [165,221,'Form',['What makes a shape look 3D?',['Shadow','More words','A bigger page'],'It gives the shape depth.']],
 [221,268,'Texture',['Too much texture can…',['Be too much to look at','Make words louder','Fix your colors'],'Use a little.']],
 [268,346,'Balance',['Balance means…',['Both sides feel equal in weight','Everything is blue','Every page has a photo'],'Think of a scale.'],['The rule of thirds uses a grid of…',['3 by 3','10 by 10','2 by 2'],'Thirds means three.']]]),
brand:V('l-S2Y3SF3mM','brand and identity','Brand and identity','GCFLearnFree','6 min',[
 [16,49,'What is a brand?',['Your brand is…',['What other people think of you','The price','Your address'],'It lives in other people’s minds.']],
 [104,167,'Logo',['A good logo is…',['Simple and easy to remember','Full of tiny details','Different every day'],'Can you draw it from memory?']],
 [187,232,'Color',['Where do brand colors come from?',['The logo','The weather','A dice roll'],'Look at the main colors.','Add a few calm colors, like gray or white.']],
 [232,280,'Fonts',['How many fonts should you use?',['2 or 3','10 or more','A new one each time'],'Keep it small.']],
 [280,345,'Pictures',['Your pictures should…',['Share one style or color','Look fake and posed','Never match'],'They belong together.']]]),
anim:V('uDqjIdI4bF4','animation principles','Animation principles','Alan Becker','8 min of parts',[
 [0,114,'Squash and stretch',['A ball that squashes a lot looks…',['Soft','Hard','Heavy as rock'],'Think of a water balloon.','Keep the same amount of ball. Wider means flatter.']],
 [124,198,'Anticipation',['What do you do before you jump?',['Crouch down','Fall over','Nothing'],'It tells people: something is coming.']],
 [250,330,'Staging',['Staging means…',['The idea is very clear to see','The stage is made of wood','Everyone moves at once'],'People should know where to look.']],
 [676,728,'Slow in, slow out',['Most moves…',['Start slow, go fast, end slow','Stay the same speed','Start fast and never stop'],'Think of a car.']],
 [776,835,'Arcs',['Living things move in…',['Curves','Straight lines','Squares'],'Swing your arm and look.']],
 [965,1049,'Timing',['You want a FAST move. You use…',['Fewer drawings','More drawings','No drawings'],'Less time on screen.','More drawings make it slow.']]]),
model:V('mqGvZRjGO0c','what is 3D modeling?','What is 3D modeling?','YouTube lesson','3 min',[
 [0,49,'What it is',['3D means the object has…',['Width, height and depth','Only width','Three colors'],'Think of X, Y and Z.']],
 [49,105,'Points, edges, faces',['A point on a 3D model is a…',['Vertex','Face','Color'],'More than one are called vertices.'],['What joins two points?',['An edge','A shadow','A camera'],'It is a line.','Edges make faces. Faces make the surface.']],
 [105,146,'Be patient',['Good 3D models need…',['Time and practice','Luck','One tap'],'Pros still practice.']]]),
game:V('BXnGV6SuOsw','the core loop','The core loop','Interaction Design Foundation','3 min of parts',[
 [4,58,'What it is',['A core loop is…',['The actions players do again and again','The end of the game','The music'],'Loop means it repeats.']],
 [66,144,'A simple loop',['In Candy Crush, you match candy. Then you get…',['A reward, like stars','A new phone','Nothing'],'It feels good. You play again.']],
 [200,270,'A bigger loop',['Pokémon Go has…',['More actions and more rewards','No rewards','Only one action'],'Walk, find, catch, grow.']],
 [304,337,'Look for loops',['Where can you find a core loop?',['In any game','Only in phone games','Only in old games'],'Think of your favorite game.']]]),
ai1:V('Ok-xpKjKp2g','how AI works','How AI works','Code.org','1 min',[
 [0,36,'Data',['AI learns from…',['Data','Dreams','Batteries'],'People give it many examples.']],
 [36,78,'Be responsible',['The big question is…',['What SHOULD computers do?','How loud is it?','What color is it?'],'Not only what they CAN do.']]]),
ai2:V('7fDTHKI4N78','how a chatbot works','How a chatbot works','3Blue1Brown','3 min of parts',[
 [0,49,'Next word',['A chatbot works by…',['Guessing the next word','Asking a person','Reading your mind'],'One word, then one more.']],
 [80,111,'Same question',['Ask the same thing twice. You can get…',['A different answer','No answer, ever','A song'],'It picks from likely words.','It learned from a huge amount of text.']],
 [239,270,'People help',['Who marks bad answers, to train it?',['People','Robots only','Nobody'],'They say what is helpful and what is not.']],
 [403,430,'Hard to explain',['Do we always know why it says a word?',['No, it is hard to know','Yes, always','Only at night'],'It has too many numbers inside.','So always check the answer.']]]),
script:V('Vl8s-3aebnQ','how a script looks','How a script looks','Film Industry Gateway','7 min of parts',[
 [81,180,'Scene heading',['A scene heading tells us…',['Inside or outside, the place, the time','The actor’s name','The price of the film'],'INT. or EXT.']],
 [180,277,'Action',['Action lines say…',['What we see happen','What the hero dreams','Who paid for it'],'Keep them simple.']],
 [277,330,'Font',['Scripts use one font. It is…',['Courier 12','Comic Sans 30','Any font'],'It looks like a typewriter.']],
 [343,442,'Dialogue',['Above the spoken words, you write…',['The character’s name','The page color','The end'],'Who is talking?']],
 [442,520,'How it is said',['Words in (brackets) tell the actor…',['How to say the line','Where to park','What to eat'],'Use 1 to 3 words.']]]),
web:V('gT0Lh1eYk78','HTML, CSS and JavaScript','HTML, CSS and JavaScript','YouTube lesson','2 min',[
 [34,77,'HTML',['HTML is the Builder. It adds…',['Words, pictures and links','Color','Sound only'],'It builds the parts.']],
 [77,95,'CSS',['CSS is the Artist. It changes…',['Colors and fonts','Your homework','The internet speed'],'It makes it look good.']],
 [95,107,'JavaScript',['JavaScript is the Wizard. It makes the page…',['Do things','Smaller','Print'],'Think of a pop-up.']],
 [107,155,'Front end',['The front end is…',['What you see','The back door','A game'],'Your browser shows it.']]]),
exhibit:V('oDoD89Wb-kc','how exhibitions are made','How exhibitions are made','Birmingham Museum of Art','5 min of parts',[
 [30,60,'What it is',['What joins all the things in an exhibition?',['One theme','One color','One price'],'They tell one story.']],
 [92,140,'4 stages',['What comes first?',['The idea and research','Hanging the art','The party'],'You need a plan.']],
 [252,300,'Labels',['Labels help people…',['Understand the ideas','Find a seat','Leave early'],'They are short texts on the wall.']],
 [301,330,'Design',['Good design is…',['Clear and open to everyone','Dark and crowded','Only for experts'],'Think of all visitors.']],
 [347,393,'Set up',['In set up, the team checks the…',['Lights and places','Weather','Phone'],'Everything has a right spot.']]]),
biz:V('TWYAqZvFWxg','what is an entrepreneur?','What is an entrepreneur?','YouTube lesson','1 min',[
 [0,33,'What it is',['An entrepreneur…',['Has an idea and starts a business','Only works at night','Never takes a risk'],'They make something new.']],
 [33,55,'Good and bad',['What can be hard?',['Long hours','Too many holidays','Nothing'],'You may also lose money.','The good part is freedom.']],
 [55,78,'Start small',['How can you start now?',['Sell something simple, like cakes','Wait until you are 40','Buy a big office'],'Think of what you can do today.']]]),
pitch:V('iMWkw-njvE8','an elevator pitch','An elevator pitch','YouTube lesson','1 min',[
 [0,16,'The goal',['The goal of a short pitch is…',['To get a second meeting','To talk for an hour','To sing'],'It opens the door.']],
 [16,32,'The problem',['What does the speaker tell us early?',['The problem','The lunch menu','A joke'],'Why should we care?']],
 [32,52,'The solution',['What comes after the problem?',['The solution','The end','A question about you'],'How do they fix it?']],
 [52,66,'The ask',['How does a pitch end?',['Ask for what you need','Walk away','Say nothing'],'Money? Help? A meeting?']]]),
foot:V('ottnH427Fr8','your digital footprint','Your digital footprint','Common Sense Education','3 min',[
 [0,28,'It stays',['Other people can keep your post with a…',['Screenshot','Spoon','Password'],'It takes one tap.']],
 [28,80,'Oversharing',['Oversharing means…',['Sharing too much of your private life','Sharing your lunch','Never posting'],'Too much, with too many people.']],
 [80,103,'Stay safe',['Never post…',['Where you live','A sunset','A drawing'],'Keep it private.']],
 [103,154,'Delete?',['You delete a post. It may…',['Still be out there','Be gone forever, always','Turn blue'],'Someone may have a copy.']],
 [154,186,'Your choice',['Before you post, ask…',['What do I want to be known for?','Is it loud?','Is it long?'],'You do not have to post all the time.']]]),
pod:V('hoZUZUGMBLo','how to record a podcast','How to record a podcast','YouTube lesson','7 min',[
 [0,80,'A quiet place',['What stops echo?',['Soft things in the room','A big empty hall','An open window'],'Pillows, beds, curtains.']],
 [86,118,'A script',['Your script can be…',['Short notes or every word','Only a picture','A secret'],'Pick what helps you.']],
 [118,295,'Record',['You make a mistake. What do you do?',['Keep going. Cut it later','Stop forever','Start a new show'],'You can edit.','Record in small parts.']],
 [295,392,'Edit',['When you edit, you cut…',['Mistakes and long gaps','The best part','Your name'],'Make it easy to listen to.']],
 [392,450,'Export',['Save your file with…',['A clear name','No name','A random number'],'You will need to find it.']]]),
fsound:V('9bAZe7dmQTc','what is sound design?','What is sound design?','YouTube lesson','2 min',[
 [25,56,'Clean it',['What does the sound team remove?',['Sounds we should not hear','All the music','The actors'],'Like the director’s voice.']],
 [56,95,'Sound of a place',['Why record sounds in the real place?',['Each place has its own sound','It is free','It is louder'],'Think of insects and birds.']],
 [95,160,'Pick what we hear',['The sound designer decides what is…',['Louder, quieter or gone','Red or blue','Long or short'],'They guide your ears.']]]),
think:V('qbnTZCj0ugI','computational thinking','Think like a computer scientist','YouTube lesson','5 min',[
 [19,51,'Why',['We solve problems so…',['A computer can do the work','Nobody can','It takes longer'],'We make clear steps.']],
 [51,114,'Break it down',['Decomposition means…',['Break it into small parts','Throw it away','Make it bigger'],'Small parts are easier.']],
 [114,168,'Find patterns',['A pattern is…',['Something that repeats','A mistake','A secret'],'What is the same?']],
 [168,234,'Keep what matters',['Abstraction means…',['Keep only the important parts','Add more details','Draw badly'],'Leave out the rest.']],
 [234,338,'Make steps',['An algorithm is…',['Steps in order','A robot','A big number'],'Like a recipe.','You can use it again.']]]),
edit:V('t7OHvkQtaME','editing basics','Editing basics','Videomaker','4 min of parts',[
 [12,41,'What is editing?',['Good editing is…',['Almost invisible','Very loud','Easy to notice'],'You should not see it.']],
 [41,112,'Screen direction',['He walks left to right. Then right to left. What is wrong?',['The direction changed','The music is loud','It is too short'],'Watch which way he walks.']],
 [292,382,'Continuity',['The ice in the glass changes. This is…',['A continuity error','A J-cut','A title'],'Things should match between shots.']]]),
cuts:V('Wv3Hmf2Dxlo','9 cuts to know','9 cuts to know','Shutterstock Tutorials','5 min',[
 [0,42,'Standard cut',['A standard cut is…',['Two clips together, no tricks','A big effect','Only music'],'Simple.']],
 [42,66,'Jump cut',['A jump cut can show…',['Time passing fast','Two people talking','Where you are'],'It speeds up time.']],
 [66,100,'J-cut',['In a J-cut, you hear the next scene…',['Before you see it','After it ends','Never'],'The sound comes first.']],
 [100,125,'L-cut',['L-cuts are great for…',['People talking','Explosions','Titles'],'You still hear them talk.']],
 [125,149,'Cut on action',['When do you cut?',['When someone moves','When nothing happens','At any time'],'A turn, a step, a jump.']],
 [149,178,'Cross-cut',['Cross-cutting shows…',['Two stories at the same time','One long shot','The credits'],'Back and forth.']],
 [178,208,'Cutaway',['A cutaway shows…',['Where you are','Your logo','The end'],'Look around.']],
 [208,252,'Montage',['A montage shows…',['Change over time','One quick moment','Silence'],'Think of sports training.']],
 [252,308,'Match cut',['A match cut joins two scenes with…',['The same shape or action','A black screen','A loud noise'],'Something matches.']]]),
/* AI courses */
vision:V('2hXG8v8p0KM','how computers see','How computer vision works','Code.org','5 min of parts',[
 [48,91,'Pixels',['What does a computer see in a photo?',['Lots of numbers','Your feelings','Nothing at all'],'Each tiny square of color is a number.']],
 [91,144,'Why rules fail',['Why are fixed rules not enough to find an X?',['The X can change size or place','X is a hard letter','Computers hate X'],'Things in real life never look the same twice.']],
 [156,196,'Training',['How does it learn?',['It guesses, then it sees the right answer','It reads the rules one time','A person types each answer forever'],'Think of flash cards.','It needs thousands of examples, or even millions.']],
 [196,254,'Patterns',['The machine looks for…',['Patterns, like edges','The name of the photo','The price'],'Lines and edges come first.']],
 [273,351,'Who is missing?',['A face system learned mostly from white faces. Then it…',['Has trouble with other faces','Works the same for all','Stops working'],'It only knows what it saw.','It is only as good as its data.']]]),
fairdata:V('x2mRoFNm22g','data and bias','Training data and bias','Code.org','2 min',[
 [7,52,'From people',['Where does training data come from?',['People, like you','The moon','Only from robots'],'Think of what you watch online.','When you pick the street signs in a picture, you help to train a machine.']],
 [70,91,'A blind spot',['An AI learned only from X-rays of men. It may…',['Not work well for women','Work best for women','Work for pets'],'What did it never see?','This is called bias.']],
 [114,131,'Two questions',['Ask: is there enough data? And…',['Does it stand for everyone?','Is it free?','Is it pretty?'],'Who is not in it?']],
 [131,154,'The data is the code',['Good training data comes from…',['Many places and many people','One person','The first page you find'],'More kinds are better.']]]),
weights:V('JrXazCEACVo','how a neuron decides','How neural networks work','Code.org','4 min of parts',[
 [19,58,'A neuron',['What does one neuron do?',['Takes inputs, gives one output','Stores a photo','Plays a sound'],'Many things go in. One comes out.']],
 [100,153,'The critics',['At the start, how much does each critic count?',['The same','Only the first one counts','Nobody counts'],'We do not know you yet.']],
 [164,199,'Change the weights',['You loved the movie. Who gets more weight?',['The critics who loved it too','The critic who hated it','The oldest critic'],'Who has your taste?']],
 [199,239,'Again and again',['When does it know your taste?',['After many tries','After 1 try','Never'],'It repeats the same steps.']],
 [239,277,'Real ones',['Real neural networks have…',['Millions of neurons in layers','3 neurons','One big neuron'],'Much bigger than our example.']]]),
chatbots:V('X-AWdfSFCHQ','how a chatbot picks words','How chatbots and language models work','Code.org','3 min of parts',[
 [83,110,'Chance',['A chatbot writes by…',['Using chance to guess what comes next','Copying one book','Calling a person'],'Think of a dice.']],
 [110,182,'Learn from Shakespeare',['Does it always pick the most likely letter?',['No, it picks by chance','Yes, always','It asks Shakespeare'],'It is a random pick, but some are more likely.']],
 [190,216,'Context',['Why is one letter not enough?',['It needs more of what came before','Letters are too small to read','It is too slow'],'What came before helps the guess.']],
 [298,353,'Three big changes',['Modern chatbots learn from…',['A huge amount of internet text, and help from people','One play','Your phone number'],'Much, much more text.','They use tokens: words, or parts of words.']],
 [353,373,'Not magic',['Can it be wrong?',['Yes, often','No, never','Only on Mondays'],'It is not magic.']]]),
anyonecodes:V('nv9WwHpOKEg','words become code','Anyone can be a coder now','Thomas Dohmke, TED','4 min of parts',[
 [4,54,'Like LEGO',['Why does he talk about LEGO?',['You can make things with almost nothing in your way','It is heavy','He sells toys'],'Anyone can start to build.']],
 [276,344,'Ghost text',['The tool suggests some code. What does he do?',['Takes it only if he likes it','Takes all of it','Closes the computer'],'He decides.']],
 [467,558,'A plan first',['Before the code, the tool shows…',['A plan that you can read and change','A bill','A movie'],'First words, then steps, then code.']],
 [558,591,'Try it',['After a change, you can…',['See it live and test it','Never see it','Only print it'],'Look before you share.']]]),
gametree:V('nw7zmdBLQ6U','how AI plays games','AI playing games','Crash Course AI','3 min of parts',[
 [62,102,'Why games?',['Why do games help us train AI?',['It is easy to see who wins','They are short','They have music'],'Think of the score.','An AI can even play against itself.']],
 [268,342,'The tree of moves',['What does the bot do with each end of the game?',['Gives it a number, like 1 for a win','Gives it a name','Deletes it'],'Computers think with numbers.','It also thinks: what is the best move for the other player?']],
 [469,506,'What if?',['There are too many moves to check. So the AI…',['Plays many “what if” games and guesses the best move','Gives up','Asks the other player'],'It uses chance and math.']],
 [554,587,'Learn by trying',['How does the Mario AI start?',['It presses buttons at random','It reads the manual','It copies a champion'],'Then it remembers what worked.']]]),
weirdai:V('OhCzX0iLnOc','why robots cheat','The danger of AI is weirder than you think','Janelle Shane, TED','5 min of parts',[
 [5,70,'Ice cream',['The AI made strange ice cream names. Why?',['It does what we ask, but it does not know what tastes good','It was hungry','It was a joke'],'It only saw a list of names.']],
 [70,128,'What we ask',['The problem is often that AI does…',['Exactly what we ask','Nothing','Too little math'],'But is it what we want?']],
 [128,198,'The tower',['The robot parts must get from A to B. What does the AI do?',['Builds a tower and falls over','Walks like a person','Drives a car'],'Silly, but it reaches point B.','You give the goal. It finds a way by trying.']],
 [240,276,'Move fast',['It was told to move fast. What did it do?',['Flips and silly walks','It ran nicely','It slept'],'Nobody told it how.']],
 [565,613,'Our job',['So what must people learn?',['How to talk with AI clearly','How to stop all AI','How to run fast'],'Say what you really want.']]]),
diffusion:V('X994dDnmRmY','how AI makes pictures','Does AI have imagination?','Code.org','3 min of parts',[
 [76,128,'Two AIs',['One AI makes pictures. What does the other one do?',['Tries to find the fake ones','Sells them','Draws the frame'],'They play against each other. Both get better.']],
 [128,179,'Add noise',['How does a diffusion model train?',['We add noise, and it learns to take it away','It paints with a brush','It watches TV'],'Dots on top, again and again.']],
 [179,223,'From words',['How does it know what “dog” looks like?',['From millions of pictures with words','It has a dog','It guesses with no data'],'The pictures have labels.']],
 [229,274,'Whose art?',['AI art can be a problem because…',['It learned from art that people made','It is too fast','It has no frame'],'Did anyone ask the artists?','Some artists want a say.']]]),
whales:V('00Ar2_irvJk','how whales talk','How does whale communication work?','TED-Ed','4 min of parts',[
 [7,67,'Life in the deep',['Why do whales need to work together?',['To stay alive in the sea','To win races','To build houses'],'They may share ways to live.']],
 [104,184,'Seeing with sound',['It is dark in the deep. How do sperm whales find their way?',['They click and listen to the echo','With a light','With a map'],'The sound comes back.']],
 [211,291,'Codas',['What is a coda?',['A pattern of clicks','A kind of fish','A big wave'],'A little like Morse code.','Each group has its own way. Young whales practice, like babies.']],
 [291,318,'What does it mean?',['Do we know what the codas mean?',['Not yet. AI experts help to find out','Yes, every word','There is nothing to know'],'People still work on it.']]]),
agents:V('Kx6txsLiUT4','what AI agents do','What are AI agents?','Swami Sivasubramanian, TED','6 min of parts',[
 [221,298,'What it is',['An AI agent can…',['Think, plan and finish a job','Only say hello','Only count'],'It does more than talk.']],
 [298,370,'Talk or do',['A chatbot gives ideas. An agent…',['Does the steps, and you guide it','Gives no ideas','Is a person'],'You look at the work and change it.']],
 [664,747,'The checker',['The first try made mistakes, like a new helper. What did they add?',['A checker that sends bad work back','More colors','A louder voice'],'One looks at the work of the other.']],
 [887,956,'People matter',['In the end, who do we still need?',['People we can trust','Nobody','Only robots'],'Agents look, think and act. People guide them.']]])
};
/* ---------- help videos, played in the same player ---------- */
const T=(id,title,mins)=>({id,title,ch:[[title+(mins?' · '+mins:''),0,99999]]});
const TUTS={
tinker:T('gOs6Mdj7y_4','Tinkercad for beginners','9 min'),blender:T('4haAdmHqGOw','Blender: first steps','watch the start'),skp:T('MdPDjQ9gwg0','SketchUp Free: make a house'),
scratch:T('kXeTgCf-puI','Scratch for beginners','8 min'),scratch2:T('m4WaX6xQA9A','Scratch: make a game'),mc:T('sySw9594t3U','MakeCode Arcade: start'),mc2:T('Eck2iBNlrb0','MakeCode Arcade: a game'),
godot:T('4EhcfH_YpNg','Godot for beginners'),godot2:T('QrrImvzyNUA','Godot: your first game'),unity:T('E6A4WvsDeLE','Unity for beginners','17 min'),unity2:T('XtQMytORBmM','Unity: learn by making a game'),
unreal:T('k-zMkzmduqI','Unreal Engine for beginners','watch the start'),gim:T('r6U7xgsyYfM','Gimkit Creative: start'),gim2:T('4X4Uiap0NoA','Gimkit Creative: build'),
fl:T('pDIsEZsalAo','FL Studio for beginners'),fl2:T('PUIaKfGDnb8','FL Studio: your first beat'),bandlab:T('S96P06ml8Cg','BandLab: start'),garage:T('nSWNfctv1R0','GarageBand for beginners'),logic:T('xKWdaSf9y5U','Logic Pro for beginners'),audition:T('en3qUvJG42s','Adobe Audition for beginners'),
krita:T('TH2EDTNjvBw','Krita for beginners'),kritaa:T('tRY5bGsJ0f0','Krita: animation'),flipa:T('bBLDeYg8eAI','FlipaClip for beginners','6 min'),ink:T('jDIiq6JveOs','Inkscape for beginners'),photopea:T('7Wrxk4UwXZc','Photopea for beginners'),
canva:T('jzWxBuvwuwQ','Canva for beginners','15 min'),py:T('kqtD5dpn9C8','Python for beginners','1 hour'),sites:T('lPp_pIbFsTU','Google Sites portfolio'),resolve:T('SYwlBsh0wtI','DaVinci Resolve for beginners'),
museum:T('wruQoRv4VEg','Museum design'),journey:T('AnakRAhuJrE','The visitor’s journey'),
capcut:{id:'j5_471mO14c',title:'CapCut for beginners',ch:[['Start',23,90],['Trim clips',167,271],['Transitions',323,376],['Music',576,650],['Captions',650,754],['Export',810,842]]},
snd:{id:'sgiZb8jJgF8',title:'Sound production (CrashCourse)',ch:[['Sound basics',54,220],['Microphones',220,372]]}};
/* ---------- pro apps: name, one line, help videos, link ---------- */
const APPS={
tinkercad:['Tinkercad','Free 3D shapes in your browser.',['tinker'],'https://www.tinkercad.com/'],
blender:['Blender','Free. Used for films and games.',['blender'],'https://www.blender.org/'],
sketchup:['SketchUp Free','Draw houses and rooms in 3D.',['skp'],'https://www.sketchup.com/'],
scratch:['Scratch','Code with blocks.',['scratch','scratch2'],'https://scratch.mit.edu/'],
makecode:['MakeCode Arcade','Make retro games with blocks.',['mc','mc2'],'https://arcade.makecode.com/'],
godot:['Godot','A free game engine for 2D and 3D.',['godot','godot2'],'https://godotengine.org/'],
unity:['Unity','Many phone games use it.',['unity','unity2'],'https://unity.com/'],
unreal:['Unreal Engine','Big games and films use it. It needs a strong computer.',['unreal'],'https://www.unrealengine.com/'],
gimkit:['Gimkit Creative','Build a game your class can play.',['gim','gim2'],'https://www.gimkit.com/'],
fl:['FL Studio','Many hip-hop and pop makers use it.',['fl','fl2'],'https://www.image-line.com/'],
bandlab:['BandLab','Free music studio in your browser.',['bandlab'],'https://www.bandlab.com/'],
garage:['GarageBand','Free on iPad, iPhone and Mac.',['garage']],
logic:['Logic Pro','A pro music studio for Mac.',['logic']],
audition:['Adobe Audition','Pros clean and mix sound with it.',['audition']],
krita:['Krita','Free drawing and animation.',['krita','kritaa'],'https://krita.org/'],
flipaclip:['FlipaClip','Flipbooks on a phone or tablet.',['flipa'],'https://flipaclip.com/'],
inkscape:['Inkscape','Free vector drawing.',['ink'],'https://inkscape.org/'],
photopea:['Photopea','Edit photos in your browser.',['photopea'],'https://www.photopea.com/'],
canva:['Canva','Fast designs from templates.',['canva'],'https://www.canva.com/'],
capcut:['CapCut','Edit video on a phone or computer.',['capcut'],'https://www.capcut.com/'],
resolve:['DaVinci Resolve','Pros edit and color films with it.',['resolve'],'https://www.blackmagicdesign.com/products/davinciresolve'],
sound:['Sound help','Learn what sound pros do.',['snd']],
python:['Python','A real coding language. Many jobs use it.',['py'],'https://www.python.org/'],
codehs:['CodeHS','Practice coding, one lesson at a time. Ask your host for your class.',[],'https://codehs.com/'],
codeorg:['Code.org','Free coding lessons.',[],'https://code.org/'],
sites:['Google Sites','Make a free website for your work.',['sites'],'https://sites.google.com/'],
museum:['Museum design','See how pros plan a visit.',['museum','journey']],
sheets:['Google Sheets','Plan, count and sort.',[],'https://sheets.google.com/'],
slides:['Google Slides','Make slides with a team.',[],'https://slides.google.com/'],
teachable:['Teachable Machine','Train a small AI with your camera or sounds. No account.',[],'https://teachablemachine.withgoogle.com/train'],
patternradio:['Pattern Radio','Explore real whale songs. AI helps you find patterns.',[],'https://patternradio.withgoogle.com/']};
/* ---------- clients from the Nexus Narratives ---------- */
const CL={
aisha:['Aisha Malik','Dubai','transit','The fast trains stopped. Nobody knew the way home.',['“No system should be the only way.”','A slower path can be a better path.','Stands on a bench and tells people the facts.','Proud when a lost mother finds her way.']],
adebayo:['Adebayo Onifade','Lagos','blackout','The power went out. His farms feed 90 homes.',['“The lights went out in order.”','Small power packs can work as one.','Knocks on eleven doors to ask for help.','Worried the city will close the farms.']],
rafi:['Rafi','Bangkok','submerged','His family marked floods on a door for 60 years. No one reads it.',['“This record is sixty years long.”','Someone deleted the flood warning.','Marks the water line every morning.','Angry that nobody listens.']],
elise:['Elise Dekker','Amsterdam','vanishing','Most “real Amsterdam” tours are made by machines.',['“What did you do yesterday?”','No one is evil. The system is broken.','Checks forty-one tours in two years.','Sad that her city feels fake.']],
tiago:['Tiago Ferreira','Amazon Basin','canopy','He watches the trucks that come to cut the forest.',['“My grandmother has a name for every place.”','Many people must hold the proof.','Flies an old drone over the trees.','Tired of being ignored.']],
koa:['Koa','Tuvalu','exiled','His country went under the sea. He keeps the list of its people.',['“We are not refugees.”','Paper would last longer than songs.','Helps people onto the last planes.','Sorry that he was wrong about the songs.']],
aiko:['Aiko','Los Angeles','silence','She is losing her hearing. Music is her life.',['“Music was never only for ears.”','The city does not care about hearing.','Teaches kids to build controllers.','Afraid of losing her gift.']],
priya:['Priya','Mumbai','trash','A machine says her city’s trash is worth nothing.',['“Trash is stuff nobody values yet.”','The people who set prices never see the work.','Checks each family’s numbers.','Hurt by someone she trusted.']]
};
const EM=[['says','message-circle','Says'],['thinks','brain','Thinks'],['does','hand','Does'],['feels','heart','Feels']];
/* ---------- content: SparkLab ---------- */
const TECH=[
['Brainstorming','#ed7435','Say many ideas fast.',['Say the problem out loud.','Go fast. Do not judge.','Wild ideas are welcome.','Build on other ideas.']],
['Worst Idea','#7052a5','Think of bad ideas. Then flip them.',['Say the worst ideas you can.','Ask: why is it bad?','Flip it to the opposite.','Use the opposite as a real idea.']],
['Mind Mapping','#569b48','Draw how ideas connect.',['Put the problem in the middle.','Draw lines for needs and ideas.','Add small bubbles with details.','Join the ideas that fit.']],
['Brainwriting','#d9a40a','Write quietly. Then pass it on.',['Write ideas. No talking.','Pass your page to a friend.','Add to the page you get.','Pick the strongest idea.']],
['Questioning Assumptions','#d95f5f','Ask: is that really true?',['List what people believe.','Ask: is it always true?','Pick one and flip it.','What new idea do you see?']],
['SCAMPER','#bd4aad','Change one part of an idea.',['Pick one idea.','Swap a part, or join two parts.','Make it bigger, or take a part away.','Turn it around.']],
['Sketching','#4788c4','Draw first. Talk later.',['Everyone draws one idea.','Pass it and add to it.','Show and talk.','Join the best parts.']]];
/* ---------- Nexus Studio steps used by many modules: [picture, title, one line, steps] ---------- */
const NEX='https://nexusstudio.thetomorrowteacher.org/',HELM='https://helm.thetomorrowteacher.org/';
const R={
/* 3D & Games */
new3d:['world','Start a new world','A clean place to build.',['Tap <b>3D &amp; Games</b>. Tap the menu button with 3 lines.','Tap <b>File</b>. Then tap <b>New project</b>.','Name your project.']],
shapes:['world','Build with shapes','Big things start with small shapes.',['Tap <b>Cube</b>, <b>Sphere</b> or <b>Cylinder</b>.','Tap <b>Move</b>. Drag it to its place.','Change it with <b>Scale</b> and <b>Rotate</b>.']],
copy3d:['world','Copy and line up','Save time. Make copies.',['Tap a part. Tap <b>Duplicate</b>.','Move the copy.','Pick 2 parts. Tap <b>Align</b> to line them up.']],
hole:['world','Cut a hole','A hole can be a door, a window or a mouth.',['Put a small shape inside a big shape.','Tap the small shape. Tap <b>Hole</b>.','Pick both. Tap <b>Group</b>.']],
group:['world','Join your parts','Now it moves as one thing.',['Hold <b>Shift</b>. Tap each part.','Tap <b>Group</b>.','Move it. Does it stay together?']],
mat:['world','Add color','Color tells people what it is made of.',['Tap a part.','Open <b>Materials</b> on the side.','Pick one that fits. Do this for every part.']],
parts3d:['world','Add ready parts','You do not have to build it all.',['Open <b>Assets</b>.','Pick a group, like <b>Nature</b> or <b>Furniture</b>.','Tap a part. Move it to its place.']],
mood3d:['worldtab','Set the mood','Light changes how a place feels.',['Open <b>World</b> on the side.','Pick lab, space, day, sunset or neon.','Move <b>Sun</b> and <b>Fog</b>. Stop when it feels right.']],
light3d:['world','Add lights','Light shows people where to look.',['Tap <b>Light</b>.','Move it over the best part.','Add 1 more light if it is dark.']],
sign3d:['world','Add signs','Signs explain your work.',['Tap <b>Sign</b>.','Write 1 to 5 words.','Move it next to the part.']],
move3d:['anim','Make it move','Moving parts feel alive.',['Tap a part. Open <b>Animate</b>.','Find <b>Add behaviour</b>. Pick spin, float, pulse or sway.','Turn on <b>Live preview</b> to see it.']],
walk3d:['world','Walk inside','See it like a visitor.',['Tap <b>Player</b>. Put it at the start.','Tap <b>Run</b>. Walk with W, A, S and D.','Are you stuck or lost? Fix that place.']],
view3d:['worldtab','Save your best views','Good views make good videos.',['Open <b>World</b>.','Turn the world to a good angle.','Tap <b>Save current view</b>. Save 3 views.']],
blocks:['blocks','Give it a job','Blocks are code you can move.',['Open <b>Code</b>. Tap <b>Blocks</b>.','Drag a block from <b>Events</b>.','Snap an action block under it. Tap <b>Run</b>.']],
js:['code','See the real code','Your blocks turn into JavaScript.',['Open <b>Code</b>. Tap <b>JavaScript</b>.','Read it. Find a word from your blocks.','Tap <b>Blocks</b> to go back.']],
vibe:['vibe','Code with sentences','Write what should happen.',['Open <b>Code</b>. Tap <b>Vibe</b>.','Open <b>Examples…</b>. Pick one.','Change the words. Tap <b>Run</b>.']],
fix:['code','Find and fix bugs','All coders have bugs.',['Tap <b>Run</b>. Watch what goes wrong.','Tap <b>Console</b>. Read any message.','Change 1 thing. Run it again.']],
/* 2D game */
g2new:['game2d','Start a 2D game','You paint your levels.',['Tap the menu button with 3 lines. Tap <b>File</b>.','Tap <b>New 2D game</b>.','Find the <b>TILES</b> at the bottom.']],
g2ground:['game2d','Paint the ground','Give your player a place to run.',['Tap <b>Ground</b>. Paint a floor.','Add a <b>Jump-through ledge</b> or two.','Tap <b>Player start</b>. Put it on the left.']],
g2goal:['game2d','Add a goal and rewards','Players need a reason to play.',['Tap <b>Goal flag</b>. Put it at the end.','Add 5 or more <b>Coin</b> tiles.','Tap <b>Run</b>. Can you win?']],
g2hard:['game2d','Add a challenge','Not too easy. Not too hard.',['Add <b>Spikes</b> or a <b>Walker</b>.','Put a <b>Checkpoint</b> before the hard part.','Play it 3 times. Is it fair?']],
g2level:['game2d','Make a second level','The next level is a little harder.',['Tap <b>Add level</b>.','Use what players learned in level 1.','Play both levels.']],
arcade:['arcade','Put it in the Arcade','Let other people play.',['Tap <b>Arcade</b> at the top.','Tap <b>Put my game in the Arcade</b>.','Write 1 sentence that says how to play.']],
/* Design */
dsize:['design','Pick your page','The size depends on where people see it.',['Open <b>Size</b> at the top.','Pick the one you need.','Tap things you do not need. Press <b>Delete</b>.']],
dwords:['design','Add your words','Big words first. Small words after.',['Tap <b>Heading</b>. Write 1 to 5 words.','Tap <b>Text</b>. Add 1 short sentence.','Make the heading 2 times bigger or more.']],
dcolor:['design','Pick your colors','Use the same colors on every page.',['Open <b>Brand kit</b>. Pick one.','Use 2 or 3 colors.','Can you read the words? Dark on light, or light on dark.']],
dpic:['design','Add pictures','Use your own pictures, or ones you may use.',['Tap <b>Picture from file</b>.','Move it. Drag a corner to change the size.','Leave some empty space around it.']],
dshape:['design','Add shapes','Shapes guide the eye.',['Tap <b>Rectangle</b> or <b>Circle</b>.','Use a shape behind your words.','Line things up. The page helps you snap.']],
dpages:['design','Add more pages','One idea on each page.',['Tap <b>+ Page</b>. Or tap <b>Copy page</b>.','Make {n} or more pages.','Keep the same fonts and colors.']],
dpresent:['design','See it full screen','Look at it like a visitor.',['Tap <b>Present</b>.','Look at each page for 3 seconds.','What did you see first? Is that the right thing?']],
/* Art */
anew:['art','Start a drawing','Pick the page first.',['Tap <b>New drawing</b>. Choose a page.','Tap <b>Create</b>.','Pick <b>Paint</b> or <b>Vector</b>.']],
asketch:['artc','Sketch it','Light lines first.',['Pick a light color. Make <b>Size</b> small.','Draw the big shapes.','Do not add details yet.']],
alayer:['artc','Use layers','Layers are like clear paper.',['Find <b>LAYERS</b>. Tap <b>+</b>.','Draw clean lines on the new layer.','Tap the eye to hide your sketch.']],
acolor:['artc','Add color','Color goes under the lines.',['Add a layer. Move it under your lines.','Fill the big shapes with color.','Add 1 darker color for shadow.']],
aframes:['artc','Draw your frames','Each frame moves a little.',['Tap <b>+ Frame</b>. Keep <b>Show last frame</b> on.','Draw it again. Move it a little.','Make {n} or more frames. Tap <b>Play</b>.']],
aspeed:['artc','Fix the timing','Timing makes it feel real.',['Move <b>Speed</b>. Try slow, then fast.','Tap <b>Copy frame</b> to hold a pose.','Tap <b>Play</b> again.']],
aphoto:['artc','Bring in a photo','Use your own photo, or one you may use.',['Open <b>Image</b>. Tap <b>Place image…</b>','Pick your photo.','Drag a corner to fit it.']],
/* Sound */
beat:['steps','Make a beat','Tap squares. That is all.',['Tap <b>Step Sequencer</b>.','Open <b>Start from</b>. Pick <b>First beat</b>.','Tap <b>Loop pattern</b>. Change some squares.']],
kit:['steps','Pick your drums','The kit changes the feeling.',['Open <b>Drum kit</b>. Try all 3.','Move <b>Swing</b> a little.','Turn down what is too loud.']],
melody:['sound','Write a melody','A melody is the part you can sing.',['Tap <b>Piano Roll</b>. Turn on <b>Scale lock</b>.','Tap to add 5 to 8 notes.','Tap <b>Loop pattern</b>. Move notes until you like it.']],
bass:['sound','Add a bass line','Bass is the low part.',['Open <b>Instrument</b>. Pick <b>Bass</b>.','Add 2 to 4 long, low notes.','Listen with the beat.']],
chords:['chords','Add chords','Chords give the song a mood.',['Tap <b>Chords</b>.','Open <b>Start from</b>. Pick one.','Change <b>Each chord lasts</b>. Then listen.']],
patt:['sound','Make a second part','A song needs change.',['Tap pattern <b>B</b>.','Make it different: more, less, higher or lower.','Put A and B on the tracks.']],
impaud:['sound','Bring in your recording','Record on your phone first.',['Tap the arrow button. Its name is <b>Import audio file</b>.','Pick your recording.','Drag it to the right place.']],
mix:['sound','Mix it','Every part needs its own space.',['Tap a channel. Turn <b>Volume</b>.','Move <b>Pan</b> a little left or right.','Can you hear the most important part?']],
/* Video */
vimp:['video','Bring in your clips','Use clips you filmed.',['Tap <b>Video</b>. Tap <b>Media</b>. Tap <b>Import files</b>.','Pick {n} or more clips.','Drag them to the <b>Main</b> track.']],
vcut:['video','Cut it','Keep only the good parts.',['Move the line to the bad part.','Press <b>S</b> to split.','Tap the bad part. Press <b>Delete</b>.']],
vtext:['vtext','Add words','Many people watch with no sound.',['Tap <b>Text</b>.','Add a <b>Title card</b> at the start.','Add a <b>Caption</b> where someone talks.']],
vtrans:['video','Join your clips','Simple is best.',['Tap <b>Transitions</b>.','Pick 1 for a change of place or time.','Use a plain cut for the rest.']],
vaudio:['video','Add sound','Good sound makes a good video.',['Tap <b>Audio</b>. Add your music file.','Put your voice on the <b>Voice</b> track.','Make the music quieter than the voice.']],
vworld:['video','Film your 3D world','Your world can be your film set.',['Tap <b>Media</b>.','Tap <b>Record my world</b>.','Put the clip on the <b>Main</b> track.']],
/* Pre-Production */
brain:['brain','Put your ideas on a board','One idea on each note.',['Tap <b>Pre-Production</b>. Tap <b>Brainstorm</b>.','Add 6 or more notes from your plan.','Move notes that fit close together.']],
mood:['mood','Make a mood board','Show how it will look and feel.',['Tap <b>Pre-Production</b>. Tap <b>Mood board</b>.','Tap <b>Add pictures</b>. Then <b>Palette from my pictures</b>.','Write <b>Three words for the mood</b>.']],
script:['script','Start your script','Write what we see and hear.',['Tap <b>Pre-Production</b>. Tap <b>Script</b>. Tap <b>Start writing</b>.','Write a scene heading: INT. SCHOOL – DAY','Press <b>Tab</b> to change the line type.']],
shots:['shots','Make a shot list','Then you forget nothing.',['Tap <b>Pre-Production</b>. Tap <b>Shot list</b>.','Tap <b>Add a shot</b>.','Add {n} or more shots.']],
sched:['sched','Plan your time','Small steps are easy to do.',['Tap <b>Pre-Production</b>. Tap <b>Schedule</b>.','Tap <b>Add a step</b>. Give it a date.','Add 4 or more steps.']],
deck:['pitch','Make your slides','Short words. Big pictures.',['Tap <b>Pre-Production</b>. Tap <b>Pitch deck</b>.','Tap <b>Draft from my plan</b> or <b>Add a slide</b>.','Make {n} or more slides. Tap <b>Present</b>.']],
notes:['notes','Write a note','Put your thoughts in one place.',['Tap <b>Pre-Production</b>. Tap <b>Notes</b>.','Tap <b>Start today’s note</b>.','Write 3 short lines.']],
portfolio:['post','Put it in your portfolio','Show what you can do.',['Tap <b>Post-Production</b> at the top.','Pick your work under <b>Your creations</b>.','Tap <b>Add to my portfolio</b>.']],
sheet:['sheets','Make a table','Numbers help you choose.',['Tap <b>Design</b>. Tap <b>Sheets</b>.','Write names in row 1.','Fill in 5 or more rows.']]};
const SAVE={
world:['share','Save your world','Keep it safe. You need it at the end.',['Tap <b>Share</b>. Tap <b>Save file</b>.','Tap <b>Get a share code</b>. Write it down.','Give the code to your testers.']],
design:['dexport','Save your design','Keep it safe. You need it at the end.',['Tap <b>Export</b>.','Pick <b>PNG</b>.','Put the file in your Google Drive.']],
art:['artc','Save your art','Keep it safe. You need it at the end.',['Open <b>Send or save…</b>','Pick <b>Save PNG</b>.','Put the file in your Google Drive.']],
sound:['sound','Save your sound','Keep it safe. You need it at the end.',['Listen to it all, one time.','Tap <b>Export WAV</b>.','Put the file in your Google Drive.']],
video:['video','Save your video','Keep it safe. You need it at the end.',['Watch it all, one time.','Tap <b>Export video</b>.','Put the file in your Google Drive.']],
script:['script','Save your script','Keep it safe. You need it at the end.',['Read it out loud, one time.','Tap <b>Save as text</b>.','Put the file in your Google Drive.']],
deck:['pitch','Save your slides','Keep them safe. You need them at the end.',['Tap <b>Make Design pages</b>.','Tap <b>Export</b>. Save your pages.','Put the files in your Google Drive.']],
sheet:['sheets','Save your table','Keep it safe. You need it at the end.',['Tap <b>Save CSV</b>.','Tap <b>Make chart</b> if you want a picture.','Put the file in your Google Drive.']]};
/* ---------- quiz questions about the way we work ---------- */
const QSHARED=[
['Why do we make an Empathy Map?',['To know the client better','To win a prize','To pick a color']],
['Why do we ask testers?',['To find what is not clear','To get a high score','To finish faster']],
['A tester does not understand. What do you do?',['Change your work and test again','Tell them they are wrong','Hide it']],
['In SparkLab, first you want…',['Many ideas','One perfect idea','No ideas']],
['You use a photo from the internet. First you…',['Check that you may use it','Say you made it','Cut off the name']],
['What goes in your Growth Log?',['What you did and your next goal','Your password','Your lunch']]];
window.PFLX_LIB={VIDS,TUTS,APPS,CL,EM,TECH,NEX,HELM,R,SAVE,QSHARED};
})();
