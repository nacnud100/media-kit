{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const money=n=>'S$'+Number(n).toLocaleString('en-SG');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const P=Object.fromEntries(DATA.packages.map(p=>[p.id,p])),R=Object.fromEntries(DATA.rates.map(r=>[r.id,r]));

/* ---- the package builder ---- */
let cart={pkg:null,q:{}},undo=null,open=false;
try{const s=JSON.parse(localStorage.getItem('dl-cart')||'null');if(s){if(P[s.pkg])cart.pkg=s.pkg;for(const k in s.q)if(R[k]&&s.q[k]>0)cart.q[k]=Math.min(R[k].max,Math.floor(s.q[k]))}}catch(e){}
const copy=c=>({pkg:c.pkg,q:{...c.q}});
const totalOf=c=>(c.pkg?P[c.pkg].price:0)+Object.entries(c.q).reduce((t,[id,n])=>t+(R[id].price||0)*n,0);
const covers=(pkg,id)=>!!pkg&&P[pkg].covers.includes(id);
/* moving to a package drops add-ons it already includes, so nothing is paid for twice */
function withPkg(c,id){
  const n=copy(c),out=[];n.pkg=id;
  for(const k of P[id].covers)if(n.q[k]&&!covers(c.pkg,k)){out.push(R[k].name);if(--n.q[k]<1)delete n.q[k]}
  if(covers(id,'storyset')&&!covers(c.pkg,'storyset')&&n.q.story){out.push(R.story.name);delete n.q.story}
  return{n,out};
}
const say=(t,btn,fn)=>{const m=$('#msg');m.textContent=t;if(btn){const b=document.createElement('button');b.type='button';b.textContent=btn;b.onclick=fn;m.append(b)}};
function pick(id){
  if(cart.pkg===id){cart.pkg=null;undo=null;draw();return}
  const before=copy(cart),{n,out}=withPkg(cart,id);cart=n;draw();
  if(out.length)say(`${P[id].name} already includes your ${out.join(' and ')}, so I took it off.`,'Undo',()=>{cart=before;draw()});
}
function change(id,d){
  const r=R[id],now=cart.q[id]||0;
  if(id==='reel'&&d>0&&!now&&!cart.pkg){const p=DATA.packages.find(p=>p.covers.length===1&&p.covers[0]==='reel'&&p.price===r.price);if(p){pick(p.id);say(`One Reel is the ${p.name} package, so I’ve selected that.`);return}}
  let v=now+d;if(d>0&&!now&&r.start)v=r.start;if(d<0&&r.start&&v<1)v=0;
  v=Math.max(0,Math.min(r.max,v));if(v)cart.q[id]=v;else delete cart.q[id];draw();
}
/* point out a better deal when there is one */
function hint(){
  const t=totalOf(cart),full=DATA.packages.find(p=>p.covers.includes('storyset'));
  if(full&&cart.pkg&&cart.pkg!==full.id&&(cart.q.storyset||cart.q.story)){
    const{n}=withPkg(cart,full.id),d=totalOf(n)-t;
    if(d<=50)return[d<0?`${full.name} covers this and saves ${money(-d)}.`:d?`${full.name} is ${money(d)} more and adds everything in it.`:`${full.name} is the same price and includes up to 3 Story frames.`,'Switch',n];
  }
  if(R.story&&R.storyset&&(cart.q.story||0)*R.story.price>R.storyset.price){const n=copy(cart);delete n.q.story;n.q.storyset=Math.min(R.storyset.max,(n.q.storyset||0)+1);return[`A Story Set gives you up to 3 frames and saves ${money(cart.q.story*R.story.price-R.storyset.price)}.`,'Switch',n]}
}
const qtyText=(r,n)=>r.unit?`${n} ${r.unit}${n>1?'s':''}`:n>1?`× ${n}`:'';
function lines(){
  const l=[];if(cart.pkg)l.push({pkg:1,id:cart.pkg,name:P[cart.pkg].name+' package',cost:money(P[cart.pkg].price)});
  for(const r of DATA.rates){const n=cart.q[r.id];if(n)l.push({id:r.id,name:`${covers(cart.pkg,r.id)?'Extra ':''}${r.name} ${qtyText(r,n)}`.trim(),cost:r.price==null?'Custom':money(r.price*n)})}
  return l;
}
function draw(){
  const L=lines(),t=totalOf(cart),custom=DATA.rates.some(r=>r.price==null&&cart.q[r.id]),only=custom&&!t;
  const est=only?'Custom':money(t)+(custom?' + custom':'');
  $$('[data-pick]').forEach(b=>{const on=b.dataset.pick===cart.pkg;b.setAttribute('aria-pressed',on);b.textContent=on?'Selected':(cart.pkg?'Switch to ':'Choose ')+P[b.dataset.pick].name});
  $$('.item').forEach(el=>{
    const id=el.dataset.id,r=R[id],n=cart.q[id]||0,inc=covers(cart.pkg,id)||(id==='story'&&covers(cart.pkg,'storyset'));
    const note=el.querySelector('.inc');note.hidden=!inc;note.textContent=inc?`Already in ${P[cart.pkg].name}. Add only if you need extra.`:'';
    const q=el.querySelector('.qty'),act=document.activeElement,had=q.contains(act)?act.dataset.d||'1':null;
    q.innerHTML=n?`<div class="step"><button type="button" data-d="-1" aria-label="Fewer: ${esc(r.name)}">−</button><span>${r.unit?n+' '+r.unit+(n>1?'s':''):n}</span><button type="button" data-d="1" aria-label="More: ${esc(r.name)}"${n>=r.max?' disabled':''}>+</button></div>`:`<button type="button" class="add" data-d="1" aria-label="Add ${esc(r.name)}">${inc?'Add extra':'Add'}</button>`;
    if(had){const f=q.querySelector(`[data-d="${had}"]:not(:disabled)`)||q.querySelector('button');f.focus({preventScroll:true})}
  });
  if(!L.length)open=false;
  $('#tray').classList.toggle('on',!!L.length);
  $('#sum').innerHTML=`<span class="t">${only?'Custom':'From '+est}</span><span class="n">${esc(L.length>1?L[0].name.replace(' package','')+` + ${L.length-1} more`:L[0]?.name||'')}</span><u>${open?'Hide':'Review'}</u>`;
  $('#sum').setAttribute('aria-expanded',open);$('#review').hidden=!open;
  $('#review').innerHTML=L.map(x=>`<div class="rl"><span>${esc(x.name)}</span><span>${x.cost}</span><button type="button" data-rm="${x.pkg?'pkg':x.id}" aria-label="Remove ${esc(x.name)}">Remove</button></div>`).join('')+'<button type="button" class="txt" data-rm="all">Clear everything</button>';
  $('#picked').innerHTML=L.length?`<b>Your selection</b><ul>${L.map(x=>`<li><span>${esc(x.name)}</span><span>${x.cost}</span></li>`).join('')}</ul><div class="tot"><span>Estimated, starting from</span><span>${est}</span></div>`:`<b>Custom campaign</b><br><small>No package needed. Tell me what you’re planning, or <a href="#rates">pick from the rates</a>.</small>`;
  $('#bgw').hidden=!!L.length&&!custom;
  $('#msg').textContent='';const h=hint();if(h)say(h[0],h[1],()=>{cart=h[2];draw()});
  try{localStorage.setItem('dl-cart',JSON.stringify(cart))}catch(e){}
}
$('#rates').addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.pick)pick(b.dataset.pick);
  else if(b.dataset.d)change(b.closest('.item').dataset.id,+b.dataset.d);
  else if(b.dataset.rm){const k=b.dataset.rm;if(k==='all')cart={pkg:null,q:{}};else if(k==='pkg')cart.pkg=null;else delete cart.q[k];draw();if(open)$('#sum').focus({preventScroll:true})}
  else if(b.id==='sum'){open=!open;draw()}
});

