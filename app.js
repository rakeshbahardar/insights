'use strict';
const SB='https://rlghnramnokuxildvhtz.supabase.co',KEY='sb_publishable_A4ve0i4ISArqtEXTN-12fg_sfTe2VDK';
const $=s=>document.querySelector(s);
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const NS='http://www.w3.org/2000/svg';const sv=(t,a)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);return e};
const SECS=[['hero','Intro'],['thesis','Thesis'],['work','Work'],['services','Services'],['onsite','On site · Mustang'],['writing','Writing'],['sketches','Sketches'],['instagram','Instagram'],['about','About & CV'],['contact','Contact']];
const TZ={'Asia/Kathmandu':'Nepal','Asia/Katmandu':'Nepal','Asia/Kolkata':'India','Asia/Calcutta':'India','Asia/Dhaka':'Bangladesh','Asia/Colombo':'Sri Lanka','Asia/Karachi':'Pakistan','Asia/Thimphu':'Bhutan','Asia/Dubai':'UAE','Asia/Qatar':'Qatar','Asia/Riyadh':'Saudi Arabia','Asia/Kuwait':'Kuwait','Asia/Bahrain':'Bahrain','Asia/Muscat':'Oman','Asia/Singapore':'Singapore','Asia/Kuala_Lumpur':'Malaysia','Asia/Bangkok':'Thailand','Asia/Jakarta':'Indonesia','Asia/Manila':'Philippines','Asia/Hong_Kong':'Hong Kong','Asia/Shanghai':'China','Asia/Tokyo':'Japan','Asia/Seoul':'South Korea','Asia/Tehran':'Iran','Europe/London':'UK','Europe/Paris':'France','Europe/Berlin':'Germany','Europe/Madrid':'Spain','Europe/Rome':'Italy','Europe/Amsterdam':'Netherlands','Europe/Zurich':'Switzerland','Europe/Stockholm':'Sweden','Europe/Moscow':'Russia','Europe/Istanbul':'Turkey','America/New_York':'USA','America/Chicago':'USA','America/Denver':'USA','America/Los_Angeles':'USA','America/Phoenix':'USA','America/Toronto':'Canada','America/Vancouver':'Canada','America/Sao_Paulo':'Brazil','America/Mexico_City':'Mexico','Australia/Sydney':'Australia','Australia/Melbourne':'Australia','Australia/Perth':'Australia','Australia/Brisbane':'Australia','Pacific/Auckland':'New Zealand','Africa/Cairo':'Egypt','Africa/Lagos':'Nigeria','Africa/Johannesburg':'South Africa','Africa/Nairobi':'Kenya'};
const country=tz=>TZ[tz]||(tz?tz.split('/')[0]:'Unknown');
function source(r){r=(r||'direct').toLowerCase();
 if(r==='direct')return'Direct or link';
 const m=[[/instagram/,'Instagram'],[/google\./,'Google'],[/linkedin|lnkd\.in/,'LinkedIn'],[/facebook|fb\.com|fb\.me/,'Facebook'],[/(^|\.)t\.co$|twitter|(^|\.)x\.com$/,'X'],[/whatsapp|wa\.me/,'WhatsApp'],[/tiktok/,'TikTok'],[/medium\.com/,'Medium'],[/youtube|youtu\.be/,'YouTube'],[/bing\.|duckduckgo|yahoo/,'Search']];
 for(const[re,n]of m)if(re.test(r))return n;return r}
const fmtT=ms=>{const s=Math.round(ms/1000);if(s<60)return s+'s';const m=Math.floor(s/60);return m<60?m+'m '+String(s%60).padStart(2,'0')+'s':Math.floor(m/60)+'h '+(m%60)+'m'};
const fmtN=n=>n.toLocaleString('en');
const ago=t=>{const s=(Date.now()-t)/1000;if(s<60)return'just now';if(s<3600)return Math.floor(s/60)+' min ago';if(s<86400)return Math.floor(s/3600)+' h ago';return Math.floor(s/86400)+' d ago'};
const clip=(s,n)=>s.length>n?s.slice(0,n-1)+'…':s;

