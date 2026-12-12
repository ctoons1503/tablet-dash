window.ARENA_BASE=(document.currentScript&&document.currentScript.src)||location.href;
(function(){
var hero=document.querySelector('#app .hero');
if(!hero||!document.getElementById('meS')||hero.querySelector('.arena'))return;
var style=document.createElement('style');
style.textContent=`
:root{--bg:#050915;--dim:#a5bbd4;--txt:#eef6ff;--c:#55f4ff;--line:#294562}
body{background:radial-gradient(ellipse at 12% 30%,#073554,transparent 55%),radial-gradient(ellipse at 96% 20%,#401734,transparent 45%),#050915}
#app{padding:2.5vh 2.2vw 5.4vh;gap:1.2vh}
.top{font-size:1.12vw;letter-spacing:.14em;color:white}
#hdr:before{content:'JARVIS';font-weight:700;letter-spacing:.21em;color:white;margin-right:1.6vw;padding-right:1.6vw;border-right:1px solid #54718d}
.chip{border-radius:3px;padding:.42em 1.4em;background:#13304b80}
.hero{position:relative;isolation:isolate;overflow:hidden;border-radius:1.3vw;background:linear-gradient(110deg,#033d65,#071327 44%,#110f24 55%,#631632);border:1px solid #456080;box-shadow:0 12px 32px #0005;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);gap:0;padding:1.4vh 0}
.arena{position:absolute;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none}
.team{--tone:#62faff;text-align:center!important;min-width:0;text-shadow:0 3px 8px #0009}
.team.r{--tone:#e788ff}
.team .nm{font-size:1.85vw;color:white;font-weight:700;letter-spacing:.12em}
.team .sc,#opS{font:italic 900 min(8vw,13vh)/1.03 Arial,sans-serif;letter-spacing:-.055em;color:var(--tone)!important;text-shadow:0 0 28px color-mix(in srgb,var(--tone) 50%,transparent),0 6px 0 #020a1770}
.team .sub{display:inline-block;padding:.2em 1em;color:white;background:#040d20b8;border-radius:2em;font-size:1.32vw;letter-spacing:.08em;border:1px solid #ffffff30}
.ring{width:min(22vw,31vh);height:min(22vw,31vh);border-radius:50%;background:radial-gradient(circle,#102b48,#03091a 48%,#196287 50%,#020b19 54%,#091b30 65%,transparent 66%);box-shadow:0 0 45px #47dfff42,inset 0 0 15px #8ef7ff66}
.ring:before{content:'';position:absolute;inset:6%;border-radius:50%;background:repeating-conic-gradient(#c1fcff 0 1deg,transparent 1deg 4deg);-webkit-mask:radial-gradient(transparent 64%,black 65%);animation:rot 60s linear infinite}
.ring svg{filter:drop-shadow(0 0 4px #32ddff88)}#lbl{color:#cbe5f7;font-size:1vw}#val{font-size:2.7vw;text-shadow:0 0 18px #00ddff}
.dt{height:3px;width:1.25vw;border-radius:0}
.pn{border-radius:.8vw;border:1px solid #354765;background:linear-gradient(125deg,#112038,#0a1224);padding:1.2vh 1.25vw}
.pn:before,.pn:after{display:none}
.say{font-size:1.45vw;background:linear-gradient(90deg,#104764,#0c1930 70%,#25172f);border:0;border-left:4px solid cyan;border-radius:.3vw}
.say:before{display:block;position:static;content:'J  /  AI';color:#7ffaff;font:700 1vw Orbitron,sans-serif;width:auto;height:auto;margin-right:1vw;padding-right:1vw;border:0;border-right:1px solid #598ba8}
.grid{gap:1vw;grid-template-columns:1fr 1.12fr 1fr}
.grid .pn{overflow:auto;scrollbar-width:none;--accent:#54eaff}
.grid .pn:nth-child(2){--accent:#ba9aff}.grid .pn:last-child{--accent:#ff927e}
.pn h3{color:white;font:700 1.04vw Orbitron,sans-serif;letter-spacing:.11em;margin:0 0 .65vh;padding:.45vh 0 1.1vh;border-bottom:1px solid #ffffff22}
.pn h3:before{content:'';display:inline-block;width:.43vw;height:.85em;background:var(--accent);box-shadow:0 0 12px var(--accent);transform:skew(-18deg);margin-right:.7vw}
.rw{font-size:min(1.42vw,2.37vh);line-height:1.33;padding:.23vh .45vw;border-radius:3px}
.rw:nth-child(odd){background:#ffffff05}.rw.me{margin:0;background:linear-gradient(90deg,#12607e,#15405c);color:white}
.rw.yet{color:#e3dcff}.rw .pts{font-weight:700;color:var(--accent)}#lg .rw:nth-child(even){border-color:#384458!important}
.rank,.pos{display:inline-block;color:var(--accent);font:bold .9em monospace;width:2.2em}.pos{width:3.4em}
@media(orientation:portrait){html,body{overflow:auto}#app{height:auto;display:flex;flex-direction:column;padding-top:28px;padding-bottom:60px}.top,.pn h3,.say{font-size:2.3vw}.grid{grid-template-columns:1fr}.rw{font-size:4vw}.team .nm,.team .sub{font-size:2.3vw}.pn{padding:3vw}.team .sc,#opS{font-size:10vw}.ring{width:29vw;height:29vw}#lbl{font-size:1.5vw}}
@media(prefers-reduced-motion:reduce){.ring:before,.spin,.rspin{animation:none}}
`;
document.head.appendChild(style);
var art='<svg class="arena" viewBox="0 0 1200 320" preserveAspectRatio="none"><defs><filter id="haze"><feGaussianBlur stdDeviation="13"/></filter><pattern id="crowd" width="19" height="13" patternUnits="userSpaceOnUse"><circle cx="2" cy="3" r="1" fill="#fff"/><circle cx="11" cy="9" r="1.3" fill="#fff8"/></pattern></defs>';
for(var k=0;k<2;k++){
var col=k?'#af42ff':'#ff2035';
art+='<g transform="'+(k?'translate(1200 0) scale(-1 1)':'')+'"><path d="M0 52 Q220 160 600 137V224 Q240 238 0 152Z" fill="url(#crowd)" opacity=".4"/><path d="M0 135 Q200 229 600 195" fill="none" stroke="'+col+'" stroke-width="3"/><path d="M0 30 L116 48 520 300 280 310Z" fill="'+col+'" opacity=".28" filter="url(#haze)"/><g transform="translate(15 20) skewY(12)"><rect width="145" height="26" fill="'+col+'" filter="url(#haze)"/>';
for(var i=0;i<36;i++)art+='<rect x="'+(i%12*12)+'" y="'+(Math.floor(i/12)*9)+'" width="8" height="5" rx="1" fill="#fff"/>';
art+='</g></g>';
}
for(i=-14;i<=14;i++)art+='<path d="M'+(600+i*18)+' 199 L'+(600+i*105)+' 320" stroke="#e69aff" opacity=".24"/>';
for(i=0;i<7;i++)art+='<path d="M0 '+(201+i*i*3.2)+'h1200" stroke="#ffe8cf" opacity=".18"/>';
hero.insertAdjacentHTML('afterbegin',art+'</svg>');
function format(){
document.querySelectorAll('#stand .rw span:first-child,#ros .rw span:first-child').forEach(function(el){
if(el.children.length)return;
var parts=el.textContent.match(/^(\S+)\s+(.+)$/);if(!parts)return;
var b=document.createElement('b');b.className=el.closest('#stand')?'rank':'pos';b.textContent=parts[1];el.textContent=parts[2];el.prepend(b);
});}
['stand','ros'].forEach(function(id){new MutationObserver(format).observe(document.getElementById(id),{childList:true})});format();
})();
if(document.querySelector('.arena')){var leagueStyle=document.createElement('style');leagueStyle.textContent='#lg .rw{line-height:1.18;padding-block:.12vh}';document.head.appendChild(leagueStyle);}
(function(){
var team=document.querySelector('.hero .team:not(.r)');
if(!team||team.querySelector('.crest'))return;
var badge=document.createElement('img');badge.className='crest';badge.alt='MFAM1503 Fantasy Football';badge.src=new URL('icon.png',window.ARENA_BASE).href;
team.prepend(badge);
var css=document.createElement('style');
css.textContent='.hero{background:linear-gradient(110deg,#740916,#190d19 44%,#071327 55%,#034069)}.team:not(.r){position:relative;padding-left:45%;--tone:#ff565b}.crest{clip-path:polygon(50% 1%,61% 5%,68% 10%,80% 12%,85% 9%,85% 14%,96% 18%,96% 39%,100% 40%,98% 52%,100% 67%,92% 66%,88% 75%,92% 81%,83% 79%,74% 88%,50% 99%,26% 88%,17% 79%,8% 81%,12% 75%,8% 66%,0 67%,2% 52%,0 40%,4% 39%,4% 18%,15% 14%,15% 9%,20% 12%,32% 10%,39% 5%);position:absolute;width:min(45%,25vh);height:auto;left:23%;top:50%;transform:translate(-50%,-50%);filter:drop-shadow(0 0 12px #ff122599)}#meN{font-size:1.45vw}#meS{font-size:min(6vw,10vh)}#meSub{font-size:1.12vw}@media(orientation:portrait){.team:not(.r){padding:0}.crest{position:static;transform:none;width:65%;height:auto}#meSub,#meN{font-size:2.1vw}}';
document.head.appendChild(css);
})();



