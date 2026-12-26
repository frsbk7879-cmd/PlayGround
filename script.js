const $=s=>document.querySelector(s);
let state={hearts:0,energy:5,score:0,date:1};
const rivals=[
 {name:'MELODY',role:'THE POPSTAR RIVAL',head:'#ffcae8',hair:'#8d55c7',body:'#ef72b6',bg:'linear-gradient(#ff9ed0 0 72%,#75c982 72%)',line:"Hey! I was saving you a front-row seat. Want to grab a sweet snack?",tag:'Sweet moment',feature:'Microphone star',ears:'headphones'},
 {name:'ALLI',role:'THE ARCADE ACE',head:'#ffc6a5',hair:'#ec6c87',body:'#6a73dc',bg:'linear-gradient(#9c83e8 0 72%,#66bba0 72%)',line:'Winner buys snacks. Loser... also buys snacks. Fancy a match?',tag:'High score',feature:'Arcade visor',ears:'goggles'},
 {name:'NOVA',role:'THE STAR GARDENER',head:'#bce59b',hair:'#4e9c62',body:'#ed84b8',bg:'linear-gradient(#8ecbff 0 72%,#79bb69 72%)',line:'I saved you the best view. The stars are almost as bright as you.',tag:'Starlight',feature:'Moon blossom',ears:'buds'},
 {name:'JUJU',role:'THE MAGIC EXPLORER',head:'#efcda8',hair:'#72513f',body:'#e7a84d',bg:'linear-gradient(#6eb2cf 0 72%,#5aaa74 72%)',line:'I found a mysterious route through the old district. Come with me?',tag:'Secret route',feature:'Spirit mask',ears:'horns'}
];
const choiceSets=[
 [{text:'Share a sundae',sub:'+2 heart · cozy',gain:2,score:120},{text:'Challenge to race',sub:'+1 heart · playful',gain:1,score:100},{text:'Say you are busy',sub:'-1 heart · distant',gain:-1,score:40}],
 [{text:'Take the first move',sub:'+2 heart · bold',gain:2,score:140},{text:'Let them win',sub:'+1 heart · sweet',gain:1,score:110},{text:'Joke about snacks',sub:'+1 heart · funny',gain:1,score:95}],
 [{text:'Wish on a star',sub:'+2 heart · dreamy',gain:2,score:150},{text:'Talk about planets',sub:'+1 heart · curious',gain:1,score:105},{text:'Pick a flower',sub:'+1 heart · gentle',gain:1,score:100}],
 [{text:'Follow their lead',sub:'+2 heart · trusting',gain:2,score:130},{text:'Ask for their story',sub:'+2 heart · caring',gain:2,score:145},{text:'Head back early',sub:'-1 heart · reserved',gain:-1,score:50}]
];
function show(id){document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));$(id).classList.add('active')}
function renderStats(){['heartsStat','resultHearts'].forEach(id=>$(('#'+id)).textContent=state.hearts);$('#energyStat').textContent=state.energy;$('#gameEnergy').textContent=state.energy;$('#scoreStat').textContent=state.score}
function renderHearts(){let h='';for(let i=0;i<5;i++)h+=`<i class="heart-dot ${i<Math.max(0,Math.min(5,state.hearts))?'on':''}"></i>`;$('#heartsTrack').innerHTML=h}
function startDate(){
 if(state.energy<=0){state.energy=5}
 const r=rivals[(state.date-1)%rivals.length];
 $('#rivalName').textContent=r.name;$('#rivalRole').textContent=r.role;$('#dialogueBg').style.background=r.bg;
 $('#rivalHead').style.background=r.head;$('.rival-hair').style.background=r.hair;$('#rivalBody').style.background=r.body;
 $('#dialogueText').textContent=r.line;$('#dayLabel').textContent='DATE '+state.date;$('#locationLabel').textContent=['CAFE DISTRICT','ARCADE CENTRAL','MOONLIGHT PARK','OLD TOWN'][state.date-1]||'STAR DISTRICT';
 renderHearts();let html='';choiceSets[(state.date-1)%choiceSets.length].forEach((c,i)=>html+=`<button class="choice" data-i="${i}"><b>${c.text}</b><small>${c.sub}</small></button>`);$('#choices').innerHTML=html;
 document.querySelectorAll('.choice').forEach(btn=>btn.onclick=()=>choose(Number(btn.dataset.i)));
 show('#gameScreen');
}
function choose(i){
 const r=rivals[(state.date-1)%rivals.length],choices=choiceSets[(state.date-1)%choiceSets.length],c=choices[i];
 state.hearts=Math.max(0,Math.min(5,state.hearts+c.gain));state.score+=c.score;state.energy=Math.max(0,state.energy-1);
 const reactions=['That was... not exactly what I hoped for.','I like where this is going.','That was so us! Your answer made me smile.'];
 $('#resultKicker').textContent=c.gain>0?r.tag:'A QUIET ENDING';$('#resultTitle').textContent=c.gain>1?'Perfect Match!':c.gain>0?'Sweet Moment!':'Friendship Date';
 $('#resultText').textContent=c.gain>0?`${r.name} smiles. Maybe this rivalry has a softer side.`:`${r.name} nods politely. There's always another date.`;
 $('#resultAvatar').textContent=r.name[0];$('#resultAvatar').style.background=r.head;$('#resultHearts').textContent=state.hearts;$('#resultScore').textContent=state.score;
 renderStats();renderHearts();show('#resultScreen');
}
$('#playBtn').onclick=startDate;$('#continueBtn').onclick=()=>{state.date++;startDate()};$('#backBtn').onclick=()=>show('#homeScreen');
$('#menuBtn').onclick=()=>$('#menuPanel').classList.add('open');$('#menuClose').onclick=()=>$('#menuPanel').classList.remove('open');
$('#resetBtn').onclick=()=>{state={hearts:0,energy:5,score:0,date:1};renderStats();renderHearts();$('#menuPanel').classList.remove('open');show('#homeScreen')};
$('#soundBtn').onclick=e=>{e.currentTarget.textContent=e.currentTarget.textContent==='♪'?'×':'♪'};
renderStats();renderHearts();