/* ---------- sign-in (emailed link; no password) ---------- */
let sess=null;const SK='rbi-session';
function saveS(s){sess=s;try{s?localStorage.setItem(SK,JSON.stringify(s)):localStorage.removeItem(SK)}catch(e){}}
function takeHash(){const h=new URLSearchParams(location.hash.slice(1));const at=h.get('access_token');
 if(at){const ex=+h.get('expires_in')||3600;saveS({at,rt:h.get('refresh_token'),exp:Date.now()+ex*1000-60000});history.replaceState(null,'',location.pathname);return true}
 if(h.get('error_description')){history.replaceState(null,'',location.pathname);return h.get('error_description')}return false}
async function refresh(){if(!sess||!sess.rt)return false;
 try{const r=await fetch(SB+'/auth/v1/token?grant_type=refresh_token',{method:'POST',headers:{apikey:KEY,'Content-Type':'application/json'},body:JSON.stringify({refresh_token:sess.rt})});
  if(!r.ok)return false;const j=await r.json();saveS({at:j.access_token,rt:j.refresh_token,exp:Date.now()+(j.expires_in||3600)*1000-60000});return true}catch(e){return false}}
async function ensure(){if(!sess)return false;if(Date.now()<sess.exp)return true;return refresh()}

/* ---------- data ---------- */
async function load(days){
  const since=new Date(Date.now()-days*2*864e5).toISOString();const out=[];
  for(let p=0;p<60;p++){
    const r=await fetch(SB+'/rest/v1/events?select=created_at,vid,sid,type,target,ms,meta&created_at=gte.'+since+'&order=created_at.asc',{headers:{apikey:KEY,Authorization:'Bearer '+sess.at,'Range-Unit':'items',Range:(p*1000)+'-'+(p*1000+999)}});
    if(r.status===401||r.status===403)throw new Error('auth');if(!r.ok&&r.status!==206)throw new Error('load '+r.status);
    const rows=await r.json();out.push(...rows);if(rows.length<1000)break}
  return out.map(e=>({...e,t:Date.parse(e.created_at)}));
}
function demo(days){
  const P=['Experience Center','Rammed Earth Residence, Upper Mustang','Tharu Museum Gallery','Serenity Tea House','Apartment — Tibetan theme','Interior — hip-hop theme'];
  const R=['Rammed earth ep 1','Rammed earth ep 6','Mustang diaries ep 3','First snow in Mustang','Daily life: site morning'];
  const SRC=['l.instagram.com','direct','google.com','linkedin.com','direct','l.instagram.com','wa.me','medium.com'];
  const TZS=['Asia/Kathmandu','Asia/Kathmandu','Asia/Kathmandu','Asia/Kolkata','Asia/Dubai','Europe/London','America/New_York','Asia/Singapore','Australia/Sydney','Asia/Dhaka'];
  const out=[];let n=0;const rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.floor(Math.random()*a.length)];
  const wgt=(a)=>a[Math.floor(Math.pow(Math.random(),1.7)*a.length)];
  for(let i=0;i<days*2*9;i++){const t=Date.now()-Math.pow(Math.random(),1.15)*days*2*864e5,vid='v'+(i%340),sid='s'+i;const mob=Math.random()<.68;
   const add=(type,target,ms,meta)=>out.push({t,created_at:new Date(t).toISOString(),vid,sid,type,target,ms,meta});
   add('visit','session',0,{ref:pick(SRC),tz:pick(TZS),dev:mob?'mobile':(Math.random()<.15?'tablet':'desktop'),ret:Math.random()<.27});
   let tot=0;SECS.forEach(([id],k)=>{if(Math.random()<Math.max(.1,.95-k*.1)){const ms=rnd(3,26)*1000*(id==='work'||id==='thesis'?1.8:1);tot+=ms;add('view','section:'+id,ms)}});
   if(Math.random()<.5){const ms=rnd(15,160)*1000;tot+=ms;add('dwell','project:'+wgt(P),ms);add('click','work: Open '+P[0],0)}
   if(Math.random()<.22){const ms=rnd(8,70)*1000;tot+=ms;add('dwell','reel:'+pick(R),ms);add('click','instagram: '+pick(R),0)}
   if(Math.random()<.08)add('download','CV',0);if(Math.random()<.05)add('enquiry',pick(['email','phone','copied message']),0);
   if(Math.random()<.18)add('click','hero: Connect with me',0);if(Math.random()<.12)add('click','hero: See the work',0);
   add('dwell','session',tot)}
  return out}

