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
$('ask').onsubmit=e=>{e.preventDefault();let s=val('question').toLowerCase(),a=$('answer');a.hidden=false;a.textContent=[
[/pay|momo|merchant/,'Use the payment section only after confirming your invoice. Never share a PIN.'],
[/school.*(system|management|records)|student/,'School management development costs UGX 500,000 in Uganda or UGX 800,000 internationally. Ask for a demo using sample data.'],
[/course|train|learn|class/,'Office 365 costs UGX 300,000, Windows UGX 150,000 and repair training UGX 500,000 in Uganda. Ask about dates.'],
[/repair|laptop|printer|broken/,'Choose Computer repair above. Include the model, fault, location and when it started. Labour and parts need a quote.'],
[/web|site|domain|hosting/,'Standard websites cost UGX 400,000 in Uganda or UGX 500,000 internationally, including first-year hosting and domain. Renewal and custom features are extra.'],
[/hour|where|open|location|visit/,'Based in Nansana. Request a time Monday to Friday 9am–6pm or Saturday 10am–4pm, Uganda time.']
].find(([re])=>re.test(s))?.[1]||'Please include your question in the request above or ask MosesTech AI. Moses confirms all appointments and prices.'};
})();