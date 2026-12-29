(()=>{
const q=s=>document.querySelector(s),menu=q('#mtMenu'),list=q('#mtList'),sub=q('#mtSub'),theme=q('#mtTheme')
function close(){sub.open=false;menu.setAttribute('aria-expanded','false');list.classList.remove('shown')}
menu.onclick=()=>{if(list.classList.contains('shown'))close();else{list.classList.add('shown');menu.setAttribute('aria-expanded','true')}}
document.addEventListener('click',e=>{if(!e.target.closest('#mtNav')||e.target.closest('#mtNav a'))close();else if(!sub.contains(e.target))sub.open=false})
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(sub.open){sub.open=false;sub.querySelector('summary').focus()}else if(list.classList.contains('shown')){close();menu.focus()}}})
const mast=q('#mtNav')
mast.addEventListener('focusout',e=>{if(e.relatedTarget&&!mast.contains(e.relatedTarget))close()})
window.addEventListener('pageshow',close)
const guide=q('#guideSearch')
if(guide){
 const links=[...document.querySelectorAll('#guideList li')]
 const filter=()=>{
  const term=guide.value.trim().toLowerCase()
  let visible=0
  for(const item of links){
   item.hidden=!item.textContent.toLowerCase().includes(term)
   if(!item.hidden)visible++
  }
  q('#guideCount').textContent=visible?visible+' of '+links.length+' guides':'No matching guides. Try another subject.'
 }
 guide.addEventListener('input',filter)
 filter()
}
function paint(dark){document.documentElement.classList.toggle('mtDark',dark);theme.setAttribute('aria-pressed',String(dark));theme.textContent=dark?'☀':'☾'}
let dark=false;try{dark=localStorage.getItem('mtMode')==='dark'}catch{}
paint(dark);theme.onclick=()=>{paint(dark=!dark);try{localStorage.setItem('mtMode',dark?'dark':'light')}catch{}}
const form=q('#mtEnquiry')
if(form)form.onsubmit=e=>{e.preventDefault();const f=new FormData(form);location.href='https://wa.me/256708262179?text='+encodeURIComponent('Hello Moses, I need help with '+f.get('service')+'. '+f.get('message'))}
const box=q('#portal')
if(box){
let key='',last='',attempt='',seen=null,prev='',active='',timer
const recall=()=>{try{return JSON.parse(localStorage.getItem(key)||'{}')}catch{return {}}}
function remember(o){if(key)try{localStorage.setItem(key,JSON.stringify({...recall(),...o}))}catch{}}
const render=()=>{
const h=box.querySelector('h2')
if(!h){key='';last='';attempt='';seen=null;prev='';return}
if(h.textContent.startsWith('My courses')&&!box.querySelector('.mtStudy')){
key='mt-study-'+h.textContent.split('·').pop().trim()
active='';prev='';const progress=recall(),grid=document.createElement('div');grid.className='mtStudy';h.after(grid)
const note=document.createElement('p');note.textContent='Reading progress and latest marks are saved in this browser. Certificates stay in your account.';h.after(note)
box.querySelectorAll('button[data-act=read]').forEach((btn,i)=>{let row=btn.parentNode;grid.append(row);let name=row.firstChild.textContent.split(' · ')[0];row.dataset.course=name
let tip=document.createElement('small');tip.textContent=progress[name]||'Self-study';row.prepend(tip)
let bar=document.createElement('progress');bar.className='mtProgress';bar.max=100;bar.value=progress['read:'+name]||0;bar.setAttribute('aria-label','Reading progress for '+name);row.insertBefore(bar,btn)
if(progress.last===name)btn.textContent='Continue reading'
})
}
if(h.textContent.startsWith('Payments')&&!box.querySelector('.mtJump')){
const jump=document.createElement('div');jump.className='mtJump'
box.querySelectorAll('h2,h3').forEach((x,i)=>{x.id='office-'+i;let a=document.createElement('a');a.href='#'+x.id;a.textContent=x.textContent.split(' ·')[0];jump.append(a)})
h.before(jump)
}
const reader=q('#reader')
if(last&&reader&&!reader.hidden&&reader.textContent&&reader.textContent!==prev){active=last;remember({last});prev=reader.textContent
const pos=recall()['pos:'+active]
if(pos>0&&pos<.98)requestAnimationFrame(()=>window.scrollBy(0,reader.getBoundingClientRect().top+reader.offsetHeight*pos-42))}
const grade=q('#assessment h3')
if(grade&&attempt&&grade!==seen){
 seen=grade
 const result='Latest result · '+grade.textContent
 remember({[attempt]:result})
 for(const row of box.querySelectorAll('[data-course]'))if(row.dataset.course===attempt)row.querySelector('small').textContent=result
}
}
box.addEventListener('click',e=>{const row=e.target.closest('[data-course]');if(row&&e.target.dataset.act==='read')last=row.dataset.course;if(row&&e.target.dataset.act==='exam')attempt=row.dataset.course})
window.addEventListener('scroll',()=>{
clearTimeout(timer);timer=setTimeout(()=>{
const reader=q('#reader')
if(!key||!active||!reader||reader.hidden||!reader.offsetHeight)return
const rect=reader.getBoundingClientRect()
if(rect.top>innerHeight||rect.bottom<0)return
const at=Math.max(0,(42-rect.top)/rect.height),name='read:'+active
const n=Math.min(100,Math.max(recall()[name]||0,Math.round(100*(innerHeight-rect.top-45)/rect.height)))
remember({[name]:n,['pos:'+active]:n>=100?0:at})
for(const row of box.querySelectorAll('[data-course]'))if(row.dataset.course===active)row.querySelector('progress').value=n
},250)
},{passive:true})
new MutationObserver(render).observe(box,{childList:true,subtree:true});render()
}
window.addEventListener('pageshow',()=>document.body.classList.remove('mtLoading'))
document.addEventListener('click',e=>{const a=e.target.closest('a');if(a&&a.origin===location.origin&&a.pathname!==location.pathname&&!a.target&&!a.download&&!e.ctrlKey&&!e.metaKey){document.body.classList.add('mtLoading');setTimeout(()=>document.body.classList.remove('mtLoading'),4000)}})
})()

