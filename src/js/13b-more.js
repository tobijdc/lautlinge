// ---- more to do: friends, attacks, the thief, the kraken, the ghost, the giant, drum, rhymes, pairs, race, tree house
// New games come one at a time: the next kind shows up only once the one before it has been played (NEWER, in order).
const NEWER=["drum","octo","ghost","memory","rhyme","race"],SINCE={drum:1,octo:2,ghost:3,memory:4,rhyme:4,race:0};
const openNew=()=>{const o=[];for(const k of NEWER){if(k==="race"&&!num("dragon"))break;if(lvl()<SINCE[k])break;o.push(k);if(!num("did:"+k))break}return o};
const newPlays=()=>NEWER.reduce((s,k)=>s+num("did:"+k),0);
// a place for "any" new game: the one not played yet stands at the region's first, the others take turns
function kindOf(o){if(o.s!=="any")return o.s;const u=openNew();if(!u.length)return null;const f=u.find(k=>!num("did:"+k));return f&&o.j===0?f:u[(o.i+newPlays())%u.length]}
const openKind=o=>o.s==="any"?openNew().length>o.j:lvl()>=NEEDS[o.s];
Object.assign(PICS,{wal:"🐋",wolke:"☁️",kino:"🎬",kuh:"🐄",papa:"👨",kamel:"🐫",wurm:"🪱",opa:"👴",ohr:"👂",uhr:"⏰"});
const ANYPIC={mund:"👄",schuh:"👟",tatze:"🐾",socke:"🧦",glocke:"🔔",tanne:"🎄",pfanne:"🍳",...Object.fromEntries(Object.values(START_WORDS).flat()),...PICS};
const BEATS={mama:2,oma:2,opa:2,lama:2,limo:2,salami:3,ananas:3,sofa:2,nase:2,banane:3,rose:2,esel:2,ufo:2,bus:1,ball:1,baum:1,nuss:1,melone:3,sonne:2,affe:2,maus:1,blume:2,boot:1,apfel:2,mond:1,loewe:2,lampe:2,igel:2,iglu:2,nudel:2,nest:1,elefant:3,erdbeere:3,fisch:1,frosch:1,fuchs:1,rakete:3,roboter:3,hund:1,hase:2,haus:1,hose:2,hut:1,wolke:2,wal:1,wurm:1,katze:2,kuh:1,kamel:2,kino:2,papa:2,pilz:1,pizza:2,pinguin:3,mund:1,schuh:1,tatze:2,socke:2,glocke:2,tanne:2,pfanne:2};
const RHYMES=[["nase","hase"],["rose","hose"],["maus","haus"],["hund","mund"],["kuh","schuh"],["katze","tatze"],["socke","glocke"],["tanne","pfanne"]];
// ---- what a Lautling does when it hits
const ATK={m:["❄️",150],a:["🍌",420],s:["💧",620],o:["🫧",300],l:["🧶",260],i:["✨",880],n:["💨",120],e:["💦",340],f:["🔥",200],b:["🍯",240],h:["🥕",520],r:["⚡",980],u:["🍃",180],w:["🌀",280],k:["🐾",460],p:["🪶",700]};
function strike(L,x,y,big){const[s,f]=ATK[L]||["⭐",400];for(let i=0;i<(big?26:14);i++){const e=document.createElement("i");e.className="atk";e.textContent=s;e.style.left=x+"px";e.style.top=y+"px";document.body.append(e);const a=Math.random()*6.28,r=(12+Math.random()*(big?46:26));e.animate([{transform:"translate(-50%,-50%) scale(.3)",opacity:1},{transform:`translate(calc(-50% + ${Math.cos(a)*r}vmin),calc(-50% + ${Math.sin(a)*r}vmin)) scale(${big?1.7:1.2}) rotate(${Math.random()*500-250}deg)`,opacity:1,offset:.6},{transform:`translate(calc(-50% + ${Math.cos(a)*r*1.2}vmin),calc(-50% + ${Math.sin(a)*r*1.2+16}vmin)) scale(.6) rotate(500deg)`,opacity:0}],{duration:650+Math.random()*350,easing:"ease-out"}).onfinish=()=>e.remove()}
 tone(f,0,.18,"square",.07,f*2.2);tone(f*1.5,.08,.22,"triangle",.09,f*.6)}
