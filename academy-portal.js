const root=document.querySelector('#portal'),statusLine=document.querySelector('#notice')
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const money=x=>'UGX '+Number(x).toLocaleString('en-US'),date=x=>x?new Date(x*1000).toLocaleString('en-GB',{timeZone:'Africa/Kampala'}):'—'
let state,previous
const reference=p=>p.tx.startsWith('AIRTEL:')?'Airtel Money · '+p.tx.slice(7):'MTN MoMo · '+p.tx
const officeCourse=c=>/^microsoft (office )?365$/i.test(c.id)
async function api(action,data={}){
let res=await fetch('/api/academy',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({action,...data})})
let obj=await res.json()
if(!res.ok)throw Error(obj.error)
return obj}
function login(){
root.innerHTML='<form id="login"><h3>Student account</h3><p>New here? Choose a student ID and password, then select Register. Returning students can sign in to submit a reference or check approval.</p><label>Student ID <input name="id" autocomplete="username" placeholder="5–30 letters, digits or _"></label><label>Password or office key <input type="password" name="password" required minlength="12" maxlength="128" autocomplete="current-password"></label><p>Use a unique password of at least 12 characters. Keep your login private. Never enter a MoMo PIN.</p><button value="login">Sign in</button> <button value="register">Register</button> <hr><p>Admin only · Leave Student ID empty and enter your office key above.</p><button value="office">Office login</button></form>'}
async function dashboard(){
state=await api('dashboard')
let {courses,owner,payments,students,reports,id,open}=state
let h='<button data-act="refresh">Refresh</button> <button data-act="logout">Sign out</button>'
if(owner){
let count=payments.filter(p=>p.state==='Pending').length
h+='<h2>Payments · '+count+' pending</h2><p>Check the merchant statement on your phone before approving. Match the network, amount, sender phone and reference to a received payment before approving.</p>'
if(previous!=null&&count>previous)statusLine.textContent='New payment awaiting review.'
previous=count
}else{
h+='<h2>My courses · '+esc(id)+'</h2>'
const active=p=>p.state==='Approved'&&(!p.expiry||p.expiry>Date.now()/1000)
const covered=c=>payments.some(p=>active(p)&&(p.course===c.id||/ pass$/i.test(p.course)))
const pending=c=>payments.some(p=>p.state==='Pending'&&(p.course===c.id||/ pass$/i.test(p.course)))
if(payments.some(p=>p.state==='Pending'))h+='<article>Payment pending review. Please refresh later. Do not pay again.</article>'
h+='<div class="grid">'
for(let [i,c] of courses.entries())if(covered(c))h+='<article><small>ACTIVE</small><h3>'+esc(c.id)+'</h3><button data-act="study" data-i="'+i+'">'+(officeCourse(c)?'Video lessons':'Foundation lessons')+'</button> <button data-act="read" data-i="'+i+'">Read notes</button> <button data-act="exam" data-i="'+i+'">Take exam</button> <button data-act="certificate" data-i="'+i+'">Certificate</button></article>'
h+='</div><div id="study"></div>'
if(!courses.some(covered))h+='<p>Lessons and exams unlock after payment approval.</p>'
h+='<article id="reader" hidden></article><div id="assessment"></div>'
if(open&&courses.length){
let items=courses.length===1?courses:[...courses,...['Weekly pass','Monthly pass','Term pass','Annual pass'].map((id,i)=>({id,price:[5000,15000,40000,120000][i]}))]
items=items.filter(c=>!covered(c)&&!pending(c))
if(items.length)h+='<form id="pay"><h3>1. Choose a course or pass</h3><label>Choose your course or available pass <select required name="course"><option value="">Select before paying</option>'+items.map(c=>'<option '+(officeCourse(c)&&location.search==='?office=365'?'selected ':'')+'data-price="'+c.price+'" value="'+esc(c.id)+'">'+esc(c.id)+' · '+money(c.price)+'</option>').join('')+'</select></label><p>'+(courses.length>1?'Passes last 7 days, 30 days, 3 months or 12 months from approval.':'A single course purchase has no scheduled expiry.')+' Check your history before paying.</p><h3>2. Pay by mobile money</h3><label>Network <select required name="network"><option value="">Select your network</option><option value="MTN">MTN MoMo</option><option value="Airtel">Airtel Money</option></select></label><p id="instructions" role="status"></p><p>Verify the recipient name before confirming. Never share a PIN or one-time code.</p><h3>3. Submit your payment reference</h3><label>Reference from your confirmation SMS <input name="tx" required minlength="6" maxlength="48" autocomplete="off"></label><label>Phone used to pay <input name="phone" type="tel" required placeholder="07XXXXXXXX"></label><label>Amount paid in UGX <input name="amount" type="number" required min="1"></label><p>These details are stored for manual payment verification. Moses will check the payment before granting access.</p><button>Submit for approval</button></form>'
}else h+='<p>Payments closed. Do not send money.</p>'
h+='<h3>Payment history</h3>'
}
for(let [i,p] of payments.entries()){
h+='<article><b>'+esc(p.course)+' · '+money(p.amount)+'</b><p>'+esc(reference(p))+' · '+esc(p.state)+(p.expiry?' · Ends '+date(p.expiry):'')+'</p>'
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
h+='<h3>Students</h3>'+students.map((s,i)=>'<p>'+esc(s.id)+' <button data-act="block" data-i="'+i+'">'+(s.blocked?'Restore':'Suspend')+'</button></p>').join('')
h+='<h3>Courses</h3>'+courses.map((c,i)=>'<p>'+esc(c.id)+' · '+money(c.price)+' <button data-act="price" data-i="'+i+'">Edit price</button></p>').join('')
h+='<form id="publish"><label>Course title (matching titles replace the notes)<input required name="course"></label><label>Price in UGX <input name="price" type="number" min="1" required></label><label>Import plain text <input type="file" accept=".txt"></label><label>Notes <textarea required minlength="100" rows="10" name="notes"></textarea></label><button>Publish to students with access</button></form>'
}
root.innerHTML=h
const pay=root.querySelector('#pay')
if(pay){
const update=()=>{
const network=pay.elements.network.value,price=pay.elements.course.selectedOptions[0]?.dataset.price
pay.querySelector('#instructions').innerHTML=!price?'Choose your course first.':!network?'Fee · '+money(price):network==='MTN'?'Pay '+money(price)+' to MTN MoMo merchant code <strong>551052</strong>.':'Before sending '+money(price)+', <a target="_blank" rel="noopener" href="https://wa.me/256708262179?text=Please%20confirm%20the%20Academy%20Airtel%20Money%20number%20and%20registered%20name">ask Moses for the Airtel Money number and registered name</a>. Wait for his reply.'
}
pay.onchange=update;update()
}
}
async function handle(fn){
statusLine.textContent=''
try{await fn()}catch(e){statusLine.textContent=e.message;statusLine.scrollIntoView()}}
root.onchange=e=>{if(e.target.type==='file'&&e.target.files.length)handle(async()=>{root.querySelector('textarea').value=await e.target.files[0].text()})}
root.onsubmit=e=>{e.preventDefault();handle(async()=>{
const f=e.target,b=Object.fromEntries(new FormData(f)),formName=f.getAttribute('id'),a=formName==='login'?(e.submitter?.value||'login'):formName
if(!['office','login','register','pay','publish'].includes(a))throw Error('Choose a valid action.')
if(a==='publish'){b.price=Number(b.price);if(!confirm('Publish or replace '+b.course+'?'))return}
if(a==='pay'){b.amount=Number(b.amount);if(b.amount!==Number(f.elements.course.selectedOptions[0].dataset.price))throw Error('Amount differs from course price. Contact Moses before another payment.')}
await api(a,b);await dashboard();if(a==='pay'){statusLine.textContent='Pending approval. Please do not pay again.';statusLine.scrollIntoView()}
})}
root.onclick=e=>{const {act,i}=e.target.dataset;if(!act)return
handle(async()=>{
if(act==='logout'){await api(act);login();return}
if(act==='refresh')return dashboard()
const c=state.courses[i],s=state.students?.[i],p=state.payments[i]
if(act==='record'&&!state.owner&&p?.state==='Approved'){
const box=document.querySelector('#assessment')
box.innerHTML='<article id="award" style="text-align:center;border:2px solid #075951;padding:2rem;background:white;color:#123"><img src="/assets/techfix.png" alt="Moses TechFix Solutions" width="112" height="78"><b>MOSES TECHFIX ACADEMY</b><h2>Approved payment record</h2><p>Student ID '+esc(state.id)+'</p><p>'+esc(p.course)+' · '+money(p.amount)+'</p><p>Transaction ID '+esc(reference(p))+'</p><p>Submitted '+esc(date(p.submitted))+' (Uganda time)</p><small>Academy payment acknowledgement only. Keep your original mobile money receipt.</small></article><button data-act="print">Print or save payment record</button>'
box.scrollIntoView();return}
if(act==='certificate'){
const v=await api(act,{course:c.id})
const box=document.querySelector('#assessment')
box.innerHTML='<article id="award" style="text-align:center;border:6px double #075951;padding:2rem;background:white;color:#123"><img src="/assets/techfix.png" alt="Moses TechFix Solutions" width="112" height="78"><b>MOSES TECHFIX ACADEMY</b><h2>Certificate of completion</h2><p>Student ID <strong>'+esc(v.id)+'</strong> passed the self-study examination in</p><h2>'+esc(v.course)+'</h2><p>'+v.score+'/5 · '+esc(date(v.completed))+'</p><p>Record '+esc(v.serial)+'</p><small>Self-study achievement. No formal accreditation or identity verification.</small></article><button data-act="print">Print or save certificate as PDF</button>'
box.scrollIntoView();return}
if(act==='print'){window.print();return}
if(act==='exam'){
const v=await api(act,{course:c.id})
const box=document.querySelector('#assessment')
box.innerHTML='<form id="exam"><h2>'+esc(c.id)+'</h2><p>Pass with 4 out of 5. You can retry.</p>'+v.questions.map(([prompt,...opts],n)=>'<fieldset><legend>'+esc(prompt)+'</legend>'+opts.map((o,j)=>'<label style="display:block"><input style="width:auto" required type="radio" name="q'+n+'" value="'+j+'"> '+esc(o)+'</label>').join('')+'</fieldset>').join('')+'<button>Mark exam</button></form>'
box.querySelector('form').onsubmit=event=>{event.preventDefault();event.stopPropagation();const data=new FormData(event.target);handle(async()=>{
const result=await api('grade',{course:c.id,answers:v.questions.map((_,n)=>Number(data.get('q'+n)))})
box.innerHTML='<h3>'+result.score+' / 5</h3>'+(result.passed?'Passed. <button data-act="certificate" data-i="'+i+'">View certificate</button>':'Review the notes and <button data-act="exam" data-i="'+i+'">Try again</button>');box.scrollIntoView()})}
box.scrollIntoView();return}
if(act==='study'){
const v=await api('study',{course:c.id}),box=root.querySelector('#study')
box.innerHTML=(v.videos.length?'<h2>Microsoft 365 · Workshop project</h2><p>Follow the modules in order. Videos by Kevin Stratvert are public on YouTube. Use fictional data for practice. Menus may differ by version.</p>'+v.videos.map(([app,key,title,exercise,test],n)=>'<details><summary>'+String(n+1).padStart(2,'0')+' · '+esc(app)+' — '+esc(title)+'</summary><iframe loading="lazy" title="'+esc(title)+'" src="https://www.youtube-nocookie.com/embed/'+key+'" allowfullscreen></iframe><a target="_blank" rel="noopener" href="https://www.youtube.com/watch?v='+key+'">Watch on YouTube</a><h3>Practice</h3><p>'+esc(exercise)+'</p><strong>Check your work</strong><p>'+esc(test)+'</p></details>').join('')+'<article><h3>Final project</h3>Save the invitation PDF, budget workbook, slides and feedback summary in Final. Confirm the costs agree, review access permissions and rehearse a two-minute briefing. Then take the course exam above.</article>':'')+'<details '+(v.videos.length?'':'open')+'><summary>IT foundations and practice quiz</summary>'+v.bonus+'</details>'
box.querySelector('#practice').onsubmit=function(e){e.preventDefault();e.stopPropagation();let n=0;this.querySelectorAll('fieldset').forEach((f,i)=>{let ok=Number(f.querySelector(':checked').value)===i%2;n+=Number(ok);let s=f.querySelector('span');s.hidden=false;s.style.color=ok?'#006554':'#992d19';s.textContent=(ok?'Correct. ':'Review. ')+s.textContent.replace(/^(Correct|Review)\. /,'')});this.querySelector('output').textContent='Score '+n+' / 5. See the explanation under each question.'}
box.scrollIntoView();return}
if(act==='read'){
const reader=root.querySelector('#reader');reader.hidden=true
let v=await api(act,{course:c.id});reader.textContent=v.notes;reader.dataset.student=v.id;reader.hidden=false;reader.scrollIntoView();clearTimeout(reader.timer);reader.timer=setTimeout(()=>{reader.hidden=true;reader.textContent=""},900000);return}
if(act==='price'){const n=prompt('New price in UGX');if(!n)return;await api(act,{course:c.id,price:Number(n)})}
else if(act==='block'){if(!confirm('Change access for '+s.id+'?'))return;await api(act,{student:s.id,block:!s.blocked})}
else {if(!confirm((act==='approve'?'Have you verified receipt on your phone? Approve ':act+' ')+reference(p)+' · '+p.phone+' · '+p.course+' · '+money(p.amount)+' for '+p.student+'?'))return;await api(act,{tx:p.tx})}
await dashboard()})}
login()
dashboard().catch(login)
setInterval(async()=>{if(state?.owner&&root.querySelector('#publish')&&!document.hidden){try{let d=await api('dashboard');let n=d.payments.filter(p=>p.state==='Pending').length;if(n!==previous)statusLine.textContent=n+' pending payments. Refresh to review.'}catch{statusLine.textContent='Sign in again to check payments.'}}},60000)
