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
if(owner)return reply({owner,courses,students:await all('SELECT id,blocked FROM mtfa_users WHERE id<>?',admin),payments:await all('SELECT * FROM mtfa_pay ORDER BY submitted DESC'),reports:await all("SELECT date(approved,'unixepoch','+3 hours') day,sum(amount) total FROM mtfa_pay WHERE approved IS NOT NULL GROUP BY day ORDER BY day DESC")})
return reply({id,open:env.ACADEMY_OPEN==='yes',courses,payments:await all('SELECT tx,course,state,amount,expiry FROM mtfa_pay WHERE student=? ORDER BY submitted DESC',id)})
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
if(a==='read'){check(course&&grant,'No active access.');return reply({notes:course.notes,id})}
check(a==='pay'&&env.ACADEMY_OPEN==='yes','Payment submission is closed.')
check(!grant,'You already have active access.')
check((course?.live&&course.price===b.amount)||(Object.hasOwn(passes,c)&&passes[c]===b.amount&&await one('SELECT id FROM mtfa_courses WHERE live=1 LIMIT 1 OFFSET 1')),'Check the selected price.')
check(/^[A-Z0-9]{6,32}$/.test(tx)&&/^(0|256)7[0-9]{8}$/.test(b.phone),'Check transaction ID and Uganda phone number.')
check(await run("INSERT OR IGNORE INTO mtfa_pay(tx,student,course,amount,phone,submitted) SELECT ?,?,?,?,?,? WHERE NOT EXISTS(SELECT 1 FROM mtfa_pay WHERE student=? AND course=? AND state='Pending')",tx,id,c,b.amount,b.phone,now,id,c),'Duplicate ID or pending request. Contact Moses before paying again.')
return reply({ok:true})
}catch(e){return reply({error:e.cause==='validation'?e.message:step==='request'?'Service unavailable. Check your history before retrying.':'Unable to complete '+step+'. Please contact Moses.'},e.cause==='validation'?400:503)}
}