// throws a Lautling's tile at a point; back home when it was the wrong one
const centre=e=>{const b=e.getBoundingClientRect();return[b.left+b.width/2,b.top+b.height/2]};
async function throwTile(b,x,y,ok){const a=centre(b),h=`translate(${x-a[0]}px,${y-a[1]}px) rotate(720deg) scale(1)`;b.style.zIndex=30;sfx.fly();await b.animate([{transform:"none"},{transform:h}],{duration:460,easing:"ease-in",fill:"forwards"}).finished;
 if(ok){strike(b.dataset.l,x,y);sfx.hit()}else sfx.boing();b.animate([{transform:h},{transform:`translate(${(x-a[0])*.5}px,${-innerHeight*.5}px) rotate(300deg)`,offset:.5},{transform:"none"}],{duration:560,easing:"ease-out"}).finished.then(()=>{b.getAnimations().forEach(q=>q.cancel());b.style.zIndex=""})}
// ---- friends: who is beaten once comes along, and helps
const PALS=["raven","octo","ghost","giant"],PALPIC={raven:"raven",octo:"octo_joy",ghost:"ghost_joy",giant:"giant_joy"},PALHELP={raven:"🪙",octo:"⏳",ghost:"💡",giant:"💪"};
const pal=()=>PALS[num("pal")-1];
async function befriend(c,k){const first=!num("win:"+k);save({["win:"+k]:num("win:"+k)+1,...(first?{pal:PALS.indexOf(k)+1}:{})});if(!first)return;
 const e=document.createElement("div");e.className="newpal";e.innerHTML=`<div><img src="${src(PALPIC[k])}"><b>${PALHELP[k]}</b></div>`;$(".scene.on").append(e);sfx.evo();confetti(90);await c.say(300,"v_joins",300);await c.wait(700);e.remove()}
const followers=()=>{const t=team().filter(L=>!(rob&&rob.st==="flee"&&rob.L===L));return pal()?[pal(),...t]:t};
// ---- the thief: a raven snatches a Lautling and flies off with it through the region
let rob=null;
function thief(dt){const reach=(x,y,v)=>{const a=x-rob.x,b=y-rob.y,m=Math.hypot(a,b);if(m<v*dt+.5)return true;rob.x+=a/m*v*dt;rob.y+=b/m*v*dt;rob.flip=a<0;return false};
 if(rob.st==="come"){if(reach(hero.x,hero.y+2,95)){rob.st="flee";rob.rest=0;rob.tx=null;rob.safe=2.4;sfx.alert();puff(hero.x,hero.y-8,"#2b2f5a",10);speak(["v_raven"])}return}
 const r=region(hero.y);if(rob.safe>0)rob.safe-=dt; // off he goes, too fast to catch at first
 if(rob.rest>0){rob.rest-=dt}else if(rob.tx==null||reach(rob.tx,rob.ty,rob.safe>0?88:45)){if(rob.tx!=null)rob.rest=1.1;const p=shuffle(PATCH.filter(q=>q.r===r)).sort((a,b)=>Math.hypot(b.x-hero.x,b.y-hero.y)-Math.hypot(a.x-hero.x,a.y-hero.y))[Math.random()*3|0];rob.tx=p.x;rob.ty=p.y+4}
 if(!flying&&!(rob.safe>0)&&Math.hypot(rob.x-hero.x,rob.y-hero.y)<12){enter(()=>duel("raven"));return true}}
