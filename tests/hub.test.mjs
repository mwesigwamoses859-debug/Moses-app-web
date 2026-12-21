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
globalThis.fetch=async(url,req)=>{mails.push(JSON.parse(req.body));return Response.json({id:'test-only'})}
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
cards['#courses']={scrollIntoView(){}}
let results=cards['#classes'].innerHTML
assert.equal(results.match(/class="tile"/g).length,8)
for(let i=1;i<4;i++){cards['#nextCourse'].onclick();results+=cards['#classes'].innerHTML}
assert.equal(results.match(/class="tile"/g).length,29)
assert(cards['#nextCourse'].disabled)
cards['#find'].value='OSI Model';cards['#find'].oninput()
assert.match(cards['#classes'].innerHTML,/Complete OSI Model/)
assert.equal(results.match(/Compare passes/g).length,7)
console.log('Office, learner and catalogue rendering passed')
await a('team',{manager:'demo_a',course,seats:2,title:'Demo'},false)
await m('team',{manager:'demo_a',course,seats:2,title:'Demo'})
const team=(await a('dashboard')).campus.teams[0].code
await b('bulk',{team,labels:'XYZ'},false)
const {issued}=await a('bulk',{team,labels:'001\n002\n003'})
assert.equal(issued.length,2)
const token=issued[0].code
assert.equal((await b('previewSeat',{token})).title,'Demo')
await b('takeSeat',{token,team},false)
await b('takeSeat',{token,team,consent:'yes'})
await b('takeSeat',{token,team,consent:'yes'},false)
await b('room',{course},false)
const teamPay={...pay,course:team,amount:400000,tx:'TEAM-DEMO'}
await b('pay',teamPay,false)
await a('pay',{...teamPay,amount:200000},false)
await a('pay',teamPay)
await m('approve',{tx:teamPay.tx})
assert.equal((await b('dashboard')).campus.classes.length,1)
await b('room',{course})
assert.equal((await b('read',{course})).guides.length,4)
await b('chapter',{course,chapter:1,done:true})
assert.equal((await a('dashboard')).campus.roster.find(x=>x.student==='demo_b').done,1)
await b('preferences',{language:'lg'})
await b('portrait',{picture:'data:text/html,arbitrary'},false)
await b('emailStart',{email:'student@example.test'})
const code=mails.at(-1).text.match(/\d{6}/)[0]
await b('emailConfirm',{code:'000000'},false)
await b('emailConfirm',{code})
await b('profile',{name:'Test learner',goal:'Practice'})
const t=await b('exam',{course})
const ans=JSON.parse(db.prepare("SELECT paper FROM academy_tests WHERE student='demo_b'").get().paper).map(x=>x[4])
await b('grade',{course,attempt:t.attempt,answers:ans})
assert.match(mails.at(-1).subject,/Exam result/)
assert.equal((await a('dashboard')).campus.roster.filter(x=>x.serial).length,1)
await b('snapshot',{},false)
await m('snapshot')
const created=(await m('dashboard')).campus.archives[0].created
db.exec('DELETE FROM academy_progress')
await m('recover',{created,confirm:'RESTORE MISSING'})
assert.equal((await b('dashboard')).progress.length,1)
await b('exportRecords',{},false)
assert.equal((await m('exportRecords')).data.mtfa_pay.length,3)
await b('leaveTeam',{team})
await b('room',{course},false)
assert.equal((await a('dashboard')).campus.roster.filter(x=>x.student).length,0)
await a('review',{comment:'Example feedback',consent:'yes'})
await m('publishReview',{student:'demo_a',approve:'yes'})
await m('signer',{signer:'Example Manager'})
await m('recording',{course,chapter:0,video:'abcdefghijk'})
assert.equal((await a('chapter',{course,chapter:0})).clip,'abcdefghijk')
console.log('Institution isolation, expiry, education, email simulation and missing-record recovery passed')
async function publicJobs(){
 const response=await onRequest({env,request:new Request(origin+'/api/academy?jobs=1')})
 assert.equal(response.status,200)
 return response.json()
}
const guest=browser()
const vacancy={company:'Example Shop',role:'Shop assistant',area:'Nansana',pay:'Example only',kind:'Casual',category:'Shops & retail',details:'Work at the counter and update stock records.',apply:'apply@example.test',contact:'manager@example.test',closes:new Date(Date.now()+86400000).toISOString().slice(0,10),confirm:'yes'}
await guest('vacancy',{...vacancy,closes:'2001-03-01'},false)
const job=await guest('vacancy',vacancy)
assert.equal((await publicJobs()).jobs.length,0)
await a('moderateJob',{ref:job.ref,decision:'Open',checked:'yes'},false)
await m('moderateJob',{ref:job.ref,decision:'Open'},false)
await m('moderateJob',{ref:job.ref,decision:'Open',checked:'yes'})
const publicPost=(await publicJobs()).jobs[0]
assert.equal(publicPost.ref,job.ref)
assert(!('contact' in publicPost))
const outcome={result:'Hired',body:'Example of feedback',vacancy:job.ref}
const privateNote=await guest('outcome',outcome)
await m('moderateStory',{ref:privateNote.ref,decision:'Public'},false)
const publicNote=await guest('outcome',{...outcome,share:'yes'})
assert.equal((await publicJobs()).stories.length,0)
await m('moderateStory',{ref:publicNote.ref,decision:'Public'})
assert.equal((await publicJobs()).stories.length,1)
await m('moderateJob',{ref:job.ref,decision:'Closed'})
assert.equal((await publicJobs()).jobs.length,0)
console.log('Jobs moderation, consent and contact isolation passed')
import {onRequest as work} from '../functions/api/jobs.js'
function client(){
 let cookie=''
 return async(action,body={},status=200,endpoint=work)=>{
 const request=new Request(origin+'/api/jobs',{headers:{cookie,origin,'content-type':'application/json'},method:action?'POST':'GET',body:action?JSON.stringify({...body,action}):undefined})
 const res=await endpoint({request,env})
 if(res.headers.has('set-cookie'))cookie=res.headers.get('set-cookie').split(';')[0]
 const result=await res.json()
 assert.equal(res.status,status,action+' '+result.error)
 return result
 }
}
const boss=client(),candidate=client(),adminDesk=client(),other=client()
await boss('register',{uid:'example_shop',password,kind:'Employer'})
await candidate('register',{uid:'candidate',password,kind:'Applicant'})
await candidate('profile',{name:'Private',area:'Wakiso',bio:'testing'})
const companyProfile={name:'Shop',area:'Wakiso',bio:'Retail',contact:'private@example.test',publish:'yes'}
await boss('profile',companyProfile)
assert.equal((await other()).directory.length,0)
await boss('review',{},400)
await adminDesk('office',{password},200,onRequest)
const reviewRecord=(await adminDesk('review')).profiles[0]
const choice={...reviewRecord,status:'Verified',confirm:true}
await candidate('decision',choice,400)
await adminDesk('decision',choice)
assert.deepEqual((await other()).directory,[{name:'Shop',area:'Wakiso',bio:'Retail'}])
await boss('profile',companyProfile)
await adminDesk('decision',choice,400)
assert.equal((await other()).directory.length,0)
const posted=await boss('vacancy',{...vacancy,entry:'School leavers welcome'},200,onRequest)
assert.equal((await boss()).posts[0].ref,posted.ref)
await adminDesk('moderateJob',{ref:posted.ref,decision:'Open',checked:'yes'},200,onRequest)
assert.equal((await publicJobs()).jobs[0].entry,'School leavers welcome')
await candidate('track',{...posted,...vacancy,stage:'Interview'})
assert.equal((await other()).tracks.length,0)
assert.equal((await boss()).tracks.length,0)
await candidate('close',posted,400)
await boss('close',posted)
assert.equal((await publicJobs()).jobs.length,0)
await candidate('logout')
assert.equal((await candidate()).tracks.length,0)
await candidate('login',{uid:'candidate',password})
assert.equal((await candidate()).tracks[0].stage,'Interview')
console.log('Jobs account boundaries, employer review, listing closure and tracking passed')
