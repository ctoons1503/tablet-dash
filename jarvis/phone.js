const nativeFetch=window.fetch.bind(window);
window.fetch=async function(url,opt){
 if(typeof url!=='string'||!url.startsWith('https://site.api.espn.com/'))return nativeFetch(url,opt);
 const u=new URL(url);u.searchParams.set('t',Date.now());
 try{let r=await nativeFetch(u.href,opt);if(r.ok)return r}catch{}
 const backup=window.phoneData?.espn?.[u.pathname.split('/').pop()];
 if(backup)return new Response(JSON.stringify(backup),{headers:{'Content-Type':'application/json'}});
 return nativeFetch(url,opt);
};
const theme=document.createElement('style');
theme.textContent=`
html,body{height:auto!important;min-height:100%;overflow:auto!important;overscroll-behavior-x:none;-webkit-text-size-adjust:100%}
body #app{display:flex!important;flex-direction:column;height:auto;padding:max(18px,env(safe-area-inset-top)) max(12px,env(safe-area-inset-right)) max(34px,env(safe-area-inset-bottom)) max(12px,env(safe-area-inset-left));gap:10px}
#app .top{font-size:11px;flex-wrap:wrap;gap:8px}#hdr{font-size:10px}#hdr:before{font-size:12px}#preset{order:3;font-size:10px;padding:8px}#age{display:none}#clk{font-size:11px}
#app #phoneLink{order:4;background:#29132d;color:#ffdc85;border:1px solid #845632;border-radius:7px;padding:8px;font:600 11px system-ui}
#app .hero{border-radius:15px;display:grid;grid-template-columns:1fr 1fr;grid-template-areas:"a c" "b b";padding:10px 2px;gap:6px}
#app .hero .team{min-width:0;display:flex;flex-direction:column;align-items:center;padding:0!important}
#app .hero .team:not(.r){grid-area:a}#app .hero .team.r{grid-area:c}
#app .hero .team .crest,#app .hero .team #awayBadge{position:static;transform:none;width:min(30vw,145px);height:min(30vw,145px);object-fit:contain}
#app .hero .team .crest[hidden]{visibility:hidden;display:block}
#app .hero .team .nm{font-size:14px!important;max-width:100%;margin:6px 0}
#app .hero .team .sc{font-size:clamp(36px,10vw,58px)!important}
#app .hero .team .sub{font:600 11px system-ui!important;white-space:nowrap;padding:5px 7px}
#app .ringwrap{grid-area:b}#app .hero .ring{width:162px;height:162px}.dots .dt{width:11px}
#app .say{font-size:16px;white-space:normal;min-height:55px;padding:8px 10px;line-height:1.12}#app .say:before{display:none}
#app #nav2{display:grid;grid-template-columns:repeat(4,1fr);gap:5px;overflow:visible}
#app #nav2 button,#mode2{min-width:0;white-space:normal;text-align:center;font:600 11px system-ui;padding:6px 1px;min-height:41px;border-radius:7px;display:grid;place-items:center}
#app .grid,#app #view2{display:grid;grid-template-columns:1fr;gap:10px;overflow:visible}
#app .grid[hidden],#app #view2[hidden]{display:none}
#app .grid .pn,#app #view2 .pn{padding:14px;border-radius:12px;overflow:visible}
#app .pn h3,#app .pn h3#rosH{font-size:13px;margin-bottom:8px}
#app .pn .rw{font-size:17px;line-height:1.45;gap:6px;padding:3px}
#app .pn .rw .pts{font-size:12px}#app #view2 p,.report{font-size:16px}
#app .locker .patches{grid-template-columns:1fr 1fr;gap:16px 5px}#app .locker .patch{width:135px;height:132px}#app .patch b{font-size:18px}#app .patch i{font-size:24px}
#app .locker .patches article{font-size:17px}#app .locker .patches span,#app .locker .patches em,#app .locker footer{font-size:12px}
#app .shelves button{font-size:11px;padding:6px;flex:1}#arenaAge{display:none}
@media(min-width:680px){#app .hero{grid-template-columns:1fr auto 1fr;grid-template-areas:"a b c"}#app .hero .team .crest,#app .hero .team #awayBadge{width:82px;height:82px}#app #nav2{grid-template-columns:repeat(8,1fr)}#app .grid,#app #view2{grid-template-columns:1fr 1fr}#app .locker .patches{grid-template-columns:repeat(4,1fr)}}
`;
theme.textContent+='@media(orientation:landscape) and (max-height:500px){body #app{gap:5px;padding-top:8px}#app .hero{padding:3px}#app .hero .team .sc{font-size:34px!important}#app .say{min-height:36px}#app #nav2 button{min-height:34px}}';document.head.append(theme);
const link=document.createElement('button');link.id='phoneLink';link.textContent='Import Flaim';document.querySelector('.top').append(link);
const keyName='jarvis.phone.import.v1';
let saved=localStorage.getItem(keyName),running=false;
async function syncPhone(key){
 if(running)return;running=true;
 try{
 if(!key){await load();if(D){window.arenaV2.draw();link.textContent='Public feed · Import Flaim'}return}

 const d=JSON.parse(key);
 if(d.me?.teamId!=='9'||!d.opp?.teamName||!Array.isArray(d.standings)||!Array.isArray(d.scoreboard)||!d.roster?.length||!d.opponents?.length)throw Error('format');
 if(d.espn?.scoreboard)window.arenaV2.board(d.espn.scoreboard);
 localStorage.setItem(keyName,key);saved=key;
 window.phoneData=null; await load();
 if(D && Date.parse(D.updated)>=Date.parse(d.updated)){saved=null;localStorage.removeItem(keyName);link.textContent='Public feed · Import Flaim';return;}
 if(!D)D={league:{name:'King of the F',playoffTeams:6,regSeasonEndWeek:14,phase:'regular_season'},me:{name:d.me.teamName},injured:[]};
 const side=(p,l)=>({name:p.teamName,points:p.points,proj:p.projectedPoints,winProb:p.winProbability,left:l.length});
 window.phoneData=d; if(d.espn)window.refreshPhoneInj?.();D.updated=d.updated;D.league.week=d.week;D.matchup={week:d.week,status:d.status||'in_progress',me:side(d.me,d.roster),opp:side(d.opp,d.opponents)};D.roster=d.roster;D.bench=d.bench;D.standings=d.standings;D.scoreboard=d.scoreboard;RAW=JSON.stringify(D);liveAdjust();renderStatic(D);apply();tick();window.arenaV2.snapshot(d);
 link.textContent='Flaim file · '+new Date(d.updated).toLocaleString([],{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'});
 }catch(e){link.textContent='Flaim unavailable · Retry';if(!D)await load();if(key!==saved)alert('Choose a Jarvis Flaim JSON snapshot.')}
 finally{running=false}
}
const picker=document.createElement('input');picker.type='file';picker.accept='.json,application/json';picker.hidden=true;document.body.append(picker);
link.onclick=()=>picker.click();picker.onchange=async()=>{if(picker.files[0])await syncPhone(await picker.files[0].text()).then(games);picker.value=''};
async function games(){try{if(!D||document.hidden)return;if(window.phoneData){await window.jarvisFeed(window.phoneData);return}const r=await fetch(NFL_URL,{cache:'no-store'});window.arenaV2.board(await r.json())}catch{if(!window.lastBoard)document.querySelector('#phoneLink').title='ESPN unavailable'} }
syncPhone(saved).then(games);setInterval(()=>{if(!document.hidden)syncPhone(saved)},90000);setInterval(games,60000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)syncPhone(saved).then(games)});
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js',{scope:'./'});
