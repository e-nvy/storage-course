/* Storage course engine: progress, lesson stepper, recall boxes, quiz, 3D scenes. */
(function(){
'use strict';
const $=(s,r)=>(r||document).querySelector(s),$$=(s,r)=>[...(r||document).querySelectorAll(s)];
function el(t,a,html){const e=document.createElement(t);if(a)for(const k in a){const v=a[k];if(k==='class')e.className=v;else if(k.slice(0,2)==='on')e.addEventListener(k.slice(2),v);else e.setAttribute(k,v)}if(html!=null)e.innerHTML=html;return e}
/* Storage that may be missing: fall back to this frame's window.name, which survives moving between pages. */
const LS=(()=>{try{localStorage.setItem('stor.__t','1');localStorage.removeItem('stor.__t');return localStorage}catch(e){return null}})();
const MEM=(()=>{try{const o=JSON.parse(window.name);if(o&&o.__course)return o}catch(e){}return {__course:1}})();
const keep=()=>{try{window.name=JSON.stringify(MEM)}catch(e){}};
const raw={get(k){if(LS){try{return LS.getItem(k)}catch(e){}}return k in MEM?MEM[k]:null},
  set(k,v){if(LS){try{LS.setItem(k,v);return}catch(e){}}MEM[k]=v;keep()},
  del(k){if(LS){try{LS.removeItem(k)}catch(e){}}if(k in MEM){delete MEM[k];keep()}},
  keys(){let a=Object.keys(MEM).filter(k=>k!=='__course');if(LS){try{a=a.concat(Object.keys(LS))}catch(e){}}return a}};
const jget=(k,d)=>{try{const v=raw.get(k);return v==null?d:JSON.parse(v)}catch(e){return d}};
const who=()=>jget('stor.who',null);                    /* {id,name} of the person learning in this browser */
const people=()=>jget('stor.people',[]);
const pre=()=>{const w=who();return 'stor.u.'+(w?w.id:'_')+'.'};
const key=k=>k==='theme'?'stor.theme':pre()+k;
const store={get(k,d){return jget(key(k),d)},set(k,v){if(k!=='theme'&&!who())return;try{raw.set(key(k),JSON.stringify(v))}catch(e){}}};
function setWho(name){name=String(name||'').replace(/\s+/g,' ').trim().slice(0,40);if(!name)return false;
  const id=encodeURIComponent(name.toLowerCase()),w={id:id,name:name},p=people().filter(x=>x.id!==id);p.unshift(w);
  raw.set('stor.people',JSON.stringify(p.slice(0,30)));raw.set('stor.who',JSON.stringify(w));return true}
function resetMe(){const p=pre();raw.keys().filter(k=>k.indexOf(p)===0).forEach(k=>raw.del(k))}
function gate(canClose){if($('.gate'))return;
  const g=el('div',{class:'gate',role:'dialog','aria-modal':'true','aria-label':'Who is learning'}),c=el('form',{class:'gcard'}),w=who();
  c.append(el('h1',null,canClose?'Who is learning now?':'Storage, from the ground up'),
    el('p',null,canClose?'Each name has its own lessons, quiz scores and review cards.':'A six-day course with lessons, quizzes and review cards. Type your name so the course can keep <b>your own</b> progress.'));
  const inp=el('input',{type:'text',id:'who-name',maxlength:'40',autocomplete:'off',placeholder:'Your name','aria-label':'Your name'});
  const row=el('div',{class:'grow'});row.append(inp,el('button',{class:'btn pri',type:'submit'},canClose?'Use this name':'Start'));c.append(row);
  const others=people().filter(x=>!w||x.id!==w.id);
  if(others.length){c.append(el('p',{class:'mut sm'},'Or continue as:'));const r=el('div',{class:'row'});
    others.forEach(x=>{const b=el('button',{class:'btn',type:'button',onclick:()=>{setWho(x.name);location.reload()}});b.textContent=x.name;r.append(b)});c.append(r)}
  c.append(el('p',{class:'mut sm'},'No password. Progress is kept under this name in this browser, on this device. Use the same name and the same browser every time.'+(LS?'':' <b>This browser is blocking saved data, so progress will last only until you close the page.</b>')));
  if(canClose){const x=el('button',{class:'btn',type:'button',onclick:()=>g.remove()},'Cancel');c.append(x)}
  c.addEventListener('submit',e=>{e.preventDefault();if(setWho(inp.value))location.reload();else inp.focus()});
  g.append(c);document.body.append(g);inp.focus()}
const dstr=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const today=()=>dstr(new Date());
const addDays=(s,n)=>{const d=new Date(s+'T12:00:00');d.setDate(d.getDate()+n);return dstr(d)};
const fmt=(n,d)=>{if(!isFinite(n))return '–';const a=Math.abs(n);if(d==null)d=a>=100?0:a>=10?1:2;return n.toLocaleString('en-US',{maximumFractionDigits:d})};
const LESSONS=[
{id:'l1',f:'lesson-01-what-storage-is.html',t:'What storage really is',day:1,c:'ink',m:25},
{id:'l2',f:'lesson-02-disks-flash-tape.html',t:'Disks, flash and tape',day:1,c:'ink',m:25},
{id:'l3',f:'lesson-03-iops-throughput-latency.html',t:'IOPS, throughput, latency',day:2,c:'spd',m:30},
{id:'l4',f:'lesson-04-raid-and-capacity.html',t:'RAID, erasure coding, capacity',day:2,c:'prt',m:30},
{id:'l5',f:'lesson-05-block-file-object.html',t:'Block, file, object',day:3,c:'blk',m:25},
{id:'l6',f:'lesson-06-protocols-and-san.html',t:'Protocols and the SAN',day:3,c:'fil',m:30},
{id:'l7',f:'lesson-07-inside-an-array-and-pure.html',t:'Inside an array, and Pure',day:4,c:'blk',m:30},
{id:'l8',f:'lesson-08-nutanix-and-hci.html',t:'Nutanix and HCI storage',day:4,c:'prt',m:30},
{id:'l9',f:'lesson-09-backup.html',t:'Backup',day:5,c:'bak',m:30},
{id:'l10',f:'lesson-10-replication-and-dr.html',t:'Replication and DR',day:5,c:'rep',m:30},
{id:'l11',f:'lesson-11-solving-it-for-a-bank.html',t:'Solving it for a bank',day:6,c:'obj',m:30}];
window.BANK=window.BANK||{};
const th=store.get('theme',null)||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');
document.documentElement.dataset.theme=th;

function header(title,here){
  const t=el('div',{class:'top'});t.append(el('div',{class:'ttl'},title));
  [['home.html','Home','home'],['lab.html','Sizing lab','lab'],['review.html','Review cards','review'],['cheatsheet.html','Cheat sheet','cheat'],['exam.html','Final exam','exam']]
    .forEach(([h,n,k])=>t.append(el('a',{href:h,class:k===here?'here':''},n)));
  t.append(el('button',{type:'button',onclick:()=>{const n=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=n;store.set('theme',n)}},'Light / dark'));
  const w=who();if(w){const b=el('button',{type:'button',class:'whob',title:'Switch to another name',onclick:()=>gate(true)});b.textContent='\u{1F464} '+w.name;t.append(b)}
  document.body.prepend(t);return t}

/* ---------- quiz ---------- */
function runQuiz(box,qs,onEnd){let i=0,score=0;const res=[];
  function draw(){const q=qs[i];box.innerHTML='';const w=el('div',{class:'qz'});
    w.append(el('div',{class:'mut sm'},'Question '+(i+1)+' of '+qs.length),el('div',{class:'qq'},q.q));
    q.o.map((_,k)=>k).sort(()=>Math.random()-.5).forEach(k=>w.append(el('button',{class:'opt',type:'button','data-k':k,onclick:()=>pick(k,w,q)},q.o[k])));
    box.append(w)}
  function pick(k,w,q){const ok=k===q.a;if(ok)score++;res.push({q:q,ok:ok});
    $$('.opt',w).forEach(o=>{o.disabled=true;const kk=+o.dataset.k;if(kk===q.a)o.classList.add('ok');else if(kk===k)o.classList.add('no')});
    w.append(el('div',{class:'why'},(ok?'<b>Right.</b> ':'<b>Not this time.</b> ')+(q.w||'')));
    const last=i===qs.length-1;
    const nb=el('button',{class:'btn pri',type:'button',onclick:()=>{i++;if(last)onEnd(score,res);else draw()}},last?'See my score':'Next question →');w.append(nb);nb.focus()}
  draw()}

/* ---------- 3D ---------- */
function shade(h,f){const n=parseInt(h.slice(1),16);return 'rgb('+[n>>16,n>>8&255,n&255].map(v=>Math.max(0,Math.min(255,Math.round(f>1?v+(255-v)*(f-1):v*f))))+')'}
function scene3d(stage,o){o=o||{};stage.classList.add('s3d');const cam=el('div',{class:'cam'});stage.prepend(cam);
  let rx=o.rx==null?-24:o.rx,ry=o.ry==null?-32:o.ry,zoom=o.zoom||1,S=1;
  const place=()=>{cam.style.transform='scale3d('+S*zoom+','+S*zoom+','+S*zoom+') rotateX('+rx+'deg) rotateY('+ry+'deg)'};
  const fit=()=>{const r=stage.getBoundingClientRect();if(r.width){S=Math.min(r.width/(o.W||800),r.height/(o.H||520));place()}};
  function cub(c){const e=el('div',{class:'cub '+(c.cls||'')});if(c.p)e.dataset.p=c.p;if(c.id)e.id=c.id;
    e.mv=(x,y,z,s)=>{e.pos=[x,y,z];e.style.transform='translate3d('+x+'px,'+y+'px,'+z+'px)'+(s!=null?' scale3d('+s+','+s+','+s+')':'')};
    e.mv(c.x||0,c.y||0,c.z||0);
    e.paint=col=>$$('.f',e).forEach(f=>{f.style.backgroundColor=shade(col,+f.dataset.s)});
    const w=c.w,h=c.h,d=c.d;
    [['front',w,h,'translateZ('+d/2+'px)',1],['back',w,h,'rotateY(180deg) translateZ('+d/2+'px)',.92],['right',d,h,'rotateY(90deg) translateZ('+w/2+'px)',.72],['left',d,h,'rotateY(-90deg) translateZ('+w/2+'px)',.72],['top',w,d,'rotateX(90deg) translateZ('+h/2+'px)',1.18],['bottom',w,d,'rotateX(-90deg) translateZ('+h/2+'px)',.45]]
      .forEach(([n,a,b,t,f])=>{const fc=el('div',{class:'f','data-s':f});fc.style.cssText='width:'+a+'px;height:'+b+'px;margin:'+(-b/2)+'px 0 0 '+(-a/2)+'px;transform:'+t+';background-color:'+shade(c.c,f);if(c.txt&&c.txt[n])fc.innerHTML='<span>'+c.txt[n]+'</span>';e.append(fc)});
    cam.append(e);return e}
  let dn=0,moved=0,lx,ly;
  stage.addEventListener('pointerdown',e=>{if(e.target.closest('.acts,.cap,button'))return;dn=1;moved=0;lx=e.clientX;ly=e.clientY});
  addEventListener('pointermove',e=>{if(!dn)return;const a=e.clientX-lx,b=e.clientY-ly;moved+=Math.abs(a)+Math.abs(b);if(moved>4)cam.classList.add('drag');ry+=a*.4;rx=Math.max(-85,Math.min(25,rx-b*.3));lx=e.clientX;ly=e.clientY;place()});
  addEventListener('pointerup',e=>{if(!dn)return;dn=0;cam.classList.remove('drag');if(moved<5&&o.onPick){const c=e.target.closest&&e.target.closest('.cub[data-p]');o.onPick(c?c.dataset.p:null,c)}});
  addEventListener('resize',fit);fit();setTimeout(fit,80);
  return {cam:cam,cub:cub,fit:fit,view:(a,b,z)=>{rx=a;ry=b;if(z)zoom=z;place()},clear:()=>{cam.innerHTML=''}}}

/* run a list of functions one after another; returns a stop function */
function seq(fns,ms){let i=0,t=0,dead=0;const go=()=>{if(dead||i>=fns.length)return;fns[i++]();t=setTimeout(go,ms)};go();return ()=>{dead=1;clearTimeout(t)}}

/* ---------- lesson ---------- */
const inits={};
function onShow(id,fn){(inits[id]=inits[id]||[]).push(fn)}
function wire(root){
  $$('.ask',root).forEach(a=>{if(a._w)return;a._w=1;const q=a.innerHTML,ans=a.dataset.a||'';a.innerHTML='';
    a.append(el('div',{class:'q'},q),el('button',{class:'btn',type:'button',onclick:()=>a.classList.add('open')},'Say your answer out loud, then click'),el('div',{class:'a'},ans))})}
document.addEventListener('click',e=>{const c=e.target.closest&&e.target.closest('.hidecell');if(c)c.classList.toggle('shown')});

function bootLesson(){
  const id=document.body.dataset.lesson,idx=LESSONS.findIndex(x=>x.id===id),L=LESSONS[idx],main=$('main');
  main.classList.add('lesson');document.documentElement.style.setProperty('--acc','var(--'+L.c+')');
  document.title='Lesson '+(idx+1)+': '+L.t;
  const top=header('Day '+L.day+' · Lesson '+(idx+1)+': '+L.t);
  const bank=BANK[id]||{},quiz=bank.quiz||[];
  const qs=el('section',{class:'step wide','data-t':'Quick quiz: '+quiz.length+' questions'});
  const fs=el('section',{class:'step wide','data-t':'Lesson done'});main.append(qs,fs);
  const steps=$$('section.step',main);
  steps.forEach((s,i)=>s.prepend(el('div',{class:'shead'},'<span class="num">'+(i+1)+'</span><h2>'+(s.dataset.t||'')+'</h2>')));
  wire(main);
  const prog=el('div',{class:'prog'});steps.forEach((s,i)=>prog.append(el('i',{title:s.dataset.t||'',onclick:()=>show(i)})));top.after(prog);
  const back=el('button',{class:'btn mv',type:'button',onclick:()=>show(cur-1)},'← Back'),cnt=el('span',{class:'cnt'}),
        next=el('button',{class:'btn pri mv',type:'button',onclick:()=>show(cur+1)},'Next →'),
        allb=el('button',{class:'btn',type:'button',onclick:()=>setAll(!main.classList.contains('all'))},'Read all on one page');
  const nav=el('div',{class:'nav'});nav.append(back,cnt,next,allb);document.body.append(nav);
  let cur=0,seen=store.get('seen.'+id,0);
  function fire(s){if(!s._shown){s._shown=1;(inits[s.id]||[]).forEach(f=>{try{f(s)}catch(e){console.error('init '+s.id,e)}})}s.dispatchEvent(new CustomEvent('stepshow'))}
  function show(i){i=Math.max(0,Math.min(steps.length-1,i));cur=i;
    if(main.classList.contains('all')){steps[i].scrollIntoView();return}
    steps.forEach((s,j)=>s.classList.toggle('on',j===i));seen=Math.max(seen,i);store.set('seen.'+id,seen);store.set('pos.'+id,i);
    $$('i',prog).forEach((d,j)=>{d.className=j===i?'c':j<=seen?'d':''});
    cnt.textContent='Step '+(i+1)+' of '+steps.length;back.disabled=i===0;next.style.visibility=i===steps.length-1?'hidden':'visible';
    history.replaceState(null,'','#'+(i+1));window.scrollTo(0,0);
    if(steps[i]===fs)finish();fire(steps[i])}
  function setAll(on){main.classList.toggle('all',on);allb.textContent=on?'Back to one step at a time':'Read all on one page';
    if(on){cnt.textContent='All steps';steps.forEach(fire);finish()}else show(cur)}
  // quiz step
  function drawQuiz(){qs.querySelectorAll('.qbox').forEach(n=>n.remove());const box=el('div',{class:'qbox txt'});qs.append(box);
    const prev=store.get('quiz.'+id,null);
    box.append(el('p',null,'No hurry. Think first, then choose. If you miss one, read the reason: that is where the learning happens.'+(prev?' <span class="mut">Your best so far: '+prev.s+' of '+prev.n+'.</span>':'')));
    const q=el('div');box.append(q);
    runQuiz(q,quiz,(score)=>{const p=store.get('quiz.'+id,null);if(!p||score>=p.s)store.set('quiz.'+id,{s:score,n:quiz.length,d:today()});
      const done=store.get('done',{});if(!done[id]){done[id]=today();store.set('done',done)}
      q.innerHTML='';q.append(el('div',{class:'big'},score+' of '+quiz.length),el('p',null,score===quiz.length?'Perfect. This lesson is yours.':score>=quiz.length*.7?'Good. The ones you missed will come back in your review cards.':'That is fine on a first try. Read the steps once more tomorrow and try again.'));
      const r=el('div',{class:'row'});r.append(el('button',{class:'btn',type:'button',onclick:drawQuiz},'Try the quiz again'),el('button',{class:'btn pri',type:'button',onclick:()=>{setAll(false);show(steps.length-1)}},'Finish the lesson →'));q.append(r)})}
  if(quiz.length)drawQuiz();
  function finish(){fs.querySelectorAll('.fbox').forEach(n=>n.remove());const box=el('div',{class:'fbox txt'});fs.append(box);
    const p=store.get('quiz.'+id,null),nx=LESSONS[idx+1];
    if(!p){box.append(el('p',null,'One thing left: the quick quiz. It takes three minutes, and it is what makes the lesson stick.'),el('button',{class:'btn pri',type:'button',onclick:()=>{setAll(false);show(steps.length-2)}},'Go to the quiz'));return}
    box.append(el('div',{class:'big'},'Done ✓'),el('p',null,'Quiz: '+p.s+' of '+p.n+'. '+((bank.cards||[]).length)+' cards from this lesson are now in your review deck.'),
      el('div',{class:'key'},'Before you close this page: look away and say the main idea of this lesson in two sentences, out loud.'));
    const r=el('div',{class:'row'});
    if(nx)r.append(el('a',{class:'btn pri',href:nx.f},(nx.day===L.day?'Next lesson: ':'Next (Day '+nx.day+'): ')+nx.t+' →'));
    else r.append(el('a',{class:'btn pri',href:'exam.html'},'Take the final exam →'));
    r.append(el('a',{class:'btn',href:'review.html'},'Review cards'),el('a',{class:'btn',href:'home.html'},'Home'));box.append(r);
    if(nx&&nx.day!==L.day)box.append(el('p',{class:'mut'},'That was the last lesson for Day '+L.day+'. Stop here for today if you can: sleep is when the brain files this away.'))}
  addEventListener('keydown',e=>{if(/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return;if(e.key==='ArrowRight')show(cur+1);if(e.key==='ArrowLeft')show(cur-1)});
  const h=location.hash.slice(1);
  if(h==='all'){show(0);setAll(true)}else show(h&&+h?+h-1:(store.get('done',{})[id]?0:store.get('pos.'+id,0)))}

window.Course={who:who,gate:gate,resetMe:resetMe,$:$,$$:$$,el:el,store:store,today:today,addDays:addDays,fmt:fmt,LESSONS:LESSONS,header:header,runQuiz:runQuiz,scene3d:scene3d,seq:seq,onShow:onShow,wire:wire,shade:shade};
document.addEventListener('DOMContentLoaded',()=>{if(document.body.dataset.lesson)bootLesson();if(!who())gate(false);
  /* tell the outer frame which page is open, so its address and a reload stay in step */
  try{if(parent!==window){const f=location.pathname.split('/').pop(),m=/^lesson-(\d+)/.exec(f);
    parent.postMessage({course:'nav',page:m?'lesson-'+(+m[1]):f==='cheatsheet.html'?'cheat-sheet':f.replace('.html','')},'*')}}catch(e){}});
})();
