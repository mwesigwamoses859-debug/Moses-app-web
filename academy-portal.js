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
root.innerHTML='<form id="login"><h3>Student or customer account</h3><p>New here? Choose an account ID and password, then select Register. Returning students can sign in to submit a reference or check approval.</p><label>Account ID <input name="id" autocomplete="username" placeholder="5–30 letters, digits or _"></label><label>Password or office key <input type="password" name="password" required minlength="12" maxlength="128" autocomplete="current-password"></label><p>Use a unique password of at least 12 characters. Keep your login private. Never enter a MoMo PIN.</p><button value="login">Sign in</button> <button value="register">Register</button> <hr><p>Admin only · Leave Student ID empty and enter your office key above.</p><button value="office">Office login</button></form>'}

const chapterButton=(i,n,text,cls='')=>'<button class="'+cls+'" data-act="chapter" data-i="'+i+'" data-n="'+n+'">'+esc(text)+'</button>'
let examTimer
async function dashboard(){
state=await api('dashboard')
let {courses,owner,payments,students,reports,id,open}=state
let h='<button data-act="refresh">Refresh</button> <button data-act="logout">Sign out</button>'

clearInterval(examTimer)
if(owner&&state.campus.ledger){
 h+=businessPanel()
 if(!state.campus.archives.some(x=>x.created>state.now-86400)){
 try{await api('snapshot');h+='<p>Daily office snapshot saved.</p>'}catch{h+='<p>Snapshot unavailable. Export private records from Backup & recovery.</p>'}
 }
}
h+=campusView()+hubView()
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
h+='<details><summary>Announcements and pass prices</summary><form id="announce"><label>Public announcement<textarea name="message" maxlength="600">'+esc(state.announcement)+'</textarea></label><button>Save announcement</button></form>'+Object.entries(state.passes).map(([k,v])=>'<p>'+k+' · '+money(v)+' <button data-act="pass" data-name="'+k+'">Edit self-study price</button></p>').join('')+'</details><p>Gmail alerts · '+esc(state.mail)+'</p>'
}else{
h+='<h2>My courses · '+esc(id)+'</h2>'
const active=p=>p.state==='Approved'&&(!p.expiry||p.expiry>Date.now()/1000)
const covered=c=>state.campus.paidTeams.some(g=>g.course===c.id)||payments.some(p=>active(p)&&(p.course===c.id||p.course===livePrefix+c.id||/ pass$/i.test(p.course)))
const pending=c=>payments.some(p=>p.state==='Pending'&&(p.course===c.id||p.course===livePrefix+c.id||/ pass$/i.test(p.course)))
if(payments.some(p=>p.state==='Rejected'))h+='<article>One or more payment references were declined. Check Payment history and contact Moses to resolve the reference before paying again.</article>'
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
const taught=state.campus.paidTeams.some(g=>g.course===c.id)||payments.some(p=>active(p)&&p.course===livePrefix+c.id)
const rows=state.progress.filter(r=>r.course===c.id),done=rows.filter(r=>r.done).map(r=>r.chapter),next=rows.find(r=>!r.done)?.chapter??[0,1,2,3].find(n=>!done.includes(n))??0
h+='<article><small>'+done.length*25+'% COMPLETE · '+(4-done.length)+' LEFT</small><h3>'+esc(c.id)+'</h3><progress max="4" value="'+done.length+'"></progress><p>Completed chapters · '+(done.map(n=>n+1).sort().join(', ')||'None yet')+'</p>'+chapterButton(i,next,done.length===4?'Review':rows.length?'Continue':'Start learning')+'<button data-act="read" data-i="'+i+'">Notes</button><button data-act="notesPDF" data-i="'+i+'">Personal PDF</button><button data-act="room" data-i="'+i+'">Tutor, work & discussion</button><button data-act="exam" data-i="'+i+'">Exam</button><p><a href="https://wa.me/256708262179?text='+encodeURIComponent(taught?'Hello Moses, my live online course was approved for '+c.id+'. Can we arrange our lessons?':'Hello Moses, I am interested in studying '+c.id+' live online for UGX 200,000. Can we confirm the schedule?')+'">'+(taught?'Schedule my approved live lessons':'Ask about live teaching · UGX 200,000')+'</a></p></article>'
}
h+='</div>'
if(state.results.length||state.awards.length)h+='<h3>My results and certificates</h3>'+state.awards.map(x=>'<button data-act="certificate" data-i="'+courses.findIndex(c=>c.id===x.course)+'">'+esc(x.course)+' · Certificate</button>').join('')+'<details><summary>Exam history</summary>'+state.results.map(x=>'<p>'+esc(x.course)+' · '+x.score+'/5 · '+date(x.ended)+'</p>').join('')+'</details>'
if(!courses.some(covered))h+='<p>Lessons and exams unlock after payment approval.</p>'
if(open&&courses.length){

let items=[...courses.filter(x=>!state.passOnly.includes(x.id)),...Object.entries(state.passes).map(([id,price])=>({id,price}))]
items=items.filter(c=>!covered(c)&&!pending(c))
const liveItems=courses.filter(c=>!state.campus.paidTeams.some(g=>g.course===c.id)&&!payments.some(p=>(p.course===livePrefix+c.id&&(active(p)||p.state==='Pending'))||(p.course===c.id&&p.state==='Pending'))).map(c=>({id:livePrefix+c.id,price:state.livePrice}))
items=[...state.campus.teams.filter(g=>!payments.some(p=>p.course===g.code&&['Pending','Approved'].includes(p.state))).map(g=>({id:g.code,price:g.amount})),...liveItems,...items]
if(selected&&!items.some(c=>c.id===selected))h+='<p class="msg">This option is unavailable or already covered. Check your payment history before sending money.</p>'
if(items.length)h+='<form id="pay"><h3>1. Choose a course or pass</h3><label>Choose your course or available pass <select required name="course"><option value="">Select before paying</option>'+items.map(c=>'<option '+(c.id===selected?'selected ':'')+'data-price="'+c.price+'" value="'+esc(c.id)+'">'+(c.id.startsWith(livePrefix)||c.id.startsWith("Group ")||/ pass$/i.test(c.id)?'':'Self-study · ')+esc(c.id)+' · '+money(c.price)+'</option>').join('')+'</select></label><p>'+(courses.length>1?'Passes cover self-study only and last 7 days, 30 days, 3 months or 12 months from approval.':'A single course purchase has no scheduled expiry.')+' Check your history before paying.</p><h3>2. Pay by MTN MoMo</h3><input type="hidden" name="network" value="MTN"><p id="instructions" role="status"></p><p>Verify the recipient name before confirming. Never share a PIN or one-time code.</p><h3>3. Submit your payment reference</h3><label>Reference from your confirmation SMS <input name="tx" required minlength="6" maxlength="48" autocomplete="off"></label><label>Phone used to pay <input name="phone" type="tel" required placeholder="07XXXXXXXX"></label><label>Amount paid in UGX <input name="amount" type="number" required min="1"></label><p>These details are stored for manual payment verification. Moses will check the payment before granting access.</p><button>Submit for approval</button></form>'
}else h+='<p>Payments closed. Do not send money.</p>'
h+='<h3>Payment history</h3>'
}
for(let [i,p] of payments.entries()){
h+='<article><b>'+esc(p.course)+' · '+money(p.amount)+'</b><p>'+esc(reference(p))+' · '+esc(p.state)+(p.expiry?' · Ends '+date(p.expiry):'')+'</p>'
if(!owner&&p.state==='Pending')h+='<p><a target="_blank" rel="noopener" href="https://wa.me/256708262179?text='+encodeURIComponent('Hello Moses, I submitted an MTN payment reference for '+p.course+'. Please check the Academy office portal. Thank you.')+'">Also notify Moses on WhatsApp</a> · Tap Send in WhatsApp. No need to pay again.</p>'
if(!owner&&p.state==='Approved')h+='<button data-act="record" data-i="'+i+'">View payment record</button><button data-act="download" data-i="'+i+'">Download receipt</button>'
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
h+='<h3>Courses</h3><p>Live online · UGX 200,000 per course. The prices below apply to self-study.</p>'+courses.map((c,i)=>'<p>'+esc(c.id)+' · '+(state.passOnly.includes(c.id)?'Pass only · set a price to enable separate sales':money(c.price))+' <button data-act="price" data-i="'+i+'">Edit self-study price</button><button data-act="edit" data-i="'+i+'">Edit notes</button></p>').join('')
h+='<form id="publish"><label>Select Edit notes above to update a course<input required readonly name="course"></label><label>Price in UGX <input name="price" type="number" min="1" required></label><label>Import plain text <input type="file" accept=".txt"></label><label>Notes <textarea required minlength="100" rows="10" name="notes"></textarea></label><button>Publish to students with access</button></form>'
}
root.innerHTML=h
const pay=root.querySelector('#pay')
if(pay){
const update=()=>{
const price=pay.elements.course.selectedOptions[0]?.dataset.price
const title=pay.elements.course.value
const guidance=title.startsWith('Group ')?'Institution payment · confirm the group total with Moses before paying.<br>':title.startsWith(livePrefix)?'<b>Live online with Moses · '+esc(title.slice(livePrefix.length))+'</b><br>Includes course materials. <a target="_blank" rel="noopener" href="https://wa.me/256708262179?text='+encodeURIComponent('Hello Moses, please confirm the schedule for '+title+' at UGX 200,000 before I pay.')+'">Confirm your schedule on WhatsApp</a> before paying.<br>':'Self-study only. Live teaching is separate.<br>'
pay.querySelector('#instructions').innerHTML=!price?'Choose your course first.':guidance+'Pay '+money(price)+' to MTN MoMo merchant code <strong>551052</strong>.'
}
pay.onchange=update;update()
}
}
async function handle(fn){
statusLine.textContent=''
try{await fn()}catch(e){statusLine.textContent=e.message;statusLine.scrollIntoView()}}
root.onchange=e=>{if(e.target.id==='lite')localStorage.setItem('lite',e.target.checked?'yes':'no');if(e.target.type==='file'&&e.target.closest('#publish')&&e.target.files.length)handle(async()=>{root.querySelector('#publish textarea').value=await e.target.files[0].text()})}
root.onsubmit=e=>{e.preventDefault();handle(async()=>{
const f=e.target,b=Object.fromEntries(new FormData(f)),formName=f.getAttribute('id'),a=formName==='login'?(e.submitter?.value||'login'):formName
if(!['office','login','register','pay','publish','announce','profile'].includes(a))throw Error('Choose a valid action.')
if(a==='publish'){b.price=Number(b.price);if(!b.course)throw Error('Select Edit notes first.');if(!confirm('Publish or replace '+b.course+'?'))return}
if(a==='pay'){b.amount=Number(b.amount);if(b.amount!==Number(f.elements.course.selectedOptions[0].dataset.price))throw Error('Amount differs from course price. Contact Moses before another payment.')}
await api(a,b);await dashboard();if(a==='pay'){statusLine.textContent='Pending approval. Please do not pay again.';statusLine.scrollIntoView()}
})}
root.onclick=e=>{const {act,i}=e.target.dataset;if(!act)return
handle(async()=>{
if(state.owner&&act==='workExcel')return CampusFiles.workbook([['Reference','Customer contact','Category','Stage','Follow-up EAT','Office notes'],...state.campus.tracking.map(x=>[x.ref,x.contact,x.category,x.status,x.due,x.note])],'Private-work-list')
if(state.owner&&act==='businessExcel')return CampusFiles.workbook([['Month EAT','Academy UGX','Other receipts and income UGX','Expenses UGX','Net UGX','Page views','Requests'],...businessRows(),[],['Reference','Type','Description','Amount UGX','Date EAT'],...state.campus.ledger.map(x=>[x.ref,x.kind,x.description,x.amount,date(x.created)])],'Business-report')
if(state.owner&&act==='businessPDF')return CampusFiles.pdf('Business report',date(state.now)+' EAT',businessRows().map(([month,a,b,c,d,v,n])=>[month,'Academy '+money(a)+' / Other income '+money(b)+' / Expenses '+money(c)+' / Net '+money(d)+' / Views '+v+' / Requests '+n]),'Private office copy','Business-report')
if(act==='room')return showRoom(i)
if(act==='download'&&!state.owner){
 const p=state.payments[i]
 if(p.state==='Approved')downloadRecord('Academy-receipt',[state.id,p.course,money(p.amount),reference(p),'Approved '+date(p.approved)+' EAT','Payment acknowledgement. Retain your MTN receipt.'].join('\n'))
 return
}
if(act==='document'){
 const job=state.desk[i],kind=e.target.dataset.kind
 return CampusFiles.pdf(kind[0].toUpperCase()+kind.slice(1)+' '+job.ref,'MosesTechFix Solutions / 0708 262 179',[[job.ref,job[kind]]],'Nansana, Uganda',job.ref+'-'+kind)
}
if(act==='logout'){await api(act);state=null;clearInterval(examTimer);login();return}
if(act==='refresh')return dashboard()
const c=state.courses[i],s=state.students?.[i],p=state.payments[i]
const campus=state.campus,team=campus.teams[i]
const group=team?campus.roster.filter(x=>x.team===team.code):[]
if(act==='teamAwards')return printGroup(group)
if(act==='teamReport')return CampusFiles.workbook([['Roster ID','Account','Course','Chapters of 4','Pass score','Certificate'],...group.map(x=>[x.label,x.student,x.course,x.done||0,x.score,x.serial])],team.code)
if(act==='deskReport'&&state.owner)return CampusFiles.workbook([['Reference','Received EAT','Account','Contact','Stage','Request','Progress'],...state.desk.map(x=>[x.ref,date(x.created),x.customer,x.contact,x.status,x.brief,x.message])],'Service-requests')
if(act==='report'&&state.owner)return CampusFiles.workbook([['MTN ID','Account','Course or group','UGX','State','Submitted EAT','Approved EAT','Expires EAT','Payer phone'],...state.payments.map(x=>[x.tx,x.student,x.course,x.amount,x.state,date(x.submitted),date(x.approved),date(x.expiry),x.phone])],'MTN-reconciliation')
if(act==='exportRecords'&&state.owner){
 const res=await api('exportRecords')
 return CampusFiles.save(JSON.stringify(res.data),'Private-office-records.json','application/json')
}
if(act==='reportPDF'&&state.owner){
 const approved=state.payments.filter(p=>p.state==='Approved')
 const rows=[['Accounts',state.students.length+' accounts / '+campus.completed.learners+' learners passed / '+campus.completed.certificates+' certificates'],['Payments',approved.length+' approved / '+state.payments.filter(p=>p.state==='Pending').length+' pending / '+state.payments.filter(p=>p.state==='Rejected').length+' rejected'],['Enquiries',campus.requests.total+' requests / '+campus.requests.contacts+' distinct contact entries'],['Approved Academy payments by day',state.reports.map(r=>r.day+'   '+money(r.total)).join('\n')]]
 return CampusFiles.pdf('Academy office report',date(state.now)+' EAT',rows,'Private office copy','Office-report')
}
if(act==='notesPDF'&&!state.owner){
 const v=await api('read',{course:c.id}),name=state.profile?.name||state.id
 const sections=v.chapters.map(([title,note,work,q],j)=>[(j+1)+' / '+title,note+'\n'+v.guides[j]+'\nPractice   '+work+'\nReview   '+q])
 sections.push(['Worked example',v.example.join('\n')],['Course reading',v.notes])
 return CampusFiles.pdf(c.id,'Personal copy for '+name+' / '+state.id,sections,'MosesTechFix Academy   /   '+state.id+'   /   Personal study only','Academy-'+c.id)
}
if(act==='idCard'&&!state.owner){
 const box=root.querySelector('#assessment')
 if(!state.profile?.name)throw Error('Save your name under My profile first.')
 const enrolled=campus.paidTeams.length||state.payments.some(p=>p.state==='Approved'&&(!p.expiry||p.expiry>state.now)&&!p.course.startsWith('Group '))
 if(!enrolled)throw Error('An active enrolment is required for a student card.')
 box.innerHTML='<article id="award" class="mtID"><img src="/assets/techfix.png" width="88" alt="MosesTechFix"><strong> ACADEMY / STUDENT</strong><p>'+(campus.extra.picture?'<img width="92" alt="Student" src="'+esc(campus.extra.picture)+'">':'')+'</p><h2>'+esc(state.profile.name)+'</h2><p>'+esc(state.id)+' · '+date(state.now)+' EAT</p><small>Learning account only · self-reported details · no proof of legal identity</small></article>'+cb('print','Print or save card')
 box.scrollIntoView();return
}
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
const video=(key,name)=>!key?'':'<p><a href="https://www.youtube.com/watch?v='+key+'" target="_blank" rel="noopener">YouTube · '+esc(name)+'</a> '+(localStorage.getItem('lite')==='yes'?'':'<button data-act="play" data-key="'+key+'">Load video</button>')+'</p>'
box.innerHTML='<article><small>MOSESTECHFIX ACADEMY · '+esc(state.id)+' · '+esc(c.id)+'</small><div class="steps">'+v.outline.map((x,j)=>chapterButton(i,j,(j+1)+' · '+x,j===chapter?'current':'')).join('')+'</div><h2>'+esc(title)+'</h2><p>'+esc(note)+'</p>'+(state.campus.extra.language==='lg'?'<p lang="lg"><strong>Mu Luganda</strong> · '+esc(v.guide)+'</p>':'')+(v.clip?video(v.clip,'Chapter recording'):'')+'<div id="studioLesson"></div>'+diagram+'<h3>Practical assignment</h3><p>'+esc(task)+'</p><details><summary>Review · '+esc(q)+'</summary><p><b>'+esc(title)+'</b> · '+esc(note)+'</p></details>'+video(v.video,'Course tutorial')+v.workshop.map(([app,key,name,work,check],j)=>'<details><summary>'+app+' · '+esc(name)+'</summary>'+video(key,name)+'<p>'+esc(work)+'</p><b>Check</b><p>'+esc(check)+'</p></details>').join('')+(v.workshop.length?'<p>Final project · Present your invitation, budget, slides and feedback summary in a two-minute workshop briefing.</p>':'')+'<p class="msg">Licensed to '+esc(state.id)+' · This view closes in up to 15 minutes. Reopen the chapter to continue.</p><button data-act="chapter" data-end="1" data-i="'+i+'" data-n="'+chapter+'">Mark complete</button></article>'
if(typeof chapterVideo==='function')chapterVideo(box.querySelector('#studioLesson'),title,note,task,q,state.campus.extra.language==='lg'?v.guide:'')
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
box.innerHTML='<article id="award" class="diploma"><img src="/assets/techfix.png" width="110" alt="MosesTechFix"><small>MOSESTECHFIX ACADEMY</small><h2>Certificate of completion</h2><p>This certifies that</p><h2>'+esc(v.name)+'</h2><p>completed the self-study course</p><h3>'+esc(v.course)+'</h3><p>Result · '+v.score+'/5 &nbsp; | &nbsp; '+date(v.completed)+' EAT</p><a href="'+url+'"><svg width="148" height="148" viewBox="0 0 '+size+' '+size+'" shape-rendering="crispEdges" aria-label="Verify certificate"><rect width="100%" height="100%" fill="white"/><path d="'+path+'" fill="black"/></svg><br>Verify '+esc(v.serial)+'</a>'+signature()+'<p>Self-study completion only. No government accreditation or identity verification.</p></article><button data-act="print">Print or save PDF</button>'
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

function panel(label,body,opened=false){
 return '<details class="hub" '+(opened?'open':'')+'><summary>'+esc(label)+'</summary>'+body+'</details>'
}
const field=(label,name,value='',max=1500)=>'<label>'+esc(label)+'<textarea name="'+name+'" maxlength="'+max+'">'+esc(value)+'</textarea></label>'
const formHub=(action,label,inputs='',extra='')=>'<form data-hub="'+action+'" '+extra+'>'+inputs+'<button>'+esc(label)+'</button></form>'
const item=(name,v)=>'<input type="hidden" name="'+name+'" value="'+esc(v)+'">'
const choice=(label,name,values)=>'<label>'+label+'<select name="'+name+'">'+values.map(([v,t])=>'<option value="'+esc(v)+'">'+esc(t)+'</option>').join('')+'</select></label>'
const cb=(act,label,i='')=>'<button type="button" data-act="'+act+'" data-i="'+i+'">'+esc(label)+'</button>'
const inp=(label,name,type='text',more='')=>'<label>'+label+'<input name="'+name+'" type="'+type+'" required '+more+'></label>'
const cname=(name='course')=>choice('Course',name,state.courses.map(x=>[x.id,x.id]))
const signature=()=>state.campus.signer?'<p>Authorised electronic signature<br><strong style="font:italic 23px Georgia">'+esc(state.campus.signer)+'</strong></p>':''
function jobsOffice(d){
 const decisions=(ref,choices,action)=>formHub(action,'Save decision',item('ref',ref)+choice('Review','decision',choices.map(x=>[x,x]))+(action==='moderateJob'?'<label><input name="checked" type="checkbox" value="yes"> I independently confirmed the employer, authority to advertise, application contact, location, conditions and no applicant fees.</label>':''))
 const features=j=>j.featuredUntil?'<p>Sponsored until '+esc(new Date(j.featuredUntil*1000).toLocaleString('en-GB',{timeZone:'Africa/Kampala'}))+' EAT</p>'+formHub('endJobFeature','End sponsored placement',item('ref',j.ref)):j.status==='Open'?formHub('featureJob','Activate sponsored placement',item('ref',j.ref)+inp('Verified MoMo transaction reference','receipt','text','maxlength="80"')+inp('Amount received (UGX)','amount','number','min="20000" max="20000" value="20000"')+'<label><input type="checkbox" required name="verified" value="yes"> I independently checked the merchant statement, received UGX 20,000 for this vacancy, and the reference has not been used elsewhere.</label><p>Ends after 14 days or the vacancy closing date, whichever comes first.</p>'):'<p>Review and open the vacancy before accepting payment.</p>'
 const jobs=d.jobs.map(j=>panel(j.status+' · '+j.role+' · '+j.company,
 '<p>'+esc(j.ref)+' · '+esc(j.area)+' · '+esc(j.category)+' · '+esc(j.kind)+' · '+esc(j.pay)+' · closes '+esc(j.closes)+'</p><p class="lines">'+esc(j.details)+'</p><p>Public application contact · '+esc(j.apply)+'</p><p>Private employer contact · '+esc(j.contact)+'</p>'+decisions(j.ref,j.status==='Open'?['Closed','Rejected']:['Rejected','Open','Closed'],'moderateJob')+features(j))).join('')
 const feedback=d.outcomes.map(x=>panel(x.status+' · '+x.result+' · '+x.ref,'<p>'+esc(x.vacancy)+'</p><p>'+esc(x.body)+'</p>'+(x.share?'<p>Permission granted. Publish only if free of personal details.</p>':'<b>Private feedback</b>')+decisions(x.ref,x.share?['Reviewed','Public']:['Reviewed'],'moderateStory'))).join('')
 return panel('Uganda Jobs · '+d.jobs.filter(j=>j.status==='Pending').length+' vacancies and '+d.outcomes.filter(x=>x.status==='Pending').length+' messages to review','<a href="/jobs">View jobs board</a> · <a href="/jobs#review">Review employer profiles</a><p>Use an independent business contact to check each opening. Close filled or suspicious listings. Dates are in Uganda time. Feedback and hiring claims are self-reported.</p><h3>Reports & outcomes</h3>'+feedback+'<h3>Vacancies</h3>'+jobs+panel('Sponsored payment history',(d.featuredPayments||[]).map(x=>'<p>'+esc(x.ref)+' · UGX 20,000 · '+esc(x.tx)+' · '+(x.revoked?'Ended':x.expires*1000>Date.now()?'Active':'Expired')+'</p>').join('')||'<p>No verified featured payments.</p>'))
}

function campusView(){
 const {owner,campus:d,payments,students,now,profile,id}=state
 let h=''
 const groupRows=g=>d.roster.filter(x=>x.team===g.code)
 const preview=rows=>rows.map(x=>'<p>'+esc(x.label)+' · '+esc(x.student||'Invitation pending')+' · '+(x.done||0)+'/4 · '+(x.serial?'Passed':'No certificate')+'</p>'+(!owner&&!x.student?formHub('releaseSeat','Clear unused invitation',item('team',x.team)+item('label',x.label)):'')).join('')
 const institutions=d.teams.map((g,i)=>panel(g.title+' · '+g.course,
 '<p>'+esc(g.code)+' · '+esc(g.manager)+' · '+groupRows(g).length+'/'+g.seats+' seats · '+money(g.amount)+'</p>'+
 (owner?'':formHub('bulk','Generate enrolment codes',item('team',g.code)+'<p>Enter one roster number per line. Use codes instead of names. Each learner registers separately, then links their account. Codes expire in 14 days. Keep the downloaded file private.</p>'+field('Roster numbers','labels','',4000)))+
 cb('teamReport','Download progress (Excel)',i)+cb('teamAwards','Print earned certificates',i)+preview(groupRows(g)))).join('')
 const attendance=d.roll.map(x=>'<p>'+date(x.starts)+' · '+esc(x.course)+' · '+esc(x.student)+' · '+esc(x.mark)+'</p>').join('')
 const sessions=d.classes.map(x=>'<p><strong>'+esc(x.course)+'</strong> · '+date(x.starts)+' EAT · <a href="'+esc(x.meet)+'" target="_blank" rel="noreferrer">Join Meet</a></p>'+(owner?(x.starts>now?formHub('classCancel','Cancel class',item('course',x.course)+item('epoch',x.starts)):formHub('attendance','Record attendance',item('course',x.course)+item('epoch',x.starts)+inp('Learner ID','student')+choice('Attendance','mark',['Present','Late','Absent','Excused'].map(x=>[x,x])))):'')).join('')
 if(owner){
 const today=new Date((now+10800)*1000).toISOString().slice(0,10)
 const annual=state.reports.filter(x=>x.day.startsWith(today.slice(0,4))).reduce((v,x)=>v+x.total,0)
 h+='<h2>Office overview</h2><div class="cards"><article>Approved Academy income · '+today.slice(0,4)+'<h3>'+money(annual)+'</h3>'+cb('report','Reconcile payments · Excel')+cb('reportPDF','Office report · PDF')+'</article><article><strong>'+students.length+' accounts · '+d.completed.learners+' learners passed</strong><p>'+d.completed.certificates+' certificates · '+payments.filter(p=>p.state==='Approved').length+' approved payments</p></article><article><strong>'+d.requests.total+' enquiries</strong><p>'+(d.requests.recent||0)+' in seven days · '+(d.requests.total-d.requests.contacts)+' repeat-contact requests</p>'+cb('deskReport','Service activity · Excel')+'</article></div>'
 h+=jobsOffice(d)
 h+=panel('Institutions · '+d.teams.length,formHub('team','Set up group',inp('Institution','title')+inp('Existing manager account ID','manager')+cname()+inp('Live seats at UGX 200,000 each','seats','number','min="1" max="100"')+'<p>Confirm the account and seat count with the institution first. One MTN reference covers the group. Only office approval activates access.</p>')+institutions)
 h+=panel('Email delivery · '+(d.direct?'provider configured':'direct provider missing'),'<p>Accepted means the provider received a request. Check status for a delivery update. The hourly Gmail monitor is separate.</p>'+d.deliveries.map(x=>'<p>'+date(x.sent)+' · '+esc(x.student)+' · '+esc(x.kind)+' · '+esc(x.status)+'</p>'+(x.status!=='Provider missing'?formHub('delivery','Check provider',item('event',x.event)):'')).join(''))
 h+=panel('Certificates & recorded lessons',formHub('signer','Save electronic signature',field('Authorised signer name · leave empty to remove','signer',d.signer,60)+'<p>Enter only a name you are authorised to sign with. It appears on all printed certificates.</p>')+formHub('recording','Save video',cname()+choice('Chapter','chapter',[0,1,2,3].map(i=>[i,i+1]))+'<label>YouTube ID · clear to remove<input name="video" maxlength="11"></label>')+d.videos.map(x=>'<p>'+esc(x.course)+' · '+(x.chapter+1)+' · '+esc(x.video)+'</p>').join(''))
 h+=panel('Website activity & reviews','<p>Page views by Uganda date, excluding browsers that opt out. Repeat visits count.</p>'+d.activity.map(x=>'<p>'+esc(x.day)+' · '+x.views+'</p>').join('')+'<a href="https://search.google.com/search-console" target="_blank" rel="noreferrer">Open Google Search Console</a>'+d.reviews.map(x=>formHub('publishReview',x.approved?'Hide review':'Publish anonymously',item('student',x.student)+item('approve',x.approved?'no':'yes')+'<p>'+esc(x.comment)+'</p>')).join(''))
 h+=panel('Backup & recovery','<p>Keep exports private. Store an encrypted copy offline. Snapshots keep the latest three copies in this database. Recovery only fills missing attendance, assignments, progress and video mappings. It leaves payments and account access unchanged.</p>'+cb('exportRecords','Export office data · JSON')+formHub('snapshot','Save classroom snapshot')+d.archives.map(x=>formHub('recover','Recover missing rows',item('created',x.created)+inp(date(x.created)+' · type RESTORE MISSING','confirm'))).join('')+'<a href="https://developers.cloudflare.com/d1/reference/time-travel/" target="_blank" rel="noreferrer">Full database recovery with D1 Time Travel</a>')
 }else{
 const e=d.extra,lg=e.language==='lg'
 h+=panel(lg?'Ebikwata ku nze · My ID':'Student ID, language & email',
 formHub('preferences','Save language',choice('Chapter study guides','language',lg?[['lg','Luganda'],['en','English']]:[['en','English'],['lg','Luganda']]))+
 '<p>Save your name in My profile. Use a clear portrait with permission. Academy ID cards are for learning records only.</p>'+
 formHub('portrait','Save photo','<label>Portrait<input type="file" required accept="image/jpeg,image/png,image/webp" name="photo"></label>')+(e.picture?formHub('portrait','Remove portrait'):'')+cb('idCard','Show printable student card')+
 (e.verified?'<p>Confirmed · '+esc(e.email)+'</p>':(d.direct?formHub('emailStart','Send verification code',inp('Email for results, approvals and pass reminders','email','email')+'<p>By verifying, you opt in to Academy email updates.</p>')+(e.email?formHub('emailConfirm','Verify',inp('Six-digit code','code')):''):'<p>Student email delivery is unavailable. Check results and receipts in your account.</p>'))+(e.email?formHub('emailOff','Remove address and stop emails'):''))
 h+=panel('School & company learning',institutions+d.membership.map(g=>formHub('leaveTeam','Leave group',item('team',g.code)+'<p>'+esc(g.title)+' · '+esc(g.course)+' · '+(d.paidTeams.some(t=>t.code===g.code)?'Access approved':'Awaiting group payment approval')+'</p>')).join('')+formHub('previewSeat','Review invitation',inp('Private enrolment code','token'))+'<div id="seatPreview"></div>',!!institutions)
 h+=panel('Share your experience',formHub('review','Submit for moderation',field('How did the service or course help? Omit personal details.','comment',d.reviews[0]?.comment||'',400)+'<label><input type="checkbox" required name="consent" value="yes"> I agree to public display without my name after review.</label>')+(d.reviews.length?formHub('withdraw','Withdraw review'):''))
 h+=payments.filter(p=>p.state==='Approved'&&p.expiry>now&&p.expiry-now<604800).map(p=>'<p class="msg">'+esc(p.course)+' expires '+date(p.expiry)+' EAT. No automatic renewal.</p>').join('')
 }
 return h+panel('Weekly timetable & attendance · EAT', (owner?formHub('classAdd','Add class',cname()+inp('Uganda date and time','starts','datetime-local')+inp('Google Meet URL','meet','url')+'<a href="https://meet.google.com" target="_blank" rel="noreferrer">Create meeting</a>'):'')+(sessions||'<p>No scheduled classes yet.</p>')+attendance,!!sessions&&!owner)
}
function printGroup(rows){
 const certs=rows.filter(x=>x.serial)
 if(!certs.length)throw Error('No completed certificates yet.')
 const page=window.open('','_blank')
 if(!page)throw Error('Allow the print window for this site.')
 const doc=page.document
 doc.title='Academy certificates'
 doc.body.innerHTML='<style>article{padding:36px;text-align:center;border:5px double #10506c;font:18px Georgia;margin-bottom:20px;break-after:page}article:last-child{break-after:auto}img{width:100px}table{margin:auto} @media print{button{display:none}}</style><button>Print or save PDF</button>'+certs.map(x=>'<article><img src="/assets/techfix.png" alt="MosesTechFix"><h2>MosesTechFix Academy</h2><h1>Certificate of completion</h1><h2>'+esc(x.name||x.student)+'</h2><p>'+esc(x.course)+' · '+x.score+'/5</p><p>'+date(x.completed)+' EAT</p>'+signature()+'<div class="code"></div><p>'+esc(x.serial)+'</p><small>Self-study completion only. No government accreditation or identity verification.</small></article>').join('')
 doc.querySelector('button').onclick=()=>page.print()
 doc.querySelectorAll('.code').forEach((el,i)=>{
 const qr=new window.AcademyQR(0,1);qr.addData('https://mosestechfixsolution.com/academy-office?verify='+encodeURIComponent(certs[i].serial));qr.make()
 let path=''
 qr.modules.forEach((line,y)=>line.forEach((v,x)=>{if(v)path+='M'+(x+4)+' '+(y+4)+'h1v1h-1z'}))
 el.innerHTML='<svg width="150" height="150" viewBox="0 0 '+(qr.modules.length+8)+' '+(qr.modules.length+8)+'"><path d="'+path+'"/></svg>'
 })
}
async function portrait(f){
 const file=f.querySelector('[type=file]')?.files[0]
 if(!file)return ''
 if(file.size>6000000||!['image/jpeg','image/png','image/webp'].includes(file.type))throw Error('Choose a JPEG, PNG or WebP photo under 6 MB.')
 const bitmap=await createImageBitmap(file),side=Math.min(bitmap.width,bitmap.height)
 const canvas=document.createElement('canvas');canvas.width=canvas.height=200
 canvas.getContext('2d').drawImage(bitmap,(bitmap.width-side)/2,(bitmap.height-side)/2,side,side,0,0,200,200)
 bitmap.close()
 return canvas.toDataURL('image/jpeg',0.75)
}

function hubView(){
 const {owner,desk,hub,courses,payments,students,now}=state
 let h=''
 const jobs=desk.map((j,i)=>panel(j.ref+' · '+j.status,
 '<p>'+date(j.created)+' EAT</p><p class="lines">'+esc(j.brief)+'</p>'+
 (owner?['invoice','receipt'].filter(k=>j[k]).map(k=>'<button data-act="document" data-i="'+i+'" data-kind="'+k+'">PDF '+k+'</button>').join('')+'<b>'+esc(j.contact)+'</b>'+formHub('deskUpdate','Save customer update',item('ref',j.ref)+'<label>Stage or appointment<input name="status" required maxlength="80" value="'+esc(j.status)+'" placeholder="Under repair / Ready for collection / Website delivered"></label>'+field('Progress and next step','message',j.message)+['quote','invoice','receipt'].map(k=>field('Customer '+k,k,j[k]).replace('<textarea ',(state.campus.ledger||[]).some(x=>x.ref===j.ref&&x.kind.toLowerCase()===k)?'<textarea readonly ':'<textarea ')).join('')+'<small>Only record receipts after confirming payment. All updates appear in the linked account.</small>'):
 '<p class="lines">'+esc(j.message)+'</p>'+['quote','invoice','receipt'].filter(k=>j[k]).map(k=>'<button data-act="document" data-i="'+i+'" data-kind="'+k+'">Download '+k+'</button>').join('')))).join('')
 h+=panel((owner?'Service requests & bookings':'My service requests')+' · '+desk.length,
 '<a href="/appointments">Request a quote or repair</a>'+(owner?'<p>Latest 150 requests. Confirm the contact and agreed scope before sending documents.</p>':formHub('claim','Link request','<label>Private tracking code<input required autocomplete="off" maxlength="48" name="secret"></label>'))+jobs,desk.length>0)
 if(!owner){
 const due=courses.filter(c=>{
 const rows=state.progress.filter(x=>x.course===c.id)
 return rows.length&&rows.filter(x=>x.done).length<4&&now-Math.max(...rows.map(x=>x.seen))>86400&&payments.some(p=>p.state==='Approved'&&(!p.expiry||p.expiry>now)&&(p.course===c.id||p.course===livePrefix+c.id||p.course.endsWith(' pass')))
 })
 if(due.length)h+='<p role="status">Study reminder · Select Continue below to finish '+due.map(x=>esc(x.id)).join(', ')+'.</p>'
 h+=panel('Invite a learner · '+hub.rewards.length+' qualified','<p>Share your code <strong>'+esc(hub.invite.code)+'</strong> before a friend submits their first payment. Moses reviews rewards after payment approval.</p>'+hub.rewards.map(x=>'<p>'+esc(x.reward||'Awaiting reward review')+'</p>').join('')+(!hub.invite.applied&&!payments.length?formHub('refer','Apply invitation','<label>Friend’s code<input name="code" required maxlength="16"></label>'):''))
 return h
 }
 const options=choice('Course','course',courses.map(x=>[x.id,x.id]))
 h+=panel('Assignments · '+hub.work.filter(x=>!x.feedback).length+' awaiting feedback',hub.work.map(x=>panel(x.student+' · '+x.course+' · '+(x.chapter+1),'<p class="lines">'+esc(x.work)+'</p>'+formHub('feedback','Save mark and comments',item('student',x.student)+item('course',x.course)+item('chapter',x.chapter)+item('submitted',x.submitted)+field('Mark and feedback','feedback',x.feedback,1200)))).join(''))
 h+=panel('Class discussions · '+hub.posts.filter(x=>!x.visible).length+' to review',formHub('discuss','Post as Moses',options+field('Course reply','body','',650))+hub.posts.map(x=>'<article><b>'+esc(x.course)+' · '+esc(x.author)+'</b><p>'+esc(x.body)+'</p>'+formHub('moderate',x.visible?'Remove':'Approve',item('post',x.post)+item('publish',x.visible?'no':'yes'))+(!x.visible?formHub('moderate','Decline',item('post',x.post)+item('publish','no')):'')+'</article>').join(''))
 h+=panel('Referral rewards · '+hub.referrals.length,hub.referrals.map(x=>formHub('reward','Record reward',item('student',x.student)+field('For '+x.via+' · invited '+x.student,'reward',x.reward,180))).join(''))
 const active=new Set(payments.filter(p=>p.state==='Approved'&&(!p.expiry||p.expiry>now)).map(p=>p.student))
 return h+panel('Accounts & payment checks','<p>'+students.length+' accounts · '+students.filter(s=>!s.blocked&&active.has(s.id)).length+' unblocked with active access · '+payments.filter(p=>p.state==='Rejected').length+' rejected submissions</p><h4>Duplicate attempts</h4>'+hub.duplicates.map(x=>'<p>'+esc(x.student)+' · '+x.attempts+' · '+date(x.last)+'</p>').join('')+formHub('testMail','Test direct email','<p>Sends a test to the office if a direct provider is configured. Scheduled Gmail monitoring is separate.</p>'))
}
async function showRoom(i){
 const course=state.courses[i].id,v=await api('room',{course}),box=root.querySelector('#study')
 const topic=choice('Chapter','chapter',v.topics.map(([t],n)=>[n,t]))
 box.innerHTML='<article><h2>'+esc(course)+'</h2>'+panel('Tutor',formHub('tutor','Ask about this lesson',item('course',course)+topic+'<p>AI answers may contain mistakes. Questions go to Cloudflare when AI is available. Omit private information. If AI is unavailable, the lesson summary appears instead.</p>'+field('Question','question','',240))+'<p id="response" aria-live="polite"></p>',true)+panel('Submit practical work',v.topics.map(([t,task],n)=>{
 const w=v.work.find(x=>x.chapter===n)
 return panel(t,'<p>'+esc(task)+'</p>'+(w?.feedback?'<p>'+esc(w.work)+'</p><strong>'+esc(w.feedback)+'</strong>':formHub('submitWork',w?'Update work':'Submit for marking',item('course',course)+item('chapter',n)+field('Your answer or project explanation','work',w?.work||'',3000))))
 }).join(''))+panel('Class discussion',formHub('discuss','Send for review',item('course',course)+field('Question or reply · visible to classmates after review. Omit private details.','body','',650))+v.posts.map(x=>'<p><b>'+(x.teacher?'Moses':x.mine?'You':'Learner')+(x.visible?'':' · awaiting review')+'</b> '+esc(x.body)+'</p>').join(''))+'</article>'
 clearTimeout(box.timer);box.scrollIntoView()
}
function downloadRecord(name,body){
 const url=URL.createObjectURL(new Blob(['MosesTechFix Solutions\n'+body],{type:'text/plain'}))
 const a=document.createElement('a');a.href=url;a.download=name+'.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),5000)
}
root.addEventListener('submit',e=>{
 const f=e.target,action=f.dataset.hub
 if(!action)return
 e.preventDefault();e.stopImmediatePropagation()
 const data=Object.fromEntries(new FormData(f))
 for(const key of ['chapter','submitted','seats'])if(key in data)data[key]=Number(data[key])
 if(data.epoch)data.starts=Number(data.epoch)
 else if(data.starts)data.starts=Date.parse(data.starts+':00+03:00')/1000
 if(action==='moderate')data.publish=data.publish==='yes'
 const button=f.querySelector('button')
 if(button.disabled)return
 button.disabled=true
 handle(async()=>{
 if(action==='portrait'){data.picture=await portrait(f);delete data.photo}
 if(action==='leaveTeam'&&!confirm('Leave the group? Your sponsored access will end and the manager will lose access to your progress.'))return
 const res=await api(action,data)
 if(action==='bulk'){
 if(!res.issued.length)throw Error('No unused roster numbers or seats available.')
 CampusFiles.workbook([['Roster number','Single-use code'],...res.issued.map(x=>[x.label,x.code])],'Private-enrolment-codes')
 }
 if(action==='previewSeat'){
 const box=root.querySelector('#seatPreview')
 box.innerHTML=formHub('takeSeat','Accept and join',item('token',data.token)+item('team',res.code)+'<p>'+esc(res.title)+' · '+esc(res.course)+' · managed by '+esc(res.manager)+'</p><label><input required type="checkbox" name="consent" value="yes"> I agree to share my account ID, course progress, pass mark and earned certificate with this manager, including earlier results for this course. I can leave to stop future access.</label>');return
 }
 if(action==='tutor'){root.querySelector('#response').textContent=res.answer;return}
 if(action==='testMail'){statusLine.textContent='Provider accepted the test. Verify delivery in Gmail.';statusLine.scrollIntoView();return}
 await dashboard();statusLine.textContent=action==='discuss'&&!state.owner?'Sent for moderation.':'Saved.';statusLine.scrollIntoView()
 }).finally(()=>button.disabled=false)
},true)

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

function businessRows(){
 const d=state.campus,months=new Map(),month=t=>new Date((t+10800)*1000).toISOString().slice(0,7)
 function row(m){if(!months.has(m))months.set(m,[m,0,0,0,0,0,0]);return months.get(m)}
 row(month(state.now))
 for(const p of state.payments)if(p.state==='Approved'&&p.approved)row(month(p.approved))[1]+=Number(p.amount)
 for(const x of d.ledger)if(x.kind!=='Invoice')row(month(x.created))[x.kind==='Expense'?3:2]+=x.amount
 for(const x of d.traffic)row(x.month)[5]=x.total
 for(const x of d.enquiryMonths)row(x.month)[6]=x.total
 return [...months.values()].sort((a,b)=>b[0].localeCompare(a[0])).map(r=>{r[4]=r[1]+r[2]-r[3];return r})
}
function businessPanel(){
 const rows=businessRows(),d=state.campus
 const tracking=d.tracking||[],today=new Date((state.now+10800)*1000).toISOString().slice(0,10)
 const follow=[...tracking.filter(j=>j.due&&j.due<=today),...state.desk.filter(j=>j.status==='Received'&&state.now-j.created>=86400&&!tracking.some(t=>t.ref===j.ref))]
 const workForm=(j,t)=>formHub('trackWork','Save private tracking',item('ref',j.ref)+'<label>Work type<select name="category">'+['Website','Computer repair','CCTV','TV decoder','Training','Other'].map(k=>'<option'+(t.category===k?' selected':'')+'>'+k+'</option>').join('')+'</select></label><label>Follow up on (Uganda) · clear when done<input type="date" name="due" value="'+esc(t.due||'')+'"></label>'+field('Office notes · never enter passwords','note',t.note||'',400))
 const recent=state.desk.filter(j=>!tracking.some(t=>t.ref===j.ref))
 const work=panel('Projects and repairs · '+tracking.length+' tracked','<p>Select a request below to assign a work type and reminder. Private notes are visible only to the office. Update customer-facing progress under Service requests.</p>'+cb('workExcel','Export tracked work')+'<label>Find by name, reference or type<input id="workSearch" type="search"></label><div id="workRows">'+[...tracking,...recent].map(j=>panel((j.category||'Unassigned')+' · '+j.ref+' · '+j.contact+' · '+j.status+(j.due?' · '+j.due:''),'<p>'+esc(j.brief||j.note||'')+'</p>'+workForm(j,j))).join('')+'</div>')
 const summary=rows.slice(0,12).map(([m,a,b,c,n,v,r])=>'<p><b>'+m+'</b> · '+v+' page views · '+r+' enquiries<br>Approved Academy '+money(a)+' · Other income '+money(b)+' · Expenses '+money(c)+' · Net '+money(n)+'</p>').join('')
 const form=formHub('businessEntry','Record entry',item('entry',crypto.randomUUID().replaceAll('-',''))+choice('Entry type','kind',[['Expense','Expense'],['Income','Other income'],['Invoice','Issue invoice'],['Receipt','Issue receipt and record income']])+choice('Service request','ref',[['','No linked request'],...state.desk.map(j=>[j.ref,j.ref+' · '+j.contact])])+inp('Description visible on document','description','text','minlength="3" maxlength="140"')+inp('Amount UGX','amount','number','min="1" max="999999999" step="1"')+'<label><input type="checkbox" name="confirm" value="yes"> I checked the request and amount. For receipts I verified payment.</label>')
 return '<h2>Business office</h2>'+panel('Follow up · '+follow.length,'<p>Scheduled follow-ups due today or earlier, plus unassigned requests still marked Received after 24 hours among the latest 150.</p>'+follow.map(j=>'<p>'+esc(j.ref)+' · '+esc(j.contact)+' · '+esc(j.due||date(j.created))+'</p>').join(''))+work+panel('Income, expenses and service documents','<p>Choose a request to issue one invoice or one full payment receipt. Receipts count as income. Do not enter the same payment twice or re-enter Academy income. Entries use today’s Uganda date.</p>'+form+d.ledger.slice(0,40).map(x=>'<p>'+date(x.created)+' · '+esc(x.ref)+' '+esc(x.kind)+' '+money(x.amount)+' · '+esc(x.description)+'</p>').join(''))+panel('Monthly business reports',cb('businessExcel','Excel')+cb('businessPDF','PDF')+'<p>Page views include repeat visits. Traffic and enquiry data cover up to 12 active months. Older missing counts appear as zero.</p>'+summary)
}

root.addEventListener('input',e=>{
 if(e.target.id!=='workSearch')return
 const term=e.target.value.toLowerCase().trim()
 for(const row of root.querySelectorAll('#workRows > details'))row.hidden=!row.querySelector('summary').textContent.toLowerCase().includes(term)
})
