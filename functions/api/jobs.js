const enc=new TextEncoder(),hex=a=>Array.from(new Uint8Array(a),v=>v.toString(16).padStart(2,'0')).join(''),random=()=>hex(crypto.getRandomValues(new Uint8Array(32))),hash=s=>crypto.subtle.digest('SHA-256',enc.encode(s)).then(hex)
async function derive(p,s){
let k=await crypto.subtle.importKey('raw',enc.encode(p),'PBKDF2',false,['deriveBits'])
return hex(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:enc.encode(s),iterations:100000},k,256))}
export async function onRequest({request:r,env}){
 const db=env.ACADEMY,headers={'Cache-Control':'private,no-store'},send=(data,status=200)=>Response.json(data,{headers,status})
 const q=(s,...v)=>v.length?db.prepare(s).bind(...v):db.prepare(s),one=(...v)=>q(...v).first(),all=async(...v)=>(await q(...v).all()).results,run=async(...v)=>(await q(...v).run()).meta.changes
 const check=(ok,msg='Check your details.')=>{if(!ok)throw new Error(msg,{cause:'user'})}
 const clean=(s,n)=>{check(typeof s==='string'&&s.trim()&&s.length<=n);return s.trim()}
 try{
 if(!['GET','POST'].includes(r.method)||r.method==='POST'&&(r.headers.get('origin')!==new URL(r.url).origin||r.headers.get('content-type')!=='application/json'||Number(r.headers.get('content-length'))>12000))return send({},403)
 if(!await one("SELECT 1 FROM sqlite_master WHERE type='table' AND name='work_ready1'"))await db.batch([
 'CREATE TABLE IF NOT EXISTS work_people(uid TEXT PRIMARY KEY,salt,pw,sid,expiry INTEGER,kind,name,area,bio,contact,status DEFAULT "Pending",revision)',
 'CREATE TABLE IF NOT EXISTS work_track(uid,ref,role,company,area,stage,updated INTEGER,PRIMARY KEY(uid,ref))',
 'CREATE TABLE IF NOT EXISTS work_limit(k TEXT PRIMARY KEY,n INTEGER,expires INTEGER)',
 'CREATE TABLE IF NOT EXISTS ug_links(ref TEXT PRIMARY KEY,uid TEXT,entry TEXT)',
 'CREATE TABLE IF NOT EXISTS work_ready1(v)'
 ].map(s=>q(s.replace('"Pending"',"'Pending'"))))
 const now=Math.floor(Date.now()/1000),tok=async name=>hash(r.headers.get('cookie')?.match(new RegExp('(?:^|; *)__Host-'+name+'=([a-f0-9]{64})(?:;|$)'))?.[1]||'')
 const cookie=t=>headers['Set-Cookie']='__Host-work='+t+'; Path=/; Secure; HttpOnly; SameSite=Strict; Max-Age='+(t?28800:0)
 const user=await one('SELECT uid,kind,name,area,bio,contact,status FROM work_people WHERE sid=? AND expiry>?',await tok('work'),now)
 const uid=user?.uid
 if(r.method==='GET')return send({directory:await all("SELECT name,area,bio FROM work_people WHERE kind='Employer' AND status='Verified' ORDER BY name"),user,tracks:uid?await all('SELECT ref,role,company,area,stage FROM work_track WHERE uid=? ORDER BY updated DESC',uid):[],posts:user?.kind==='Employer'&&await one("SELECT 1 FROM sqlite_master WHERE name='ug_jobs'")?await all('SELECT j.role,j.ref,j.status,j.closes FROM ug_jobs j JOIN ug_links l ON l.ref=j.ref WHERE l.uid=?',uid):[]})
 const b=await r.json(),a=b.action
 if(a==='register'||a==='login'){
 const k=await hash((r.headers.get('cf-connecting-ip')||'local')+Math.floor(now/600))
 await run('DELETE FROM work_limit WHERE expires<?',now)
 check((await one('INSERT INTO work_limit VALUES(?,1,?) ON CONFLICT(k) DO UPDATE SET n=n+1 RETURNING n',k,now+600)).n<=15,'Try again in ten minutes.')
 const id=clean(b.uid,30).toLowerCase()
 check(/^[a-z0-9_]{5,30}$/.test(id)&&typeof b.password==='string'&&b.password.length>=12&&b.password.length<=128,'Use a 5–30 character ID and a password of at least 12 characters.')
 const t=random(),sid=await hash(t)
 if(a==='register'){
 check(['Employer','Applicant'].includes(b.kind))
 const salt=random()
 check(await run('INSERT OR IGNORE INTO work_people(uid,salt,pw,sid,expiry,kind) VALUES(?,?,?,?,?,?)',id,salt,await derive(b.password,salt),sid,now+28800,b.kind),'Choose a different ID.')
 }else{
 const u=await one('SELECT salt,pw FROM work_people WHERE uid=?',id)
 check(await derive(b.password,u?.salt||random())===u?.pw,'Check your Jobs ID and password.')
 await run('UPDATE work_people SET sid=?,expiry=? WHERE uid=?',sid,now+28800,id)
 }
 cookie(t);return send({ok:true})
 }
 if(['review','decision'].includes(a)){
 check(await one("SELECT 1 FROM mtfa_users WHERE id='@office' AND session=? AND until_at>? AND blocked=0",await tok('academy'),now),'Sign in to the office first.')
 if(a==='decision'){
 check(['Verified','Rejected'].includes(b.status)&&b.confirm===true)
 check(await run("UPDATE work_people SET status=? WHERE kind='Employer' AND uid=? AND revision=?",b.status,b.uid,b.revision),'Profile changed. Refresh before reviewing.')
 }
 return send({profiles:await all("SELECT uid,name,area,bio,contact,revision,status FROM work_people WHERE kind='Employer' AND name IS NOT NULL ORDER BY (status='Pending') DESC,name")})
 }
 check(uid,'Sign in to Jobs first.')
 if(a==='logout'){await run('UPDATE work_people SET sid=NULL WHERE uid=?',uid);cookie('')}
 else if(a==='profile'){
 const employer=user.kind==='Employer'
 if(employer)check(b.publish==='yes','Confirm publication after review.')
 await run("UPDATE work_people SET name=?,area=?,bio=?,contact=?,revision=?,status='Pending' WHERE uid=?",clean(b.name,90),clean(b.area,90),clean(b.bio,480),employer?clean(b.contact,140):'',random(),uid)
 }else if(a==='close'&&user.kind==='Employer'){
 check(await run("UPDATE ug_jobs SET status='Closed' WHERE ref=? AND status IN ('Pending','Open') AND EXISTS(SELECT 1 FROM ug_links WHERE uid=? AND ref=ug_jobs.ref)",b.ref,uid))
 }else if(a==='track'&&user.kind==='Applicant'){
 const ref=clean(b.ref,100)
 if(b.stage==='Remove')await run('DELETE FROM work_track WHERE uid=? AND ref=?',uid,ref)
 else{
 check(['Saved','Applied','Interview','Hired','Unsuccessful'].includes(b.stage))
 check(await one('SELECT 1 FROM work_track WHERE uid=? AND ref=?',uid,ref)||(await one('SELECT count(*) AS n FROM work_track WHERE uid=?',uid)).n<250,'Remove an older item first.')
 await run('INSERT INTO work_track VALUES(?,?,?,?,?,?,?) ON CONFLICT(uid,ref) DO UPDATE SET stage=excluded.stage,updated=excluded.updated',uid,ref,clean(b.role,250),clean(b.company,110),clean(b.area,250),b.stage,now)
 }
 }else check(false)
 return send({ok:true})
 }catch(e){return send({error:e.cause==='user'?e.message:'Jobs service unavailable. Please retry.'},400)}
}