/* ---- enquiry ---- */
const box=$('#box'),scrim=$('#scrim'),panels=['#f','#sent','#done'];let msg='',opener=null;
const show=id=>{panels.forEach(p=>p==='#f'?$(p).hidden=p!==id:$(p).classList.toggle('on',p===id));if(id!=='#f'){if(box.classList.contains('modal'))box.scrollTo(0,0);else box.scrollIntoView({block:'center'});$(id).focus({preventScroll:true})}};
const openBox=e=>{opener=e.currentTarget;box.classList.add('modal');box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.setAttribute('aria-labelledby','boxt');scrim.classList.add('on');document.body.classList.add('lock');if($('#sent').classList.contains('on'))show('#f');box.scrollTo(0,0);$('#boxt').focus({preventScroll:true})};
const closeBox=()=>{if(!box.classList.contains('modal'))return;box.classList.remove('modal');['role','aria-modal','aria-labelledby'].forEach(a=>box.removeAttribute(a));scrim.classList.remove('on');document.body.classList.remove('lock');opener?.focus({preventScroll:true})};
$$('[data-open]').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();openBox(e)}));
$('#closebox').addEventListener('click',closeBox);scrim.addEventListener('click',closeBox);
document.addEventListener('keydown',e=>{
  if(!box.classList.contains('modal'))return;if(e.key==='Escape')return closeBox();
  if(e.key==='Tab'){const f=[...box.querySelectorAll('button,input:not(.hp),select,textarea,a[href]')].filter(x=>x.offsetParent);const a=f[0],z=f[f.length-1];if(e.shiftKey&&(document.activeElement===a||document.activeElement.id==='boxt')){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}
});
const val=id=>$('#'+id).value.trim();
function compose(){
  const L=lines(),tot=$('#picked .tot span:last-child')?.textContent;
  return`Hi Duncan,\n\nI’m ${val('nm')} from ${val('br')}. We’d like to explore a partnership.\n\n`+(L.length?`Interested in:\n${L.map(x=>`• ${x.name}: ${x.cost}`).join('\n')}\nEstimated, starting from: ${tot}\n\n`:'Custom campaign enquiry.\n\n')+(val('ms')?`The plan:\n${val('ms')}\n\n`:'')+(!$('#bgw').hidden&&val('bg')?`Budget: ${val('bg')}\n`:'')+`Reply to: ${val('em')}`;
}
function prepared(failed){
  const s=encodeURIComponent(`Partnership enquiry: ${val('br')}`),b=encodeURIComponent(msg);
  $('#out').textContent=msg;$('#mailapp').href=`mailto:${DATA.email}?subject=${s}&body=${b}`;
  $('#mail').href=`https://mail.google.com/mail/?view=cm&fs=1&to=${DATA.email}&su=${s}&body=${b}`;$('#copy').textContent='Copy message';
  $('#doneh').textContent=failed?'That didn’t go through.':'Almost there. Send it to Duncan.';
  $('#donep').textContent=failed?'Nothing is lost. Your message is ready below, so you can send it by email instead.':'Your message is ready. Pick how you’d like to send it.';show('#done');
}
$('#f').addEventListener('submit',async e=>{
  e.preventDefault();
  const bad=[['nm',val('nm')],['br',val('br')],['em',/^\S+@\S+\.\S+$/.test(val('em'))]].filter(x=>!x[1]).map(x=>x[0]);
  ['nm','br','em'].forEach(i=>$('#'+i).setAttribute('aria-invalid',bad.includes(i)));
  if(bad.length){$('#err').textContent=bad[0]==='em'?'Please add a valid email so I can reply.':'Please add your name and brand.';$('#'+bad[0]).focus();return}
  $('#err').textContent='';msg=compose();
  if(!DATA.formKey)return prepared();
  const s=$('#send');s.disabled=true;s.textContent='Sending…';
  try{
    const stop=new AbortController(),to=setTimeout(()=>stop.abort(),12000);
    const r=await fetch('https://api.web3forms.com/submit',{method:'POST',signal:stop.signal,headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({access_key:DATA.formKey,subject:`Partnership enquiry: ${val('br')}`,from_name:`${val('nm')}, ${val('br')}`,name:val('nm'),email:val('em'),message:msg,botcheck:$('#hp').checked})});
    clearTimeout(to);const j=await r.json();if(!r.ok||!j.success)throw 0;show('#sent');$('#ms').value='';
  }catch(x){prepared(true)}
  s.disabled=false;s.textContent='Send enquiry';
});
const clip=async(b,t)=>{const o=b.textContent;try{await navigator.clipboard.writeText(t);b.textContent='Copied'}catch(e){b.textContent='Press and hold to copy'}setTimeout(()=>b.textContent=o,2000)};
$('#copy').addEventListener('click',e=>clip(e.currentTarget,msg));
$$('[data-copyemail]').forEach(b=>b.addEventListener('click',()=>clip(b,DATA.email)));
$('#edit').addEventListener('click',()=>show('#f'));

/* ---- in-page links scroll without changing the address, so the page always opens at the top ---- */
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a||a.getAttribute('href')==='#')return;const t=$(a.getAttribute('href'));if(!t)return;e.preventDefault();closeBox();t.scrollIntoView({behavior:still?'auto':'smooth'})});
if(location.hash)try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}
if('scrollRestoration'in history)history.scrollRestoration='manual';
scrollTo(0,0);draw();

/* ---- counters and bars ---- */
if(!still&&'IntersectionObserver'in window){
  const run=el=>{const to=+el.dataset.count,t0=performance.now(),id=el._r=(el._r||0)+1;const f=t=>{if(el._r!==id)return;const k=Math.min(1,Math.max(0,(t-t0)/1400));el.textContent=Math.round(to*(1-(1-k)**3)).toLocaleString('en-SG');if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
  const io=new IntersectionObserver(es=>es.forEach(({target:el,isIntersecting:on})=>{if(el.dataset.count){if(on)run(el);else{el._r=(el._r||0)+1;el.textContent='0'}}else el.firstElementChild.classList.toggle('off',!on)}),{threshold:.5});
  $$('[data-count],.row i').forEach(el=>io.observe(el));
}
}
