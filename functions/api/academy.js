const enc=new TextEncoder(),hex=a=>Array.from(new Uint8Array(a),v=>v.toString(16).padStart(2,'0')).join(''),random=()=>hex(crypto.getRandomValues(new Uint8Array(32))),hash=s=>crypto.subtle.digest('SHA-256',enc.encode(s)).then(hex)
async function derive(p,s){
let k=await crypto.subtle.importKey('raw',enc.encode(p),'PBKDF2',false,['deriveBits'])
return hex(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:enc.encode(s),iterations:100000},k,256))}
export async function onRequest({request:r,env}){
let headers={'content-type':'application/json','cache-control':'private,no-store','X-Content-Type-Options':'nosniff'}
const reply=(data,status=200)=>new Response(JSON.stringify(data),{headers,status}),check=(ok,msg='Access denied')=>{if(!ok)throw new Error(msg,{cause:'validation'})}
let step='request'
try{
const keySize=env.ACADEMY_ADMIN_KEY?.length||0
const issue=!env.ACADEMY?.prepare?'Database connection unavailable.':!keySize?'Office key missing.':keySize<32||keySize>128?'Office key must be 32 to 128 characters.':''
if(r.method==='GET'&&!issue&&new URL(r.url).searchParams.has('catalogue')){
try{
const listed=[["Complete OSI Model",5000],["IP Addressing and Subnetting",10000],["Computer Networking",30000],["Cybersecurity Fundamentals",30000],["Computer Repair and Maintenance",50000],["Microsoft Office 365",30000],["Website Development",50000],["Windows 10 and 11",20000],["Database Management",30000],["Introduction to Artificial Intelligence",20000]]
const {results}=await env.ACADEMY.prepare("SELECT c.id,c.price,length(trim(c.notes)) AS size,e.questions FROM mtfa_courses c LEFT JOIN mtfa_exams e ON e.course=c.id WHERE c.live=1").all()
return reply({payments:env.ACADEMY_OPEN==='yes',courses:listed.map(([title,price])=>{
const row=results.find(x=>x.id===title)
let exam=false
try{
const items=JSON.parse(row?.questions)
exam=Array.isArray(items)&&items.length===5&&items.every(q=>Array.isArray(q)&&q.length>=5&&q.slice(0,4).every(v=>typeof v==='string'&&v.trim())&&[0,1,2].includes(q[4]))
}catch{}
return {title,available:!!row,priceMatches:row?.price===price,notes:row?.size>=100,exam}
})})
}catch{return reply({error:'Catalogue unavailable.'},503)}
}
if(r.method==='GET'&&!issue){
try{
await env.ACADEMY.prepare("SELECT u.id,c.price,p.approved,l.n FROM mtfa_users u,mtfa_courses c,mtfa_pay p,mtfa_login l LIMIT 0").all()
}catch{return reply({error:'Academy database unavailable.'},503)}
}
if(r.method==='GET')return new Response(issue?issue+' Payments unavailable.':(env.ACADEMY_OPEN==='yes'?'Academy database ready. Payment submissions enabled.':'Academy database ready. Payment submissions closed.'),{headers:{'content-type':'text/plain; charset=utf-8','cache-control':'no-store'}})
if(r.method!=='POST'||r.headers.get('origin')!==new URL(r.url).origin||r.headers.get('content-type')!=='application/json')return reply({error:'Invalid request'},403)
const db=env.ACADEMY
if(issue)return reply({error:issue+' Contact Moses. Do not pay.'},503)
check(Number(r.headers.get('content-length')||0)<500000)
const b=await r.json(),a=b.action,now=Math.floor(Date.now()/1000),q=(sql,...v)=>v.length?db.prepare(sql).bind(...v):db.prepare(sql),one=(...v)=>q(...v).first(),all=async(...v)=>(await q(...v).all()).results,run=async(...v)=>(await q(...v).run()).meta.changes
const token=r.headers.get('cookie')?.match(/(?:^|; *)__Host-academy=([0-9a-f]{64})(?:;|$)/)?.[1]||'',sid=await hash(token),cookie=t=>headers['Set-Cookie']='__Host-academy='+t+'; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age='+(t?28800:0)
const admin='@office'
if(['register','login','office'].includes(a)){
const id=a==='office'?admin:String(b.id||'').trim().toLowerCase()
check(a==='office'||/^[a-z0-9_]{5,30}$/.test(id),'Choose 5–30 letters, digits or underscores.')
check(typeof b.password==='string'&&b.password.length>=12&&b.password.length<=128,'Use 12–128 characters.')
if(a==='office'&&await hash(b.password)===await hash(env.ACADEMY_ADMIN_KEY)){
// Academy schema is provisioned separately from authentication.
step='office setup'
await run('INSERT OR IGNORE INTO mtfa_users(id) VALUES(?)',admin)
}else{
check(a!=='office')
const k=await hash((r.headers.get('cf-connecting-ip')||'unknown')+':'+Math.floor(now/600))
check((await one('INSERT INTO mtfa_login VALUES(?,1) ON CONFLICT(k) DO UPDATE SET n=n+1 RETURNING n',k)).n<=15,'Try again in ten minutes.')
if(a==='register'){
const salt=random()
check(await run('INSERT OR IGNORE INTO mtfa_users(id,salt,pw) VALUES(?,?,?)',id,salt,await derive(b.password,salt)),'Choose another student ID.')
}else{
let u=await one('SELECT * FROM mtfa_users WHERE id=?',id)
check(await derive(b.password,u?.salt||random())===u?.pw&&!u.blocked,'Check your login or contact Moses.')
}}
step='session'
const key=random()
await run('UPDATE mtfa_users SET session=?,until_at=? WHERE id=? AND blocked=0',await hash(key),now+28800,id)
cookie(key);return reply({ok:true})
}
const u=await one('SELECT id FROM mtfa_users WHERE session=? AND until_at>? AND blocked=0',sid,now)
check(u,'Sign in to continue.')
const id=u.id,owner=id===admin,c=b.course,tx=String(b.tx||'').trim().toUpperCase()
if(a==='logout'){await run('UPDATE mtfa_users SET session=NULL WHERE id=? AND session=?',id,sid);cookie('');return reply({ok:true})}
if(a==='dashboard'){
step='dashboard'
let courses=await all('SELECT id,price,live FROM mtfa_courses'+(owner?'':' WHERE live=1'))
if(owner)return reply({owner,courses,students:await all('SELECT id,blocked FROM mtfa_users WHERE id<>?',admin),payments:await all("SELECT * FROM mtfa_pay ORDER BY (state='Pending') DESC,submitted DESC"),reports:await all("SELECT date(approved,'unixepoch','+3 hours') day,sum(amount) total FROM mtfa_pay WHERE approved IS NOT NULL GROUP BY day ORDER BY day DESC")})
return reply({id,open:env.ACADEMY_OPEN==='yes',courses,payments:await all('SELECT tx,course,state,amount,expiry,submitted FROM mtfa_pay WHERE student=? ORDER BY submitted DESC',id)})
}
if(owner){
if(a==='publish'){
check(!/ pass$/i.test(c)&&typeof c==='string'&&/^[A-Za-z0-9 .&()-]{3,65}$/.test(c)&&Number.isSafeInteger(b.price)&&b.price>0&&b.price<=10000000,'Check title and price.')
check(typeof b.notes==='string'&&b.notes.trim().length>=100&&enc.encode(b.notes).length<=150000,'Use 100 characters to 150 KB of text.')
await run('INSERT INTO mtfa_courses VALUES(?,?,?,1) ON CONFLICT(id) DO UPDATE SET price=excluded.price,notes=excluded.notes,live=1',c,b.price,b.notes)
}else if(a==='price'){
check(Number.isSafeInteger(b.price)&&b.price>0&&b.price<=10000000)
await run('UPDATE mtfa_courses SET price=? WHERE id=?',b.price,c)
}else if(a==='block'){
check(b.student!==admin);await run('UPDATE mtfa_users SET blocked=?,session=NULL WHERE id=?',b.block?1:0,b.student)
}else if(a==='expire'){
await run("UPDATE mtfa_pay SET expiry=? WHERE tx=? AND state='Approved'",now,tx)
}else{
check(['approve','reject'].includes(a))
const p=await one("SELECT * FROM mtfa_pay WHERE tx=? AND state='Pending'",tx)
check(p,'Already reviewed or unavailable.')
let d=new Date(now*1000),m={'Term pass':3,'Annual pass':12}[p.course],expiry=null
if(m){const day=d.getUTCDate();d.setUTCDate(1);d.setUTCMonth(d.getUTCMonth()+m);d.setUTCDate(Math.min(day,new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+1,0)).getUTCDate()));expiry=d.getTime()/1000}
if(p.course==='Weekly pass'||p.course==='Monthly pass')expiry=now+(p.course==='Weekly pass'?7:30)*86400
const yes=a==='approve'
check(await run("UPDATE mtfa_pay SET state=?,approved=?,expiry=? WHERE tx=? AND state='Pending'",yes?'Approved':'Rejected',yes?now:null,yes?expiry:null,tx),'Already reviewed.')
}
return reply({ok:true})
}
const course=await one('SELECT * FROM mtfa_courses WHERE id=?',c)
const passes={'Weekly pass':5000,'Monthly pass':15000,'Term pass':40000,'Annual pass':120000}
const grant=await one("SELECT tx FROM mtfa_pay WHERE student=? AND (course=? OR course IN ('Weekly pass','Monthly pass','Term pass','Annual pass')) AND state='Approved' AND (expiry IS NULL OR expiry>?)",id,c,now)
if(['exam','grade','certificate'].includes(a)){
check(course&&course.live,'Choose an active course.')
const cert=await one('SELECT serial,completed,score FROM mtfa_awards WHERE student=? AND course=?',id,c)
if(a==='certificate'){check(cert,'Pass the exam first.');return reply({...cert,id,course:c})}
check(grant,'Approved access required.')
const paper=await one('SELECT questions FROM mtfa_exams WHERE course=?',c)
check(paper,'Exam not yet available.')
const items=JSON.parse(paper.questions)
if(a==='exam')return reply({questions:items.map(([prompt,...rest])=>[prompt,...rest.slice(0,3)])})
check(Array.isArray(b.answers)&&b.answers.length===5&&b.answers.every(n=>[0,1,2].includes(n)))
const score=items.filter((x,i)=>x[4]===b.answers[i]).length
if(score>=4&&!cert)await run('INSERT OR IGNORE INTO mtfa_awards(student,course,serial,completed,score) VALUES(?,?,?,?,?)',id,c,random().slice(0,20).toUpperCase(),now,score)
return reply({score,passed:score>=4})
}
if(a==='study'){
check(course?.live&&grant,'Approved access required.')
return reply({bonus:"\n<h2 id=\"lessons\">Foundation lessons</h2><div class=\"grid\">\n<article><small>01 / COMPUTERS</small><h3>Where does your work go?</h3><p>Type a letter using a keyboard (input). The processor runs your editor's instructions. RAM holds working data while you edit. The monitor shows the result (output).</p><p>Saving writes a copy to persistent storage such as an SSD. RAM loses its contents without power. A saved file can still be lost if the drive fails, so keep a separate backup.</p><b>Try it</b><p>Create a folder called Practice. Save a short note, close it and reopen it. Save a second version under a new name. Check that both files open.</p></article>\n<article><small>02 / NETWORKING</small><h3>Why is Wi-Fi connected but the page missing?</h3><p>Wi-Fi connects your device to an access point. A router forwards packets between networks. DNS looks up a name to find a server address. HTTP defines how a browser requests a page.</p><p>If the school homepage loads but a link returns HTTP 404, a web service answered. Check the page address before changing your Wi-Fi settings.</p><b>Try it</b><p>Draw your phone, access point, router and school server. Mark the wireless link. Your access point and router may share one box.</p><a href=\"#osi\">Explore the seven layers</a></article>\n<article><small>03 / CYBERSECURITY</small><h3>Protect a class register</h3><p>Confidentiality limits who can read marks. Integrity protects marks from unauthorised changes. Availability means teachers can retrieve them when needed.</p><p>Use a unique password and two-step sign-in. A message asking for a login code can come from a compromised account. Verify requests using a known contact channel.</p><b>Try it</b><p>A register is emailed to the wrong parent. Which goal failed? Confidentiality. Report the mistake privately to the person responsible for the records.</p></article></div>\n<article id=\"osi\"><small>PRACTICE / COMPLETE OSI MODEL</small><h2>Seven layers, one school website</h2><p>Open Systems Interconnection is a model for separating communication tasks. Read down when sending and up when receiving.</p><ol reversed>\n<li><b>Application</b> — HTTP asks for the timetable.</li><li><b>Presentation</b> — agreed formats like UTF-8 make text readable.</li><li><b>Session</b> — related exchanges form a dialogue.</li><li><b>Transport</b> — TCP can provide an ordered stream to a service port.</li><li><b>Network</b> — routers use IP addresses to forward packets.</li><li><b>Data Link</b> — frames carry packets across a local link.</li><li><b>Physical</b> — signals carry bits over wire, fibre or radio.</li></ol><p>Real software can combine several functions. A link light alone cannot tell you whether a timetable is available.</p></article>\n<article id=\"network-lab\" style=\"margin-block:1.4rem\">\n<small>PRACTICAL · 3 MINUTES</small>\n<h2>Why won’t the school timetable open?</h2>\n<p>You’re helping in a computer lab. Read each clue, decide what you would check first, then open the answer.</p>\n<details><summary style=\"cursor:pointer;padding:.6rem 0\"><strong>1. A desktop says “Network cable unplugged”.</strong></summary><p>Start at layer 1, the physical connection. Check both ends of the Ethernet cable and try a known working cable. A broken connection can prevent every higher layer from working.</p></details>\n<details><summary style=\"cursor:pointer;padding:.6rem 0\"><strong>2. The school site opens by name, but one timetable link returns HTTP 404.</strong></summary><p>Start at layer 7. A web server replied, so check the link and whether the file moved. Replacing the cable is unlikely to fix a missing page.</p></details>\n<details><summary style=\"cursor:pointer;padding:.6rem 0\"><strong>3. Local printers work, but the computer has no default gateway. Why can’t it reach the internet?</strong></summary><p>Look at layer 3. In a typical IPv4 lab, a computer sends traffic for other networks to its gateway. Compare the gateway shown by <code>ipconfig</code> with the school’s network settings. Ask the administrator before changing it.</p></details>\n<p><strong>Try it on paper.</strong> Draw your computer, router and school server. Mark where you would check the cable, the route and the requested page.</p>\n<a class=\"btn\" href=\"#quiz\">Take the practice quiz</a> <a href=\"/academy#courses\">Explore the full OSI course · UGX 5,000</a>\n</article>\n<h2 id=\"quiz\">Check your understanding</h2><form id=\"practice\"><p>Answers stay on this device. You can retry as often as you like.</p>\n<fieldset><legend>1. Which holds working data temporarily?</legend><label><input type=radio name=q0 required value=0> RAM</label><label><input type=radio name=q0 value=1> SSD</label><span hidden>RAM needs power to retain data.</span></fieldset><fieldset><legend>2. Which service looks up a website name?</legend><label><input type=radio name=q1 required value=0> Ethernet</label><label><input type=radio name=q1 value=1> DNS</label><span hidden>DNS can return the server IP address.</span></fieldset><fieldset><legend>3. Which layer handles IP routing?</legend><label><input type=radio name=q2 required value=0> Network</label><label><input type=radio name=q2 value=1> Physical</label><span hidden>Layer 3 chooses a route.</span></fieldset><fieldset><legend>4. Which goal is affected when marks are changed without permission?</legend><label><input type=radio name=q3 required value=0> Availability</label><label><input type=radio name=q3 value=1> Integrity</label><span hidden>Integrity protects the accuracy of data.</span></fieldset><fieldset><legend>5. One link returns HTTP 404. What should you check first?</legend><label><input type=radio name=q4 required value=0> Page address</label><label><input type=radio name=q4 value=1> Keyboard cable</label><span hidden>An HTTP response arrived, so check the resource path.</span></fieldset>\n<button>Mark my answers</button><output aria-live=\"polite\"></output></form>\n",videos:/^microsoft (office )?365$/i.test(c)?[
 [
  "OneDrive",
  "prA75mu3arc",
  "Set up a shared workspace",
  "Create a Workshop folder with Drafts and Final subfolders. Upload a test file, rename it and open it from the web. Inspect Manage access before sharing.",
  "Only the intended reviewer should have view access. Remove the link after testing."
 ],
 [
  "Word",
  "5Im87VPQZ_0",
  "Write a workshop invitation",
  "Create a one-page invitation for a computer skills workshop in Nansana. Use a title style, a heading and a table for date, time and venue. Add a footer and export a PDF.",
  "Open the PDF and check that the table fits on one page and the date is unambiguous."
 ],
 [
  "Excel",
  "LgXzzu68j7M",
  "Build a budget in UGX",
  "Enter Item, Category, Quantity, Unit cost and Total in A1:E1. Enter 20 notebooks at 2,000 each and 20 pens at 500 each under Supplies, then one room at 80,000 under Venue. In E2 type =C2*D2 and fill down. Use =SUM(E2:E4) below the totals.",
  "Expect 130,000. Change the pen quantity to 30 and check for 135,000. Restore 20 before continuing."
 ],
 [
  "Excel",
  "DZEPA9UhLBw",
  "Look up supplier prices",
  "Copy item names and unit costs to G2:H4. Replace D2 with =XLOOKUP(A2,$G$2:$G$4,$H$2:$H$4,\"Check item\") and fill down. For older Excel use =VLOOKUP(A2,$G$2:$H$4,2,FALSE).",
  "The room costs 80,000. Try a misspelling and check that you can detect the missing match before restoring it."
 ],
 [
  "Excel",
  "m0wI61ahfLc",
  "Summarise costs by category",
  "Select A1:E4 without the grand total. Insert a PivotTable on a new sheet. Drag Category into Rows and Total into Values. Choose Sum. Create a column chart.",
  "Supplies should be 50,000 and Venue 80,000. Refresh the pivot after editing source data."
 ],
 [
  "Word",
  "_Efb_oMgxEs",
  "Personalise invitations",
  "Make a separate spreadsheet with FirstName and Group headers and three fictional participants. In desktop Word use Mailings, Start Mail Merge, Letters. Select the spreadsheet, insert both fields and preview each record.",
  "Merge to a new document. Check for three distinct greetings and no blank fields. Do not send the practice letters."
 ],
 [
  "PowerPoint",
  "l5Ij7nUy9UQ",
  "Present a funding request",
  "Build three slides covering the workshop goal, the budget chart and a decision request. Use one theme and add speaker notes. Rehearse in slideshow mode.",
  "The chart must match the Excel totals. Ask a viewer to identify the amount needed without your help."
 ],
 [
  "Outlook",
  "4e_ghbyXcJ0",
  "Coordinate by email and calendar",
  "Draft a message with the date and action in the subject. Attach the PDF and add a view-only link to the slides. Create a calendar appointment with a reminder in East Africa Time.",
  "Check recipients, attachment and link permissions. Keep the practice message in Drafts."
 ],
 [
  "Teams",
  "OxfukizkyCA",
  "Run a remote briefing",
  "Prepare a meeting agenda, check your microphone and practise sharing only the presentation window in a private test meeting. Stop sharing before opening email.",
  "Confirm that private windows stay hidden. Record one action, an owner and a deadline."
 ],
 [
  "OneNote",
  "gO5Hk3hNrkU",
  "Keep meeting records",
  "Create a Workshop notebook with Planning and Follow-up sections. Add a dated meeting page and mark actions with To Do tags. Link the budget file.",
  "Find the page again by searching for the venue. Check that each action has a deadline."
 ],
 [
  "Forms",
  "ouFKWHQMxtQ",
  "Collect feedback and report results",
  "Create a feedback form with a rating, a multiple-choice topic and an optional comment. Preview on mobile and submit three fictional responses. Open the results in Excel.",
  "Compare the response count with the spreadsheet. Remove test entries before using a form with real participants."
 ]
]:[]})
}
if(a==='read'){check(course?.live&&grant,'No active access.');return reply({notes:course.notes,id})}
check(a==='pay'&&env.ACADEMY_OPEN==='yes','Payment submission is closed.')
check(!grant,'You already have active access.')
check((course?.live&&course.price===b.amount)||(Object.hasOwn(passes,c)&&passes[c]===b.amount&&await one('SELECT id FROM mtfa_courses WHERE live=1 LIMIT 1 OFFSET 1')),'Check the selected price.')
check(b.network===undefined||b.network==='MTN','Only MTN MoMo payments are accepted.')
const phone=String(b.phone||'').replace(/[ -]/g,'').replace(/^\+256/,'256')
check(/^[A-Z0-9][A-Z0-9.-]{4,46}[A-Z0-9]$/.test(tx)&&/^(0|256)7[0-9]{8}$/.test(phone),'Check transaction ID and Uganda phone number.')
check(await run("INSERT OR IGNORE INTO mtfa_pay(tx,student,course,amount,phone,submitted) SELECT ?,?,?,?,?,? WHERE NOT EXISTS(SELECT 1 FROM mtfa_pay WHERE student=? AND course=? AND state='Pending')",tx,id,c,b.amount,phone,now,id,c),'Duplicate ID or pending request. Contact Moses before paying again.')
return reply({ok:true})
}catch(e){return reply({error:e.cause==='validation'?e.message:step==='request'?'Service unavailable. Check your history before retrying.':'Unable to complete '+step+'. Please contact Moses.'},e.cause==='validation'?400:503)}
}