Object.assign(PLAY,{
 // four arms, four pictures: he takes aim at any of them, then throws the Lautling its word starts with
 octo(){scene("octo",async c=>{const pool=shuffle(known().filter(L=>n(L)&&START_WORDS[L])).sort((a,b)=>num("due:"+b)-num("due:"+a)),ls=[];for(const L of pool)if(ls.length<4&&!ls.some(x=>twins(x,L)))ls.push(L);
  const arms=shuffle(ls).map(L=>({L,w:pick(START_WORDS[L]),done:0})),body=$("#obody"),tray=$("#otray"),svg=$("#oarms"),P=innerWidth>innerHeight?[[16,26],[23,60],[84,42],[70,64]]:[[17,20],[17,48],[83,24],[83,48]];let aim=0,busy=true,miss=0,poke=Date.now(),t0=performance.now();
  const face=k=>body.innerHTML=`<img src="${src(k)}">`;face("octo");svg.setAttribute("viewBox",`0 0 ${innerWidth} ${innerHeight}`);$("#octo").querySelectorAll(".arm").forEach(e=>e.remove());
  arms.forEach((a,i)=>{const b=a.b=document.createElement("button");b.className="arm";b.innerHTML=a.w[1];b.style.left=P[i][0]+"%";b.style.top=P[i][1]+"%";b.onclick=()=>{if(!busy&&!a.done)target(i)};$("#octo").append(b)});
  tray.innerHTML=shuffle(ls).map(L=>`<button class="tile" data-l="${L}">${mon(L)}</button>`).join("");
  const word=()=>{poke=Date.now();return c.say("w_"+arms[aim].w[0],250,"w_"+arms[aim].w[0])},target=i=>{aim=i;miss=0;tray.querySelectorAll(".hintt").forEach(x=>x.classList.remove("hintt"));arms.forEach((a,j)=>a.b.classList.toggle("aim",j===i));return word()};
  $("#hear6").onclick=()=>{if(!busy)word()};
  (function draw(t){if(!c.on())return;const o=centre(body),u=Math.min(innerWidth,innerHeight)/100;svg.innerHTML=arms.map((a,i)=>{if(a.done)return"";const e=centre(a.b),w=Math.sin((t-t0)/420+i*1.7)*u*7,m=[(o[0]+e[0])/2+w,(o[1]+e[1])/2+u*12-Math.abs(w)],d=`M${o[0]} ${o[1]+u*6}Q${m[0]} ${m[1]} ${e[0]} ${e[1]}`;return`<path d="${d}" stroke="#10131c" stroke-width="${u*8.4}"/><path d="${d}" stroke="#ff8a2b" stroke-width="${u*6.4}"/>`}).join("");requestAnimationFrame(draw)})(t0);
  tray.querySelectorAll(".tile").forEach(b=>b.onclick=async()=>{if(busy)return;busy=true;poke=Date.now();const a=arms[aim],ok=b.dataset.l===a.L,[x,y]=centre(a.b),cry=c.say("l_"+b.dataset.l);await throwTile(b,x,y,ok);if(!c.on())return;
   if(!ok){miss++;slip(a.L,b.dataset.l);await cry;await c.say(150,"w_"+a.w[0],250,"l_"+a.L);if(miss>1)tray.querySelector(`[data-l="${a.L}"]`).classList.add("hintt");busy=false;return}
   a.done=1;a.b.classList.add("bang");face("octo_hit");$("#octo").classList.remove("quake");void $("#octo").offsetWidth;$("#octo").classList.add("quake");if(!miss)save({["due:"+a.L]:Math.max(0,num("due:"+a.L)-1)});await cry;await c.say("v_hit",150);a.b.remove();
   if(arms.every(q=>q.done)){face("octo_joy");did("octo");pay(2);await befriend(c,"octo");return cheers(c,2,["v_won_any"])}
   face("octo");busy=false;target(arms.findIndex(q=>!q.done))});
  await c.wait(400);await c.say(...(num("did:octo")<2?["v_octo",200,"v_arm",200]:[200]));busy=false;target(0);for(;;){await c.wait(1000);if(!busy&&Date.now()-poke>8000)await word()}})},
 // night: a small light follows his finger; behind which of the signs is the ghost? The one whose letter he hears
 ghost(){scene("night",async c=>{const box=$("#spots"),dark=$("#dark"),P=innerWidth>innerHeight?[[14,66],[33,48],[52,72],[69,46],[87,66]]:[[20,40],[74,36],[46,55],[20,72],[78,70]],props=["lantern","pumpkin","bush","rune","mush"];let got=0,busy=true,L=null,poke=0,waits=0;
  const light=(x,y)=>{dark.style.setProperty("--x",x+"px");dark.style.setProperty("--y",y+"px")};light(innerWidth/2,innerHeight/2);$("#night").onpointermove=$("#night").onpointerdown=e=>{light(e.clientX,e.clientY);dark.classList.remove("auto")};
  const bar=()=>$("#caught").innerHTML=[0,1,2,3].map(i=>star(i<got)).join("");bar();$("#hear7").onclick=()=>{if(!busy){poke=Date.now();c.say("l_"+L)}};
  function round(){waits=0;L=wanted();const ls=shuffle([L,...near_(L).slice(0,4)]);box.innerHTML=ls.map((x,i)=>`<button class="spot" data-l="${x}" style="left:${P[i][0]}%;top:${P[i][1]}%"><img src="${src(props[i])}"><b>${glyph(x,evo(x)&&num("did:ghost")>1&&Math.random()<.5)}</b></button>`).join("");
   box.querySelectorAll(".spot").forEach(b=>b.onclick=async()=>{if(busy)return;poke=Date.now();const x=b.dataset.l;if(x!==L){slip(L,x);sfx.boing();b.classList.add("no");setTimeout(()=>b.classList.remove("no"),600);if(++waits>1)hint();return c.say("l_"+x,250,"v_again","l_"+L)}
    busy=true;got++;bar();sfx.right();b.classList.add("found");b.insertAdjacentHTML("beforeend",`<img class="boo" src="${src("ghost_hit")}">`);confetti(20);save({["due:"+L]:Math.max(0,num("due:"+L)-1)});await c.say(200,"l_"+L,200);
    if(got>3){dark.classList.add("day");did("ghost");pay(2);await befriend(c,"ghost");return cheers(c,2,[pick(["v_super","v_great"])])}await c.wait(500);round();busy=false;poke=Date.now();c.say(200,"l_"+L,350,"l_"+L)});}
  const hint=()=>box.querySelector(`[data-l="${L}"]`)?.classList.add("glow");
  dark.classList.remove("day");dark.classList.add("auto");round();await c.wait(300);await c.say(...(num("did:ghost")<2?["v_ghost",150,"v_light",250]:[]),"l_"+L,350,"l_"+L);busy=false;poke=Date.now();for(;;){await c.wait(1000);if(!busy&&Date.now()-poke>8000){poke=Date.now();if(++waits>1||pal()==="ghost")hint();await c.say("l_"+L)}}})},
 // how many beats has the word? one stroke of the drum for each
 drum(){scene("drum",async c=>{const all=Object.keys(BEATS).filter(w=>buf["w_"+w]&&ANYPIC[w]),max=num("did:drum")?3:2;let round=0,w=null,hits=0,timer=0,busy=true,miss=0,last=null;const st=$("#stones"),bar=()=>$("#beats").innerHTML=[0,1,2,3].map(i=>star(i<round)).join("");
  $("#drumb").innerHTML=`<img src="${src("drum")}">`;$("#dpic").innerHTML="👏";st.innerHTML="";bar();
  const stones=(k,ghost)=>st.innerHTML=Array.from({length:Math.max(k,ghost||0)},(_,i)=>`<i class="${i<k?"on":""}"></i>`).join(""),say=()=>c.say("w_"+w,450,"w_"+w);
  async function next_(){hits=0;miss=0;const b=1+((round+(Math.random()*2|0))%max);w=pick(all.filter(x=>BEATS[x]===b&&x!==last));last=w;$("#dpic").innerHTML=ANYPIC[w];stones(0);await say();busy=false}
  $("#dpic").onclick=$("#hear8").onclick=()=>{if(!busy&&!hits)say()};
  $("#drumb").onpointerdown=()=>{if(busy||hits>4)return;hits++;hush();tone(110,0,.25,"sine",.4,55);tone(200,0,.06,"square",.08);stones(hits,miss>1?BEATS[w]:0);$("#drumb").animate([{transform:"scale(1.1,.86)"},{transform:"none"}],{duration:200});clearTimeout(timer);timer=setTimeout(check,1250)};
  async function check(){if(!c.on())return;busy=true;const k=BEATS[w];if(hits===k){round++;bar();sfx.right();for(const s of st.children)s.classList.add("yes");await c.say(150,"w_"+w,200);if(round>3){did("drum");pay(1);return cheers(c,1,[pick(["v_super","v_great"])])}await c.wait(250);return next_()}
   miss++;sfx.boing();await c.say("v_oops",150);hits=0;stones(0,k);const d=(buf["w_"+w].duration*1000)/k;c.say("w_"+w);for(let i=0;i<k;i++){stones(i+1,k);tone(110,0,.2,"sine",.3,55);await c.wait(Math.max(260,d))}await c.wait(700);stones(0,miss>1?k:0);await c.say("w_"+w);busy=false}
  await c.wait(300);await c.say(...say1("drum",300));next_()})},
 // no letters at all, only listening: which of the three sounds like it at the end?
 rhyme(){scene("rhyme",async c=>{let round=0,busy=true,A,B_,seen=[];const row=$("#rcards"),bar=()=>$("#rstars").innerHTML=[0,1,2].map(i=>star(i<round)).join("");bar();const ask=()=>c.say("v_rhyme","w_"+A);
  async function next_(){const p=shuffle(pick(RHYMES.filter(r=>!seen.includes(r))));seen.push(RHYMES.find(r=>r.includes(p[0])));[A,B_]=p;const no=shuffle(Object.keys(BEATS).filter(x=>buf["w_"+x]&&ANYPIC[x]&&BEATS[x]===BEATS[B_]&&!RHYMES.flat().includes(x))).slice(0,2);$("#rpic").innerHTML=ANYPIC[A];row.innerHTML=shuffle([B_,...no]).map(x=>`<button class="pcard" data-w="${x}">${ANYPIC[x]}</button>`).join("");
   row.querySelectorAll("button").forEach(b=>b.onclick=async()=>{if(busy)return;busy=true;const x=b.dataset.w;if(x===B_){b.classList.add("yes");sfx.right();round++;bar();await c.say(200,"w_"+A,150,"w_"+B_,200,"v_rhymes",300);if(round>2){did("rhyme");pay(2);return cheers(c,2,[pick(["v_super","v_great"])])}return next_()}
    b.classList.add("no");sfx.boing();await c.say("w_"+A,150,"w_"+x,200,"v_oops",150);b.classList.remove("no");b.classList.add("dim");await c.say("w_"+A);busy=false});
   await ask();for(const b of row.children){b.classList.add("lift");await c.say(150,"w_"+b.dataset.w);b.classList.remove("lift")}busy=false}
  $("#hear9").onclick=$("#rpic").onclick=()=>{if(!busy)ask()};await c.wait(300);next_()})},
 // pairs: first a Lautling and its big letter, later the big and the small one, later a picture and its first letter
 memory(){scene("memo",async c=>{const k=num("did:memory"),mode=k<2?0:k<4?1:(k%3),N=k<2?4:k<5?5:6,ls=[];for(const L of shuffle(known().filter(n)).sort((a,b)=>num("due:"+b)-num("due:"+a)))if(ls.length<N&&!ls.some(x=>twins(x,L)))ls.push(L);
  const cards=shuffle(ls.flatMap(L=>{const w=pick(START_WORDS[L]);return[[L,mode===2?`<span class="em">${w[1]}</span>`:mode===1?glyph(L,false):mon(L,false,""),mode===2?"w_"+w[0]:"l_"+L],[L,glyph(L,mode===1),"l_"+L]]}));let open=[],busy=true,left=ls.length;
  const g=$("#grid");g.style.setProperty("--n",cards.length);g.innerHTML=cards.map((x,i)=>`<button class="card" data-i="${i}"><span class="back"><img src="${src("egg")}"></span><span class="front">${x[1]}</span></button>`).join("");
  g.querySelectorAll(".card").forEach(b=>b.onclick=async()=>{if(busy||b.classList.contains("up"))return;b.classList.add("up");tone(500,0,.06,"triangle",.1);open.push(b);const x=cards[b.dataset.i],p=c.say(x[2]);if(open.length<2)return;busy=true;await p;const[a,d]=open;open=[];
   if(cards[a.dataset.i][0]===cards[d.dataset.i][0]){sfx.right();a.classList.add("ok");d.classList.add("ok");if(!--left){did("memory");pay(2);await c.wait(400);return cheers(c,2,[pick(["v_super","v_great"])])}}else{await c.wait(650);a.classList.remove("up");d.classList.remove("up")}busy=false});
  for(const b of g.children)b.classList.add("up");await c.say(...say1("memory",300));await c.wait(k<2?1500:900);for(const b of g.children)b.classList.remove("up");busy=false})},
 // on the dragon through the hoop with the right letter: three heights, all the time in the world, nothing to lose
 race(){scene("race",async c=>{const d=$("#rdra"),box=$("#hoops"),Y=[26,51,76];let lane=1,ok=0,L=null;d.innerHTML=`<img src="${src("d_fly")}"><img class="sit" src="${src(look_("sit"))}">`;const move=()=>d.style.top=Y[lane]+"%",bar=()=>$("#rgot").innerHTML=Array.from({length:7},(_,i)=>star(i<ok)).join("");move();bar();box.innerHTML="";
  $("#race").onpointerdown=e=>{if(e.target.closest("button"))return;const y=e.clientY/innerHeight*100;lane=Y.map((v,i)=>[Math.abs(v-y),i]).sort((a,b)=>a[0]-b[0])[0][1];move();tone(330+lane*-60,0,.08,"sine",.08)};$("#hear10").onclick=()=>c.say("l_"+L);
  await c.wait(300);await c.say(...say1("race",200));
  for(let w=0;w<9&&ok<7;w++){L=wanted();const ls=shuffle([L,...near_(L).slice(0,2)]),T=w<2?6800:5900,hs=ls.map((x,i)=>{const e=document.createElement("div");e.className="rhoop";e.style.top=Y[i]+"%";e.innerHTML=`<img src="${src("hoop")}"><b>${glyph(x,false)}</b>`;box.append(e);e.animate([{transform:"translate(0,-50%)"},{transform:`translate(${-innerWidth*1.5}px,-50%)`}],{duration:T,easing:"linear",fill:"forwards"}).onfinish=()=>e.remove();return e});c.say("l_"+L,700,"l_"+L);
   await c.wait(T*(1.04-.2)/1.5);const x=ls[lane];if(x===L){ok++;bar();sfx.coin();strike(L,...centre(d));hs[lane].classList.add("yes");save({coins:num("coins")+3,["due:"+L]:Math.max(0,num("due:"+L)-1)});await c.say("l_"+L)}else{slip(L,x);sfx.boing();d.classList.remove("quake");void d.offsetWidth;d.classList.add("quake");hs[ls.indexOf(L)].classList.add("yes");await c.say("l_"+x,200,"l_"+L)}await c.wait(900)}
  did("race");pay(2);cheers(c,2,[pick(["v_super","v_great"])])})}});
