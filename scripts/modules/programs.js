// Programs that a course can use in place of Nexus Studio (course field: own:[PRG.unity]).
//   n name · btn button words · url · need shown on the first page · tut help videos (TUTS keys in modules/core/lib.js)
//   map: [grid columns, grid areas, {area: label}] draws the program's window, so a step can light up the right part
const PC='It needs a computer. It does not run on a Chromebook or an iPad. No computer? Ask your host.';
module.exports={
unity:{n:'Unity',btn:'Get Unity',url:'https://unity.com/download',need:PC,tut:['unity','unity2'],
 map:['1fr 1.7fr 1.2fr','"play play play" "tree view look" "files files look"',{play:'Play button',tree:'Hierarchy',view:'Scene',look:'Inspector',files:'Project and Console'}]},
unreal:{n:'Unreal Engine',btn:'Get Unreal Engine',url:'https://www.unrealengine.com/download',need:'It needs a strong computer with a good graphics card. It does not run on a Chromebook or an iPad. No computer? Ask your host.',tut:['unreal'],
 map:['1.9fr 1fr','"bar bar" "view list" "view look" "files files"',{bar:'Toolbar: modes, add, Play',view:'Viewport',list:'Outliner',look:'Details',files:'Content Drawer'}]},
godot:{n:'Godot',btn:'Get Godot',url:'https://godotengine.org/download/',need:'It is free and small. You do not need an account. '+PC,tut:['godot','godot2'],
 map:['1fr 1.8fr 1.1fr','"top top play" "tree view look" "files view look" "low low low"',{top:'2D · 3D · Script',play:'Run buttons',tree:'Scene',files:'FileSystem',view:'Your level',look:'Inspector',low:'Bottom panel'}]},
fl:{n:'FL Studio',btn:'Get FL Studio',url:'https://www.image-line.com/fl-studio-download/',need:'It needs a Windows or Mac computer. The free trial can export your song. But it can’t open a saved project again. So export before you close it!',tut:['fl','fl2'],
 map:['1fr 1.3fr 1.5fr','"bar bar bar" "files rack list" "files notes mix"',{bar:'Play, PAT or SONG, tempo, pattern',files:'Browser',rack:'Channel Rack · F6',list:'Playlist · F5',notes:'Piano roll · F7',mix:'Mixer · F9'}]},
tinkercad:{n:'Tinkercad',btn:'Open Tinkercad',url:'https://www.tinkercad.com/',need:'It is free. It runs in your browser. Ask your host for the class code.',tut:['tinker'],
 map:['1fr 2.2fr 1.1fr','"view plane top" "view plane shapes"',{top:'Group and Export',view:'Turn the view',plane:'Workplane',shapes:'Shapes'}]},
slicer:{n:'Flash Studio',btn:'Open the guide',url:'https://wiki.flashforge.com/en/Flash-Studio/Desktop/quick-start-guide',need:'It needs a Windows or Mac computer. Its old name is Orca-Flashforge.',tut:[],
 map:['1.1fr 2.2fr','"tabs go" "set tools" "set plate"',{tabs:'Prepare and Preview',go:'Slice and export',set:'Printer, filament, process',tools:'Tools',plate:'The plate'}]},
codehs:{n:'CodeHS',btn:'Open CodeHS',url:'https://codehs.com/sandbox',need:'It runs in your browser. Sign in with your class account. No account? Ask your host.',tut:[],
 map:['1.2fr 1fr','"bar run" "code world"',{bar:'Program name and Share',run:'Run and Docs',code:'Your code',world:'What your code does'}]},
scratch:{n:'Scratch',btn:'Open Scratch',url:'https://scratch.mit.edu/projects/editor/',need:'It is free. It runs in your browser. You can start with no account.',tut:['scratch','scratch2'],
 map:['1fr 1.5fr 1.2fr','"tabs tabs go" "blocks code stage" "blocks code list"',{tabs:'File · Code · Costumes · Sounds',go:'Green flag and Stop',blocks:'Blocks',code:'Your code',stage:'Stage',list:'Sprites and Backdrops'}]},
arcade:{n:'MakeCode Arcade',btn:'Open MakeCode Arcade',url:'https://arcade.makecode.com/',need:'It is free. It runs in your browser. You do not need an account.',tut:['mc','mc2'],
 map:['1.1fr .9fr 1.7fr','"top top top" "sim tools code" "low low low"',{top:'Home · Share · Blocks or JavaScript',sim:'Simulator',tools:'Blocks',code:'Your code',low:'Name and Save'}]},
gimkit:{n:'Gimkit Creative',btn:'Open Gimkit',url:'https://www.gimkit.com/',need:'It runs in your browser. Sign in with your class account. No account? Ask your host.',tut:['gim','gim2'],
 map:['2.2fr 1fr','"world add" "world set"',{world:'Your map',add:'Add',set:'Settings'}]},
codeorg:{n:'Code.org',btn:'Open Code.org',url:'https://studio.code.org/',need:'It is free. It runs in your browser. Sign in with your class account. No account? Ask your host.',tut:[],
 map:['1.1fr .9fr 1.6fr','"top top top" "play tools code"',{top:'Name and Share',play:'Play area and Run',tools:'Blocks',code:'Your code'}]}};
