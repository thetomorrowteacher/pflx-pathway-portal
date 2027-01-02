// A look is a background picture and colors for a course or a series of courses.
// In a course file: look:'wood'. Pictures come from the original Makerspace and AutoWorld Google Slides (docs/INDUSTRIAL_DESIGNER_COURSES.md).
// frame: lines and glow. label: small titles. btn: main buttons (dark words on top). h: big title, [fill, edge].
// card: boxes. bg: menus and pop-ups. All are six-digit hex. card is used at 82% so the picture shows a little.
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)).join(',');
const look=(bg,logo,o)=>({bg:'lk-'+bg,logo:logo==='autoworld'?['lk-logo-autoworld','AutoWorld']:['lk-logo-makers','Maker’s Space'],v:{
 frame:o.frame,fr:rgb(o.frame),line:`rgba(${rgb(o.frame)},.38)`,mag:o.label,lb:rgb(o.label),rec:o.btn,sup:o.btn,bt:rgb(o.btn),supSoft:`rgba(${rgb(o.btn)},.14)`,
 recInk:o.bg,h:o.h[0],hs:o.h[1],soft:`rgba(${rgb(o.card)},.82)`,soft2:`rgba(${rgb(o.frame)},.22)`,bg:o.bg,nv:rgb(o.bg),mute:o.mute}});
module.exports={
 makers:look('makers','makers',{frame:'#3ff0ff',label:'#ff7df3',btn:'#4deaff',h:['#8d0f9c','#ffd9fb'],card:'#1a1442',bg:'#0b0820',mute:'#c3c4e6'}),
 robots:look('robots','autoworld',{frame:'#ff5a52',label:'#ffa08c',btn:'#ff8478',h:['#a8121a','#ffffff'],card:'#2c171b',bg:'#12090c',mute:'#d8c8c8'}),
 wood:look('wood','makers',{frame:'#eab05a',label:'#ffd08a',btn:'#f4b95e',h:['#74430f','#ffeccd'],card:'#3b2311',bg:'#190e06',mute:'#e0cdb4'}),
 metal:look('metal','makers',{frame:'#c9d8e6',label:'#8fe0ff',btn:'#d5e4f1',h:['#47545f','#ffffff'],card:'#2a323a',bg:'#0e1216',mute:'#c9d1d9'}),
 steam:look('steam','makers',{frame:'#ffb64a',label:'#8fe0c8',btn:'#ffc35c',h:['#22603f','#ffe29a'],card:'#1f2c24',bg:'#0a120d',mute:'#c9d6c8'}),
 earth:look('earth','makers',{frame:'#9ad673',label:'#ffc46b',btn:'#aee08a',h:['#35641f','#ffe9b8'],card:'#33260f',bg:'#140e06',mute:'#dbd2b8'}),
 toys:look('toys','makers',{frame:'#ffd24a',label:'#ff9ccb',btn:'#6fe6cd',h:['#a3247c','#ffffff'],card:'#2c1d40',bg:'#120a1e',mute:'#d6cbe6'}),
 fashion:look('fashion','makers',{frame:'#ff9bd3',label:'#ffc978',btn:'#ffabd9',h:['#82277e','#ffe3f4'],card:'#361a47',bg:'#170a24',mute:'#e2cde6'})
};