// ---- the stone giant, at the very top: small letters on his armour, each breaks under the big one
function giant(){scene("giant",async c=>{const ls=[];for(const L of shuffle(known().filter(n)).sort((a,b)=>num("due:"+b)-num("due:"+a)))if(ls.length<6)ls.push(L);const P=[[50,47],[24,42],[76,42],[37,66],[63,66],[50,80]],body=$("#gbody"),tray=$("#gtray");let i=0,busy=true,miss=0,poke=Date.now(),waits=0;
 const face=k=>$("#gface").src=src(k);face("giant");$("#plates").innerHTML=ls.map((L,j)=>`<b class="plate" style="left:${P[j][0]}%;top:${P[j][1]}%">${glyph(L,true)}</b>`).join("");const plates=[...$("#plates").children];
 const sound=()=>{poke=Date.now();return c.say("l_"+ls[i])};$("#hear11").onclick=()=>{if(!busy)sound()};body.onclick=()=>{if(!busy)sound()};
 function turn(){miss=0;waits=0;plates.forEach((p,j)=>p.classList.toggle("aim",j===i));tray.innerHTML=shuffle([ls[i],...near_(ls[i]).slice(0,2)]).map(L=>`<button class="tile" data-l="${L}">${mon(L,false)}</button>`).join("");tray.querySelectorAll(".tile").forEach(b=>b.onclick=()=>fire(b));poke=Date.now();busy=false}
 async function fire(b){if(busy)return;busy=true;const L=ls[i],ok=b.dataset.l===L,[x,y]=centre(plates[i]),cry=c.say("l_"+b.dataset.l);await throwTile(b,x,y,ok);if(!c.on())return;
  if(!ok){miss++;slip(L,b.dataset.l);await cry;await c.say(200,"l_"+L);if(miss>1)tray.querySelector(`[data-l="${L}"]`).classList.add("hintt");busy=false;return}
  plates[i].classList.add("bang");face("giant_hit");$("#giant").classList.remove("quake");void $("#giant").offsetWidth;$("#giant").classList.add("quake");await cry;await c.say(pick(["v_hit","v_hit2"]),150);if(++i<ls.length){face("giant");return turn()}
  face("giant_joy");plates.forEach(p=>p.remove());tray.innerHTML="";const first=!num("win:giant");save({charge:0});await befriend(c,"giant");sfx.win();confetti(120);await c.say(200,"v_won_any",300);if(first)return party("v_party2");goWorld()}
 tray.innerHTML="";sfx.grr();await c.wait(500);await c.say(num("win:giant")>1?300:"v_giant",200);turn();for(;;){await c.wait(1000);if(!busy&&Date.now()-poke>6000){if(++waits>2)tray.querySelector(`[data-l="${ls[i]}"]`)?.classList.add("hintt");await sound()}}})}
