(()=>{
const q=s=>document.querySelector(s),menu=q('#mtMenu'),list=q('#mtList'),sub=q('#mtSub'),theme=q('#mtTheme')
function close(){sub.open=false;menu.setAttribute('aria-expanded','false');list.classList.remove('shown')}
menu.onclick=()=>{if(list.classList.contains('shown'))close();else{list.classList.add('shown');menu.setAttribute('aria-expanded','true')}}
document.addEventListener('click',e=>{if(!e.target.closest('#mtNav')||e.target.closest('#mtNav a'))close();else if(!sub.contains(e.target))sub.open=false})
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(sub.open){sub.open=false;sub.querySelector('summary').focus()}else if(list.classList.contains('shown')){close();menu.focus()}}})
function paint(dark){document.documentElement.classList.toggle('mtDark',dark);theme.setAttribute('aria-pressed',String(dark));theme.textContent=dark?'☀':'☾'}
let dark=false;try{dark=localStorage.getItem('mtMode')==='dark'}catch{}
paint(dark);theme.onclick=()=>{paint(dark=!dark);try{localStorage.setItem('mtMode',dark?'dark':'light')}catch{}}
const form=q('#mtEnquiry')
if(form)form.onsubmit=e=>{e.preventDefault();const f=new FormData(form);location.href='https://wa.me/256708262179?text='+encodeURIComponent('Hello Moses, I need help with '+f.get('service')+'. '+f.get('message'))}
const box=q('#portal')
if(box){
let key='',last=''
const recall=()=>{try{return JSON.parse(localStorage.getItem(key)||'{}')}catch{return {}}}
function remember(o){if(key)try{localStorage.setItem(key,JSON.stringify({...recall(),...o}))}catch{}}
const render=()=>{
const h=box.querySelector('h2')
if(!h){key='';last='';return}
if(h.textContent.startsWith('My courses')&&!box.querySelector('.mtStudy')){
key='mt-study-'+h.textContent.split('·').pop().trim()
const progress=recall(),grid=document.createElement('div');grid.className='mtStudy';h.after(grid)
box.querySelectorAll('button[data-act=read]').forEach((btn,i)=>{let row=btn.parentNode;grid.append(row);let name=row.firstChild.textContent.split(' · ')[0];row.dataset.course=name
let tip=document.createElement('small');tip.textContent=progress[name]||'Self-study';row.prepend(tip)
if(progress.last===name)btn.textContent='Continue reading'
})
}
if(h.textContent.startsWith('Payments')&&!box.querySelector('.mtJump')){
const jump=document.createElement('div');jump.className='mtJump'
box.querySelectorAll('h2,h3').forEach((x,i)=>{x.id='office-'+i;let a=document.createElement('a');a.href='#'+x.id;a.textContent=x.textContent.split(' ·')[0];jump.append(a)})
h.before(jump)
}
const reader=q('#reader')
if(last&&reader&&!reader.hidden&&reader.textContent)remember({last})
const grade=q('#assessment h3')
if(grade&&last)remember({[last]:'Latest result · '+grade.textContent})
}
box.addEventListener('click',e=>{const row=e.target.closest('[data-course]');if(row)last=row.dataset.course})
new MutationObserver(render).observe(box,{childList:true,subtree:true});render()
}
window.addEventListener('pageshow',()=>document.body.classList.remove('mtLoading'))
document.addEventListener('click',e=>{const a=e.target.closest('a');if(a&&a.origin===location.origin&&a.pathname!==location.pathname&&!a.target&&!a.download&&!e.ctrlKey&&!e.metaKey){document.body.classList.add('mtLoading');setTimeout(()=>document.body.classList.remove('mtLoading'),4000)}})
})()
