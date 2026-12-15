(()=>{
const $=id=>document.getElementById(id),val=id=>$(id).value,txt=id=>$(id).selectedOptions[0]?.text||'',params=new URLSearchParams(location.search);
const labels=["Restaurant websites","Hotels & lodges","Real estate","Churches","Schools","Supermarkets","CV writing","Computer supply"];
if([...$('svc').options].some(o=>o.value===params.get('service')))$('svc').value=params.get('service');
if(params.has('sector')&&labels[params.get('sector')])$('brief').value=String(labels[params.get('sector')])+' project: ';
const monthly={sitecare:50000,basic:150000,business:250000,pro:500000};
const countries=['Kenya','Rwanda','Tanzania','South Sudan','UK','USA','Canada','Europe'];
const region=countries.includes(params.get('region'))?params.get('region'):'';
if(params.get('market')==='intl'||region)$('market').selectedIndex=1;
const ref='MTF-'+Array.from(crypto.getRandomValues(new Uint8Array(5)),b=>b.toString(16).padStart(2,'0')).join('').toUpperCase();
function now(){return new Date(Date.now()+10800000).toISOString()}
const today=()=>now().slice(0,10);
function times(){
$('day').min=today();let d=val('day'),w=new Date(d+'T12:00:00Z').getUTCDay(),sel=$('slot');sel.replaceChildren(new Option('Flexible',''));
if(!d)return;
if(w&&d>=today())for(let m=w===6?600:540;m<(w===6?960:1080);m+=30){let t=String(Math.floor(m/60)).padStart(2,'0')+':'+(m%60?'30':'00');if(d+'T'+t>now().slice(0,16))sel.add(new Option(t,t))}
}
let amount,terms,message;
function update(){
const k=val('svc'),intl=$('market').selectedIndex===1;
$('extra').hidden=k!=='web';
amount=({web:$('features').selectedIndex?0:intl?500000:400000,school:intl?800000:500000,office:intl?0:300000,windows:intl?0:150000,tech:intl?0:500000,...(intl?{}:monthly)})[k];
terms=monthly[k]?(intl?'Request a tailored remote support quote.':'Monthly starting price. Confirm scope, visits, licences and parts separately.'):k==='web'?'First year domain and hosting included in standard package. Renewals and extras separate.':k==='school'?'One-time development fee. Confirm modules, hosting and support separately.':amount?'Confirm course dates and availability.':'Scope and cost to be agreed before work begins.';
$('cost').textContent=(amount?(monthly[k]?'From ':'')+'UGX '+amount.toLocaleString('en-US')+(monthly[k]?' per month':''):'Request an itemised quote')+'\n'+terms;
const d=val('day'),t=val('slot'),invalid=d&&(d<today()||$('slot').options.length<2||(t&&d+'T'+t<=now().slice(0,16)));
$('warn').textContent=invalid?'Choose a future working day and available time, or clear the date.':'';
message=['MosesTechFix request '+ref,txt('svc')+' / '+txt('market')+(intl&&region?' / '+region:''),k==='web'?txt('features'):'',val('client'),val('brief'),$('cost').textContent,txt('mode'),d?d+' '+(t||'flexible')+' EAT':'Date flexible','Please confirm the scope, price and appointment.'].filter(Boolean).join('\n');
$('receipt').textContent=message;
for(let id of ['wa','mail']){$(id).hidden=!!invalid;$(id).href=(id==='wa'?'https://wa.me/256708262179?text=':'mailto:mosestechfixsolutions@gmail.com?subject='+ref+'&body=')+encodeURIComponent(message)}
$('pdf').disabled=!!invalid;return !invalid}
$('day').oninput=times;for(const ev of ['input','change'])document.addEventListener(ev,e=>{if(e.target.closest('#plan')){update();hideForm()}});
times();update();
for(let id of ['wa','mail'])$(id).onclick=e=>{if(!update())e.preventDefault()};
$('pdf').onclick=()=>{
if(!update())return;
const lines=['MOSESTECHFIX SOLUTIONS','Preliminary estimate  /  '+today(),'Nansana, Uganda    +256 708 262 179','mosestechfixsolutions@gmail.com','',...message.split('\n'),'','For discussion only. No payment is due on this estimate.'].flatMap(l=>l.replace(/[^ -~]/g,' ').match(/.{1,74}(?:\s|$)|.{1,74}/g)||['']);
let stream='0.05 0.19 0.34 rg 0 725 595 117 re f\n';
lines.slice(0,36).forEach((l,i)=>{stream+=(i<4?'1 1 1':'0.05 0.19 0.34')+' rg BT /F '+(i===0?20:11)+' Tf 46 '+(805-i*20-(i>3?22:0))+' Td ('+l.replace(/[()\\]/g,'\\$&')+') Tj ET\n'});
const obj=['<< /Type /Catalog /Pages 2 0 R >>','<< /Type /Pages /Kids [3 0 R] /Count 1 >>','<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F 4 0 R >> >> /Contents 5 0 R >>','<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>','<< /Length '+stream.length+' >>\nstream\n'+stream+'endstream'];let pdf='%PDF-1.4\n',x='xref\n0 6\n0000000000 65535 f \n';obj.forEach((o,i)=>{x+=String(pdf.length).padStart(10,'0')+' 00000 n \n';pdf+=(i+1)+' 0 obj\n'+o+'\nendobj\n'});pdf+=x+'trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n'+pdf.length+'\n%%EOF';let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([pdf],{type:'application/pdf'}));a.download=ref+'.pdf';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)};
const training=[["mobile money merchant code pay payment invoice momo deposit pin","For an agreed invoice only, use MTN MoMoPay merchant 551052. Confirm the merchant name and amount first. Never share a PIN."],["school system school fees reports school management student records attendance school database learner marks","Uganda school management development is UGX 500,000 once. International development is UGX 800,000. Ask about hosting, support and a demonstration."],["school website admissions website developer school web design parents prospectus school site","A standard public school website costs UGX 400,000 in Uganda with first-year hosting and domain. Student records require a separate school management system."],["course training teach classes learn classes windows excel office word practical microsoft lessons repair class computer classes","In Uganda, Office 365 costs UGX 300,000, Windows training UGX 150,000 and the repair course UGX 500,000. Ask Moses about dates."],["repair repairs fixing broken laptop pc computer repair printer issues hardware technician boot faulty troubleshoot wont start crashes screen slow keyboard virus desktop","Select Computer repair. Include the model, symptoms and location. Labour and parts are quoted separately after assessment. Do not include passwords."],["international remote kenya rwanda tanzania sudan canada uk america usa europe outside uganda international website abroad foreign overseas","The international business website package is UGX 500,000, with first-year hosting and domain registration. Confirm time zone and any extra features."],["website websites web page design domain online hosting developer portfolio site development business restaurant hotel church website cost price uganda","A standard Uganda business website costs UGX 400,000 with first-year hosting and domain. The international rate is UGX 500,000. Renewals and custom features are separate."],["hours open location address office nansana where visit wakiso kampala time book schedule appointment sunday saturday","Moses is based in Nansana. Request a time Monday to Friday 9am–6pm or Saturday 10am–4pm Uganda time. Wait for confirmation."],["curriculum vitae cv resume cover letter job application write cv","Choose CV writing. Share a vacancy link, work history and deadline. Ask for a quote before sending documents."],["supermarket system till stock cashier retail sales inventory barcode pos","Choose Supermarket management. Tell Moses about your tills, branches and receipt printers for a custom proposal."],["supply purchase equipment procurement desktop buy laptop installation purchase computer supplier computers quotation","Choose Computer supply and installation. Give a budget, quantity, software and town. Confirm equipment, warranty, setup and transport in writing."],["review testimonial reviews feedback google","The Review us on Google link at the bottom opens the review form. Please share only your own experience."],["whatsapp contact telephone call email phone number owner moses","WhatsApp or call 0708 262 179. Email mosestechfixsolutions@gmail.com. To share an estimate, use the send buttons above."]];
training.push(['maintenance monthly maintain plans basic professional support contracts ngo clinics shop office workstation computers care subscription','Uganda monthly plans start at UGX 50,000 for website maintenance, 150,000 for small offices, 250,000 for shops or clinics and 500,000 for schools or organisations. Confirm scope and visits with Moses.']);
const words=s=>s.toLowerCase().match(/[a-z0-9]+/g)||[];
const documents=training.map(([s])=>new Set(words(s)));
const weights=new Map([...new Set(documents.flatMap(d=>[...d]))].map(w=>[w,Math.log((1+training.length)/(1+documents.filter(d=>d.has(w)).length))+1]));
function answerFor(s){
const q=[...new Set(words(s))].filter(w=>weights.has(w));
const rank=documents.map((d,i)=>({i,score:q.reduce((total,w)=>total+(d.has(w)?weights.get(w)**2:0),0)/Math.sqrt(d.size)})).sort((a,b)=>b.score-a.score);
let i=!q.length||rank[0].score===rank[1].score?-1:rank[0].i;
const has=re=>re.test(s.toLowerCase()),intl=has(/\b(kenya|rwanda|tanzania|south sudan|canada|uk|usa|europe|international|outside uganda|abroad)\b/);
if(has(/\b(maintenance|monthly|plans|subscription)\b/))i=13;
else if(has(/\b(momo|pay|paid|payment|pin|invoice)\b/))i=0;
else if(has(/\b(training|course|learn|classes)\b/))i=3;
else if(has(/school (website|site|web design)/))i=intl?5:2;
else if(has(/school|student|learner|attendance/))i=1;
else if(has(/website|web design|domain|hosting/))i=intl?5:6;
else if(has(/broken|repair|slow|crash|won't start/))i=4;
const codes=['','school','web',has(/windows/)?'windows':has(/repair|installation/)?'tech':'office','repair','web','web','','cv','retail','equipment','','',has(/web|site/)?'sitecare':has(/school|ngo|professional|organisation/)?'pro':has(/shop|clinic|business/)?'business':'basic'];
return {code:codes[i],intl:intl||i===5,answer:i<0?'Try a service name such as website, school system or laptop repair.':training[i][1]};
}
let questions=[],generation=0,topic;
function showTurn(from,text){
 const line=document.createElement('p');
 line.textContent=from+' · '+text;
 $('history').append(line);
 if($('history').children.length>8)$('history').firstChild.remove();
 $('history').scrollTop=$('history').scrollHeight;
}
function clearGuide(){
 generation++;questions=[];topic=null;
 $('history').replaceChildren();
 $('answer').hidden=true;$('pickService').hidden=true;$('askBtn').disabled=false;$('question').value='';
}
$('clearGuide').onclick=clearGuide;
$('aiMode').onchange=clearGuide;
$('ask').onsubmit=async e=>{
 e.preventDefault();
 const q=val('question').trim();
 if(!q)return;
 const result=answerFor(q);
 const sensitive=/@|(?:\d[ ()+-]*){8}|https?:|www\.|\b(?:pin|otp|password|passcode|momo|merchant|transaction|invoice|payment|paid|pay|bank|mtf-)\b/i;
 const a=$('pickService'),out=$('answer');
 out.hidden=false;
 if(sensitive.test(q)){
  a.hidden=true;out.textContent='Keep personal and payment details out of chat. For a payment check use the MoMo section below. Never share PINs or codes.';return;
 }
 const follow=/\b(it|that|those|this|these|also|price|costs?|included|include|hosting|support|demo|time|duration|charge|charges|renewals?|how much|how long|what else|what about|what if|in uganda|outside uganda|international)\b|^and /i.test(q);
 const pick=topic&&follow&&!/website|school|repair|monthly|training|laptop|maintenance|course|computer|\bcv\b|retail|supermarket|windows|excel|supply|equipment/i.test(q)?{...topic,intl:/\bin uganda\b/i.test(q)?false:topic.intl||result.intl}:result;
 if(pick.code)topic=pick;
 a.hidden=!pick.code;
 if(pick.code){
  const option=Array.from($('svc').options).find(o=>o.value===pick.code);
  a.textContent='Plan a request · '+option.text;
  a.onclick=()=>{hideForm();$('svc').value=pick.code;if(pick.intl)$('market').selectedIndex=1;else if(/\bin uganda\b/i.test(q))$('market').selectedIndex=0;update();$('svc').focus()};
 }
 if(!$('aiMode').checked){out.textContent=pick.answer;return}
 const turn=++generation;
 questions=[...questions,q].slice(-4);
 showTurn('You',q);$('question').value='';$('askBtn').disabled=true;
 out.textContent='Checking your question…';
 let reply;
 try{
  const res=await fetch('/api/assistant',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({questions}),signal:AbortSignal.timeout(17000)});
  if(res.ok)reply=(await res.json()).answer;
 }catch{}
 if(turn!==generation)return;
 $('askBtn').disabled=false;
 showTurn(reply?'AI':'Service guide',reply||pick.answer);
 out.textContent=reply?'Check the estimate above and confirm details with Moses.':'AI unavailable for this question. Showing the local service guide.';
};
const endpoint='https://docs.google.com/forms/d/e/1FAIpQLSceQlVzRBaEIvquLp1NJgo23J-yFVtRCwlYT8UwQrGLLj37CA/viewform';
function formWithReference(summary){
 const url=new URL(endpoint);
 url.searchParams.set('usp','pp_url');
 url.searchParams.set('entry.403452146','__other_option__');
 url.searchParams.set('entry.403452146.other_option_response',summary);
 return url;
}
$('checkMoMo').onsubmit=e=>{
 e.preventDefault();
 const code=val('invoiceRef').trim().toUpperCase();
 if(!/^MTF-[A-F0-9]{10}$/.test(code)){$('payHint').textContent='Use your agreed MTF reference, or contact Moses if your invoice has a different number.';return}
 const pay=formWithReference('Payment check '+code);
 $('payFormLink').href=pay.href;
 $('payFormLink').hidden=false;
 $('payHint').textContent='Check '+code+'. Keep Other selected and enter just your transaction ID in the final answer. Submission requests a manual check, never approval.';
};
$('invoiceRef').oninput=()=>{$('payFormLink').hidden=true;$('payHint').textContent=''};
function hideForm(){
 $('onlinePanel').hidden=true;
 $('embed').replaceChildren();
}
$('online').onclick=()=>{
 if(!update()){hideForm();return}
 const k=val('svc'),d=val('day');
 const desc=[ref,txt('svc'),txt('market'),$('market').selectedIndex===1?region:'',k==='web'?txt('features'):'',txt('mode'),d?d+' '+(val('slot')||'flexible')+' EAT':'Date flexible'].filter(Boolean).join(' · ');
 const u=formWithReference(desc);
 $('openFull').href=u.href;
 u.searchParams.set('embedded','true');
 const frame=document.createElement('iframe');
 frame.title='MosesTechFix service request';
 frame.referrerPolicy='no-referrer';
 frame.src=u.href;
 $('embed').replaceChildren(frame);
 $('refHint').textContent='Save '+ref+'. Your service and reference are filled in under Other. Leave that option selected. Enter your contact and requirements, then press Submit and wait for confirmation.';
 $('onlinePanel').hidden=false;
 $('onlineTitle').focus();
};
})();