;(()=>{
 const services=document.querySelector('#mtSub>div')
 if(!services||services.querySelector('[href="/instant-quote"]'))return
 for(const [slug,label] of [['cctv-cameras-uganda','CCTV cameras'],['dstv-tv-decoders-uganda','DStv & TV decoders'],['instant-quote','Instant quotation']]){
 const link=document.createElement('a');link.href='/'+slug;link.textContent=label;services.prepend(link)
 }
})()

;(()=>{
 const menu=document.querySelector('#mtSub>div')
 if(menu){
 const work=menu.querySelector('[href="/#selected-projects"]')
 if(work){work.href='/portfolio';work.textContent='Project portfolio'}
 }
 const service=document.querySelector('#service')
 if(service&&!document.querySelector('#mtDock')){
 const bar=document.createElement('div')
 bar.id='mtDock'
 for(const [label,href,icon] of [['Call now','tel:+256708262179','<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75"><path d="M5 3l4 1 1 5-3 2q2 4 6 6l2-3 5 1 1 4q-1 4-7 1Q4 16 3 7q-1-3 2-4z"/></svg>'],['WhatsApp','https://wa.me/256708262179?text='+encodeURIComponent('Hello Moses, I would like help with '+service.querySelector('h1').textContent+'.'),'<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75"><path d="M3 21l1-5a9 9 0 1 1 4 4z M8 9q1 5 6 6l2-2 M8 9l1-2"/></svg>']]){
 const a=document.createElement('a'),span=document.createElement('span')
 a.href=href;a.title=label;a.setAttribute('aria-label',label);a.innerHTML=icon;span.textContent=label;a.append(span);bar.append(a)
 }
 document.body.append(bar)
 }
})()

/* Keep every existing navigation destination; only organise the service menu. */
;(()=>{
 const panel=document.querySelector('#mtSub>div')
 if(!panel||panel.querySelector('.mtMenuGroup'))return
 const links=[...panel.querySelectorAll(':scope > a')]
 if(!links.length)return
 const groups=[
  ['Start here',['/services','/instant-quote','/business-services','/portfolio','/#selected-projects']],
  ['Business & school',['/website-development','/school-management-systems','/business-manager','/digital-shop','/ai-support']],
  ['IT support & equipment',['/computer-repair','/#maintenance','/computer-training','/computer-supply-installation-uganda','/cctv-cameras-uganda','/dstv-tv-decoders-uganda']],
  ['Other services',['/passport-help','/it-services','https://shop.mosestechfixsolution.com/']]
 ]
 const placed=new Set()
 const add=(title,items)=>{
  if(!items.length)return
  const h=document.createElement('h3');h.className='mtMenuGroup';h.textContent=title;panel.append(h)
  for(const a of items){panel.append(a);placed.add(a)}
 }
 for(const [title,paths] of groups)add(title,links.filter(a=>paths.includes(a.getAttribute('href'))))
 add('More resources',links.filter(a=>!placed.has(a)))
})()
