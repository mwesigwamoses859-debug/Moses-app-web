import {fees,entry,state,totals,today,clean,key,check,entryKind} from './books.mjs'
const preview=location.hostname.endsWith('.pages.dev')
const $=s=>document.querySelector(s),main=$('#main'),box=$('#box')
let lug=localStorage.getItem('mt-lang')==='lg',data=null,branch='',page='overview',from=today(),to=from,busy=false,notice='',lastId=null
const t=(a,b)=>lug?b:a
const esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const cash=n=>n.toLocaleString('en-US'),money=n=>'UGX '+cash(n)
const button=(id,label,cls='')=>`<button type="button" data-act="${id}" class="${cls}">${label}</button>`
const label=k=>({
 overview:t('Overview','Ennyanjula'),stock:t('Stock','Ebyamaguzi'),opening:t('Opening stock','Ebyamaguzi ebyaliwo ku ntandikwa'),purchases:t('Stock purchases','Ebyamaguzi ebiguziddwa'),openingValue:t('Opening stock value','Omuwendo gw’ebyamaguzi ebyaliwo'),sale:t('Sale','Okutunda'),expense:t('Expense','Ensaasaanya'),repay:t('Repayment','Okusasula ebbanja'),debts:t('Debts','Amabanja'),reports:t('Reports','Alipoota'),plans:t('Plans','Enteekateeka'),trial:t('Free trial','Okugezesa'),small:t('Small business','Bizinensi entono'),pro:t('Professional','Ey’ekikugu'),multi:t('Multiple branches','Amatabi amangi'),Cash:t('Cash','Ssente enkalu'),Bank:t('Bank','Bbanka'),login:t('Sign in','Yingira'),register:t('Create account','Ggulawo akawunti'),branch:t('Branch','Ettabi'),void:t('Reversed','Kisaziddwamu'),start:t('Start free trial','Tandika okugezesa'),person:t('Customer','Kasitooma'),paid:t('Paid','Ezasasuddwa'),amount:t('Total','Omugatte'),balance:t('Balance','Ezisigadde'),cost:t('Cost of goods sold','Ebbeeyi y’ebyatundiddwa'),profit:t('Profit','Amagoba'),sales:t('Sales','Ebyatundiddwa'),day:t('Date','Olunaku'),item:t('Description','Ennyonnyola'),method:t('Method','Enkola'),ref:t('Reference','Ennamba y’okusasula'),type:t('Type','Ekika'),qty:t('Quantity','Obungi'),net:t('Net cash flow','Enkyukakyuka mu ssente'),inflow:t('Money in','Eziyingidde'),outflow:t('Money out','Ezifulumye')
})[k]||k
const options=arr=>arr.map(([v,l])=>`<option value="${esc(v)}">${esc(l)}</option>`).join('')
const field=(n,title,type='text',extra='required',v='')=>`<label>${title}<input type="${type}" name="${n}" ${type==='number'?'min="0" step="1" max="9999999999"':'maxlength="64"'} ${extra} value="${esc(v)}"></label>`
const select=(n,title,opts)=>`<label>${title}<select name="${n}">${options(opts)}</select></label>`
const table=(titles,rows)=>`<div class="scroll"><table><thead><tr>${titles.map(h=>'<th>'+h+'</th>').join('')}</tr></thead><tbody>${rows.map(row=>'<tr>'+row.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')}</tbody></table></div>`
const noRows=()=>`<p class="meta">${t('No records yet.','Tewannaba biwandiiko.')}</p>`
const errorText=k=>({
 auth:t('Sign-in failed. Check your ID and password. For registration, try a different ID.','Okuyingira kugaanye. Kebera ID n’ekigambo eky’ekyama.'),invalid:t('Check the required fields and amounts.','Kebera ebibulamu n’emiwendo.'),low:t('Not enough units in stock.','Ebyamaguzi tebimala.'),over:t('Amount exceeds the total or debt.','Omuwendo gususse.'),reference:t('Use 3–40 letters, numbers, hyphens or underscores for the reference.','Ennamba erina okuba n’ennukuta oba ennamba 3–40.'),duplicate:t('This reference or branch already exists.','Ennamba eno oba ettabi lino biriwo.'),openingDisabled:t('Opening stock is temporarily unavailable. Existing inventory remains available. Refresh for the latest settings.','Ebyamaguzi ebyaliwo tebinnakkirizibwa kati. Ebiwandiiko ebyaliwo bikyaliwo. Ddamu otikke omuko.'),opening:t('This product already has stock records in this branch. Do not enter it again as opening stock.','Ekintu kino kirina dda ebiwandiiko by’ebyamaguzi mu ttabi lino. Tokiwandiika nate ng’ekyaliwo ku ntandikwa.'),stale:t('Records changed. Refresh before trying again.','Ebiwandiiko bikyuse. Ddamu otikke omuko.'),expired:t('Renew to make changes.','Zza obuggya okusobola okukyusa.'),branches:t('Check your branch and plan.','Kebera ettabi n’enteekateeka.'),signin:t('Sign in again.','Ddamu oyingire.'),unavailable:t('Cannot confirm changes. Refresh and check before retrying.','Ddamu otikke omuko, okakase nga tonnaddamu.')
})[k]||t('Check your details and try again.','Kebera ebikwata ku ggwe oddemu.')
function warn(e){
 const s=errorText(e.message)
 if(box.open){$('#problem').textContent=s;return}
 $('#error').hidden=false;$('#error').textContent=s
 setTimeout(()=>$('#error').hidden=true,6500)
}
async function api(payload,path='manager'){
 const r=await fetch('/api/'+path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)})
 const result=await r.json()
 if(!r.ok||result.error)throw Error(path==='academy'?'auth':result.error||'unavailable')
 return result
}
async function load(){
 if(preview){render();return}
 try{data=await api({action:'load'})}catch(e){if(e.message!=='signin')throw e;data=null}
 branch=data?.branches?.[0]||'';page='overview';render()
}
const demo=()=>{data={demo:true,name:t('Kato’s shop','Dduuka lya Kato'),branches:['Nansana'],plan:'trial',version:0,rows:[]};branch='Nansana';page='overview'
 for(const b of [{type:'stock',item:'Juice',qty:30,amount:30000},{type:'sale',item:'Juice',tracked:true,qty:12,amount:24000,paid:18000,person:'Alex',method:'MTN',ref:'DEMO001'},{type:'expense',item:t('Transport','Entambula'),amount:3000}]){
  data.rows.push(entry(data.rows,{branch,method:'Cash',...b},data.branches,'trial',++data.version))
 }render()
}
const planGrid=()=>`<div class="grid">${Object.entries(fees).map(([k,f])=>`<div class="panel"><h3>${label(k)}</h3><strong>${money(f)}</strong><small> / ${t('30 days','ennaku 30')}</small><p>${({small:t('One branch, ledger, inventory, debts, receipts and PDF reports.','Ettabi limu, ebitabo, ebyamaguzi, amabanja ne PDF.'),pro:t('One branch plus payment breakdown and CSV export.','Ettabi limu n’alipoota y’okusasula ne CSV.'),multi:t('Professional tools for up to 30 branches on one account.','Ebikozesebwa eby’ekikugu ku matabi 30 ku akawunti emu.')})[k]}</p>${data?.rows&&!data.demo&&(data.branches.length===1||k==='multi')&&(data.expired||data.plan==='trial'||fees[data.plan]<=f)?button('plan:'+k,t('Request plan','Saba enteekateeka')):''}</div>`).join('')}</div>`
function landing(){
 return `<section class="hero"><div><div class="kicker">MosesTechFix · Uganda</div><h1>Business Manager</h1><p>${t('See what you sold, what you spent and who still owes you. Keep stock and record cash, bank, MTN and Airtel payments in UGX.','Laba by’otunze, by’osaasaanyizza n’abakulina amabanja. Wandiika ebyamaguzi n’okusasula mu UGX.')}</p><div class="buttons">${button('register',t('Start 14 days free','Gezaako ennaku 14 ku bwereere'),'primary')}${button('demo',t('Try sample shop','Gezaako edduuka'))}</div></div>
 <div class="sample"><div class="kicker">${t('Sample shop · today','Ekyokulabirako · leero')}</div>${t('Profit','Amagoba')}<br><strong>UGX 9,000</strong><svg viewBox="0 0 300 90" role="img" aria-label="${label('sales')} 24000"><path d="M0 88H300M0 44H300" stroke="#ffffff30"/><path d="M0 83H40V70H90V60H130V44H170V42H220V24H260V7H300" fill="none" stroke="#63edd0" stroke-width="4"/></svg><div class="line"><span>${label('sales')} 24,000</span><span>${label('debts')} 6,000</span></div></div></section>
 <div class="line"><h2>${t('Choose a plan after your trial','Londa oluvannyuma lw’okugezesa')}</h2>${button('login',t('Use Academy login','Yingira ne akawunti ya Academy'))}</div>${planGrid()}<p>${terms()}</p><p class="meta">${t("Records are stored online under your account. Use customer aliases, avoid sensitive information and sign out on shared devices. You can request help with your data from Moses.","Ebiwandiiko biterekebwa ku akawunti yo. Kozesa amannya ag’ekyama era ofulume ng’omaze.")}</p>`
}
const terms=()=>t('No automatic charges. Payments are recorded manually. This app does not transfer money or verify wallet balances. Never enter a PIN.','Tewali kusalako ssente mu ngeri ya otomatiki. Owandiika bw’osasudde. Tetusindika ssente era tetukebera ssente eziri ku ssimu. Towandiika PIN.')
const local=()=>state(data.rows.filter(r=>r.branch===branch))
const canOpen=()=>!data.expired&&(data.demo===true||data.openingStockWrites===true)
const stats=(result,fields)=>`<div class="grid stats">${fields.map((k,i)=>`<div class="panel ${i===0?'accent':''}"><small>${k==='profit'?t('Profit','Amagoba'):label(k)} · UGX</small><br><strong>${cash(result[k])}</strong></div>`).join('')}</div>`
const rowsTable=rows=>rows.length?table(['#',label('day'),label('type'),label('item'),label('amount'),label('paid'),label('method'),'PDF'],rows.slice().reverse().map(r=>[r.id,r.day,label(entryKind(r)),esc(r.item||r.person),cash(r.amount),cash(r.paid),esc(label(r.method)||'—'),button('receipt:'+r.id,'PDF')])):noRows()
function render(){
 document.documentElement.lang=lug?'lg':'en';$('#lang').textContent=lug?'English':'Luganda'
 $('#account').innerHTML=data?button('exit',data.demo?t('Exit demo','Va mu kugezesa'):t('Sign out','Fuluma')):button('login',label('login'))
 if(!data){
  main.innerHTML=landing()
  if(preview){
   document.querySelectorAll('[data-act="login"],[data-act="register"]').forEach(b=>b.remove())
   main.insertAdjacentHTML('afterbegin','<div class="callout">'+t('Preview only. Try the sample shop without signing in. No records are saved.','Gezaako edduuka. Ebiwandiiko tebiterekebwa.')+'</div>')
  }
  return
 }
 if(data.office){
  main.innerHTML=`<h1>${t('Plan requests','Okusaba')}</h1><p>${t('Match the business and user ID against your own payment statement before approving. Approval adds 30 days.','Kakasa okusasula ku lukalala lwo nga tonnakkiriza ennaku 30.')}</p>`+(data.queue.map((r,i)=>`<div class="panel"><b>${esc(r.name)} · ${esc(r.uid)}</b> · ${label(r.requested)} · ${money(fees[r.requested])}<div class="buttons">${button('approve:'+i,t('Confirm payment','Kakasa okusasula'))}${button('decline:'+i,t('Decline','Gaana'))}</div></div>`).join('')||noRows());return
 }
 if(data.setup){main.innerHTML=`<div class="panel"><h1>${t('Name your business','Erinnya lya bizinensi')}</h1><p>${esc(data.uid)} · ${t('All tools included for 14 days, then read-only until you choose a plan.','Gezaako ennaku 14. Oluvannyuma osobola okusoma byokka nga tonnasasula.')}</p>${button('start',label('start'),'primary')}</div>`;return}
 const {stock,debts,active}=local(),last=active.at(-1)
 const due=[...debts.values()].filter(x=>x.balance>0)
 const dayRows=active.filter(r=>r.day===today())
 const can=!data.expired
 let html=`<div class="line"><h1>${esc(data.name)}</h1><select aria-label="${label('branch')}" id="branch">${options(data.branches.map(x=>[x,x]))}</select></div>
 <div class="meta">${data.demo?t('DEMO · Sample entries disappear when you leave.','OKUGEZESA · Ebiwandiiko bisangulibwa bw’ofuluma.'):esc(data.uid)+' · '+label(data.plan)+' · '+(data.expired?t('Read only','Soma byokka'):t('Until','Okutuusa'))+' '+new Date(data.expires*1000).toLocaleDateString('en-GB',{timeZone:'Africa/Kampala'})} · ${today()} EAT</div>
 <nav>${['overview','stock','debts','reports','plans'].map(k=>button('page:'+k,label(k),page===k?'on':'')).join('')}</nav>
 ${notice?'<div role="status" class="callout">'+esc(notice)+'</div>':''}`
 notice=''
 if(page==='overview'){
  html+=`<div class="buttons">${can?['sale','expense','stock','opening','repay'].filter(k=>k!=='opening'||canOpen()).map(k=>button('add:'+k,'+ '+label(k==='stock'?'purchases':k),k==='sale'?'primary':'')).join(''):button('page:plans',label('plans'))}</div>${stats({...amounts(dayRows),debts:due.reduce((a,x)=>a+x.balance,0)},['profit','sales','expense','debts'])}
  <div class="panel"><div class="line"><h2>${t('Latest entries','Ebyasembyeyo')}</h2>${last&&can?button('void',t('Reverse last','Sazaamu ekisembayo')):''}</div>${rowsTable(active.slice(-8))}</div><p class="meta">${t('Sales, profit and expenses are for today. Debts include all unpaid balances.','Okutunda, amagoba n’ensaasaanya bya leero. Amabanja gonna galagibwa.')}</p>`
 }
 if(page==='stock')html+=`<div class="panel"><div class="line"><h2>${label('stock')} · ${money([...stock.values()].reduce((v,p)=>v+p.value,0))}</h2>${can?`<div class="buttons">${button('add:stock','+ '+label('purchases'),'primary')}${canOpen()?button('add:opening','+ '+label('opening')):''}</div>`:''}</div><p class="meta">${t('Opening stock records items already on hand and their historical cost. New purchases record money spent today.','Ebyamaguzi ebyaliwo ku ntandikwa biwandiikibwa ku bbeeyi eyasooka. Ebiguziddwa leero biraga ssente ezifulumye leero.')}</p>${can&&!canOpen()?`<p class="meta">${t('New opening-stock entries are temporarily unavailable. Existing stock and reports still work.','Okuwandiika ebyamaguzi ebyaliwo ku ntandikwa tekunnakkirizibwa kati. Ebiwandiiko ebyaliwo n’alipoota bikyakola.')}</p>`:''}${stock.size?table([label('item'),label('qty'),'UGX'],[...stock.values()].map(p=>[esc(p.item),p.qty,cash(p.value)])):noRows()}</div>`
 if(page==='debts')html+=`<div class="panel"><h2>${label('debts')}</h2>${due.map((p,i)=>`<div class="line row"><b>${esc(p.name)}</b>${money(p.balance)} ${can?button('repay:'+i,label('repay')):''}</div>`).join('')||noRows()}</div>`
 if(page==='reports')html+=report()
 if(page==='plans')html+=`<p>${terms()}</p><p class="meta">${t("Records are stored online under your account. Use customer aliases, avoid sensitive information and sign out on shared devices. You can request help with your data from Moses.","Ebiwandiiko biterekebwa ku akawunti yo. Kozesa amannya ag’ekyama era ofulume ng’omaze.")}</p>${data.requested?`<div class="callout">${t('Pending manual approval. Confirm the payment instructions with Moses first.','Lindirira okukkirizibwa. Sooka okakase ne Moses.') } ${label(data.requested)} · ${money(fees[data.requested])} <a class="btn" href="https://wa.me/256708262179?text=${encodeURIComponent('Business Manager · '+data.uid+' · '+data.requested+' · UGX '+fees[data.requested])}">WhatsApp Moses</a></div>`:''}${planGrid()}${can&&['trial','multi'].includes(data.plan)?button('branch','+ '+label('branch')):''}<p class="meta">${t('Adding a second branch requires the multiple-branch plan after trial. Each payment extends access by 30 days. Upgrades change the plan on approval.','Bw’oyongera ettabi olyetaaga enteekateeka y’amatabi amangi oluvannyuma lw’okugezesa. Okusasula kwongera ennaku 30.')}</p>`
 main.innerHTML=html;$('#branch').value=branch;$('#branch').onchange=e=>{branch=e.target.value;render()}
}

