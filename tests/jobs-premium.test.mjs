import {DatabaseSync} from 'node:sqlite'
import {strict as assert} from 'node:assert'
import {onRequest} from '../functions/api/academy.js'
import {readFileSync} from 'node:fs'
const db=new DatabaseSync(':memory:')
db.exec(`
CREATE TABLE mtfa_users(id TEXT PRIMARY KEY,salt,pw,session,until_at,blocked INTEGER DEFAULT 0);
CREATE TABLE mtfa_login(k PRIMARY KEY,n);
CREATE TABLE mtfa_courses(id TEXT PRIMARY KEY,price,notes,live);
CREATE TABLE mtfa_pay(tx TEXT PRIMARY KEY,student,course,amount,phone,submitted,state DEFAULT 'Pending',expiry,approved);
CREATE TABLE mtfa_awards(student,course,serial,completed,score,PRIMARY KEY(student,course));
CREATE TABLE mtfa_exams(course,questions);
`)
const src=readFileSync('functions/api/academy.js','utf8')
for(const [name,price] of JSON.parse(src.split('const catalog=')[1].split('const oldPrices')[0]).slice(0,10))db.prepare('INSERT INTO mtfa_courses VALUES(?,?,?,1)').run(name,price,'existing notes')
const prepare=(s,v=[])=>({bind:(...x)=>prepare(s,x),first:()=>db.prepare(s).get(...v),all:()=>({results:db.prepare(s).all(...v)}),run:()=>({meta:db.prepare(s).run(...v)})})
const password='only a test fixture for local data 12345'
const env={ACADEMY:{prepare,batch:q=>q.map(x=>x.run())},ACADEMY_OPEN:'yes',ACADEMY_ADMIN_KEY:password}
const origin='https://example.test'
const browser=()=>{
 let cookie=''
 return async (action,b={},ok=true)=>{
 const request=new Request(origin+'/api/academy',action?{method:'POST',headers:{origin,cookie,'content-type':'application/json'},body:JSON.stringify({action,...b})}:{})
 const res=await onRequest({request,env})
 if(res.headers.has('set-cookie'))cookie=res.headers.get('set-cookie').split(';')[0]
 const d=await res.json()
 assert.equal(res.status,ok?200:400,action+': '+d.error)
 return d
 }
}

const guest=browser(),owner=browser(),applicant=browser()
await guest()
await owner('office',{password})
await applicant('register',{id:'fixture_user',password})
const publicJobs=async()=>{const res=await onRequest({env,request:new Request(origin+'/api/academy?jobs=1')});assert.equal(res.status,200);return res.json()}
const close=new Date(Date.now()+3*86400000).toISOString().slice(0,10)
const vacancy={company:'Example Shop',role:'Shop assistant',area:'Nansana',pay:'Example only',kind:'Casual',category:'Shops & retail',details:'Work at the counter and update stock records.',apply:'apply@example.test',contact:'manager@example.test',closes:close,confirm:'yes'}
const first=await guest('vacancy',vacancy)
const other=await guest('vacancy',{...vacancy,role:'Stock assistant'})
const boost={ref:first.ref,verified:'yes',amount:'20000',receipt:'SIM-JOB-0001'}
await owner('featureJob',boost,false)
await owner('moderateJob',{ref:first.ref,decision:'Open',checked:'yes'})
await owner('moderateJob',{ref:other.ref,decision:'Open',checked:'yes'})
assert.equal((await publicJobs()).jobs.length,2)
assert((await publicJobs()).jobs.every(x=>!x.featured))
await applicant('featureJob',boost,false)
await owner('featureJob',{...boost,verified:'no'},false)
await owner('featureJob',{...boost,amount:'1'},false)
db.prepare("INSERT INTO mtfa_pay(tx,student,course,amount,phone,submitted,state) VALUES(?,?,?,?,?,?,?)").run('SIM-ACADEMY','fixture_user','Example',20000,'0700000000',0,'Approved')
await owner('featureJob',{...boost,receipt:'SIM-ACADEMY'},false)
await owner('featureJob',boost)
const featured=(await publicJobs()).jobs[0]
assert.equal(featured.ref,first.ref)
assert.equal(featured.featured,1)
assert(!('tx' in featured))
assert(!('contact' in featured))
assert(!('featuredPayments' in (await applicant('dashboard')).campus))
assert.equal((await owner('dashboard')).campus.featuredPayments[0].tx,boost.receipt)
const bought=db.prepare('SELECT * FROM ug_featured WHERE tx=?').get(boost.receipt)
assert(bought.expires<=Date.parse(close+'T23:59:59+03:00')/1000)
assert(bought.expires<=bought.started+14*86400)
await owner('featureJob',{...boost,receipt:'SIM-JOB-0002'},false)
await owner('endJobFeature',{ref:first.ref})
assert((await publicJobs()).jobs.every(x=>!x.featured))
await owner('featureJob',boost,false)
await owner('featureJob',{...boost,receipt:'SIM-JOB-0002'})
db.prepare('UPDATE ug_featured SET expires=? WHERE tx=?').run(Math.floor(Date.now()/1000)-1,'SIM-JOB-0002')
assert((await publicJobs()).jobs.every(x=>!x.featured))
await owner('featureJob',{...boost,receipt:'SIM-JOB-0003'})
await owner('moderateJob',{ref:first.ref,decision:'Closed'})
assert.equal((await publicJobs()).jobs.length,1)
assert.equal(db.prepare('SELECT revoked FROM ug_featured WHERE tx=?').get('SIM-JOB-0003').revoked,1)
await owner('featureJob',{...boost,receipt:'SIM-JOB-0004'},false)
await owner('moderateJob',{ref:first.ref,decision:'Open',checked:'yes'})
assert((await publicJobs()).jobs.every(x=>!x.featured))
await owner('featureJob',{...boost,ref:other.ref},false)
console.log('Jobs premium: free submissions, role access, verified amount, reused references, expiration, closure, public data isolation passed.')
