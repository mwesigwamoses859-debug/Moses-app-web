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
const a=browser(),m=browser(),b=browser()
const cat=await a()
assert.equal(cat.courses.length,29)
assert.equal(cat.courses.filter(c=>c.passOnly).length,7)
for(const c of cat.courses){assert.equal(c.livePrice,200000);assert.equal(c.outline.length,4)}
const course='Cloud Computing',ref='MTF-0123456789',secret='a'.repeat(48)
const payload={contact:'demo@example.test',brief:'Practice repair',ref,secret}
await a('enquire',payload);await a('enquire',payload)
await a('register',{id:'demo_a',password})
await b('register',{id:'demo_b',password})
await m('office',{password})
await a('claim',{secret})
await b('claim',{secret},false)
await b('deskUpdate',{ref},false)
await m('deskUpdate',{ref,status:'Ready',message:'OK',quote:'xyz',invoice:'demo',receipt:''})
assert.equal((await a('dashboard')).desk[0].invoice,'demo')
assert.equal((await b('dashboard')).desk.length,0)
await a('refer',{code:(await b('dashboard')).hub.invite.code})
await a('room',{course},false)
const pay={course:'Live online · '+course,amount:200000,phone:'0700000000',tx:'SIMULATED123'}
const mails=[]
globalThis.fetch=async(url,req)=>{mails.push(JSON.parse(req.body));return new Response('ok')}
env.RESEND_API_KEY='test'
await a('pay',{...pay,amount:1},false)
await a('pay',pay)
await b('pay',pay,false)
assert.equal(mails.length,1)
assert.equal((await m('dashboard')).hub.duplicates.length,1)
await a('room',{course},false)
await b('approve',{tx:pay.tx},false)
await m('approve',{tx:pay.tx})
await m('approve',{tx:pay.tx},false)
await m('reward',{student:'demo_a',reward:'Workshop'})
assert.equal((await b('dashboard')).hub.rewards[0].reward,'Workshop')
await m('schedule',{course,starts:Math.floor(Date.now()/1000)+3600,meet:'https://meet.google.com/abc-defg-hij'})
assert.equal((await b('dashboard')).hub.sessions.length,0)
assert.equal((await a('dashboard')).hub.sessions.length,1)
await a('chapter',{course,chapter:0,done:true})
await a('submitWork',{course,chapter:0,work:'A practice answer'})
const task=(await m('dashboard')).hub.work[0]
await m('feedback',{...task,feedback:'Pass'})
await a('discuss',{course,body:'When should I back up?'})
await m('moderate',{post:(await m('dashboard')).hub.posts[0].post,publish:true})
const room=await a('room',{course})
assert.equal(room.posts[0].visible,1)
assert.equal(room.work[0].feedback,'Pass')
assert.match((await a('tutor',{course,chapter:0,question:'Explain this'})).answer,/Lesson review/)
await a('profile',{name:'Practice Learner',goal:'Study'})
const exam=await a('exam',{course})
assert.equal(exam.questions.length,5)
const answers=JSON.parse(db.prepare("select paper from academy_tests").get().paper).map(x=>x[4])
await a('grade',{course,attempt:exam.attempt,answers})
assert.equal((await a('certificate',{course})).score,5)
assert.equal((await m('dashboard')).reports[0].total,200000)
await b('pay',{...pay,tx:'TEST-2222',course:'Weekly pass',amount:20000})
await m('reject',{tx:'TEST-2222'})
await b('room',{course},false)
console.log('Hub integration checks passed')
import vm from 'node:vm'
for(const client of [a,m,b]){
 const portal={addEventListener(){},querySelector(){return null}}
 const ctx=vm.createContext({document:{querySelector:()=>portal},setInterval(){},clearInterval(){},location:{search:''},URLSearchParams,localStorage:{getItem(){return ''}},fetch:async(url,opts)=>({ok:true,json:()=>client(JSON.parse(opts.body).action)})})
 vm.runInContext(readFileSync('academy-portal.js','utf8'),ctx)
 await vm.runInContext('dashboard()',ctx)
 assert.match(portal.innerHTML,/My service requests|Service requests &amp; bookings/)
 if(client===a)assert.match(portal.innerHTML,/Tutor, work/)
 if(client===m)assert.match(portal.innerHTML,/Mark and feedback/)
 if(client===b)assert.doesNotMatch(portal.innerHTML,/A practice answer|demo@example/)
}
const cards={}
vm.runInNewContext(readFileSync('academy-ui.js','utf8'),{document:{querySelector:key=>cards[key]??={value:'',innerHTML:''}},window:{addEventListener(){}},navigator:{},fetch:async()=>({json:()=>cat})})
await new Promise(resolve=>setImmediate(resolve))
assert.equal(cards['#classes'].innerHTML.match(/class="tile"/g).length,29)
assert.equal(cards['#classes'].innerHTML.match(/Compare passes/g).length,7)
console.log('Office, learner and catalogue rendering passed')