(function(){
 if(window.__jvField)return;
 var c=document.createElement('canvas'),g=c.getContext('2d'),tau=Math.PI*2;
 c.style.cssText='position:fixed;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:2147483646';
 c.setAttribute('aria-hidden','true');
 (document.body||document.documentElement).appendChild(c);
 var packs={
 christmas:['#ff4863 #3dffa1 #ffcf62 #599aff #ff88cc',[],70],
 winter:['',[],90],newyear:['#ffce62 #fff #abc2d4',['confetti'],60],
 valentine:['#ff5682 #ffa9cf #fff',['💗','💕','❤️'],26],
 halloween:['#ff8500 #bd66ff #65ff46',['🦇','🍂','🎃'],22],
 gameday:['#aec7da #fff #758dab',['🏈','🏴‍☠️'],16]};
 var w,h,p,stars=[],last=0,frame,reduce=matchMedia('(prefers-reduced-motion: reduce)');
 function size(){
   w=innerWidth;h=innerHeight;
   var scale=Math.min(devicePixelRatio||1,.78);
   c.width=w*scale;c.height=h*scale;g.setTransform(scale,0,0,scale,0,0);
   paint(0);
 }
 function line(x,y,X,Y,color,width){
   g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.strokeStyle=color;g.lineWidth=width;g.stroke();
 }
 function paint(t){
   g.clearRect(0,0,w,h);
   for(var i=0;i<4;i++){
     g.save();g.translate(i%2?w:0,i>1?h:0);g.scale(i%2?-1:1,i>1?-1:1);
     var L=Math.min(w*.28,240);
     g.shadowColor='#ff922a';g.shadowBlur=3;
     line(6,48,6,17,'#ffc655',2);line(6,17,17,6,'#ffc655',2);
     line(17,6,L,6,'#a5562c',1);
     line(18,6,55,6,'#fff3b3',3);
     for(var j=0;j<7;j++)line(60+j*5,9,63+j*5,4,j===0?'#ffb457':'#ffae25',2);
     var x=94+Math.max(0,L-105)*(.5+.5*Math.sin(t+i));
     line(x,6,x+10,6,'#fff',2);g.restore();
   }
   if(!p)return;
   if(p[0]){
     var colors=p[0].split(' '),n=Math.max(12,Math.round(w/46));
     for(i=0;i<n;i++){
       g.save();g.fillStyle=g.shadowColor=colors[i%colors.length];g.shadowBlur=4;
       g.globalAlpha=.66+.32*Math.sin(t*3+i*2);
       g.beginPath();g.ellipse((i+.5)*w/n,13,3.5,5,0,0,tau);g.fill();g.restore();
     }
   }
   stars.forEach(function(s,i){
     g.save();g.translate(s.x*w+12*Math.sin(t+s.a),((s.y*(h+60)+t*s.v)%(h+60))-30);
     g.globalAlpha=s.o;
     if(!p[1].length){g.fillStyle='#dcfaff';g.beginPath();g.arc(0,0,s.r,0,tau);g.fill();}
     else if(p[1][0]==='confetti'){g.rotate(t*2+s.a);g.fillStyle=['#ffcc56','#60ebff','#ff69af','#fff'][i%4];g.fillRect(-2,-5,4,10);}
     else{g.rotate(.45*Math.sin(t+s.a));g.font=(14+s.r*4)+'px sans-serif';g.fillText(p[1][i%p[1].length],0,0);}
     g.restore();
   });
 }
 function loop(ms){
   paint(ms/1000);
   frame=requestAnimationFrame(loop);
 }
 function start(){
   cancelAnimationFrame(frame);paint(performance.now()/1000);
   if(p&&!document.hidden&&!reduce.matches)frame=requestAnimationFrame(loop);
 }
 window.__jarvisDecor=function(name){
   p=Object.prototype.hasOwnProperty.call(packs,name)?packs[name]:null;stars=[];
   for(var i=0;p&&i<p[2];i++)stars.push({x:Math.random(),y:Math.random(),v:19+Math.random()*53,a:Math.random()*tau,r:1+Math.random()*2,o:.25+Math.random()*.55});
   start();
 };
 window.__jvField=true;size();start();addEventListener('resize',size);
 document.addEventListener('visibilitychange',start);reduce.addListener(start);
})();
;window.arenaSync=async function(){
 if(typeof DATA_URLS==='undefined'||typeof NFL_URL==='undefined')return;
 var msg=document.createElement('div');
 msg.style.cssText='position:fixed;bottom:5px;right:16px;padding:6px 14px;background:#06273d;color:#92faff;border:1px solid #44caff;border-radius:14px;z-index:99999;font:14px sans-serif';
 document.body.appendChild(msg);msg.textContent='Syncing league and NFL…';
 async function fresh(url){
   var ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),10000);
   try{var u=new URL(url,location.href);u.searchParams.set('sync',Date.now());
   var res=await fetch(u,{cache:'no-store',signal:ctrl.signal});return res.ok?await res.json():null;}
   catch(e){return null;}finally{clearTimeout(timer);}
 }
 try{
 var feeds=await Promise.all(DATA_URLS.concat([NFL_URL]).map(fresh)),nfl=feeds.pop();
 var latest=feeds.filter(x=>x&&x.matchup&&Array.isArray(x.standings)&&x.me&&x.league).sort((a,b)=>Date.parse(b.updated)-Date.parse(a.updated))[0];
 var ok=!!(nfl&&Array.isArray(nfl.events));
 if(ok){var states={};nfl.events.forEach(ev=>(ev.competitions?.[0]?.competitors||[]).forEach(c=>{if(c.team?.abbreviation)states[c.team.abbreviation.toUpperCase()]=ev.status?.type?.state;}));NFL=states;}
 if(latest&&(!D||!(Date.parse(D.updated)>Date.parse(latest.updated))))RAW=JSON.stringify(latest);
 if(RAW){D=JSON.parse(RAW);liveAdjust();renderStatic(D);apply();tick();}
 msg.textContent=(latest?'League checked':'League unavailable')+' · '+(ok?'NFL checked':'NFL unavailable');
 }catch(e){msg.textContent='Sync incomplete · retry';}
 setTimeout(()=>msg.remove(),8000);
};
;(function(){
if(window.jarvisFeed||!document.querySelector('#meS'))return;
var snap,est={},busy=false,original=renderStatic;
var norm=s=>s.toLowerCase().replace(/\b(jr|sr|iii|ii|iv)\b/g,'').replace(/[^a-z]/g,'');
var team=t=>({WAS:'WSH',JAC:'JAX',LA:'LAR'}[t]||t);
function score(cat,stats){
 var m=Object.fromEntries(cat.labels.map((k,i)=>[k,parseFloat(stats[i])||0]));
 var pair=String(stats[0]).split('/').map(Number);
 switch(cat.name){
 case 'passing':return (pair[0]||0)+m.YDS*.04+m.TD*6-m.INT*2-2*(parseFloat(stats[cat.labels.indexOf('SACKS')])||0);
 case 'receiving':return m.REC+m.YDS*.1+m.TD*6;
 case 'rushing':return m.YDS*.1+m.TD*6;
 case 'fumbles':return -(m.FUM||0)-2*(m.LOST||0);
 case 'kickReturns':case 'puntReturns':return m.YDS*.05+m.TD*7;
 default:return null;
 }
}
function show(d){
 if(!window.phoneData||!snap||+d.matchup.week!==snap.week||d.matchup.opp.name!==snap.opp.teamName||Date.parse(RAW&&JSON.parse(RAW).updated)>Date.parse(snap.updated))return original(d);
 var estimated=false;
 for(var side of ['me','opp']){
 var list=(side==='me'?snap.roster:snap.opponents).map(p=>({...p,status:'yet'})),s=snap[side],total=s.points;
 for(var p of list){var q=est[team(p.team)+norm(p.name)];
 if(q!=null&&Number.isFinite(q)&&p.points===0&&q!==0){total+=q;p.points=q;estimated=true;}}
 Object.assign(d.matchup[side],{points:total,proj:s.projectedPoints,winProb:s.winProbability});
 if(side==='me')d.roster=list;else d.matchup.opp.pending=list.map(p=>p.team);
 }
 d.scoreboard=snap.scoreboard;liveAdjust();original(d);
 document.getElementById('rosH').textContent='Starters · Week '+snap.week;
 var a=document.getElementById('arenaAge');
 if(!a){a=document.createElement('div');a.id='arenaAge';a.style.cssText='position:fixed;bottom:8px;right:14px;font:12px monospace;color:#ffce87;background:#041120;padding:4px;pointer-events:none';document.body.appendChild(a);}
 a.textContent=(estimated?'ESPN EST. · ':'')+'Yahoo '+new Date(snap.updated).toLocaleString([], {month:'short',day:'numeric',hour:'numeric',minute:'2-digit'});
 }
 renderStatic=show;
 window.jarvisFeed=async function(data){
 if(!D||busy||data.week!==+D.matchup.week)return;
 busy=true;
 try{
 if(!snap||snap.updated!==data.updated){snap=data;est={};show(D);apply();}
 window.arenaV2?.snapshot({...snap,opponents:snap.opponents.map(p=>({...p,points:p.points||est[team(p.team)+norm(p.name)]||0}))});var board=await (await fetch(NFL_URL+'?t='+Date.now(),{cache:'no-store',signal:AbortSignal.timeout(12000)})).json();
 if(+board.week?.number!==snap.week||+board.season?.year!==new Date(snap.updated).getUTCFullYear())return;
 window.arenaV2?.board(board);var active=new Set(snap.roster.concat(snap.opponents).map(p=>team(p.team)));
 await Promise.allSettled(board.events.filter(e=>e.status.type.state!=='pre'&&e.competitions[0].competitors.some(c=>active.has(c.team.abbreviation))).map(async e=>{
 var j=await (await fetch('https://site.api.espn.com/apis/site/v2/sports/football/nfl/summary?event='+e.id,{cache:'no-store',signal:AbortSignal.timeout(12000)})).json();
 window.arenaV2?.game(e,j);var tally={};
 for(var t of j.boxscore.players)for(var cat of t.statistics)for(var row of cat.athletes||[]){
 var k=t.team.abbreviation+norm(row.athlete.displayName),v=score(cat,row.stats);
 if(v!==null&&Number.isFinite(v))tally[k]=(tally[k]||0)+v;
 }
 Object.assign(est,tally);
 }));
 show(D);window.arenaV2?.draw();
 }finally{busy=false;}
 };
})();