// ---- the tree house: coins buy furniture, he puts it where he likes
const GOODS=[["teppich",10,50,97,36],["lampe",10,10,84,16],["blume",15,91,82,15],["baer",15,31,97,15],["sofa",20,74,86,30],["bett",25,24,85,30],["karte",20,15,44,18],["rakete",25,86,48,13],["fische",30,62,80,21],["gitarre",30,40,82,12],["rohr",35,92,97,18],["pokal",40,49,79,11]];
const NAMES={baer:"BÄR",fische:"FISCHE",rohr:"FERNROHR"};
const inRoom=k=>num("h:"+k)===1,stored=k=>num("h:"+k)===2,anyStored=()=>GOODS.some(([k])=>stored(k));
function house(){inWorld=false;scene("house",async c=>{const room=$("#room"),shop=$("#shop");let drag=null,busy=0,hideBox=false;
 const vmin=()=>Math.min(innerWidth,innerHeight);
 const nearChest=(v,e,chest)=>{const C=chest.getBoundingClientRect(),R=room.getBoundingClientRect(),m=vmin()*.045,ax=R.left+parseFloat(e.style.left)*R.width/100,ay=R.top+parseFloat(e.style.top)*R.height/100;return(v.clientX>C.left-m&&v.clientX<C.right+m&&v.clientY>C.top-m&&v.clientY<C.bottom+m)||(ax>C.left-m*.4&&ax<C.right+m*.4&&ay>C.top-m*.4&&ay<C.bottom+m*.4)};
 function bar(){const list=[...(hideBox?[]:GOODS.filter(([k])=>stored(k))),...GOODS.filter(([k])=>!num("h:"+k))];shop.hidden=!list.length;
  shop.innerHTML=list.map(([k,p])=>stored(k)?`<button data-k="${k}" class="inchest"><i><img src="${src("chest")}"></i><img src="${src("h_"+k)}"><span>${NAMES[k]||k.toUpperCase()}</span></button>`:`<button data-k="${k}" class="${num("coins")<p?"dear":""}"><img src="${src("h_"+k)}"><span>${NAMES[k]||k.toUpperCase()}</span><em><img src="${src("coin")}">${p}</em></button>`).join("");
  shop.querySelectorAll("button").forEach(b=>b.onclick=()=>{if(busy||drag)return;const k=b.dataset.k;if(stored(k)){busy=1;save({["h:"+k]:1});draw();const e=room.querySelector(`[data-k="${k}"]`);e&&e.animate([{transform:"translate(-50%,-100%) scale(.2)",opacity:0},{transform:"translate(-50%,-100%) scale(1.1)",opacity:1,offset:.7},{transform:"translate(-50%,-100%)"}],{duration:320,easing:"ease-out"});tone(660,0,.08,"sine",.1);tone(880,.07,.14,"triangle",.12);if(buf["w_"+k])c.say("w_"+k);setTimeout(()=>busy=0,280);return}
   const g=GOODS.find(x=>x[0]===k);if(num("coins")<g[1]){sfx.boing();return c.say("v_poor")}save({coins:num("coins")-g[1],["h:"+k]:1});sfx.win();confetti(40);draw();c.say(200,"v_buy",...(buf["w_"+k]?[150,"w_"+k]:[]))})}
 function pack(k,e,chest){save({["h:"+k]:2});const R=room.getBoundingClientRect(),C=chest.getBoundingClientRect(),dx=C.left+C.width/2-R.left-parseFloat(e.style.left)*R.width/100,dy=C.top+C.height*.4-R.top-parseFloat(e.style.top)*R.height/100;e.style.zIndex=110;e.style.pointerEvents="none";
  tone(170,0,.14,"sine",.2,70);const a=e.animate([{transform:"translate(-50%,-100%)"},{transform:`translate(calc(-50% + ${dx}px),calc(-100% + ${dy}px)) scale(.22)`,opacity:.2}],{duration:200,easing:"ease-in",fill:"forwards"});chest.animate([{scale:1},{scale:1.14,offset:.45},{scale:1}],{duration:280,easing:"ease-out"});
  a.finished.catch(()=>{}).then(()=>{e.remove();chest.classList.remove("hot");chest.classList.add("has");chest.classList.toggle("open",!hideBox);if(c.on())bar()})}
 function draw(){drag=null;$("#purse").innerHTML=`<img src="${src("coin")}">${num("coins")}`;room.innerHTML=`<img class="me" src="${src(look_("w01"))}">${pal()?`<img class="mypal" src="${src(PALPIC[pal()])}">`:""}<button id="chest" class="${anyStored()?"has":""}${anyStored()&&!hideBox?" open":""}" aria-label="Kiste"><img src="${src("chest")}"><img src="${src("chestopen")}"></button>`;
  const chest=$("#chest");chest.onclick=()=>{if(drag||busy||!anyStored())return;hideBox=!hideBox;busy=1;setTimeout(()=>busy=0,250);shop.scrollLeft=0;draw();if(!hideBox){const f=shop.querySelector(".inchest");if(f){f.classList.remove("hint");void f.offsetWidth;f.classList.add("hint")}}};
  for(const[k,p,x,y,w]of GOODS)if(inRoom(k)){const e=document.createElement("button");e.className="good";e.dataset.k=k;e.innerHTML=`<img src="${src("h_"+k)}">`;const at=(X,Y)=>{e.style.left=X+"%";e.style.top=Y+"%";e.style.setProperty("--z",k==="teppich"?1:k==="karte"?2:Math.round(Y)+3)};e.style.width=w+"vmin";at(num("hx:"+k)||x,num("hy:"+k)||y);let s=null,q=[0,0];
   e.onpointerdown=v=>{if(drag||!v.isPrimary)return;e.setPointerCapture(v.pointerId);drag=k;s=[v.clientX,v.clientY];q=[parseFloat(e.style.left),parseFloat(e.style.top)];e.classList.add("held");chest.classList.add("ready")};
   e.onpointermove=v=>{if(!s||drag!==k)return;at(Math.max(4,Math.min(96,q[0]+(v.clientX-s[0])/room.clientWidth*100)),Math.max(24,Math.min(99,q[1]+(v.clientY-s[1])/room.clientHeight*100)));const h=nearChest(v,e,chest);if(h!==chest.classList.contains("hot"))chest.classList.toggle("hot",h)};
   e.onpointerup=v=>{if(!s||drag!==k)return;const d=Math.hypot(v.clientX-s[0],v.clientY-s[1]),h=d>=10&&nearChest(v,e,chest);s=null;drag=null;e.classList.remove("held");chest.classList.remove("ready");if(h)return pack(k,e,chest);chest.classList.remove("hot");save({["hx:"+k]:+parseFloat(e.style.left).toFixed(1),["hy:"+k]:+parseFloat(e.style.top).toFixed(1)});if(d<10&&buf["w_"+k])c.say("w_"+k)};
   e.onpointercancel=()=>{if(!s||drag!==k)return;s=null;drag=null;e.classList.remove("held");chest.classList.remove("ready","hot");at(q[0],q[1])};room.append(e)}
  bar()}
 draw();await c.wait(200);if(!num("did:house")){did("house");await c.say("v_house")}})}
