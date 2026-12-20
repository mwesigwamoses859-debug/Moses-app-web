const root=document.querySelector('#portal'),statusLine=document.querySelector('#notice')
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const money=x=>'UGX '+Number(x).toLocaleString('en-US'),date=x=>x?new Date(x*1000).toLocaleString('en-GB',{timeZone:'Africa/Kampala'}):'—'
let state,previous
const livePrefix='Live online · '
const reference=p=>'MTN MoMo · '+p.tx
const officeCourse=c=>/^microsoft (office )?365$/i.test(c.id)
async function api(action,data={}){
let res=await fetch('/api/academy',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({action,...data})})
let obj=await res.json()
if(!res.ok)throw Error(obj.error)
return obj}
function login(){
root.innerHTML='<form id="login"><h3>Student account</h3><p>New here? Choose a student ID and password, then select Register. Returning students can sign in to submit a reference or check approval.</p><label>Student ID <input name="id" autocomplete="username" placeholder="5–30 letters, digits or _"></label><label>Password or office key <input type="password" name="password" required minlength="12" maxlength="128" autocomplete="current-password"></label><p>Use a unique password of at least 12 characters. Keep your login private. Never enter a MoMo PIN.</p><button value="login">Sign in</button> <button value="register">Register</button> <hr><p>Admin only · Leave Student ID empty and enter your office key above.</p><button value="office">Office login</button></form>'}

