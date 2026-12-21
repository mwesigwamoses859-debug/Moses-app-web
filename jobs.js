(()=>{
const find=id=>document.getElementById(id)
const types=['Advertising & media','Shops & retail','Sales & marketing','IT & administration','Education','Health','Hospitality','Delivery & transport','Skilled trades','Manufacturing','Agriculture','Other']
for(const t of types)for(const key of ['sector','category'])find(key).add(new Option(t,t))
const date=n=>new Date(Date.now()+10800000+n*86400000).toISOString().slice(0,10)
find('closes').min=date(0);find('closes').max=date(90)
const el=(tag,text)=>{const node=document.createElement(tag);node.textContent=text;return node}
let list=[]
function draw(){
 const box=find('matches')
 const matches=list.filter(j=>[j.role,j.company,j.details].join(' ').toLowerCase().includes(find('query').value.toLowerCase().trim())&&j.area.toLowerCase().includes(find('area').value.toLowerCase().trim())&&(!find('sector').value||find('sector').value===j.category))
 box.replaceChildren()
 if(!matches.length)box.append(el('p',list.length?'No matches. Try another area or remove a filter.':'No approved vacancies are open here yet. Explore the job portals below or invite an employer to post.'))
 for(const j of matches){
 const card=el('article',''),contact=el('a',j.apply),flag=el('button','Report or give feedback')
 contact.href=j.apply.includes('@')?'mailto:'+j.apply:'tel:'+j.apply.replace(/[ -]/g,'')
 flag.onclick=()=>{find('outcome').elements.vacancy.value=j.ref;location.hash='feedback';find('result').focus()}
 card.append(el('small',j.category+' · '+j.kind),el('h3',j.role),el('strong',j.company+' · '+j.area),el('p',j.pay+' · Closes '+j.closes+' EAT'),el('p',j.details),el('b','Apply directly · '),contact,el('p','Reference '+j.ref+' · If you get hired, please come back to tell us.'),flag)
 box.append(card)
 }
}
fetch('/api/academy?jobs=1',{cache:'no-store'}).then(r=>r.json()).then(d=>{
 if(!Array.isArray(d.jobs))throw Error()
 list=d.jobs;draw()
 for(const k of ['area','query','sector'])find(k).oninput=draw
 if(d.stories.length)find('stories').append(el('h2','Hiring stories shared by applicants'))
 for(const x of d.stories)find('stories').append(el('article',x.body))
}).catch(()=>find('matches').textContent='The vacancy list could not load. Please refresh or use the portals below.')
const consent=()=>{const show=find('result').value==='Hired';find('consent').style.display=show?'block':'none';if(!show)find('outcome').elements.share.checked=false}
find('result').onchange=consent
for(const action of ['vacancy','outcome']){
 const form=find(action)
 form.onsubmit=async e=>{
 e.preventDefault()
 const button=form.querySelector('button'),out=form.querySelector('output')
 if(button.disabled)return
 button.disabled=true;out.textContent='Submitting…'
 try{
 const r=await fetch('/api/academy',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action,...Object.fromEntries(new FormData(form))})})
 const d=await r.json()
 if(!r.ok||!d.ref)throw Error(d.error||'Submission not confirmed.')
 form.reset();consent()
 out.textContent='Saved · '+d.ref+(action==='vacancy'?' · Awaiting review. Save your reference.':' · Thank you. Save this reference for corrections.')
 }catch(error){out.textContent=error.message+' If unsure, contact Moses before resubmitting.'}
 finally{button.disabled=false}
 }
}
})()