/* ---------- compute ---------- */
function compute(E,days){
  const now=Date.now(),t0=now-days*864e5,tp=t0-days*864e5;
  E=E.slice().sort((a,b)=>a.t-b.t);const cur=E.filter(e=>e.t>=t0),prev=E.filter(e=>e.t>=tp&&e.t<t0);
  const sum=(arr)=>{const v=arr.filter(e=>e.type==='visit');
   const sd={};arr.forEach(e=>{if(e.type==='dwell'&&e.target==='session')sd[e.sid]=(sd[e.sid]||0)+e.ms});
   const ids=Object.keys(sd).filter(k=>sd[k]>0);
   return{visits:v.length,visitors:new Set(v.map(e=>e.vid)).size,avg:ids.length?ids.reduce((a,k)=>a+sd[k],0)/ids.length:0,ret:v.length?v.filter(e=>e.meta&&e.meta.ret).length/v.length:0,cv:arr.filter(e=>e.type==='download').length,enq:arr.filter(e=>e.type==='enquiry').length,v}};
  const c=sum(cur),p=sum(prev);
  const grp=(arr,pre)=>{const m=new Map();arr.filter(e=>e.type==='dwell'&&e.target&&e.target.startsWith(pre)).forEach(e=>{const k=e.target.slice(pre.length);const o=m.get(k)||{k,ms:0,n:0,v:new Set()};o.ms+=e.ms;o.n++;o.v.add(e.vid);m.set(k,o)});return[...m.values()].sort((a,b)=>b.ms-a.ms)};
  const secMap={};cur.filter(e=>e.type==='view').forEach(e=>{const k=e.target.replace('section:','');const o=secMap[k]||(secMap[k]={ms:0,s:new Set()});o.ms+=e.ms;o.s.add(e.sid)});
  const clicks=new Map();cur.filter(e=>e.type==='click').forEach(e=>{const o=clicks.get(e.target)||{k:e.target,n:0,v:new Set()};o.n++;o.v.add(e.vid);clicks.set(e.target,o)});
  const cnt=(f)=>{const m=new Map();c.v.forEach(e=>{const k=f(e.meta||{});m.set(k,(m.get(k)||0)+1)});return[...m.entries()].sort((a,b)=>b[1]-a[1])};
  const day=t=>{const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
  const series=[];for(let i=days-1;i>=0;i--){const t=now-i*864e5;series.push({d:day(t),t,s:new Set(),n:0})}
  const idx=Object.fromEntries(series.map((s,i)=>[s.d,i]));c.v.forEach(e=>{const i=idx[day(e.t)];if(i!=null){series[i].s.add(e.vid);series[i].n++}});
  const sd={};cur.forEach(e=>{if(e.type==='dwell'&&e.target==='session')sd[e.sid]=(sd[e.sid]||0)+e.ms});
  const top={};cur.forEach(e=>{if(e.type==='dwell'&&/^(project|reel|gallery):/.test(e.target)){const o=top[e.sid];if(!o||e.ms>o.ms)top[e.sid]={ms:e.ms,k:e.target.replace(/^[a-z]+:/,'')}}});
  return{c,p,projects:grp(cur,'project:'),reels:[...grp(cur,'reel:'),...grp(cur,'gallery:').map(x=>({...x,k:'Gallery · '+x.k}))].sort((a,b)=>b.ms-a.ms),secMap,clicks:[...clicks.values()].sort((a,b)=>b.n-a.n),
   src:cnt(m=>source(m.ref)),cty:cnt(m=>country(m.tz)),dev:cnt(m=>m.dev||'desktop'),series,recent:c.v.slice(-12).reverse().map(e=>({e,time:sd[e.sid]||0,top:top[e.sid]}))}}

/* ---------- draw ---------- */
const clear=n=>{while(n.firstChild)n.removeChild(n.firstChild)};
function rows(node,list,fmt,empty,sub){clear(node);if(!list.length){node.appendChild(el('div','empty',empty));return}
 const mx=Math.max(...list.map(x=>x.val));list.forEach(x=>{const r=el('div','row');const nm=el('div','nm',clip(x.name,48));nm.title=x.name;r.appendChild(nm);
  const b=el('div','bar');const f=document.createElement('b');f.style.width=Math.max(3,x.val/mx*100)+'%';b.appendChild(f);r.appendChild(b);r.appendChild(el('div','vl',fmt(x)));node.appendChild(r)})}
function delta(cur,prev,lab){const d=el('div','d');if(!prev&&!cur){d.textContent=lab||'—';return d}
 if(!prev){d.textContent='new this period';d.classList.add('up');return d}
 const p=Math.round((cur-prev)/prev*100);d.textContent=(p>0?'▲ ':p<0?'▼ ':'')+Math.abs(p)+'% vs previous';d.classList.add(p>0?'up':p<0?'down':'x');return d}
function draw(D,days,isDemo){
  $('#ttl').textContent='Last '+days+' days';$('#sub').textContent=D.c.visits?fmtN(D.c.visits)+' visits from '+fmtN(D.c.visitors)+' visitors':'No visits recorded in this period yet';
  $('#demoBar').hidden=!isDemo;
  const K=$('#kpis');clear(K);
  [['Visitors',fmtN(D.c.visitors),delta(D.c.visitors,D.p.visitors)],['Visits',fmtN(D.c.visits),delta(D.c.visits,D.p.visits)],['Average time on site',D.c.avg?fmtT(D.c.avg):'—',delta(D.c.avg,D.p.avg)],['Returning visitors',D.c.visits?Math.round(D.c.ret*100)+'%':'—',el('div','d','came back at least once')],['CV downloads',fmtN(D.c.cv),delta(D.c.cv,D.p.cv)],['Enquiry clicks',fmtN(D.c.enq),delta(D.c.enq,D.p.enq)]]
   .forEach(([l,v,d])=>{const c=el('div','card k');c.appendChild(el('div','l',l));c.appendChild(el('div','v',v));c.appendChild(d);K.appendChild(c)});
  const H=$('#hl');clear(H);const tp=D.projects[0],tc=D.clicks[0],ts=D.src[0];
  [['Most-viewed project',tp?clip(tp.k,50):'—',tp?fmtT(tp.ms/tp.n)+' average · '+tp.v.size+' visitor'+(tp.v.size===1?'':'s'):'Nobody has opened a project yet'],['Most clicked',tc?clip(tc.k,50):'—',tc?tc.n+' click'+(tc.n===1?'':'s'):'No clicks yet'],['Top source',ts?ts[0]:'—',ts?ts[1]+' visit'+(ts[1]===1?'':'s'):'No visits yet']]
   .forEach(([t,n,s])=>{const c=el('div','card');c.appendChild(el('div','t',t));c.appendChild(el('div','n',n));c.appendChild(el('div','s',s));H.appendChild(c)});
  // trend
  const T=$('#trend');clear(T);const W=640,Hh=150,pad=22,mx=Math.max(1,...D.series.map(s=>s.s.size)),bw=(W-pad)/D.series.length;
  const svg=sv('svg',{viewBox:`0 0 ${W} ${Hh+20}`,width:'100%',role:'img','aria-label':'Visitors per day'});
  D.series.forEach((s,i)=>{const h=s.s.size/mx*Hh,r=sv('rect',{x:pad+i*bw+bw*.12,y:Hh-h,width:Math.max(1,bw*.76),height:Math.max(h,s.s.size?2:0),rx:Math.min(3,bw/3),fill:'#d2714a',opacity:s.s.size?1:.15});
   const ti=sv('title',{});ti.textContent=new Date(s.t).toLocaleDateString('en',{day:'numeric',month:'short'})+': '+s.s.size+' visitor'+(s.s.size===1?'':'s');r.appendChild(ti);svg.appendChild(r)});
  [0,Math.floor((D.series.length-1)/2),D.series.length-1].forEach(i=>{const tx=sv('text',{x:pad+i*bw+bw/2,y:Hh+14,'text-anchor':i===0?'start':i===D.series.length-1?'end':'middle'});tx.textContent=new Date(D.series[i].t).toLocaleDateString('en',{day:'numeric',month:'short'});svg.appendChild(tx)});
  [0,mx].forEach(v=>{const tx=sv('text',{x:0,y:v?10:Hh,'text-anchor':'start'});tx.textContent=v;svg.appendChild(tx)});
  T.appendChild(svg);
  rows($('#projects'),D.projects.map(x=>({name:x.k,val:x.ms,x})),r=>fmtT(r.x.ms)+' · '+r.x.n+' open'+(r.x.n===1?'':'s'),'No project has been opened yet.');
  rows($('#reels'),D.reels.map(x=>({name:x.k,val:x.ms,x})),r=>fmtT(r.x.ms)+' · '+r.x.n,'No reels or galleries opened yet.');
  const tot=Math.max(1,D.c.visits);
  rows($('#sections'),SECS.map(([id,nm])=>{const o=D.secMap[id];return{name:nm,val:o?o.ms:0,o}}),r=>r.o?fmtT(r.o.ms)+' · '+Math.round(r.o.s.size/tot*100)+'%':'—','No page views recorded yet.');
  if(!Object.keys(D.secMap).length)clear($('#sections')),$('#sections').appendChild(el('div','empty','No page views recorded yet.'));
  rows($('#clicks'),D.clicks.slice(0,12).map(x=>({name:x.k,val:x.n,x})),r=>r.x.n+' · '+r.x.v.size+' ppl','No clicks recorded yet.');
  rows($('#sources'),D.src.map(([k,n])=>({name:k,val:n,n})),r=>r.n+' · '+Math.round(r.n/tot*100)+'%','No visits yet.');
  const A=$('#aud');clear(A);
  const part=(t,list,top)=>{A.appendChild(el('div','note',t));const d=el('div');A.appendChild(d);rows(d,list.slice(0,top).map(([k,n])=>({name:k,val:n,n})),r=>r.n+' · '+Math.round(r.n/tot*100)+'%','—')};
  part('Countries',D.cty,5);const sp=el('div');sp.style.height='10px';A.appendChild(sp);part('Devices',D.dev,3);
  const F=$('#recent');clear(F);if(!D.recent.length)F.appendChild(el('div','empty','Nothing yet. Open the portfolio in a private window to see your first visit appear here.'));
  D.recent.forEach(({e,time,top})=>{const f=el('div','f');f.appendChild(el('span','when',ago(e.t)));f.appendChild(el('span','',country((e.meta||{}).tz)+' · '+((e.meta||{}).dev||'desktop')));f.appendChild(el('span','tag',source((e.meta||{}).ref)));
   f.appendChild(el('span','',time?'stayed '+fmtT(time):'left quickly'));if(top)f.appendChild(el('span','',clip('looked at '+top.k,60)));F.appendChild(f)});
}

/* ---------- start ---------- */
let days=30,isDemo=false,cache=null;
async function show(){
  $('#login').hidden=true;$('#app').hidden=false;
  try{if(!cache||cache.days<days||isDemo){cache={days:days,E:isDemo?demo(days):await load(days),isDemo}}draw(compute(cache.E,days),days,isDemo)}
  catch(e){if(e.message==='auth'){saveS(null);gate('Your session ended. Please sign in again.')}else{gate('Could not load the data ('+e.message+'). Check your connection and try again.')}}}
function gate(msg){$('#app').hidden=true;$('#login').hidden=false;const m=$('#lm');m.textContent=msg||'';m.classList.toggle('err',!!msg&&/could not|ended/i.test(msg))}
document.querySelectorAll('.pills button').forEach(b=>b.addEventListener('click',()=>{days=+b.dataset.d;document.querySelectorAll('.pills button').forEach(x=>x.setAttribute('aria-pressed',x===b));if(isDemo)cache=null;show()}));
$('#out').addEventListener('click',()=>{saveS(null);cache=null;isDemo=false;gate('Signed out.')});
$('#demoBtn').addEventListener('click',()=>{isDemo=true;cache=null;show()});
$('#demoOff').addEventListener('click',async()=>{isDemo=false;cache=null;if(await ensure())show();else gate('')});
$('#lf').addEventListener('submit',async e=>{e.preventDefault();const b=$('#lb'),m=$('#lm');b.disabled=true;m.classList.remove('err');m.textContent='Sending…';
 try{const r=await fetch(SB+'/auth/v1/otp',{method:'POST',headers:{apikey:KEY,'Content-Type':'application/json'},body:JSON.stringify({email:$('#em').value.trim(),create_user:false})});
  if(r.ok)m.textContent='Check your inbox and tap the link. It opens this page already signed in.';
  else if(r.status===429){m.classList.add('err');m.textContent='Too many emails just now. Wait a few minutes and try again.'}
  else{m.classList.add('err');m.textContent='That email isn’t allowed to sign in here.'}}
 catch(x){m.classList.add('err');m.textContent='Could not reach the server. Check your connection.'}b.disabled=false});
(async()=>{
  try{sess=JSON.parse(localStorage.getItem(SK)||'null')}catch(e){}
  const h=takeHash();
  if(h&&h!==true){gate(String(h).replace(/\+/g,' '));return}
  if(await ensure())show();else gate('');
})();
