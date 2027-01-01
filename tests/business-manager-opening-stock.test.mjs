import assert from 'node:assert/strict'
import {entry,state,totals,entryKind} from '../assets/books.mjs'

const branches=['Nansana','Kampala']
const append=(rows,b,plan='trial')=>{
 const r=entry(rows,{branch:branches[0],...b},branches,plan,rows.length+1)
 rows.push(r);return r
}
const opening={type:'opening',item:'Notebooks',qty:10,unitCost:10000}
const purchase={type:'stock',item:'Notebooks',qty:10,amount:100000,method:'Cash'}
const sale={type:'sale',item:'Notebooks',qty:1,tracked:true,amount:15000,paid:15000,method:'Cash'}
const balance=(rows,b=branches[0])=>state(rows.filter(r=>r.branch===b))
let rows=[]
const first=append(rows,{...opening,paid:100000,method:'MTN',ref:'DONTCOUNT',person:'No debt'})
assert.equal(first.type,'stock');assert.equal(first.opening,true);assert.equal(entryKind(first),'opening')
assert.deepEqual([first.qty,first.amount,first.paid,first.method,first.ref,first.person],[10,100000,0,'','',''])
assert.deepEqual(balance(rows).stock.get('notebooks'),{item:'Notebooks',qty:10,value:100000})
assert.equal(balance(rows).debts.size,0)
assert.equal(balance(rows).refs.size,0)
assert.deepEqual(totals(balance(rows).active),{sale:0,expense:0,stock:0,opening:100000,repay:0,cost:0,inflow:0,outflow:0,profit:0,net:0})
assert.throws(()=>append(rows,{...opening,item:'notebooks'}),/opening/)
append(rows,sale)
assert.deepEqual(balance(rows).stock.get('notebooks'),{item:'Notebooks',qty:9,value:90000})
const t=totals(balance(rows).active)
assert.deepEqual([t.sale,t.cost,t.profit,t.opening,t.stock,t.inflow,t.outflow,t.net],[15000,10000,5000,100000,0,15000,0,15000])
assert.throws(()=>append(rows,{type:'void',target:1}),/stale/)
append(rows,{...opening,branch:'Kampala'},'multi')
assert.equal(balance(rows,'Kampala').stock.get('notebooks').qty,10)
assert.equal(balance(rows,'Nansana').stock.get('notebooks').qty,9)
assert.throws(()=>append(rows,{...opening,item:'Pens',branch:'Kampala'},'small'),/branches/)
assert.throws(()=>append(rows,{...opening,item:'Pens',branch:'Unlisted'}),/invalid/)
append(rows,{type:'void',target:2})
assert.equal(balance(rows).stock.get('notebooks').qty,10)
assert.equal(totals(balance(rows).active).profit,0)
append(rows,{type:'void',target:1})
assert.equal(balance(rows).stock.size,0)
assert.equal(totals(balance(rows).active).opening,0)
assert.equal(balance(rows,'Kampala').stock.get('notebooks').qty,10)
append(rows,opening)
assert.equal(balance(rows).stock.get('notebooks').value,100000)
// Existing legacy records are not migrated/reclassified.
rows=[]
const before=append(rows,purchase)
const snapshot=JSON.stringify(before)
append(rows,sale)
assert.equal(JSON.stringify(rows[0]),snapshot)
assert.deepEqual([totals(rows).outflow,totals(rows).net,totals(rows).profit],[100000,-85000,5000])
assert.equal(balance(rows).stock.get('notebooks').value,90000)
assert.throws(()=>append(rows,opening),/opening/)
append(rows,{...purchase,qty:1,amount:20000})
const mixed=append(rows,sale)
assert.equal(mixed.cost,11000)
assert.equal(balance(rows).stock.get('notebooks').value,99000)
for(const invalid of [{qty:0},{qty:1000001},{unitCost:-1},{unitCost:1.5},{unitCost:1000000000},{unitCost:'10000'},{unitCost:undefined}]){
 assert.throws(()=>append([],{...opening,...invalid}),/invalid/)
}
assert.equal(append([],{...opening,unitCost:0}).amount,0)
console.log('Opening stock tests passed: valuation, cost/profit, cash flow, duplicate protection, branch isolation, reversals, old purchase records, weighted average and invalid inputs.')

// Both earlier explicit opening rows and the backward-compatible tagged-stock format are supported.
const tagged=entry([], {...opening,branch:'Nansana'},branches,'trial',1)
const explicit={...tagged,type:'opening'};delete explicit.opening
for(const row of [tagged,explicit]){
 const fixture=[row];append(fixture,sale)
 assert.deepEqual([balance(fixture).stock.get('notebooks').qty,balance(fixture).stock.get('notebooks').value,totals(fixture).profit,totals(fixture).outflow,totals(fixture).net],[9,90000,5000,0,15000])
 assert.equal(entryKind(row),'opening')
}
const mixedRecords=[tagged];append(mixedRecords,{...purchase,item:'Pens'});append(mixedRecords,sale)
assert.deepEqual([totals(mixedRecords).opening,totals(mixedRecords).stock,totals(mixedRecords).outflow,totals(mixedRecords).profit],[100000,100000,100000,5000])
// Emulate the released pre-feature reader's stock-value and cash rules.
const saleRow=entry([tagged],{...sale,branch:'Nansana'},branches,'trial',2)
assert.equal(tagged.type,'stock')
const oldQty=[tagged,saleRow].reduce((n,r)=>n+(r.type==='stock'?r.qty:-r.qty),0)
const oldValue=[tagged,saleRow].reduce((n,r)=>n+(r.type==='stock'?r.amount:-r.cost),0)
const oldOut=[tagged,saleRow].filter(r=>['stock','expense'].includes(r.type)).reduce((n,r)=>n+r.paid,0)
assert.deepEqual([oldQty,oldValue,oldOut],[9,90000,0])
console.log('Both opening formats and backward-compatible legacy read verified.')
