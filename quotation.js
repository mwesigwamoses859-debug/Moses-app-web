(()=>{
const $=id=>document.getElementById(id),money=n=>'UGX '+n.toLocaleString('en-US')
const items=[
 ['web','Business website',400000,'per site'],
 ['school','School management system',500000,'per school'],
 ['course','Live online training',200000,'per course'],
 ['sitecare','Website maintenance',50000,'per month'],
 ['basic','Basic IT support',120000,'per month'],
 ['business','Business IT support',250000,'per month'],
 ['pro','Professional IT support',500000,'per month'],
 ['repair','Computer repair',0,'After inspection'],
 ['tv','DStv or other TV decoder',0,'Supply, setup or repair'],
 ['cctv','CCTV cameras',0,'Supply or installation'],
 ['visit','Other IT support',0,'Scope to confirm']]
const selectedParam=new URLSearchParams(location.search).get('service')
const param=selectedParam===null?'web':selectedParam
const monthly=new Set(['sitecare','basic','business','pro'])
const options=new URLSearchParams(location.search)
const towns={'it-nansana':'Nansana','it-kampala':'Kampala','it-wakiso':'Wakiso','it-entebbe':'Entebbe'}
if(Object.hasOwn(towns,options.get('area')))$('town').value=towns[options.get('area')]
if(/^[0-3]$/.test(options.get('project')))$('notes').value='I would like a website similar to '+['Augur Tours & Travel','PID Uganda','Mädchen Sports Foundation','V-Learning Uganda'][options.get('project')]+'. '
function openAdviser(){$('adviser').open=true;$('question').focus()}
$('askLink').onclick=openAdviser
if(location.hash==='#adviser')openAdviser()
const hex=n=>Array.from(crypto.getRandomValues(new Uint8Array(n)),v=>v.toString(16).padStart(2,'0')).join('')
let ref,secret,attempted=false
function reset(){ref='MTF-'+hex(5).toUpperCase();secret=hex(24);attempted=false}
reset()
for(const [id,label,cost,unit] of items){
 const l=document.createElement('label')
 l.innerHTML='<span>'+label+'<span>'+(cost?money(cost)+' ':'')+unit+'</span></span><input type="number" min="0" max="99" step="1" id="'+id+'" value="'+Number(id===param)+'">'
 $('choices').append(l)
}
function calculate(){
 const lines=[],pending=[];let sum=0,valid=true
 for(const [id,label,cost] of items){
 const n=Number($(id).value)
 if(!Number.isInteger(n)||n<0||n>99||!$(id).validity.valid){valid=false;continue}
 if(n){sum+=cost*n;if(!cost)pending.push(label)
 lines.push(label+' x '+n+(monthly.has(id)?(n===1?' month':' months'):'')+' — '+(cost?money(n*cost):'price to confirm'))}
 }
 const total=!valid?'Use whole numbers 0–99':!lines.length?'Choose a service':sum?'From '+money(sum):'Price on request'
 $('total').textContent=total
 $('scope').textContent=pending.length?'Excluded from the subtotal until confirmed: '+pending.join(', ')+'.':'Set a quantity to 0 to remove it. Final scope and pricing require confirmation.'
 $('send').disabled=$('pdf').disabled=!lines.length||!valid
 const brief=[ref,...lines,total,$('town').value.trim(),$('notes').value.trim()].filter(Boolean).join('\n')
 $('wa').href='https://wa.me/256708262179?text='+encodeURIComponent('Hello Moses, please confirm this estimate.\n'+brief)
 return {lines,total,brief,valid:valid&&lines.length>0}
}
calculate()
$('service').addEventListener('input',e=>{if(!e.target.closest('#choices,#order'))return;if(attempted)reset();calculate()})
$('pdf').onclick=()=>{
 const {lines,total,valid}=calculate();if(!valid)return
 CampusFiles.pdf('Estimate '+ref,new Date().toISOString().slice(0,10)+' UTC   /   0708 262 179   /   mosestechfixsolution.com',[
 ['Prepared for',[$('client').value,$('town').value].filter(Boolean).join(' / ')||'Customer enquiry'],['Requested services',lines.join('\n')],[total,$('scope').textContent],['Requirements',$('notes').value||'To be discussed'],['Terms','Preliminary estimate only. Items awaiting a price are excluded. Equipment, travel, parts and extras require confirmation. Business websites include first-year hosting and domain. Renewals cost extra. Monthly support is a starting fee; scope, visits, response times and exclusions must be agreed. No payment or reservation has been made.']],'MosesTechFix Solutions   /   Nansana, Uganda',ref)
}
$('order').onsubmit=async e=>{
 e.preventDefault()
 const {brief,valid}=calculate(),contact=$('reach').value.trim(),name=$('client').value.trim(),result=$('result')
 if(!valid||!name||!$('town').value.trim()||!(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact)||/^\+?\d{9,15}$/.test(contact.replace(/[ -]/g,'')))){result.textContent='Enter your name, town and a valid phone number or email.';return}
 const payload={action:'enquire',ref,secret,brief:'Estimate request (customer supplied)\n'+brief,contact:name+' · '+contact,website:e.target.elements.website.value}
 attempted=true
 const controls=document.querySelectorAll('#choices input,#order input,#order textarea,#send')
 controls.forEach(x=>x.disabled=true);result.textContent='Sending…'
 try{
 const r=await fetch('/api/academy',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)})
 if(!r.ok||(await r.json()).ref!==ref)throw Error()
 result.textContent='Received '+ref+'. Save this private code to link your request in My service requests.\n'+secret
 $('send').textContent='Request received'
 document.dispatchEvent(new CustomEvent('mosestechfix:enquiry-received',{detail:{source:'instant_quote'}}))
 }catch{result.textContent='Delivery unconfirmed. Retry without editing to reuse '+ref+' or call Moses.';controls.forEach(x=>x.disabled=false)}
}
$('ask').onsubmit=async e=>{
 e.preventDefault();const q=$('question').value.trim(),out=$('answer')
 if(!q||/[@]|\d{7}|password|\bpin\b/i.test(q)){out.textContent='Remove personal or payment details first.';return}
 out.textContent='Checking…'
 $('transfer').hidden=false
 $('transfer').onclick=()=>{
 if($('send').disabled&&$('send').textContent==='Request received')return
 if($('send').disabled&&$('result').textContent==='Sending…')return
 const parts=[$('notes').value.trim(),q].filter(Boolean).join(' ')
 if(parts.length>250){out.textContent='Your notes and question exceed 250 characters. Shorten them first.';return}
 const match=[['course',/learn|course|training/i],['cctv',/camera|cctv|recorder/i],['tv',/decoder|dstv|star.?times|gotv|dish|aerial/i],['school',/school management/i],['repair',/repair|broken/i],['basic',/monthly/i],['web',/website/i]].find(([,re])=>re.test(q))
 const selected=items.filter(([id])=>Number($(id).value)>0)
 if(match&&!Number($(match[0]).value)){
 if(!options.has('service')&&!$('notes').value.trim()&&selected.length===1&&$('web').value==='1')$('web').value=0
 $(match[0]).value=1
 }
 $('notes').value=parts;$('notes').dispatchEvent(new Event('input',{bubbles:true}))
 $('transfer').hidden=true;$('town').focus();$('total').scrollIntoView({block:'center'})
 $('result').textContent='Review the selected services and quantity before sending. Nothing has been submitted.'
 }
 try{const r=await fetch('/api/assistant',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({questions:[q]})});const a=await r.json();if(!r.ok||!a.answer)throw Error();out.textContent=a.answer}
 catch{out.textContent=/course|training/i.test(q)?'Live courses start at UGX 200,000 each. Visit Academy for course topics.':/decoder|cctv|camera|dstv/i.test(q)?'Select the equipment above and include your town, quantity and installation needs. Moses will confirm pricing.':'Use the service list for starting prices or request a callback below.'}
}
})()
