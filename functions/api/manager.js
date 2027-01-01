import {entry,check,clean,fees,key} from '../../assets/books.mjs'
const send=(data,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff'}})
export async function onRequest({request,env}){
 try{
  const db=env.ACADEMY
  // Fail closed until the compatible release and isolated persistence test are reviewed.
  const openingStockWrites=env.BM_OPENING_STOCK_WRITES==='enabled'
  if(request.method!=='POST'||request.headers.get('origin')!==new URL(request.url).origin||request.headers.get('content-type')!=='application/json')return send({error:'invalid'},403)
  const token=request.headers.get('cookie')?.match(/(?:^|; *)__Host-academy=([0-9a-f]{64})(?:;|$)/)?.[1]
  if(!token)return send({error:'signin'},401)
  const raw=await request.text();check(raw.length<4096)
  const b=JSON.parse(raw),now=Math.floor(Date.now()/1000)
  const sid=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(token))),n=>n.toString(16).padStart(2,'0')).join('')
  const q=(sql,...args)=>args.length?db.prepare(sql).bind(...args):db.prepare(sql)
  const user=await q('SELECT id FROM mtfa_users WHERE session=? AND until_at>? AND blocked=0',sid,now).first()
  if(!user)return send({error:'signin'},401)
  const uid=user.id
  await q("CREATE TABLE IF NOT EXISTS bm_accounts(uid TEXT PRIMARY KEY, name TEXT, branches TEXT, plan TEXT, expires INTEGER, requested TEXT, version INTEGER DEFAULT 0)").run()
  await q("CREATE TABLE IF NOT EXISTS bm_ledger(uid TEXT, seq INTEGER, data TEXT, PRIMARY KEY(uid,seq))").run()
  if(uid==='@office'){
   if(b.action==='approve'||b.action==='decline'){
    check(Object.hasOwn(fees,b.plan)&&typeof b.uid==='string'&&Number.isInteger(b.version))
    const approve=b.action==='approve'
    const result=await q("UPDATE bm_accounts SET plan=CASE WHEN ? THEN requested ELSE plan END, expires=CASE WHEN ? THEN max(?,expires)+2592000 ELSE expires END, requested=NULL,version=version+1 WHERE uid=? AND requested=? AND version=?",+approve,+approve,now,b.uid,b.plan,b.version).run()
    check(result.meta.changes,'stale')
   }else check(b.action==='load')
   return send({office:true,queue:(await q('SELECT uid,name,requested,version FROM bm_accounts WHERE requested IS NOT NULL ORDER BY rowid').all()).results})
  }
  if(b.action!=='load')check(b.uid===uid,'stale')
  if(b.action==='start'){
   const name=clean(b.name),branch=clean(b.branch)
   await q("INSERT OR IGNORE INTO bm_accounts(uid,name,branches,plan,expires) VALUES(?,?,?,'trial',?)",uid,name,JSON.stringify([branch]),now+14*86400).run()
  }
  const get=()=>q('SELECT * FROM bm_accounts WHERE uid=?',uid).first()
  let a=await get()
  if(!a)return send({uid,setup:true})
  const branches=JSON.parse(a.branches)
  const load=async()=> (await q('SELECT data FROM bm_ledger WHERE uid=? ORDER BY seq',uid).all()).results.map(x=>JSON.parse(x.data))
  if(!['load','start'].includes(b.action)){
   check(b.version===a.version,'stale')
   let change
   if(b.action==='plan'){
    check(Object.hasOwn(fees,b.plan))
    check(branches.length===1||b.plan==='multi','branches')
    check(a.plan==='trial'||a.expires<=now||a.plan===b.plan||fees[b.plan]>fees[a.plan],'branches')
    change=q('UPDATE bm_accounts SET requested=?,version=version+1 WHERE uid=? AND version=?',b.plan,uid,a.version)
   }else{
    check(a.expires>now,'expired')
    if(b.action==='branch'){
     const branch=clean(b.branch)
     check(['multi','trial'].includes(a.plan)&&branches.length<30,'branches')
     check(!branches.some(x=>key(x)===key(branch)),'duplicate')
     branches.push(branch)
     change=q('UPDATE bm_accounts SET branches=?,version=version+1 WHERE uid=? AND version=?',JSON.stringify(branches),uid,a.version)
    }else{
     check(b.action==='entry')
     check(b.type!=='opening'||openingStockWrites,'openingDisabled')
     const rows=await load()
     const row=entry(rows,b,branches,a.plan,a.version+1)
     // Both writes share one D1 transaction. A stale client cannot append or overwrite.
     const result=await db.batch([
      q('INSERT INTO bm_ledger(uid,seq,data) SELECT uid,version+1,? FROM bm_accounts WHERE uid=? AND version=?',JSON.stringify(row),uid,a.version),
      q('UPDATE bm_accounts SET version=version+1 WHERE uid=? AND version=?',uid,a.version)])
     check(result[0].meta.changes,'stale')
    }
   }
   if(change)check((await change.run()).meta.changes,'stale')
   a=await get()
  }
  return send({...a,branches:JSON.parse(a.branches),expired:a.expires<=now,openingStockWrites,rows:await load()})
 }catch(e){
  if(['low','over','reference','duplicate','stale','invalid','expired','branches','opening','openingDisabled'].includes(e.message))return send({error:e.message},400)
  return send({error:'unavailable'},503)
 }
}