;(function(){
if(window.arenaV2||!document.querySelector('#app .hero'))return;
const el=id=>document.getElementById(id),hero=document.querySelector('.hero'),style=document.createElement('style');
style.textContent=`
body{--fire:#ff374c;--pulse:12s}
#app{grid-template-rows:auto auto auto auto minmax(0,1fr);gap:.9vh}
.hero{background:radial-gradient(ellipse at 12% 90%,#ab122d80,transparent 45%),linear-gradient(105deg,#590615,#090d1f 46%,#061328 60%,#063e62);box-shadow:0 0 24px color-mix(in srgb,var(--fire) 25%,transparent);border-color:var(--fire)}
.hero .crest{width:min(47%,26vh);filter:drop-shadow(0 0 12px #ff203b);animation:breathe 3s ease-in-out infinite alternate}
@keyframes breathe{to{filter:brightness(1.32) drop-shadow(0 0 20px red)}}
.hero .ring{width:min(21vw,27vh);height:min(21vw,27vh);box-shadow:0 0 32px var(--fire),inset 0 0 24px #00dbff;transform:perspective(650px) rotateX(7deg)}
.hero .spin{animation-duration:var(--pulse)}.hero .rspin{animation-duration:calc(var(--pulse)*.72)}
.ring:after{content:'';position:absolute;inset:-2%;border:2px solid var(--fire);border-left-color:transparent;border-right-color:transparent;border-radius:50%;transform:rotateX(61deg);animation:orbit var(--pulse) linear infinite;pointer-events:none}
@keyframes orbit{to{transform:rotateZ(360deg) rotateX(61deg)}}
.team .sc,#opS{background:linear-gradient(white 8%,var(--tone) 48%,#fff 51%,var(--tone) 74%);-webkit-background-clip:text;color:transparent!important;text-shadow:none;filter:drop-shadow(0 4px 4px #0009)}
#fieldFX{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:-1}
#age:not(:empty):before{content:"FILE · "}#age{font-size:.8em}#nav2{display:flex;align-items:center;gap:1vw;overflow:auto;scrollbar-width:none}
#nav2 button{font:600 1.03vw Orbitron,sans-serif;letter-spacing:.08em;color:#a9bdd3;flex:1;white-space:nowrap;padding:1vh .6vw;background:#09192a;border:1px solid #264562;border-radius:4px;cursor:pointer}
#nav2 button.active{color:#fff;border-color:var(--fire);background:linear-gradient(100deg,color-mix(in srgb,var(--fire) 32%,#051022),#071323);box-shadow:inset 0 -2px var(--fire)}
#mode2{font:700 1vw monospace;color:var(--fire);letter-spacing:.07em;white-space:nowrap}
#view2{min-height:0;overflow:auto;display:grid;grid-template-columns:1.3fr 1fr;gap:1vw;align-content:start}
#view2 .pn{overflow:visible}#view2 p{font-size:1.38vw;line-height:1.35;margin:.52em 0;color:#c3dbef}
#view2 strong{color:#fff}#view2 .rw{line-height:1.2}#view2 small{color:#8ecfe7}
#view2[hidden],#app .grid[hidden]{display:none}
#app .grid .rw{line-height:1.17;padding-block:.12vh}
#blast2{position:fixed;inset:0;display:flex;align-items:center;justify-content:center;flex-direction:column;background:radial-gradient(ellipse,#9c102a,#150416ed 65%);z-index:2147483647;color:white;text-align:center;font:700 4vw Orbitron,sans-serif;overflow:hidden;animation:enter2 .45s ease-out}
#blast2 img{height:39vh;clip-path:polygon(50% 0,96% 16%,100% 67%,50% 100%,0 67%,4% 16%);mix-blend-mode:screen}
#blast2 small{font:600 2.2vw Rajdhani,sans-serif}#blast2.away{inset:12% 3% auto auto;background:#45117af5;border:1px solid cyan;padding:2vw;font-size:2vw;border-radius:12px}
#blast2 i{position:absolute;width:4px;height:9px;animation:spark 1.8s ease-out infinite;pointer-events:none}
@keyframes spark{from{transform:translate(0,0)}to{transform:translate(var(--x),var(--y));opacity:0}}
@keyframes enter2{from{transform:scale(.75);opacity:.2}}
@media(orientation:portrait){#app .hero{grid-template-columns:1fr 1fr;grid-template-areas:'a b' 'a c'}#app .team:not(.r){grid-area:a}#app .ringwrap{grid-area:b}#app .team.r{grid-area:c}.hero .crest{width:74%}#nav2{flex-wrap:wrap;flex-shrink:0}#nav2 button,#mode2{font-size:2vw;padding:1.2vh .8vw}#view2{display:block;overflow:visible}#view2 p{font-size:3.6vw}#view2 .pn{margin-bottom:12px}#arenaAge{font-size:10px!important}}
@media(prefers-reduced-motion:reduce){#blast2 i,.hero .crest,.ring:after,.hero .spin,.hero .rspin{animation:none}}
`;

style.textContent+=`
:root{--c:#ffc54c;--dim:#c9b9dc;--txt:#fff5ed;--line:#554069}
body{background:radial-gradient(ellipse at 6% 22%,#501029,transparent 58%),radial-gradient(ellipse at 96% 20%,#40156b,transparent 60%),#090611}
#app .hero{background:linear-gradient(110deg,#820620 0%,#350419 27%,#110817 50%,#300952 72%,#610bae);box-shadow:0 0 18px color-mix(in srgb,var(--fire) 28%,transparent)}
#app .team.r{--tone:#e983ff}#app .team:not(.r){--tone:#ff3449}
#app .ring{background:radial-gradient(circle,#512309,#120919 46%,#ffb02d 49%,#17091a 52%,#5f2e10 63%,transparent 66%);box-shadow:0 0 25px var(--fire),inset 0 0 14px #ffae28}
.ring svg{filter:drop-shadow(0 0 3px #ffab27)}.ring svg [stroke]{stroke:#ffb323}.ring svg circle[r="39"]:first-child{stroke:#5a3523}
#arc{stroke:#ffdf6b!important}#val,#hdr,#preset,.say .c{color:#ffdc79!important;text-shadow:0 0 14px #ff940088}#lbl{color:#fff0c6}
#preset,#nav2 button,.team .sub{background:#1c1029;border-color:#614579;color:#f4daff}
#nav2 button.active{background:linear-gradient(110deg,#773010,#321328);border-color:var(--fire);color:#ffedbc}
#app .pn{background:linear-gradient(130deg,#25162f,#110d1d);border-color:#583660;--accent:#ffbf47}
#app .grid .pn:nth-child(2){--accent:#dc8aff}#app .grid .pn:last-child{--accent:#ff6179}
#app .say{background:linear-gradient(90deg,#56251c,#261129 65%,#391259);border-left:3px solid #ffc14f}
#app .say:before{color:#ffd466}#app .rw.me{background:linear-gradient(90deg,#8d243c,#532036)}
#app .hero .crest{animation:floatCrest 4s ease-in-out infinite alternate;filter:drop-shadow(0 0 9px #ff1538)}
@keyframes floatCrest{to{scale:1.025}}
@keyframes surge{0%{transform:translate3d(-1%,0,0) scale(1.03);opacity:.78}100%{transform:translate3d(1%,-1%,0) scale(1.07);opacity:1}}#fieldFX{animation:surge 3s ease-in-out infinite alternate}#fieldFX,.ring .spin,.ring .rspin,.ring:before,.ring:after{will-change:transform}.hero .ring svg{filter:none}.hero .ring:before{background:repeating-conic-gradient(#ffe6ae 0 1deg,transparent 1deg 4deg)}@media(prefers-reduced-motion:reduce){#fieldFX{animation:none}}
@media(prefers-reduced-motion:reduce){#app .hero .crest{animation:none}}
`;

style.textContent+=`
#app .hero .team .crest{clip-path:none;mix-blend-mode:normal}
#app .hero .team #awayBadge{filter:grayscale(1) brightness(.88) drop-shadow(0 0 7px #babaca66)}
.report{padding:9px 0;border-bottom:1px solid #714562}.report b{float:right}.report small{color:#f5c384!important}#view2 .report p{font:15px/1.35 system-ui;margin:5px 0}#nav2 button{font-size:.91vw}.locker{grid-column:1/-1;background:radial-gradient(ellipse at top,#36172b,#100b19);border:1px solid #644259;border-radius:12px;text-align:center;padding:1.6vh}
.locker h3{font:700 1.1vw Orbitron;color:#ffe2a1;letter-spacing:.17em}
.patches{display:grid;grid-template-columns:repeat(4,1fr);margin:1.5vh auto}
.patches article{display:grid;justify-items:center;gap:.5vh;color:var(--foil);font-size:1.6vw}
.patch{width:18vh;height:19vh;background:linear-gradient(145deg,#fff,var(--foil),#573747,var(--foil));clip-path:polygon(50% 0,98% 16%,92% 72%,50% 100%,8% 72%,2% 16%);position:relative;display:flex;align-items:center;flex-direction:column;justify-content:center;isolation:isolate}
.patch:before{content:'';position:absolute;inset:4px;background:radial-gradient(ellipse,#401e37,#070610);clip-path:inherit;z-index:-1}
.patch i{font:normal 5vh Georgia;text-shadow:0 0 12px var(--foil)}.patch b{font:700 3.1vh Orbitron;color:white}.patch small{font-size:1.3vh;color:inherit;margin:1vh 0 2vh}.patches span,.locker footer{font:1.2vw system-ui;color:#e2cee6}.locker footer{font-size:1vw}
@media(orientation:portrait){.patches{grid-template-columns:1fr 1fr;gap:2vh}.patches article,.locker h3{font-size:3vw}.patches span,.locker footer{font-size:2.3vw}}
`;document.head.append(style);
const nav=document.createElement('nav'),panel=document.createElement('section'),grid=document.querySelector('#app .grid');
nav.id='nav2';panel.id='view2';panel.hidden=true;grid.before(nav);grid.after(panel);
let page=0,snapshot=null,board=null,plays=[],lastBoard=0,seen={},queue=[],playing=false;
const tabs=['Home','War Room','Enemy Intel','Red Zone','Championship','Decals','Injury Intel',"Piggy’s Picks"];
nav.innerHTML=tabs.map((n,i)=>'<button class="'+(i?'':'active')+'">'+n+'</button>').join('')+'<span id="mode2">ARENA</span>';

let shelf=0;
const weeks=[[1,115.01,215.71,168.53,"THE TROOP",1],[2,145.94,157.66,164.95,"Lemme see ur TDS",4],[3,189.08,165.62,155.01,"ALL IN",10],[4,211.62,153.12,175.96,"Papi Lou",10],[5,260.75,218.44,178.86,"JUST WIN BABY !!!",11],[6,175.82,143.16,176.7,"TaKing Ws",9],[7,188.58,135.22,184.86,"MakeFantsyGreatAgain",8],[8,286.08,130.88,193.28,"LOSTVASQUEZ",11],[9,283.64,127.76,185.03,"Reason_ACXV",11],[10,193.86,155.56,181.68,"FTOWN BOOMS",8],[11,198.85,173.31,184.3,"HUNCHO SQUAD!! 🔥💨",10],[12,215.39,159.95,185.68,"THE TROOP",8],[13,220.64,142.92,185.48,"Lemme see ur TDS",10]].map(([w,a,b,p,name,beat])=>({w,a,b,p,name,beat,margin:a-b,delta:a-p}));
const wins=weeks.filter(g=>g.margin>0),sum=(f)=>weeks.reduce((a,g)=>a+f(g),0),num=n=>n.toFixed(2),best=(a,f)=>a.reduce((x,y)=>f(x)>=f(y)?x:y),big=best(wins,g=>g.margin),closeWin=best(wins,g=>-g.margin),up=best(weeks,g=>g.delta),high=best(weeks,g=>g.a),pair=best(weeks.slice(1),g=>g.a+weeks[g.w-2].a),shoot=best(weeks,g=>g.a+g.b),match=g=>'W'+g.w+' · '+g.name;
const shelves=[
['Game records',[
 ['⚡','+'+num(big.margin),'Largest win',match(big),num(big.a)+' vs '+num(big.b)],
 ['◎','+'+num(closeWin.margin),'Closest win',match(closeWin),num(closeWin.a)+' vs '+num(closeWin.b)],
 ['↗','+'+num(up.delta),'Over projection','W'+up.w+' · Yahoo '+num(up.p),num(up.a)+' actual'],
 ['♛',num(high.a),'Season high',match(high),'Points scored']]],
['Hot streaks',[
 ['♨','11','Win streak','Weeks 3–13','After an 0–2 start'],
 ['♠',num(pair.a+weeks[pair.w-2].a),'Back-to-back','Weeks 8 & 9','Best two-week total'],
 ['↻','2 / 2','Revenge tour','Both losses avenged','Weeks 12 & 13'],
 ['✦',num(shoot.a+shoot.b),'Shootout',match(shoot),'Combined score']]],
['League impact',[
 ['★',String(weeks.filter(g=>g.beat===11).length),'Weekly high scores','Weeks 5, 8 & 9','Led all 12 teams'],
 ['◆',sum(g=>g.beat)+'/143','All-play wins','Every rival, every week','Hypothetical record'],
 ['±','+'+num(sum(g=>g.margin)),'Point differential','Points for − against','13 matchups'],
 ['↗','+'+num(sum(g=>g.delta)),'Projection surplus','10 of 13 weeks above','Yahoo projections']]],
['Season honors',[
 ['♛','#1','League rank','King of the F','Week 14 standings'],
 ['★','IN','Playoffs clinched','2026 postseason','Yahoo confirmed'],
 ['✦','11–2','Double-digit wins','13 games','84.6% win rate'],
 ['◆','2,685.26','Points scored',num(sum(g=>g.a)/weeks.length)+' per game','2,500 milestone']]]
];
panel.addEventListener('click',e=>{const b=e.target.closest('[data-shelf]');if(!b)return;shelf=Number(b.dataset.shelf);draw();panel.scrollTop=0;});
style.textContent+=`
.locker{padding:1.2vh 1vw;background:radial-gradient(ellipse at top,#431c37,#100b19 75%)}
.locker .shelves{display:flex;gap:.7vw;justify-content:center}
.shelves button{border:1px solid #60435f;border-radius:20px;background:#150d20;color:#e5d3eb;padding:.65vh 1.6vw;font:600 1.1vw system-ui;cursor:pointer}
.shelves button[aria-pressed=true]{color:#271408;background:#ffcf76;border-color:#fff0ba}
.locker .patches{margin:1.1vh auto}.locker .patch{width:21vh;height:17.5vh}
.locker .patch b{font-size:2.7vh}.locker .patch i{font-size:4.3vh}
.locker .patches article{gap:.28vh;font-size:1.55vw}.locker .patches span{font-size:1.1vw}
.locker .patches em{font:1vw system-ui;color:#bfaecb}
.locker footer{letter-spacing:.06em;font-size:.93vw}
@media(orientation:portrait){.locker .patch{width:35vw;height:32vw}.shelves button,.locker .patches span,.locker .patches em,.locker footer{font-size:2.3vw}.locker .patches article{font-size:3.3vw}.locker .patch b{font-size:4.6vw}}
`;
const kick14={"NE":"2026-12-11T01:15Z","MIN":"2026-12-11T01:15Z","CIN":"2026-12-13T18:00Z","KC":"2026-12-13T18:00Z","CLE":"2026-12-13T18:00Z","ATL":"2026-12-13T18:00Z","DET":"2026-12-13T18:00Z","TEN":"2026-12-13T18:00Z","MIA":"2026-12-13T18:00Z","CHI":"2026-12-13T18:00Z","NYJ":"2026-12-13T18:00Z","DEN":"2026-12-13T18:00Z","PHI":"2026-12-13T18:00Z","IND":"2026-12-13T18:00Z","WSH":"2026-12-13T18:00Z","HOU":"2026-12-13T18:00Z","CAR":"2026-12-13T18:00Z","NO":"2026-12-13T18:00Z","BAL":"2026-12-13T18:00Z","TB":"2026-12-13T18:00Z","LV":"2026-12-13T21:05Z","LAC":"2026-12-13T21:05Z","SF":"2026-12-13T21:25Z","LAR":"2026-12-13T21:25Z","SEA":"2026-12-13T21:25Z","NYG":"2026-12-13T21:25Z","GB":"2026-12-14T01:20Z","BUF":"2026-12-14T01:20Z","JAX":"2026-12-15T01:15Z","PIT":"2026-12-15T01:15Z"};
let pool14=null,sub14=0,feed14=[],stamp14='',last14=0,offline14=false;
const pairs14='MIN/NE CLE/ATL DET/TEN CHI/MIA DEN/NYJ PHI/IND HOU/WSH CAR/NO BAL/TB LV/LAC KC/CIN SF/LAR SEA/NYG BUF/GB JAX/PIT'.split(' ').map(x=>x.split('/'));
function valid14(a){return Array.isArray(a)&&a.length===18&&new Set(a.map(r=>r[0])).size===18&&a.some(r=>r[0]==='Piggy')&&a.every(([n,p,t])=>typeof n==='string'&&/^[a-zA-Z ]{1,20}$/.test(n)&&Array.isArray(p)&&p.every(i=>Number.isInteger(i)&&i>=0&&i<15)&&Number.isInteger(t))}
try{let a=JSON.parse(localStorage.getItem('pool2026w14'));if(!pool14&&valid14(a))pool14=a;let b=JSON.parse(localStorage.getItem('scores2026w14'));if(b){feed14=b.f;stamp14=b.s;offline14=true}}catch{}
style.textContent+=`
#app #nav2 button:nth-child(8){background:linear-gradient(115deg,#ffcc67,#ff9467);color:#281124;font-weight:900;border-color:#ffdfa2}
#app #nav2 button:nth-child(8).active{box-shadow:inset 0 -4px #fff}
@media(max-width:900px){#app #nav2 #mode2{display:none}}
#picks14{grid-column:1/-1;min-width:0;width:100%;font:14px/1.45 system-ui;text-align:left;color:#eee9ff;letter-spacing:0;text-transform:none;padding-bottom:30px}
#picks14 *{box-sizing:border-box}
#picks14 header,#picks14 article{display:block;position:relative;height:auto;padding:14px;border:1px solid #58416c;border-radius:15px;background:linear-gradient(120deg,#211732,#100f24);overflow:hidden}
#picks14 header{background:radial-gradient(ellipse at 95% 0,#983b48,transparent 65%),linear-gradient(110deg,#321834,#24102e);border-color:#d79b54}
#picks14 h2{font:900 clamp(21px,2.2vw,32px)/1.1 system-ui;margin:5px 0 10px;color:#fff5dd;letter-spacing:-.6px}
#picks14 b,#picks14 .gold{color:#ffcf72}#picks14 .tag{font:bold 11px/1.6 monospace;letter-spacing:1.4px;color:#ffd493}
#picks14 .links{display:flex;gap:5px;margin:10px 0}
#picks14 button,#picks14 label{display:block;flex:1;padding:10px 3px;font:700 13px system-ui;border:1px solid #58416c;border-radius:10px;background:#21172f;color:#ece1ff;text-align:center;cursor:pointer}
#picks14 .on{color:#221026;background:#ffcd70}
#picks14 .cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,265px),1fr));gap:9px}
#picks14 .track{background:#503550;border-radius:6px;height:6px;margin:9px 0;overflow:hidden}
#picks14 i{display:block;height:100%;background:linear-gradient(90deg,#ff724f,#ffdb70)}
#picks14 .scroll{overflow:auto;max-height:60vh;border-radius:12px;border:1px solid #543957}
#picks14 table{border-collapse:separate;border-spacing:0;width:100%;font:600 13px system-ui;color:#edeaff;text-align:center}
#picks14 td,#picks14 th{padding:10px 7px;white-space:nowrap;border-bottom:1px solid #392d4a;background:#131229}
#picks14 th{position:sticky;top:0;z-index:2;background:#382447;color:#ffda98}
#picks14 tr>:first-child{position:sticky;left:0;z-index:1;text-align:left}
#picks14 thead th:first-child{z-index:3}
#picks14 .pig td{background:#53301e;color:#ffdf90;border-block:1px solid #faca69}
#picks14 .win{color:#67ffca!important}#picks14 .loss{color:#ff899d!important}
#picks14 .note{font-size:12px;color:#c7b8d7;margin:10px 0}
`;
async function sync14(){
 last14=Date.now();
 try{
 let r=await window.fetch(new URL('https://site.api.espn.com/apis/site/v2/sports/football/nfl/scoreboard?dates=2026&seasontype=2&week=14'),{cache:'no-store',signal:window.AbortSignal?.timeout?.(12000)});
 let json=await r.json(),f=pairs14.map(pair=>{
 let e=json.events.find(e=>/^2026-12-1[0-5]/.test(e.date)&&pair.every(n=>e.competitions[0].competitors.some(c=>c.team.abbreviation===n)));
 let s=pair.map(n=>+e.competitions[0].competitors.find(c=>c.team.abbreviation===n).score),t=e.status.type;
 if(!s.every(Number.isFinite))throw Error();
 return {s,done:!!t.completed,live:t.state==='in',date:e.date}
 });
 if(feed14.some((v,i)=>v.done&&!f[i].done))throw Error();
 feed14=f;stamp14=new Date().toLocaleTimeString([],{hour:'numeric',minute:'2-digit'});offline14=false;
 try{localStorage.setItem('scores2026w14',JSON.stringify({f,s:stamp14}))}catch{}
 }catch{offline14=true}
 if(page===7)renderPicks()
}
function renderPicks(){
 if(!pool14){
 if(panel.querySelector('#load14'))return;
 panel.innerHTML='<div id="picks14"><header><div class="tag">NFL / WEEK 14</div><h2>Piggy’s Path to Victory</h2>Load all 18 entries from Piggy-Week14.json. Your picks stay on this device.<br><br><label>Open private board<input id="load14" type="file" hidden></label><div id="err14"></div></header></div>';
 el('load14').onchange=async e=>{try{let a=JSON.parse(await e.target.files[0].text());if(!valid14(a))throw Error();pool14=a;try{localStorage.setItem('pool2026w14',JSON.stringify(a))}catch{}renderPicks()}catch{el('err14').textContent='Choose the Week 14 JSON file.'}};return}
 if(Date.now()-last14>60000)sync14();
 let games=pairs14.map((pair,i)=>{let f=feed14[i]||{date:kick14[pair[0]]},s=f.s||[0,0];return {...f,pair,i,w:f.done?Math.sign(s[1]-s[0])===0?2:+(s[1]>s[0]):-1}}),
 rows=pool14.map(([name,list,t])=>{let picks=games.map(g=>+list.includes(g.i));return {name,t,picks,w:games.filter(g=>g.w===picks[g.i]).length}}),
 pig=rows.find(r=>r.name==='Piggy'),left=games.filter(g=>g.w<0),total=games[14].done?games[14].s.reduce((a,b)=>a+b):null;
 rows.forEach(r=>{r.gap=total===null?0:Math.abs(r.t-total);r.diff=left.filter(g=>r.picks[g.i]!==pig.picks[g.i])});
 rows.sort((a,b)=>b.w-a.w||a.gap-b.gap||Number(b===pig)-Number(a===pig));
 let rank=rows.findIndex(r=>r.w===pig.w&&r.gap===pig.gap)+1,top=rows.filter(r=>r.w===rows[0].w&&r.gap===rows[0].gap),out=rows.some(r=>r.w-pig.w>r.diff.length||r.w-pig.w===r.diff.length&&r.gap<pig.gap);
 let pick=g=>g.pair[pig.picks[g.i]],against=g=>rows.filter(r=>r.diff.includes(g)),must=g=>against(g).filter(r=>r.w-pig.w+2>r.diff.length||r.w-pig.w+2===r.diff.length&&r.gap<pig.gap);
 let order=left.slice().sort((a,b)=>must(b).length-must(a).length||against(b).length-against(a).length),key=order[0];
 let msg=!left.length?(rank===1?(top.length>1?'Split win with '+top.filter(r=>r!==pig).map(r=>r.name).join(', '):'Piggy wins the pool!'):'Winner · '+top.map(r=>r.name).join(', ')):out?'Out of first-place contention':key&&must(key).length?'Root for '+pick(key)+' to beat '+must(key).map(r=>r.name).join(', '):rank===1?'Defend the lead':'Chasing '+rows[0].name+' · '+(rows[0].w-pig.w)+' wins back';
 let html='<header><div class="tag">★ WEEK 14  /  '+(15-left.length)+' OF 15 FINAL</div><h2>Piggy’s Path to Victory</h2><b>'+(rows.filter(r=>r.w===pig.w&&r.gap===pig.gap).length>1?'T':'#')+''+rank+' of 18　 •　'+pig.w+' wins　 •　Final # 42</b><div class="track"><i style="width:'+((15-left.length)/15*100)+'%"></i></div>'+msg+'</header><div class="links">'+['Victory path','Standings','Full board','Games'].map((s,i)=>'<button data-pick="'+i+'" class="'+(i===sub14?'on':'')+'">'+s+'</button>').join('')+'</div>';
 if(sub14===0||sub14===3){
 html+='<div class="cards">'+(sub14===3?games:order.length?order:games).map(g=>{
 let n=against(g),m=must(g),a=pick(g),b=g.pair[1-pig.picks[g.i]],res=g.w===2?'PUSH':g.w<0?g.live?'LIVE':'UP NEXT':g.w===pig.picks[g.i]?'✓ WON':'× LOST';
 let label=g.done||g.live?g.pair.map((v,i)=>v+' '+g.s[i]).join(' · '):g.date?new Date(g.date).toLocaleString('en-US',{weekday:'short',hour:'numeric',minute:'2-digit'}):'Game '+(g.i+1);
 return '<article><div class="tag">'+(!out&&m.length?'◆ MUST HOLD':res)+'　/　'+label+'</div><h2>'+a+' <span style="font-size:15px;color:#b9accd">vs '+b+'</span></h2>'+(g.done?'Final · '+res:'<b>'+n.length+' rivals on '+b+'</b><div class="track"><i style="width:'+n.length/17*100+'%"></i></div>'+(n.length?(m.length&&!out?'A loss puts first out of reach against '+m.map(r=>r.name).join(', '):'Gain a win on '+n.map(r=>r.name).join(', ')):'Everyone agrees'))+'</article>'
 }).join('')+'</div>'
 }else{
 let full=sub14===2;
 html+='<div class="scroll"><table><thead><tr><th>Player</th><th>Wins</th><th>Final #</th>'+(full?games.map(g=>'<th>'+g.pair.join('<br>')+'</th>').join(''):'<th>Back</th><th>Vs Piggy¹</th>')+'</tr></thead><tbody>'+rows.map(r=>'<tr class="'+(r===pig?'pig':'')+'"><td>'+(r===pig?'★ ':'')+(rows.findIndex(x=>x.w===r.w&&x.gap===r.gap)+1)+'　'+r.name+'</td><td>'+r.w+'</td><td>'+r.t+'</td>'+(full?games.map(g=>'<td class="'+(g.w===r.picks[g.i]?'win':g.w===1-r.picks[g.i]?'loss':'')+'">'+g.pair[r.picks[g.i]]+(g.w===r.picks[g.i]?' ✓':g.w===1-r.picks[g.i]?' ×':'')+'</td>').join(''):'<td>'+(rows[0].w-r.w)+'</td><td>'+(r===pig?'—':r.diff.length)+'</td>')+'</tr>').join('')+'</tbody></table></div>'+(full?'':'<div class="note">¹ Remaining games picked differently from Piggy.</div>')
 }
 html+='<div class="note">ESPN · '+(offline14?stamp14?'Cached '+stamp14:'Scores unavailable':stamp14?'Checked '+stamp14:'Checking scores…')+' · Finals only. Ties push. Closest to PIT + JAX total'+(total===null?'':' ('+total+')')+' breaks ties, then split.</div>';
 if(panel.firstElementChild?.id==='picks14'&&panel.firstElementChild._key===html)return;
 let x=panel.querySelector('.scroll'),pos=x?[x.scrollLeft,x.scrollTop]:[0,0],y=panel.scrollTop;
 panel.innerHTML='<div id="picks14">'+html+'</div>';el('picks14')._key=html;
 panel.scrollTop=y;panel.querySelector('.scroll')?.scrollTo(...pos);
 panel.querySelectorAll('[data-pick]').forEach(b=>b.onclick=()=>{sub14=+b.dataset.pick;renderPicks()})
}


function select(i){page=(i+tabs.length)%tabs.length;grid.hidden=!!page;panel.hidden=!page;[...nav.querySelectorAll('button')].forEach((b,k)=>b.classList.toggle('active',k===page));panel.scrollTop=0;draw();}
nav.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>select(i));
let start;document.addEventListener('touchstart',e=>{start=e.target.closest('#picks14')?null:e.touches[0]},{passive:true});
document.addEventListener('touchend',e=>{if(!start)return;let t=e.changedTouches[0],x=t.clientX-start.clientX,y=t.clientY-start.clientY;if(Math.abs(x)>80&&Math.abs(x)>2*Math.abs(y))select(page+(x<0?1:-1));start=null},{passive:true});
const box=(title,body)=>'<section class="pn"><h3>'+esc(title)+'</h3>'+body+'</section>',row=(x,y)=>'<div class="rw"><span>'+esc(String(x))+'</span><span class="pts">'+esc(String(y))+'</span></div>',para=x=>'<p>'+esc(x)+'</p>';
const points=x=>Number(x||0).toFixed(1);
let lastMode='',intel=[],index=0;

const keyInj=n=>String(n).toLowerCase().replace(/[^a-z]/g,''),injKey='arenaInjury24';
function cached(k){try{return JSON.parse(localStorage.getItem(k))}catch{return null}}
function keep(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}
let sleepFeed=cached(injKey)||{time:0,rows:[]},esp=cached('arenaESPNinj'),checking=false,failed=false;
const dateInj=t=>new Date(t).toLocaleString('en-US',{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'});
function injury(p){
 const match=x=>keyInj(x[0])===keyInj(p.name)&&(!p.team||!x[1]||x[1]===p.team);
 let e=esp?.rows.find(match),s=sleepFeed.rows.find(match);
 if(e&&e[2]==='Active')return null;
 if(e)return e;
 return Date.now()-sleepFeed.time<172800000?s:null;
}
function health(players){
 let cards=players.map(p=>{let x=injury(p);if(!x)return '';
 return '<div class="report"><strong>'+esc(p.name)+'</strong> <b style="color:'+(/questionable|probable/i.test(x[2])?'#ffc053':'#ff6479')+'">'+esc(x[2])+' · '+esc(x[3]||'Status update')+'</b><p>'+esc(x[4]||'No practice note available.')+'</p><small>'+ (x[5]?'ESPN · '+dateInj(x[5]):'Sleeper · '+dateInj(sleepFeed.time))+'</small></div>'}).join('');
 return cards||para('No matching designations in the available reports.');
}
function mark(players){return players.map(p=>{let x=injury(p);return x?{...p,name:(/questionable|probable/i.test(x[2])?'🟠 ':'🔴 ')+p.name}:p})}
async function refreshInj(){
 if(checking||document.hidden)return;checking=true;
 try{
 let r=await fetch('https://site.api.espn.com/apis/site/v2/sports/football/nfl/injuries',{cache:'no-store',signal:AbortSignal.timeout(15000)});
 let j=await r.json();if(!r.ok||!j.injuries?.length)throw Error();
 let rows=j.injuries.flatMap(t=>t.injuries||[]).filter(x=>x.athlete?.displayName&&x.status).map(x=>[x.athlete.displayName,x.athlete.team?.abbreviation,x.status,x.details?.type,x.shortComment,x.date]).sort((a,b)=>Date.parse(b[5])-Date.parse(a[5]));
 if(!rows.length)throw Error();esp={time:Date.now(),rows};keep('arenaESPNinj',esp);failed=false;
 }catch{failed=true}
 if(Date.now()-sleepFeed.time>86400000&&Date.now()-Number(cached('sleeperAttempt')||0)>86400000){
 keep('sleeperAttempt',Date.now());
 try{let r=await fetch('https://api.sleeper.app/v1/players/nfl',{signal:AbortSignal.timeout(25000)});let rows=Object.values(await r.json()).filter(x=>x.team&&x.injury_status).map(x=>[x.full_name,x.team,x.injury_status,x.injury_body_part]);if(r.ok&&rows.length){sleepFeed={time:Date.now(),rows};keep(injKey,sleepFeed)}}catch{}
 }
 checking=false;draw();
}
function flagInj(){
 let before=cached('arenaStarterStatus')||{},now={},changed=[];
 D.roster.forEach((p,i)=>{let x=injury(p),cell=el('ros')?.children[i]?.firstElementChild;
 if(cell&&cell.textContent.includes(p.name)){cell.style.borderLeft=x?(/questionable|probable/i.test(x[2])?'4px solid #ffae22':'4px solid #ff435c'):'none';cell.style.paddingLeft='6px'}
 let status=x?.[2]||'Unlisted';now[p.name]=status;if(before[p.name]&&before[p.name]!==status)changed.push(p.name+' · '+status);
 });
 if(esp&&!failed){keep('arenaStarterStatus',now);if(changed.length){let note=document.createElement('div');note.style.cssText='position:fixed;top:12%;left:10%;right:10%;z-index:2147483647;background:#431121;color:white;border:2px solid orange;text-align:center;padding:18px;font-size:20px';note.textContent='Starter update · '+changed.join(' / ');document.body.append(note);setTimeout(()=>note.remove(),12000)}}
}
window.refreshPhoneInj=refreshInj;setInterval(refreshInj,300000);setTimeout(refreshInj,500);document.addEventListener('visibilitychange',()=>{if(!document.hidden&&Date.now()-(esp?.time||0)>300000)refreshInj()});

function draw(){if(page===7){renderPicks();return}
 if(!D)return;
 let m=D.matchup,a=m.me,b=m.opp,margin=a.points-b.points,gap=a.proj-b.proj,playingNow=m.status==='in_progress'&&(a.points||b.points||D.roster.some(p=>p.status==='live'));
 let final=['postevent','final','completed'].includes(m.status),gold=/playoff/i.test(D.league.phase),close=playingNow&&Math.abs(margin)<=3;
 let mode=final&&margin>0?'VICTORY':final?'FINAL':close?'CLUTCH':playingNow&&Math.abs(margin)<=10?'TIGHT GAME':playingNow&&margin<0?'RALLY':playingNow?'LEADING':gold?'PLAYOFFS':'PRE-GAME';
 document.body.style.setProperty('--fire',gold||mode==='VICTORY'?'#ffc861':mode==='LEADING'?'#29efac':mode==='RALLY'?'#ff3448':close||mode==='TIGHT GAME'?'#ff943b':'#ffbc42');
 document.body.style.setProperty('--pulse',close?'3s':playingNow?'8s':'18s');el('mode2').textContent=mode;
 if(mode==='VICTORY'&&lastMode&&lastMode!==mode)celebrate('VICTORY',a.name+'  '+points(a.points)+' • '+points(b.points),false);lastMode=mode;
 const rank=D.standings.find(s=>s.name===a.name),inj=D.injured||[],opp=snapshot?.opponents||[],sorted=arr=>[...arr].sort((x,y)=>y.points-x.points),top=sorted(opp)[0],leaders=sorted(D.roster),remaining=D.roster.filter(p=>p.status!=='done');
 intel=['Projected '+(gap>=0?'lead':'deficit')+' of '+Math.abs(gap).toFixed(2)+' points against '+b.name+'.',margin<0?'Need '+(-margin+.01).toFixed(2)+' unanswered points to lead.':a.left+' starters left against '+b.left+' for '+b.name+'.'];
 if(top?.points>0)intel.push('Top opponent scorer: '+top.name+' · '+points(top.points)+' points.');
 if(inj.length)intel.push('Injury list: '+inj.map(p=>p.name||p).join(', '));
 if(remaining.length&&margin<0)intel.push('Need '+((.01-margin)/remaining.length).toFixed(2)+' points per remaining starter if the opponent scores no more.');if(rank)intel.push('Seed '+rank.rank+' • '+rank.w+'–'+rank.l+(rank.clinched?' • Playoffs clinched':''));
 if(snapshot&&D.matchup.week===snapshot.week){el('rosH').textContent='Starters · Week '+snapshot.week;}flagInj();if(!page)return;
 const swings=arr=>arr.filter(p=>p.points>=20||p.status==='done'&&p.points<5).map(p=>row(p.name,p.points>=20?'BOOM · '+points(p.points):'BUST · '+points(p.points))).join('');const list=arr=>mark(arr).map(p=>row((p.slot||'BN')+'  '+p.name,(p.team||'')+'   '+points(p.points))).join('');
 let html='';
 if(page===1)html=box('Starting lineup · '+a.name,list(D.roster))+box('Jarvis intelligence',para(intel[0])+para(intel[1])+para(leaders[0]?.points>0?'Top scorer · '+leaders[0].name+'  '+points(leaders[0].points):'Awaiting first points')+para(remaining.length?'Still in play · '+remaining.map(p=>p.name).join(', '):'All starters finished'))+box('Boom ≥ 20 · Bust under 5 final',swings(D.roster)||para('No qualifying performances yet.'))+box('Bench · published roster',list(D.bench||[]))+box('Injury Intel',health(D.roster));
 if(page===2)html=box(b.name+' · Yahoo starters',opp.length?list(opp):para('Waiting for opponent lineup'))+box('Threat report',para(intel[0])+para('Yahoo win probability · '+Math.round(b.winProb*100)+'%')+para(top?.points>0?'Leading threat · '+top.name+'  '+points(top.points)+' points':'No opponent points reported yet.')+para('Players remaining · '+b.left));
 if(page===3)html=box('NFL scoreboard · ESPN',board?.events?.map(e=>row(e.shortName+'   '+e.competitions[0].competitors.slice().reverse().map(t=>t.score).join(' – '),e.status.type.shortDetail)).join('')||para('NFL scores unavailable · retrying automatically'))+box('Scoring plays · matchup games',plays.slice(0,30).map(x=>para(x)).join('')||para('No scoring plays received yet.')+para(lastBoard?'Checked '+new Date(lastBoard).toLocaleTimeString():'Checking ESPN…'));
 if(page===4){let s=[...D.standings].sort((x,y)=>x.rank-y.rank),n=D.league.playoffTeams,cut=s[n-1],seed=i=>'#'+i+' '+(s[i-1]?.name||'TBD');
 html=box('Projected bracket · based on standings',n===6?para('First-round byes')+row(seed(1),seed(2))+para('Quarterfinals')+row(seed(3),seed(6))+row(seed(4),seed(5))+para('Semifinals and final · awaiting results'):s.slice(0,n).map(p=>row(seed(p.rank),p.w+'–'+p.l)).join(''))+box('Playoff picture',para(intel[intel.length-1])+para('Cutoff · '+cut?.name+'  '+cut?.w+'–'+cut?.l)+para('Regular season ends in Week '+D.league.regSeasonEndWeek)+para('Projected seeding can change with results and tiebreakers.'));}
 
 if(page===6){
 html=box('Your starters · '+(failed?'Cached reports':esp?'Checked '+dateInj(esp.time):'Checking ESPN'),health(D.roster))+box('Bench · published roster',health(D.bench||[]))+box('Opponent · '+b.name,opp.length?health(opp):para('Waiting for lineup'));
 }
 if(page===5){

html='<section class="locker"><div class="shelves">'+shelves.map(([name],i)=>'<button data-shelf="'+i+'" aria-pressed="'+(shelf===i)+'">'+name+'</button>').join('')+'</div><div class="patches">'+shelves[shelf][1].map(([icon,value,title,note,detail],i)=>'<article style="--foil:'+['#ffca55','#ff6175','#d798ff','#ffaf56'][i]+'"><div class="patch"><i>'+icon+'</i><b>'+esc(value)+'</b><small>★　★　★</small></div><strong>'+esc(title)+'</strong><span>'+esc(note)+'</span><em>'+esc(detail)+'</em></article>').join('')+'</div><footer>MFAM1503　 /　 JARVIS DECALS　 ·　 YAHOO 2026　 ·　 WEEKS 1–13</footer></section>';
 }
 if(panel.innerHTML!==html){let y=panel.scrollTop;panel.innerHTML=html;panel.scrollTop=y;}
}
function celebrate(title,detail,away){
 queue.push({title,detail,away});if(playing)return;
 function next(){if(!queue.length){playing=false;return}playing=true;let q=queue.shift(),v=document.createElement('div');v.id='blast2';if(q.away)v.className='away';
 if(!q.away&&document.querySelector('.crest'))v.append(document.querySelector('.crest').cloneNode());
 v.append(document.createTextNode(q.title));let sub=document.createElement('small');sub.textContent=q.detail;v.append(sub);
 if(!q.away)for(let i=0;i<100;i++){let p=document.createElement('i'),r=i*2.4;p.style.cssText='left:'+(i%2?80:20)+'%;top:38%;background:'+(i%3?'#fff':'#ffb740')+';--x:'+Math.cos(r)*26+'vw;--y:'+Math.sin(r)*40+'vh;animation-delay:'+(i%2*.7+i%7*.04)+'s';v.append(p)}
 document.body.append(v);let timer=setTimeout(end,q.away?4500:8000);function end(){clearTimeout(timer);v.remove();next()}v.onclick=end;
 }next();
}
function processGame(e,j){
 let id=e.id,key='arena2-'+id,prior=seen[id],now=Date.now();
 if(!prior){try{prior=JSON.parse(localStorage.getItem(key))}catch{}}
 let items=j.scoringPlays||[],ids=items.map(p=>String(p.id||p.text));
 items.forEach((p,i)=>{
 let label=e.shortName+' · '+p.text;if(!plays.includes(label))plays.unshift(label);
 if(!prior||now-prior.time>180000||prior.ids.includes(ids[i])||!(/touchdown/i.test(p.type?.text))||!snapshot)return;
 let clean=s=>s.toLowerCase().replace(/\b(jr|sr|iii|ii|iv)\b/g,'').replace(/[^a-z]/g,''),text=clean(p.text.split('(')[0]),yards=Number(p.text.match(/(\d+)\s*Yd/i)?.[1]||0);
 for(let side of ['roster','opponents']){
 let hits=snapshot[side].filter(a=>clean(a.name).length>4&&text.includes(clean(a.name))&&a.slot!=='DEF');
 if(!hits.length)continue;
 let result=hits.map(a=>{let pass=clean(p.text.split(/pass from/i)[1]||'').includes(clean(a.name)),ret=/return/i.test(p.type.text),rec=/pass/i.test(p.text)&&!pass;
 let pts=ret?7+yards*.05:6+yards*(pass?.04:.1)+(pass||rec?1:0)+(yards>=40?(pass?20:15):0);
 return a.name+'  +'+pts.toFixed(2)+' est.'}).join('  •  ');
 celebrate(side==='roster'?'TOUCHDOWN':'OPPONENT TD',result+(yards?'  /  '+yards+' YD':''),side==='opponents');
 }
 });
 seen[id]={time:now,ids};try{localStorage.setItem(key,JSON.stringify(seen[id]))}catch{}
}
window.arenaV2={snapshot:s=>{snapshot=s;draw()},board:b=>{for(let e of b.events)if(e.status.type.state==='pre')seen[e.id]={time:Date.now(),ids:[]};board=b;lastBoard=Date.now();draw()},game:processGame,draw};
setInterval(()=>{draw();if(intel.length&&index++%2===0){if(typeof lines!=='undefined'&&Array.isArray(lines)&&!lines.includes(intel[0]))lines.unshift(...intel)}},6500);draw();
})();
;(function(){
const hero=document.querySelector('.hero');if(!hero||document.getElementById('fieldFX'))return;
const c=document.createElement('canvas');c.id='fieldFX';hero.append(c);
const g=c.getContext('2d');const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const fog=['255,24,57','173,52,255'].map(rgb=>{
 const img=document.createElement('canvas');img.width=img.height=96;
 const ctx=img.getContext('2d'),paint=ctx.createRadialGradient(48,48,0,48,48,48);
 paint.addColorStop(0,'rgba('+rgb+',.16)');paint.addColorStop(1,'rgba('+rgb+',0)');
 ctx.fillStyle=paint;ctx.fillRect(0,0,96,96);return img;
});
function frame(t){
 
 if(document.hidden)return;t/=1000;
 let w=Math.round(hero.clientWidth*.8),h=Math.round(hero.clientHeight*.8);if(!w||!h)return;
 if(c.width!==w||c.height!==h){c.width=w;c.height=h}
 g.clearRect(0,0,w,h);g.globalCompositeOperation='lighter';
 for(let s=0;s<2;s++){
 g.save();if(s){g.translate(w,0);g.scale(-1,1)}
 let color=s?'180,54,255':'255,28,47';
 for(let j=0;j<3;j++){
 let x=w*(.05+j*.032),end=w*(.14+j*.11+.09*Math.sin(t*.48+j));
 let grad=g.createLinearGradient(x,0,end,h);grad.addColorStop(0,'rgba('+color+',.24)');grad.addColorStop(1,'rgba('+color+',0)');
 g.fillStyle=grad;g.beginPath();g.moveTo(x,0);g.lineTo(end-w*.14,h);g.lineTo(end+w*.14,h);g.closePath();g.fill();
 }
 for(let j=0;j<8;j++){
 let x=(t*14+j*w*.08)%(w*.52),y=h*(.8+.18*Math.sin(j+t*.5)),r=h*.46;g.drawImage(fog[s],x-r,y-r,2*r,2*r);
 }
 for(let j=0;j<45;j++){let x=(j*73+t*7)%(w*.5),y=h-((j*43+t*(13+j%20))%h);g.fillStyle='rgba('+color+','+(.4+.35*Math.sin(j+t))+')';g.fillRect(x,y,2,3)}
 for(let j=0;j<3;j++){g.beginPath();for(let i=0;i<=80;i++){let p=i/80,x=w*(.315+p*.185),y=h*(.55+.08*Math.sin(p*7-t*2+j)*Math.sin(p*Math.PI)+.012*Math.sin(p*28+t*3+j));g.lineTo(x,y)}g.strokeStyle='rgba('+color+',.72)';g.lineWidth=1.3;g.shadowColor='rgb('+color+')';g.lineWidth=5;g.globalAlpha=.24;g.stroke();g.globalAlpha=1;g.lineWidth=1.4;g.stroke()}
 g.restore();
 }
}
requestAnimationFrame(frame);window.addEventListener("resize",()=>frame(performance.now()));
})();


;(function(){
const n=document.getElementById('opN');if(!n||document.getElementById('awayBadge'))return;
const team=n.parentElement,badge=document.createElement('img'),style=document.createElement('style');
style.textContent=`
#app .hero .team.r{position:relative;padding-right:45%;text-align:center!important}
#app .hero #awayBadge{left:auto;right:23%;transform:translate(50%,-50%);clip-path:none;filter:drop-shadow(0 0 8px #b239ff)}
#app .hero #opN,#app .hero #meN{font-size:1.45vw}
#app .hero #opS,#app .hero #meS{font-size:min(6vw,10vh);letter-spacing:-.055em}
#app .hero #opSub,#app .hero #meSub{font-size:1.12vw}
@media(orientation:portrait){
#app .hero{grid-template-columns:1fr 1fr;grid-template-areas:"b b" "a c"}
#app .hero .team.r{padding:0}
#app .hero #awayBadge{position:static;transform:none}
#app .hero #opN,#app .hero #meN,#app .hero #opSub,#app .hero #meSub{font-size:2.1vw}
}
`;
document.head.append(style);badge.id='awayBadge';badge.className='crest';badge.alt='ALL IN';badge.src=new URL('away.png',window.ARENA_BASE).href;team.prepend(badge);
function update(){badge.hidden=!/^all\s+in$/i.test(n.textContent.trim())}
new MutationObserver(update).observe(n,{childList:true,characterData:true,subtree:true});update();
})();
;(function(){
const ctr=document.getElementById('ctr'),val=document.getElementById('val'),lbl=document.getElementById('lbl');
if(!ctr||!val||!lbl||ctr.dataset.fitted)return;
ctr.dataset.fitted='1';
const css=document.createElement('style');
css.textContent='.hero .ring{isolation:isolate}.hero .ring:after{z-index:1}.hero .ring #ctr{z-index:3;inset:22%;border-radius:50%;background:radial-gradient(circle,#37200d,#120916 78%);gap:3px;pointer-events:none}.hero .ring #val,.hero .ring #lbl{flex:none;max-width:none;line-height:1.12;text-align:center}.hero .ring #val{white-space:nowrap;letter-spacing:0}.hero .ring #lbl{letter-spacing:.035em;text-wrap:balance;overflow-wrap:anywhere;color:#fff1c9}';
document.head.append(css);
function fit(){
 const d=ctr.clientWidth;if(!d)return;
 val.style.fontSize=d*.28+'px';
 if(val.offsetWidth>d*.83)val.style.fontSize=(d*.28*d*.83/val.offsetWidth)+'px';
 lbl.style.width=d*.75+'px';
 let size=d*.104;
 lbl.style.fontSize=size+'px';
 while(lbl.offsetHeight>d*.29&&size>6){size-=.5;lbl.style.fontSize=size+'px'}
}
new MutationObserver(fit).observe(ctr,{childList:true,subtree:true,characterData:true});
new ResizeObserver(fit).observe(ctr);
document.fonts.ready.then(fit);fit();
})();
