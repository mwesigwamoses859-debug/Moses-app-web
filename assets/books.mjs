// Whole UGX, weighted average inventory. Each sale retains its cost at the point of sale.
export const fees={small:10000,pro:20000,multi:50000}
export const today=()=>new Date(Date.now()+10800000).toISOString().slice(0,10)
export function check(ok,reason='invalid'){if(!ok)throw new Error(reason)}
export function clean(s){check(typeof s==='string'&&s.trim()&&s.length<=64&&!/[\x00-\x1f]/.test(s));return s.trim().replace(/\s+/g,' ')}
const num=(v,min=0)=>{check(Number.isSafeInteger(v)&&v>=min&&v<=9999999999);return v}
export const key=s=>s.toLowerCase()
// Keep durable opening rows readable by pre-feature clients as zero-paid stock.
export const entryKind=r=>r.type==='stock'&&r.opening===true?'opening':r.type
const stockIn=r=>r.type==='stock'||r.type==='opening'
export function state(rows){
 const stock=new Map(),debts=new Map(),refs=new Set(),removed=new Set(rows.filter(x=>x.type==='void').map(x=>x.target))
 const active=rows.filter(x=>!removed.has(x.id)&&x.type!=='void')
 for(const r of active){
  if(r.ref)refs.add(key(r.ref))
  if(r.qty){
   const k=key(r.item),p=stock.get(k)||{item:r.item,qty:0,value:0}
   p.qty+=stockIn(r)?r.qty:-r.qty
   p.value+=stockIn(r)?r.amount:-r.cost
   stock.set(k,p)
  }
  if(r.person){
   const k=key(r.person),p=debts.get(k)||{name:r.person,balance:0}
   p.balance+=(r.type==='sale'?r.amount:0)-r.paid
   debts.set(k,p)
  }
 }
 return {stock,debts,refs,active}
}
export function entry(all,b,branches,plan,id){
 const branch=clean(b.branch)
 check(branches.includes(branch))
 check(['multi','trial'].includes(plan)||branch===branches[0],'branches')
 const {stock,debts,active}=state(all.filter(x=>x.branch===branch))
 const type=b.type,day=today(),r={id,branch,type,day,amount:0,cost:0,paid:0,qty:0,ref:'',person:'',item:'',method:''}
 if(type==='void'){
  check(active.at(-1)?.id===b.target&&b.target,'stale')
  return {...r,target:b.target,item:active.at(-1).item}
 }
 // Opening inventory records cost already incurred before using the ledger.
 // Once a product has active stock or sale history, use normal purchases instead.
 if(type==='opening'){
  r.item=clean(b.item)
  check(!stock.has(key(r.item)),'opening')
  r.qty=num(b.qty,1);check(r.qty<=1000000)
  r.amount=num(r.qty*num(b.unitCost))
  return {...r,type:'stock',opening:true} // Backward-compatible inventory row; no new payment.
 }
 check(['stock','sale','expense','repay'].includes(type))
 r.amount=num(b.amount,type==='stock'?0:1)
 if(type!=='repay')r.item=clean(b.item)
 if(type==='stock'||(type==='sale'&&b.tracked)){
  r.qty=num(b.qty,1);check(r.qty<=1000000)
  const p=stock.get(key(r.item))
  if(type==='sale'){
   check(p&&p.qty>=r.qty,'low')
   r.cost=r.qty===p.qty?p.value:Math.round(p.value*(r.qty/p.qty))
  }
 }
 r.paid=type==='sale'?num(b.paid):r.amount
 check(r.paid<=r.amount,'over')
 if(type==='repay'||r.paid<r.amount||(type==='sale'&&b.person?.trim())){
  r.person=clean(b.person)
  if(type==='repay')check(r.paid<=(debts.get(key(r.person))?.balance||0),'over')
 }
 if(r.paid){
  check(['Cash','MTN','Airtel','Bank'].includes(b.method));r.method=b.method
  if(['MTN','Airtel'].includes(b.method)){
   r.ref=clean(b.ref).toUpperCase()
   check(/^[A-Z0-9_-]{3,40}$/.test(r.ref),'reference')
   check(!state(all).refs.has(key(r.ref)),'duplicate')
  }
 }
 return r
}
export function totals(rows){
 const t={sale:0,expense:0,stock:0,opening:0,repay:0,cost:0,inflow:0,outflow:0,profit:0,net:0}
 for(const r of rows){
  const kind=entryKind(r)
  t[kind]+=r.amount;t.cost+=r.cost
  if(['expense','stock'].includes(kind))t.outflow+=r.paid
  else if(kind!=='opening')t.inflow+=r.paid
 }
 t.profit=t.sale-t.cost-t.expense;t.net=t.inflow-t.outflow
 return t
}
