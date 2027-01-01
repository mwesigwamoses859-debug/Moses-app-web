import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
import {onRequest} from '../functions/api/manager.js'
import {state,totals,entryKind} from '../assets/books.mjs'

// Use an isolated in-memory SQLite adapter for the actual manager API SQL.
// No network, live D1 database or production account is accessed.
const sqlite=new DatabaseSync(':memory:')
sqlite.exec('CREATE TABLE mtfa_users(id TEXT, session TEXT, until_at INTEGER, blocked INTEGER)')
function prepared(sql,params=[]){
 return {bind:(...bound)=>prepared(sql,bound),first:async()=>sqlite.prepare(sql).get(...params)||null,all:async()=>({results:sqlite.prepare(sql).all(...params)}),run:async()=>({meta:{changes:Number(sqlite.prepare(sql).run(...params).changes)}})}
}
const db={prepare:sql=>prepared(sql),batch:async queries=>{
 sqlite.exec('BEGIN')
 try{const results=[];for(const q of queries)results.push(await q.run());sqlite.exec('COMMIT');return results}catch(e){sqlite.exec('ROLLBACK');throw e}
}}
const token='ab'.repeat(32)
const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(token))),n=>n.toString(16).padStart(2,'0')).join('')
const now=Math.floor(Date.now()/1000)
sqlite.prepare('INSERT INTO mtfa_users VALUES(?,?,?,0)').run('fixture',hash,now+3600)
const env={ACADEMY:db}
async function call(body,opts={}){
 const origin='https://fixture.invalid'
 const res=await onRequest({request:new Request(origin+'/api/manager',{method:'POST',headers:{origin,'content-type':'application/json',...(opts.noCookie?{}:{cookie:'__Host-academy='+token})},body:JSON.stringify(body)}),env})
 return {status:res.status,data:await res.json()}
}
const req=(version,body)=>({action:'entry',uid:'fixture',version,branch:'Nansana',...body})
const opening={type:'opening',item:'Notebooks',qty:10,unitCost:10000}
assert.equal((await call({action:'load'},{noCookie:true})).status,401)
let response=await call({action:'start',uid:'fixture',name:'Fictional shop',branch:'Nansana'})
assert.equal(response.status,200);assert.equal(response.data.openingStockWrites,false)
assert.equal(response.data.version,0)
for(const setting of [undefined,'false','true','Enabled',true]){
 env.BM_OPENING_STOCK_WRITES=setting
 const denied=await call(req(0,{...opening,openingStockWrites:true}))
 assert.deepEqual(denied,{status:400,data:{error:'openingDisabled'}})
 const read=(await call({action:'load'})).data
 assert.equal(read.version,0);assert.equal(read.rows.length,0);assert.equal(read.openingStockWrites,false)
}
// Enable against fixture only.
env.BM_OPENING_STOCK_WRITES='enabled'
response=await call(req(0,opening))
assert.equal(response.status,200);assert.equal(response.data.version,1)
assert.equal(response.data.openingStockWrites,true)
assert.equal(response.data.rows[0].paid,0);assert.equal(response.data.rows[0].type,'stock')
assert.equal(response.data.rows[0].opening,true)
assert.equal(entryKind(response.data.rows[0]),'opening')
const openingRow=JSON.stringify(response.data.rows[0])
assert.equal((await call(req(0,{...opening,item:'Other'}))).data.error,'stale')
assert.equal((await call(req(1,opening))).data.error,'opening')
// Flag off again: reads, purchases, sales and inversions still function.
delete env.BM_OPENING_STOCK_WRITES
response=await call({action:'load'})
assert.equal(response.data.openingStockWrites,false)
assert.equal(JSON.stringify(response.data.rows[0]),openingRow)
assert.equal((await call(req(1,{...opening,item:'Pens'}))).data.error,'openingDisabled')
response=await call(req(1,{type:'stock',item:'Pens',qty:1,amount:2000,method:'Cash',opening:true}))
assert.equal(response.status,200);assert.equal(response.data.rows[1].opening,undefined)
response=await call(req(2,{type:'sale',item:'Notebooks',qty:1,tracked:true,amount:15000,paid:15000,method:'Cash'}))
assert.equal(response.status,200)
assert.deepEqual(state(response.data.rows).stock.get('notebooks'),{item:'Notebooks',qty:9,value:90000})
assert.deepEqual([totals(response.data.rows).opening,totals(response.data.rows).stock,totals(response.data.rows).outflow,totals(response.data.rows).profit],[100000,2000,2000,5000])
response=await call(req(3,{type:'void',target:3}))
assert.equal(response.status,200)
assert.equal(state(response.data.rows).stock.get('notebooks').qty,10)
response=await call(req(4,{type:'void',target:2}))
assert.equal(response.status,200)
response=await call(req(5,{type:'void',target:1}))
assert.equal(response.status,200)
assert.equal(state(response.data.rows).stock.size,0)
assert.equal(JSON.stringify(response.data.rows[0]),openingRow)
assert.equal(totals(state(response.data.rows).active).opening,0)
assert.equal((await call(req(6,opening))).data.error,'openingDisabled')
assert.equal((await call({action:'load'})).data.rows.length,6)
sqlite.close()
console.log('Isolated authenticated manager API tests passed: fail-closed writes, no bypass, explicit fixture enable, persistent tagged record, compatible reads/sales/normal purchase/reversals after disabling, no row rewrites, stale and duplicate protection.')