function modal(title,inputs,confirm,fn){
 box.innerHTML=`<form><div class="line"><h2>${title}</h2>${button('close','✕')}</div>${inputs}<div id="problem" role="alert" class="bad"></div><button class="primary">${confirm}</button></form>`
 box.querySelector('form').onsubmit=e=>{e.preventDefault();run(async()=>{await fn(Object.fromEntries(new FormData(e.target)));box.close()})}
 box.showModal()
}
async function run(fn){
 if(busy)return
 busy=true
 try{await fn()}catch(e){warn(e)}finally{busy=false}
}
async function mutate(b){
 if(data.demo){
  if(b.action==='branch'){
   const n=clean(b.branch);check(!data.branches.some(s=>key(s)===key(n)),'duplicate');data.branches.push(n)
  }else data.rows.push(entry(data.rows,b,data.branches,'trial',data.version+1))
  data.version++
 }else data=await api({uid:data.uid,version:data.version,...b})
 if(b.action==='branch'){branch=clean(b.branch);page='overview'}
 if(b.action==='entry'){lastId=data.version;notice=t('Saved','Kiterekeddwa')+' · #'+lastId;page='overview'}
 render()
}
function openEntry(type,idx){
 if(type==='opening'){check(canOpen(),'openingDisabled');return openOpening()}
 const {stock,debts}=local(),sale=type==='sale',repay=type==='repay',purchase=type==='stock'
 const customers=[...debts.values()].filter(x=>x.balance>0)
 const products=[...stock.values()].filter(x=>x.qty>0)
 const fields=(sale?select('source',label('item'),[['',t('Service or untracked item','Obuweereza oba ekintu ekirala')],...products.map((p,i)=>[String(i),p.item+' · '+p.qty])]):'')+
 (repay?select('person',label('person'),customers.map(p=>[p.name,p.name+' · '+money(p.balance)])):field('item',purchase?t('Product name','Erinnya ly’ekintu'):label('item')))+
 (purchase||sale?field('qty',label('qty'),'number','required','1'):'')+
 field('amount',(purchase?t('Total purchase cost','Omugatte gw’oguze'):label('amount'))+' · UGX','number')+
 (sale?field('paid',t('Paid now · UGX (blank for full payment)','Ssente ezisasuddwa · UGX (leka awo bw’asasudde zonna)'),'number','')+field('person',t('Customer name or ID for credit','Erinnya ly’abanja'),'text',''):'')+
 select('method',label('method'),['Cash','MTN','Airtel','Bank'].map(k=>[k,label(k)]))+field('ref',t('Transaction reference · no PIN','Ennamba y’okusasula · si PIN'),'text','')+
 `<small>${t('Use the same customer ID for each debt. Enter the total for all units. Mobile money records are manual.','Kozesa ennamba ya kasitooma y’emu buli mulundi. Wandiika omugatte gw’ebintu byonna. Kakasa okusasula ku ssimu.')}</small>`
 if(repay&&!customers.length)return modal(label('debts'),noRows(),'OK',()=>{})
 modal(label(type==='stock'?'purchases':type),fields,t('Save entry','Tereka'),async v=>{
  const product=products[v.source]
  await mutate({...v,action:'entry',branch,type,item:product?.item||v.item,tracked:!!product,amount:Number(v.amount),paid:v.paid===''?Number(v.amount):Number(v.paid||0),qty:Number(v.qty||0)})
 })
 const f=box.querySelector('form').elements
 if(repay&&idx!==undefined)f.person.value=customers[idx].name
 function toggle(n,on){f.namedItem(n).disabled=!on;f.namedItem(n).parentNode.hidden=!on;f.namedItem(n).parentNode.style.display=on?'grid':'none'}
 function change(){
  if(sale){toggle('item',!f.source.value);toggle('qty',!!f.source.value);f.person.required=f.paid.value!==''&&Number(f.paid.value)<Number(f.amount.value)}
  const use=Number(sale&&f.paid.value!==''?f.paid.value:f.amount.value)!==0||!f.amount.value
  toggle('method',use);toggle('ref',use&&['MTN','Airtel'].includes(f.method.value));f.ref.required=!f.ref.disabled
 }
 box.querySelector('form').oninput=change;change()
}
function openOpening(){
 modal(label('opening'),
  field('item',t('Product name','Erinnya ly’ekintu'))+
  field('qty',label('qty'),'number','required','1')+
  field('unitCost',t('Historical cost per unit · UGX','Ebbeeyi eyasooka buli kimu · UGX'),'number')+
  '<p id="openingTotal" role="status"></p>'+
  '<small>'+t('Use only for stock you already own when starting this ledger, before entering purchases or sales for that product in this branch. Enter actual historical cost; zero cost is only for stock genuinely acquired free. It adds inventory value, not money out today.','Kozesa bino ku byamaguzi by’olina dda ng’otandika ebitabo, nga tonnawandiika kugula oba kutunda ekintu kino mu ttabi lino. Wandiika ebbeeyi eyasooka; ziro eri ku byamaguzi bye wafuna ku bwereere. Kyongera omuwendo gw’ebyamaguzi, so si ssente ezifulumye leero.')+'</small>',
  t('Save opening stock','Tereka ebyamaguzi ebyaliwo'),async v=>{
   await mutate({action:'entry',branch,type:'opening',item:v.item,qty:Number(v.qty),unitCost:Number(v.unitCost)})
  })
 const form=box.querySelector('form'),f=form.elements
 function update(){
  const qty=Number(f.qty.value),cost=Number(f.unitCost.value),value=qty*cost
  $('#openingTotal').textContent=Number.isSafeInteger(qty)&&qty>0&&qty<=1000000&&f.unitCost.value!==''&&Number.isSafeInteger(cost)&&cost>=0&&Number.isSafeInteger(value)&&value<=9999999999?label('openingValue')+': '+money(value):''
 }
 f.qty.min='1';f.qty.max='1000000'
 form.oninput=update;update()
}
const period=()=>local().active.filter(r=>r.day>=from&&r.day<=to)
const metrics=['sales','cost','expense','profit','purchases','openingValue','repay','inflow','outflow','net']
const amounts=rows=>{const a=totals(rows);return {...a,sales:a.sale,purchases:a.stock,openingValue:a.opening}}
const breakdown=rows=>['Cash','MTN','Airtel','Bank'].map(method=>[label(method),...['inflow','outflow'].map(k=>cash(totals(rows.filter(x=>x.method===method))[k]))])
function report(){
 const rows=period(),a=amounts(rows)
 return `<div class="panel"><div class="filters">${field('from',t('From','Okuva'),'date','id="from"',from)}${field('to',t('To','Okutuuka'),'date','id="to"',to)}</div><div class="buttons">${button('dates',t('Apply dates','Laga ennaku'),'primary')}${button('pdf','PDF') }${data.plan==='small'?'':button('csv','CSV')}</div><p class="meta">${esc(from)} — ${esc(to)} · ${esc(branch)}</p>${table([label('reports'),'UGX'],metrics.map(k=>[label(k),cash(a[k])]))}<p class="meta">${t('Profit = sales less stock sold at average cost and recorded expenses. Debt collections are cash in, not new sales. Opening stock increases inventory value without adding money out. Enter costs for untracked work as expenses.','Amagoba ge ssente z’otunze ng’oggyeko omuwendo gw’ebyatundiddwa n’ensaasaanya. Okusasulwa ebbanja si kutunda kupya. Ebyamaguzi ebyaliwo byongera omuwendo, naye tebyongera ssente ezifulumye.')}</p>${data.plan==='small'?'':table([label('method'),label('inflow'),label('outflow')],breakdown(rows))}</div><div class="panel">${rowsTable(rows)}</div>`
}
function download(blob,name){
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
function csv(){
 const keys=['id','branch','day','type','item','qty','amount','cost','paid','person','method','ref']
 const values=[keys,...period().map(r=>keys.map(k=>k==='type'?entryKind(r):r[k]))]
 const content=values.map(row=>row.map(v=>'"'+(/^\s*[=+@-]/.test(v)?"'":'')+String(v).replaceAll('"','""')+'"').join(',')).join('\r\n')
 download(new Blob(['\ufeff'+content],{type:'text/csv'}),'MTF-'+from+'-'+to+'.csv')
}
// Use a single-page canvas to retain local names and fonts in a portable PDF.
function pdf(id){
 const r=local().active.find(x=>x.id===id),rows=period(),a=amounts(rows)
 const title=r?(r.type==='sale'||r.type==='repay'?t('Receipt','Lisiiti'):label(entryKind(r)))+' #'+r.id:label('reports')
 const lines=r?['day','type','item','qty','person','amount','paid','method','ref'].filter(k=>r[k]||(entryKind(r)==='opening'&&['amount','paid'].includes(k))).map(k=>[label(k),['amount','paid'].includes(k)?money(r[k]):k==='type'?label(entryKind(r)):k==='method'?label(r[k]):r[k]]):metrics.map(k=>[label(k),money(a[k])])
 if(r&&entryKind(r)==='opening')lines.push([t('Payment','Okusasula'),t('No new money out','Tewali ssente mpya ezifulumye')])
 if(r?.type==='sale')lines.push([label('balance'),money(r.amount-r.paid)])
 if(!r&&data.plan!=='small')for(const [method,i,o] of breakdown(rows))lines.push([method+' · '+label('inflow')+' / '+label('outflow'),i+' / '+o])
 const canvas=document.createElement('canvas');canvas.width=1240;canvas.height=1754
 const c=canvas.getContext('2d')
 function rect(color,x,y,w,h){c.fillStyle=color;c.fillRect(x,y,w,h)}
 function text(str,x,y,size,color='#10294b',right=false,max=1070){c.fillStyle=color;c.font='600 '+size+'px sans-serif';c.textAlign=right?'right':'left';c.fillText(str,x,y,max)}
 rect('#fff',0,0,1240,1754);rect('#09274d',0,0,1240,325)
 text(data.name,80,100,50,'white');text(branch,80,168,32,'#95f1da');text(title,80,267,50,'white')
 text(r?r.day:from+' — '+to,80,388,29);text('UGX',1150,388,28,'#195aca',true)
 lines.forEach(([l,v],i)=>{const y=470+76*i;rect('#dde5ef',80,y+19,1080,2);text(l,80,y,26,'#395375',false,452);text(String(v),1150,y,28,'#10294b',true,598)})
 text(data.demo?'DEMO • '+t('Sample only','Kyakulabirako'):r&&entryKind(r)==='opening'?t('Historical stock value • No payment recorded.','Omuwendo gw’ebyamaguzi ebyaliwo • Tewali kusasula.'):t('Manual record • Confirm payment with the provider.','Kakasa okusasula n’abaweereza.'),80,1580,26)
 text('MosesTechFix Business Manager   /   mosestechfixsolution.com',80,1668,25,'#1753cd')
 const img=atob(canvas.toDataURL('image/jpeg',.91).split(',')[1])
 const paint='q 595 0 0 842 0 0 cm /I Do Q\n'
 const objects=['<< /Type /Catalog /Pages 2 0 R >>','<< /Type /Pages /Kids [3 0 R] /Count 1 >>','<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /I 4 0 R >> >> /Contents 5 0 R >>','<< /Type /XObject /Subtype /Image /Width 1240 /Height 1754 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+img.length+' >>\nstream\n'+img+'\nendstream','<< /Length '+paint.length+' >>\nstream\n'+paint+'endstream']
 let file='%PDF-1.4\n',xref='xref\n0 6\n0000000000 65535 f \n'
 objects.forEach((s,i)=>{xref+=String(file.length).padStart(10,'0')+' 00000 n \n';file+=(i+1)+' 0 obj\n'+s+'\nendobj\n'})
 file+=xref+'trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n'+file.length+'\n%%EOF\n'
 download(new Blob([Uint8Array.from(file,x=>x.charCodeAt(0))],{type:'application/pdf'}),'MTF-'+(r?'entry-'+r.id:from+'-'+to)+'.pdf')
}
async function action(id){
 const [k,v]=id.split(':')
 switch(k){
 case 'close':return box.close()
 case 'demo':return demo()
 case 'exit':if(!data.demo)await api({action:'logout'},'academy');data=null;return render()
 case 'page':page=v;return render()
 case 'login':case 'register':
  return modal(label(k),`<small>${t('Use your Academy ID or create one with 5–30 letters, digits or underscores. Password must have 12–128 characters. Signing in ends your other Academy session.','Kozesa ID ya Academy, oba guno gube mulundi gwo ogusooka. ID ennukuta 5–30, ekigambo eky’ekyama 12–128. Okuyingira kuggalawo olutuula olulala.')}</small>`+field('id','ID','text','required pattern="[A-Za-z0-9_]{5,30}" autocomplete="username"')+`<label>${t('Password','Ekigambo eky’ekyama')}<input name="password" type="password" autocomplete="${k==='register'?'new':'current'}-password" required minlength="12" maxlength="128"></label>`,label(k),async f=>{await api({action:k,...f},'academy');await load()})
 case 'branch':case 'start':return modal(label(k),(k==='start'?field('name',t('Business name','Erinnya lya bizinensi')):'')+field('branch',label('branch')),t('Save','Tereka'),async f=>{if(k==='start'){data=await api({action:'start',uid:data.uid,...f});branch=data.branches[0];render()}else await mutate({action:'branch',...f})})
 case 'add':return openEntry(v)
 case 'repay':return openEntry('repay',+v)
 case 'void':{
  const row=local().active.at(-1)
  if(confirm(t('Reverse last entry? ','Sazaamu? ')+'#'+row.id+' '+row.item+' '+money(row.amount)))await mutate({action:'entry',branch,type:'void',target:row.id});return}
 case 'dates':{
  const f=$('#from').value,z=$('#to').value;check(f&&z&&f<=z);from=f;to=z;return render()}
 case 'receipt':return pdf(+v)
 case 'pdf':return pdf()
 case 'csv':return csv()
 case 'plan':if(confirm(label(v)+' · '+money(fees[v])+' · '+t('Request manual approval? No automatic charge.','Saba okukakasibwa?')))await mutate({action:'plan',plan:v});return
 case 'approve':case 'decline':{
  const r=data.queue[v]
  if(confirm((k==='approve'?t('Payment verified? Activate ','Okusasula kukakasiddwa? '):t('Decline ','Gaana '))+r.uid+' · '+money(fees[r.requested]))){data=await api({action:k,uid:r.uid,plan:r.requested,version:r.version});render()}return}
 }
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-act]')
 if(b)run(()=>action(b.dataset.act))
})
$('#lang').onclick=()=>{lug=!lug;localStorage.setItem('mt-lang',lug?'lg':'en');render()}
window.addEventListener('pageshow',e=>{if(e.persisted&&!data?.demo)location.reload()})
load().catch(e=>{render();warn(e)})

