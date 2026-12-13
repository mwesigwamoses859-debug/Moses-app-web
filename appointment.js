(()=>{
const $=id=>document.getElementById(id),val=id=>$(id).value,txt=id=>$(id).selectedOptions[0]?.text||'',params=new URLSearchParams(location.search);
const labels=["Restaurant websites","Hotels & lodges","Real estate","Churches","Schools","Supermarkets","CV writing","Computer supply"];
if([...$('svc').options].some(o=>o.value===params.get('service')))$('svc').value=params.get('service');
if(params.has('sector')&&labels[params.get('sector')])$('brief').value=String(labels[params.get('sector')])+' project: ';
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
amount=({web:$('features').selectedIndex?0:intl?500000:400000,school:intl?800000:500000,office:intl?0:300000,windows:intl?0:150000,tech:intl?0:500000})[k];
terms=k==='web'?'First year domain and hosting included in standard package. Renewals and extras separate.':k==='school'?'One-time development fee. Confirm modules, hosting and support separately.':amount?'Confirm course dates and availability.':'Scope and cost to be agreed before work begins.';
$('cost').textContent=(amount?'UGX '+amount.toLocaleString('en-US'):'Request an itemised quote')+'\n'+terms;
const d=val('day'),t=val('slot'),invalid=d&&(d<today()||$('slot').options.length<2||(t&&d+'T'+t<=now().slice(0,16)));
$('warn').textContent=invalid?'Choose a future working day and available time, or clear the date.':'';
message=['MosesTechFix request '+ref,txt('svc')+' / '+txt('market'),k==='web'?txt('features'):'',val('client'),val('brief'),$('cost').textContent,txt('mode'),d?d+' '+(t||'flexible')+' EAT':'Date flexible','Please confirm the scope, price and appointment.'].filter(Boolean).join('\n');
$('receipt').textContent=message;
for(let id of ['wa','mail']){$(id).hidden=!!invalid;$(id).href=(id==='wa'?'https://wa.me/256708262179?text=':'mailto:mosestechfixsolutions@gmail.com?subject='+ref+'&body=')+encodeURIComponent(message)}
$('pdf').disabled=!!invalid;return !invalid}
$('day').oninput=times;document.addEventListener('input',update);document.addEventListener('change',update);times();update();
for(let id of ['wa','mail'])$(id).onclick=e=>{if(!update())e.preventDefault()};
$('pdf').onclick=()=>{
if(!update())return;
const lines=['MOSESTECHFIX SOLUTIONS','Preliminary estimate  /  '+today(),'Nansana, Uganda    +256 708 262 179','mosestechfixsolutions@gmail.com','',...message.split('\n'),'','For discussion only. No payment is due on this estimate.'].flatMap(l=>l.replace(/[^ -~]/g,' ').match(/.{1,74}(?:\s|$)|.{1,74}/g)||['']);
let stream='0.05 0.19 0.34 rg 0 725 595 117 re f\n';
lines.slice(0,36).forEach((l,i)=>{stream+=(i<4?'1 1 1':'0.05 0.19 0.34')+' rg BT /F '+(i===0?20:11)+' Tf 46 '+(805-i*20-(i>3?22:0))+' Td ('+l.replace(/[()\\]/g,'\\$&')+') Tj ET\n'});
const obj=['<< /Type /Catalog /Pages 2 0 R >>','<< /Type /Pages /Kids [3 0 R] /Count 1 >>','<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F 4 0 R >> >> /Contents 5 0 R >>','<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>','<< /Length '+stream.length+' >>\nstream\n'+stream+'endstream'];let pdf='%PDF-1.4\n',x='xref\n0 6\n0000000000 65535 f \n';obj.forEach((o,i)=>{x+=String(pdf.length).padStart(10,'0')+' 00000 n \n';pdf+=(i+1)+' 0 obj\n'+o+'\nendobj\n'});pdf+=x+'trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n'+pdf.length+'\n%%EOF';let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([pdf],{type:'application/pdf'}));a.download=ref+'.pdf';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)};
const training=[["mobile money merchant code pay payment invoice momo deposit pin","For an agreed invoice only, use MTN MoMoPay merchant 551052. Confirm the merchant name and amount first. Never share a PIN."],["school system school fees reports school management student records attendance school database learner marks","Uganda school management development is UGX 500,000 once. International development is UGX 800,000. Ask about hosting, support and a demonstration."],["school website admissions website developer school web design parents prospectus school site","A standard public school website costs UGX 400,000 in Uganda with first-year hosting and domain. Student records require a separate school management system."],["course training teach classes learn classes windows excel office word practical microsoft lessons repair class computer classes","In Uganda, Office 365 costs UGX 300,000, Windows training UGX 150,000 and the repair course UGX 500,000. Ask Moses about dates."],["repair repairs fixing broken laptop pc computer repair printer issues hardware technician boot faulty troubleshoot wont start crashes screen slow keyboard virus desktop","Select Computer repair. Include the model, symptoms and location. Labour and parts are quoted separately after assessment. Do not include passwords."],["international remote kenya rwanda tanzania sudan canada uk america usa europe outside uganda international website abroad foreign overseas","The international business website package is UGX 500,000, with first-year hosting and domain registration. Confirm time zone and any extra features."],["website websites web page design domain online hosting developer portfolio site development business restaurant hotel church website cost price uganda","A standard Uganda business website costs UGX 400,000 with first-year hosting and domain. The international rate is UGX 500,000. Renewals and custom features are separate."],["hours open location address office nansana where visit wakiso kampala time book schedule appointment sunday saturday","Moses is based in Nansana. Request a time Monday to Friday 9am–6pm or Saturday 10am–4pm Uganda time. Wait for confirmation."],["curriculum vitae cv resume cover letter job application write cv","Choose CV writing. Share a vacancy link, work history and deadline. Ask for a quote before sending documents."],["supermarket system till stock cashier retail sales inventory barcode pos","Choose Supermarket management. Tell Moses about your tills, branches and receipt printers for a custom proposal."],["supply purchase equipment procurement desktop buy laptop installation purchase computer supplier computers quotation","Choose Computer supply and installation. Give a budget, quantity, software and town. Confirm equipment, warranty, setup and transport in writing."],["review testimonial reviews feedback google","The Review us on Google link at the bottom opens the review form. Please share only your own experience."],["whatsapp contact telephone call email phone number owner moses","WhatsApp or call 0708 262 179. Email mosestechfixsolutions@gmail.com. To share an estimate, use the send buttons above."]];
const words=s=>s.toLowerCase().match(/[a-z0-9]+/g)||[];
const documents=training.map(([s])=>new Set(words(s)));
const weights=new Map([...new Set(documents.flatMap(d=>[...d]))].map(w=>[w,Math.log((1+training.length)/(1+documents.filter(d=>d.has(w)).length))+1]));
function answerFor(s){
const q=[...new Set(words(s))].filter(w=>weights.has(w));
const rank=documents.map((d,i)=>({i,score:q.reduce((total,w)=>total+(d.has(w)?weights.get(w)**2:0),0)/Math.sqrt(d.size)})).sort((a,b)=>b.score-a.score);
return !q.length||rank[0].score===rank[1].score?'Please add a little detail, such as website, repair, course or payment. You can also send your question to Moses above.':training[rank[0].i][1]
}
$('ask').onsubmit=e=>{e.preventDefault();$('answer').hidden=false;$('answer').textContent=answerFor(val('question'))};
})();