const chapterButton=(i,n,text,cls='')=>'<button class="'+cls+'" data-act="chapter" data-i="'+i+'" data-n="'+n+'">'+esc(text)+'</button>'
let examTimer
async function dashboard(){
state=await api('dashboard')
let {courses,owner,payments,students,reports,id,open}=state
let h='<button data-act="refresh">Refresh</button> <button data-act="logout">Sign out</button>'

clearInterval(examTimer)
if(state.announcement)h+='<p class="msg">'+esc(state.announcement)+'</p>'
if(owner){
let count=payments.filter(p=>p.state==='Pending').length
h+='<h2>Payments · '+count+' pending</h2><p>Check the merchant statement on your phone before approving. Match the MTN MoMo amount, sender phone and reference to a received payment before approving.</p>'
if(previous!=null&&count>previous)statusLine.textContent='New payment awaiting review.'
previous=count
const today=new Date((state.now+10800)*1000),week=new Date(today)
week.setUTCDate(today.getUTCDate()-(today.getUTCDay()+6)%7)
const iso=d=>d.toISOString().slice(0,10)
const total=start=>money(reports.filter(r=>r.day>=start).reduce((sum,r)=>sum+r.total,0))
const subs=payments.filter(p=>p.state==='Approved'&&/ pass$/i.test(p.course))
h+='<div class="cards">'+[['Today',iso(today)],['Since Monday',iso(week)],['This month',iso(today).slice(0,7)]].map(([label,start])=>'<article>'+label+' · EAT<h3>'+total(start)+'</h3></article>').join('')+'</div>'
h+='<details><summary>Memberships · '+subs.filter(x=>x.expiry>state.now).length+' active · '+subs.filter(x=>x.expiry<=state.now).length+' expired</summary>'+subs.map(p=>'<p>'+esc(p.student)+' · '+esc(p.course)+' · '+(p.expiry>state.now?'Ends ':'Expired ')+date(p.expiry)+'</p>').join('')+'</details>'
h+='<details><summary>Student performance</summary>'+state.progress.map(x=>'<p>'+esc(x.student)+' · '+esc(x.course)+' · '+x.done*25+'% complete</p>').join('')+state.performance.map(x=>'<p>'+esc(x.student)+' · '+esc(x.course)+' · Best '+x.best+'/5 in '+x.attempts+' attempts</p>').join('')+'</details>'
h+='<details><summary>Announcements and pass prices</summary><form id="announce"><label>Public announcement<textarea name="message" maxlength="600">'+esc(state.announcement)+'</textarea></label><button>Save announcement</button></form>'+Object.entries(state.passes).map(([k,v])=>'<p>'+k+' · '+money(v)+' <button data-act="pass" data-name="'+k+'">Edit self-study price</button></p>').join('')+'</details><p>Gmail alerts · '+esc(state.mail)+'</p><button data-act="testMail">Send test to my Gmail</button>'
}else{
h+='<h2>My courses · '+esc(id)+'</h2>'
const active=p=>p.state==='Approved'&&(!p.expiry||p.expiry>Date.now()/1000)
const covered=c=>payments.some(p=>active(p)&&(p.course===c.id||p.course===livePrefix+c.id||/ pass$/i.test(p.course)))
const pending=c=>payments.some(p=>p.state==='Pending'&&(p.course===c.id||p.course===livePrefix+c.id||/ pass$/i.test(p.course)))
if(payments.some(p=>p.state==='Pending'))h+='<article>Payment pending review. Please refresh later. Do not pay again.</article>'
const params=new URLSearchParams(location.search)
const selected=params.get('course')||(params.get('office')==='365'?'Microsoft Office 365':'')
h+='<details '+(!state.profile?'open':'')+'><summary>My profile · '+esc(state.profile?.name||'Set certificate name')+'</summary><form id="profile"><label>Full name for certificates<input name="name" required minlength="3" maxlength="80" value="'+esc(state.profile?.name||'')+'"></label><label>Learning goal<input name="goal" maxlength="160" value="'+esc(state.profile?.goal||'')+'"></label><p>Your first passing result fixes the name on that certificate. Verification shows initials only.</p><button>Save profile</button></form></details>'
h+='<label><input type="checkbox" id="lite" style="width:auto" '+(localStorage.getItem('lite')==='yes'?'checked':'')+'> Save data · show video links only</label>'
for(const p of payments.filter(p=>p.state==='Approved'&&p.expiry&&p.expiry<state.now+604800))h+='<p class="msg">'+esc(p.course)+(p.expiry<=state.now?' expired ':' ends soon · ')+date(p.expiry)+' EAT. No automatic renewal.</p>'
h+='<div id="study"></div><article id="reader" hidden></article><div id="assessment"></div>'
if(courses.some(covered))h+='<p>Finish the four core chapters, then try the 10-minute exam. Pass with 4/5. Extra activities are optional.</p>'
h+='<div class="cards">'
for(let [i,c] of courses.entries())if(covered(c)){
const taught=payments.some(p=>active(p)&&p.course===livePrefix+c.id)
const rows=state.progress.filter(r=>r.course===c.id),done=rows.filter(r=>r.done).map(r=>r.chapter),next=rows.find(r=>!r.done)?.chapter??[0,1,2,3].find(n=>!done.includes(n))??0
h+='<article><small>'+done.length*25+'% COMPLETE · '+(4-done.length)+' LEFT</small><h3>'+esc(c.id)+'</h3><progress max="4" value="'+done.length+'"></progress><p>Completed chapters · '+(done.map(n=>n+1).sort().join(', ')||'None yet')+'</p>'+chapterButton(i,next,done.length===4?'Review':rows.length?'Continue':'Start learning')+'<button data-act="read" data-i="'+i+'">Notes</button><button data-act="exam" data-i="'+i+'">Exam</button><p><a href="https://wa.me/256708262179?text='+encodeURIComponent(taught?'Hello Moses, my live online course was approved for '+c.id+'. Can we arrange our lessons?':'Hello Moses, I am interested in studying '+c.id+' live online for UGX 200,000. Can we confirm the schedule?')+'">'+(taught?'Schedule my approved live lessons':'Ask about live teaching · UGX 200,000')+'</a></p></article>'
}
h+='</div>'
if(state.results.length||state.awards.length)h+='<h3>My results and certificates</h3>'+state.awards.map(x=>'<button data-act="certificate" data-i="'+courses.findIndex(c=>c.id===x.course)+'">'+esc(x.course)+' · Certificate</button>').join('')+'<details><summary>Exam history</summary>'+state.results.map(x=>'<p>'+esc(x.course)+' · '+x.score+'/5 · '+date(x.ended)+'</p>').join('')+'</details>'
if(!courses.some(covered))h+='<p>Lessons and exams unlock after payment approval.</p>'
if(open&&courses.length){

let items=[...courses,...Object.entries(state.passes).map(([id,price])=>({id,price}))]
items=items.filter(c=>!covered(c)&&!pending(c))
const liveItems=courses.filter(c=>!payments.some(p=>(p.course===livePrefix+c.id&&(active(p)||p.state==='Pending'))||(p.course===c.id&&p.state==='Pending'))).map(c=>({id:livePrefix+c.id,price:state.livePrice}))
items=[...liveItems,...items]
if(selected&&!items.some(c=>c.id===selected))h+='<p class="msg">This option is unavailable or already covered. Check your payment history before sending money.</p>'
if(items.length)h+='<form id="pay"><h3>1. Choose a course or pass</h3><label>Choose your course or available pass <select required name="course"><option value="">Select before paying</option>'+items.map(c=>'<option '+(c.id===selected?'selected ':'')+'data-price="'+c.price+'" value="'+esc(c.id)+'">'+(c.id.startsWith(livePrefix)||/ pass$/i.test(c.id)?'':'Self-study · ')+esc(c.id)+' · '+money(c.price)+'</option>').join('')+'</select></label><p>'+(courses.length>1?'Passes cover self-study only and last 7 days, 30 days, 3 months or 12 months from approval.':'A single course purchase has no scheduled expiry.')+' Check your history before paying.</p><h3>2. Pay by MTN MoMo</h3><input type="hidden" name="network" value="MTN"><p id="instructions" role="status"></p><p>Verify the recipient name before confirming. Never share a PIN or one-time code.</p><h3>3. Submit your payment reference</h3><label>Reference from your confirmation SMS <input name="tx" required minlength="6" maxlength="48" autocomplete="off"></label><label>Phone used to pay <input name="phone" type="tel" required placeholder="07XXXXXXXX"></label><label>Amount paid in UGX <input name="amount" type="number" required min="1"></label><p>These details are stored for manual payment verification. Moses will check the payment before granting access.</p><button>Submit for approval</button></form>'
}else h+='<p>Payments closed. Do not send money.</p>'
h+='<h3>Payment history</h3>'
}
for(let [i,p] of payments.entries()){
h+='<article><b>'+esc(p.course)+' · '+money(p.amount)+'</b><p>'+esc(reference(p))+' · '+esc(p.state)+(p.expiry?' · Ends '+date(p.expiry):'')+'</p>'
if(!owner&&p.state==='Pending')h+='<p><a target="_blank" rel="noopener" href="https://wa.me/256708262179?text='+encodeURIComponent('Hello Moses, I submitted an MTN payment reference for '+p.course+'. Please check the Academy office portal. Thank you.')+'">Also notify Moses on WhatsApp</a> · Tap Send in WhatsApp. No need to pay again.</p>'
if(!owner&&p.state==='Approved')h+='<button data-act="record" data-i="'+i+'">View payment record</button>'
if(owner){
h+='<p>'+esc(p.student)+' · '+esc(p.phone)+' · '+date(p.submitted)+'</p>'
if(p.state==='Pending')h+='<button data-act="approve" data-i="'+i+'">Approve</button> <button data-act="reject" data-i="'+i+'">Reject</button>'
if(p.state==='Approved'&&(!p.expiry||p.expiry>Date.now()/1000))h+='<button data-act="expire" data-i="'+i+'">End access</button>'
}
h+='</article>'
}
if(owner){
let months={}
for(let r of reports)months[r.day.slice(0,7)]=(months[r.day.slice(0,7)]||0)+r.total
h+='<h3>Approved revenue · Uganda time</h3>'+Object.entries(months).map(([m,n])=>'<b>'+m+' · '+money(n)+'</b>').join('<br>')+reports.map(r=>'<p>'+r.day+' · '+money(r.total)+'</p>').join('')
h+='<h3>Students</h3>'+students.map((s,i)=>'<p>'+esc(s.id)+' · '+esc(s.name||'')+' · '+esc(s.goal||'')+' <button data-act="block" data-i="'+i+'">'+(s.blocked?'Restore':'Suspend')+'</button></p>').join('')
h+='<h3>Courses</h3><p>Live online · UGX 200,000 per course. The prices below apply to self-study.</p>'+courses.map((c,i)=>'<p>'+esc(c.id)+' · '+money(c.price)+' <button data-act="price" data-i="'+i+'">Edit self-study price</button><button data-act="edit" data-i="'+i+'">Edit notes</button></p>').join('')
h+='<form id="publish"><label>Select Edit notes above to update a course<input required readonly name="course"></label><label>Price in UGX <input name="price" type="number" min="1" required></label><label>Import plain text <input type="file" accept=".txt"></label><label>Notes <textarea required minlength="100" rows="10" name="notes"></textarea></label><button>Publish to students with access</button></form>'
}
root.innerHTML=h
const pay=root.querySelector('#pay')
if(pay){
const update=()=>{
const price=pay.elements.course.selectedOptions[0]?.dataset.price
const title=pay.elements.course.value
const guidance=title.startsWith(livePrefix)?'<b>Live online with Moses · '+esc(title.slice(livePrefix.length))+'</b><br>Includes course materials. <a target="_blank" rel="noopener" href="https://wa.me/256708262179?text='+encodeURIComponent('Hello Moses, please confirm the schedule for '+title+' at UGX 200,000 before I pay.')+'">Confirm your schedule on WhatsApp</a> before paying.<br>':'Self-study only. Live teaching is separate.<br>'
pay.querySelector('#instructions').innerHTML=!price?'Choose your course first.':guidance+'Pay '+money(price)+' to MTN MoMo merchant code <strong>551052</strong>.'
}
pay.onchange=update;update()
}
}
async function handle(fn){
statusLine.textContent=''
try{await fn()}catch(e){statusLine.textContent=e.message;statusLine.scrollIntoView()}}
root.onchange=e=>{if(e.target.id==='lite')localStorage.setItem('lite',e.target.checked?'yes':'no');if(e.target.type==='file'&&e.target.files.length)handle(async()=>{root.querySelector('#publish textarea').value=await e.target.files[0].text()})}
root.onsubmit=e=>{e.preventDefault();handle(async()=>{
const f=e.target,b=Object.fromEntries(new FormData(f)),formName=f.getAttribute('id'),a=formName==='login'?(e.submitter?.value||'login'):formName
if(!['office','login','register','pay','publish','announce','profile'].includes(a))throw Error('Choose a valid action.')
if(a==='publish'){b.price=Number(b.price);if(!b.course)throw Error('Select Edit notes first.');if(!confirm('Publish or replace '+b.course+'?'))return}
if(a==='pay'){b.amount=Number(b.amount);if(b.amount!==Number(f.elements.course.selectedOptions[0].dataset.price))throw Error('Amount differs from course price. Contact Moses before another payment.')}
await api(a,b);await dashboard();if(a==='pay'){statusLine.textContent='Pending approval. Please do not pay again.';statusLine.scrollIntoView()}
})}
root.onclick=e=>{const {act,i}=e.target.dataset;if(!act)return
handle(async()=>{
if(act==='logout'){await api(act);state=null;clearInterval(examTimer);login();return}
if(act==='testMail'){await api('testMail');await dashboard();statusLine.textContent=state.mail;statusLine.scrollIntoView();return}
if(act==='refresh')return dashboard()
const c=state.courses[i],s=state.students?.[i],p=state.payments[i]
if(act==='pass'){let n=prompt('New pass price in UGX');if(n){await api('price',{course:e.target.dataset.name,price:Number(n)});await dashboard()}return}
if(act==='edit'){
const f=root.querySelector('#publish'),v=await api('material',{course:c.id})
f.elements.course.value=c.id;f.elements.price.value=c.price;f.elements.notes.value=v.notes;f.scrollIntoView();return}
if(act==='chapter'){
const chapter=Number(e.target.dataset.n),done=e.target.dataset.end==='1'
const v=await api('chapter',{course:c.id,chapter,done})
if(done){await dashboard();statusLine.textContent='Chapter '+(chapter+1)+' saved. Your progress is up to date.';statusLine.scrollIntoView();return}
const box=root.querySelector('#study'),[title,note,task,q]=v.lesson
const diagram='<figure class="diagram"><figcaption>Worked example · '+esc(c.id)+'</figcaption><ol>'+v.example.slice(0,4).map((x,n)=>'<li><b>0'+(n+1)+'</b>'+esc(x)+'</li>').join('')+'</ol><p>'+esc(v.example[4])+'</p></figure>'
const video=(key,name)=>'<p><a href="https://www.youtube.com/watch?v='+key+'" target="_blank" rel="noopener">YouTube · '+esc(name)+'</a> '+(localStorage.getItem('lite')==='yes'?'':'<button data-act="play" data-key="'+key+'">Load video</button>')+'</p>'
box.innerHTML='<article><small>MOSESTECHFIX ACADEMY · '+esc(state.id)+' · '+esc(c.id)+'</small><div class="steps">'+v.outline.map((x,j)=>chapterButton(i,j,(j+1)+' · '+x,j===chapter?'current':'')).join('')+'</div><h2>'+esc(title)+'</h2><p>'+esc(note)+'</p>'+diagram+'<h3>Practical assignment</h3><p>'+esc(task)+'</p><details><summary>Review · '+esc(q)+'</summary><p><b>'+esc(title)+'</b> · '+esc(note)+'</p></details>'+video(v.video,'Course tutorial')+v.workshop.map(([app,key,name,work,check],j)=>'<details><summary>'+app+' · '+esc(name)+'</summary>'+video(key,name)+'<p>'+esc(work)+'</p><b>Check</b><p>'+esc(check)+'</p></details>').join('')+(v.workshop.length?'<p>Final project · Present your invitation, budget, slides and feedback summary in a two-minute workshop briefing.</p>':'')+'<p class="msg">Licensed to '+esc(state.id)+' · This view closes in up to 15 minutes. Reopen the chapter to continue.</p><button data-act="chapter" data-end="1" data-i="'+i+'" data-n="'+chapter+'">Mark complete</button></article>'
box.scrollIntoView();clearTimeout(box.timer);box.timer=setTimeout(()=>box.replaceChildren(),Math.max(0,v.until-v.now)*1000);return}
if(act==='play'){
const frame=document.createElement('iframe');frame.src='https://www.youtube-nocookie.com/embed/'+e.target.dataset.key;frame.allowFullscreen=true;frame.title='Course tutorial';e.target.replaceWith(frame);return}
if(['record','certificate'].includes(act))clearInterval(examTimer)
if(act==='record'&&!state.owner&&p?.state==='Approved'){
const box=document.querySelector('#assessment')
box.innerHTML='<article id="award" style="text-align:center;border:2px solid #075951;padding:2rem;background:white;color:#123"><img src="/assets/techfix.png" alt="Moses TechFix Solutions" width="112" height="78"><b>MOSES TECHFIX ACADEMY</b><h2>Approved payment record</h2><p>Student ID '+esc(state.id)+'</p><p>'+esc(p.course)+' · '+money(p.amount)+'</p><p>Transaction ID '+esc(reference(p))+'</p><p>Submitted '+esc(date(p.submitted))+' (Uganda time)</p><small>Academy payment acknowledgement only. Keep your original MTN MoMo receipt.</small></article><button data-act="print">Print or save payment record</button>'
box.scrollIntoView();return}
if(act==='certificate'){
const v=await api(act,{course:c.id})
const box=document.querySelector('#assessment')
const url='https://mosestechfixsolution.com/academy-office?verify='+encodeURIComponent(v.serial)
const qr=new window.AcademyQR(0,1);qr.addData(url);qr.make()
let path=''
qr.modules.forEach((line,y)=>line.forEach((filled,x)=>{if(filled)path+='M'+(x+4)+' '+(y+4)+'h1v1h-1z'}))
const size=qr.modules.length+8
box.innerHTML='<article id="award" class="diploma"><img src="/assets/techfix.png" width="110" alt="MosesTechFix"><small>MOSESTECHFIX ACADEMY</small><h2>Certificate of completion</h2><p>This certifies that</p><h2>'+esc(v.name)+'</h2><p>completed the self-study course</p><h3>'+esc(v.course)+'</h3><p>Result · '+v.score+'/5 &nbsp; | &nbsp; '+date(v.completed)+' EAT</p><a href="'+url+'"><svg width="148" height="148" viewBox="0 0 '+size+' '+size+'" shape-rendering="crispEdges" aria-label="Verify certificate"><rect width="100%" height="100%" fill="white"/><path d="'+path+'" fill="black"/></svg><br>Verify '+esc(v.serial)+'</a><p>Self-study completion only. No government accreditation or identity verification.</p></article><button data-act="print">Print or save PDF</button>'
box.scrollIntoView();return}
if(act==='print'){window.print();return}
if(act==='exam'){

if(!confirm('Start or resume a timed exam? You have 10 minutes from the first start.'))return
const v=await api(act,{course:c.id})
const box=document.querySelector('#assessment')
box.innerHTML='<form id="exam"><b id="clock"></b><h2>'+esc(c.id)+'</h2><p>Pass with 4 out of 5. You can retry.</p>'+v.questions.map(([prompt,...opts],n)=>'<fieldset><legend>'+esc(prompt)+'</legend>'+opts.map((o,j)=>'<label style="display:block"><input style="width:auto" required type="radio" name="q'+n+'" value="'+j+'"> '+esc(o)+'</label>').join('')+'</fieldset>').join('')+'<button>Mark exam</button></form>'

clearInterval(examTimer)
const finish=Date.now()+(v.deadline-v.now)*1000
const tick=()=>{let t=Math.ceil((finish-Date.now())/1000);if(t<=0){clearInterval(examTimer);box.textContent='Time expired. Start another attempt.'}else if(box.querySelector('#clock'))box.querySelector('#clock').textContent=Math.floor(t/60)+':'+String(t%60).padStart(2,'0')+' remaining'}
tick();examTimer=setInterval(tick,1000)
box.querySelector('form').onsubmit=event=>{event.preventDefault();event.stopPropagation();const data=new FormData(event.target);handle(async()=>{
const result=await api('grade',{attempt:v.attempt,course:c.id,answers:v.questions.map((_,n)=>Number(data.get('q'+n)))})
clearInterval(examTimer);box.innerHTML='<h3>'+result.score+' / 5</h3>'+(result.passed?'Passed. <button data-act="certificate" data-i="'+i+'">View certificate</button>':'Review the notes and <button data-act="exam" data-i="'+i+'">Try again</button>');box.scrollIntoView()})}
box.scrollIntoView();return}
if(act==='read'){
const reader=root.querySelector('#reader');reader.hidden=true
let v=await api(act,{course:c.id});reader.textContent=v.notes;reader.dataset.student=v.id;reader.hidden=false;reader.scrollIntoView();clearTimeout(reader.timer);reader.timer=setTimeout(()=>{reader.hidden=true;reader.textContent=""},v.ttl*1000);return}
if(act==='price'){const n=prompt('New price in UGX');if(!n)return;await api(act,{course:c.id,price:Number(n)})}
else if(act==='block'){if(!confirm('Change access for '+s.id+'?'))return;await api(act,{student:s.id,block:!s.blocked})}
else {if(!confirm((act==='approve'?'Have you verified receipt on your phone? Approve ':act+' ')+reference(p)+' · '+p.phone+' · '+p.course+' · '+money(p.amount)+' for '+p.student+'?'))return;await api(act,{tx:p.tx})}
await dashboard()})}

const verify=new URLSearchParams(location.search).get('verify')
if(verify)handle(async()=>{
const r=await fetch('/api/academy?verify='+encodeURIComponent(verify)),v=await r.json()
if(!r.ok)throw Error(v.error)
root.innerHTML='<article><small>MOSESTECHFIX ACADEMY</small><h2>Verified completion record</h2><h3>'+esc(v.course)+'</h3><p>Initials · '+esc(v.name)+' · '+v.score+'/5 · '+date(v.completed)+' EAT</p><p>'+esc(v.serial)+'</p><p>Compare the number, initials, course and date with the document. This confirms the learning record only.</p></article>'
})
else{
login()
dashboard().catch(login)
setInterval(async()=>{if(state?.owner&&root.querySelector('#publish')&&!document.hidden){try{let d=await api('dashboard');let n=d.payments.filter(p=>p.state==='Pending').length;if(n!==previous)statusLine.textContent=n+' pending payments. Refresh to review.'}catch{statusLine.textContent='Sign in again to check payments.'}}},60000)
}
