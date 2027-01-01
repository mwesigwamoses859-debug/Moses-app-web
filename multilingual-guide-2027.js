(()=>{
const travel=false, ui=[["English","Ask a question","Choose a topic or type a question. Leave out private details.","Ask","Request a quote","I’m unsure. Choose a topic or contact the team.","Close","Confirm dates, inclusions and final price with Augur.","Plan a trip","Group totals for 3 days"],["Français","Poser une question","Choisissez un sujet ou posez une question sans données personnelles.","Envoyer","Demander un devis","Je ne suis pas sûr. Choisissez un sujet ou contactez l’équipe.","Fermer","Confirmez les dates, les prestations et le tarif avec Augur.","Planifier un voyage","Total du groupe pour 3 jours"],["Kiswahili","Uliza swali","Chagua mada au uliza swali. Usiandike taarifa binafsi.","Uliza","Omba bei","Sina uhakika. Chagua mada au wasiliana nasi.","Funga","Thibitisha tarehe, huduma na bei na Augur.","Panga safari","Jumla ya kundi kwa siku 3"],["Luganda","Buuza ekibuuzo","Londa omutwe oba buuza ekibuuzo. Towandiika bikwata ku bulamu bwo obw’ekyama.","Buuza","Saba ebbeeyi","Sikakasa. Londa omutwe oba tuukirira ttiimu.","Ggalawo","Kakasa ennaku, ebirimu n’ebbeeyi ne Augur.","Tegeka olugendo","Omugatte gw’ekibinja okumala ennaku 3"]], topics=[["web website websites design redesign site internet sites domaine hosting domaine tovuti omukutu yintaneeti","Website","Site web","Tovuti","Omukutu","Uganda · UGX 400,000+ including first-year hosting and domain. Renewals extra.","Ouganda · Dès 400 000 UGX, domaine et hébergement inclus la première année. Renouvellement en supplément.","Uganda · Kuanzia UGX 400,000 pamoja na jina la tovuti na hosting mwaka wa kwanza. Uhuishaji hulipiwa.","Uganda · Okuva ku UGX 400,000. Erinnya ly’omukutu ne hosting birimu omwaka ogusooka. Okuzza obuggya kusasulirwa."],["school schools management system reports student logiciel ecole scolaire shule mfumo essomero amasomero abayizi","School software","Gestion scolaire","Mfumo wa shule","Enkola y’essomero","Uganda setup UGX 500,000. Hosting and support separate.","Installation en Ouganda 500 000 UGX. Hébergement et assistance en supplément.","Usanidi Uganda UGX 500,000. Hosting na usaidizi hulipiwa kando.","Okuteekawo mu Uganda UGX 500,000. Hosting n’obuyambi bisasulirwa byokka."],["excel academy course courses online training learn class lessons formation apprendre cours masomo mafunzo jifunza okuyiga emisomo ssomo","Academy","Formation","Mafunzo","Emisomo","Try a free lesson. Live online classes cost UGX 200,000 per course.","Essayez une leçon gratuite. Cours en direct en ligne à 200 000 UGX par formation.","Jaribu somo bila malipo. Kozi ya moja kwa moja mtandaoni ni UGX 200,000.","Gezaako essomo ery’obwereere. Buli musomo ogusomesebwa butereevu ku yintaneeti gwa UGX 200,000."],["repair repairs broken laptop slow fix screen panne reparation reparer ordinateur matengenezo kukarabati kompyuta okuddaabiriza kompyuta","Repair","Réparation","Matengenezo","Okuddaabiriza","Describe the fault and town. Price follows inspection and your approval comes before repair.","Indiquez la panne et la ville. Devis après diagnostic, réparation avec votre accord.","Eleza tatizo na mji. Bei baada ya ukaguzi, kazi baada ya idhini yako.","Nnyonnyola ekizibu n’ekibuga. Tukukebera kompyuta, ne tukutegeeza ebbeeyi nga tetunnagiddaabiriza."],["support monthly maintenance assistance mensuelle mensuel usaidizi mwezi obuyambi omwezi","IT support","Assistance IT","Usaidizi wa IT","Obuyambi bwa IT","From UGX 120,000 monthly. Tell us how many computers you use.","Dès 120 000 UGX par mois. Combien de postes utilisez-vous ?","Kuanzia UGX 120,000 kwa mwezi. Mna kompyuta ngapi?","Okuva ku UGX 120,000 buli mwezi. Mulina kompyuta mmeka?"]];
const anchor=document.querySelector(travel?'.hero-actions':'.heroActions');
if(!anchor)return;
const host=document.createElement('div');
anchor.after(host);
const root=host.attachShadow({mode:'open'});
root.innerHTML=`<style>
:host{display:block;margin:12px 0;font:16px/1.5 system-ui}
button,select,input,a{font:inherit;border-radius:14px;padding:9px 13px;border:1px solid #bed4dd;color:#123445;background:white;cursor:pointer}
button:hover,a:hover{background:#def6f1}
dialog{width:min(390px,84vw);max-height:80dvh;padding:18px;border:none;border-radius:22px;color:#123445;background:#f7fbfe;text-align:left}
dialog::backdrop{background:#061e35a8}
header,form,section{display:flex;gap:6px;flex-wrap:wrap;justify-content:space-between}
section{justify-content:flex-start}input{min-width:0;flex:1;cursor:text}
p{margin:14px 0}article{background:#e2f3ef;padding:12px;border-radius:12px;margin:12px 0}
a,form button{display:block;background:#075566;color:white;text-align:center}a:hover{color:#075566}strong{display:block;margin-top:14px}
</style><button id="launch" aria-haspopup="dialog"></button><dialog><header><select aria-label="Language"></select><button id="close">×</button></header><strong></strong><p></p><section></section><form><input maxlength="280" autocomplete="off"><button></button></form><article role="status"></article><a></a></dialog>`;
const el=s=>root.querySelector(s), lang=el('select'), box=el('dialog'), field=el('input');
ui.forEach(row=>lang.add(new Option(row[0])));
lang.selectedIndex=Math.max(0,['en','fr','sw','lg'].indexOf(navigator.language.slice(0,2)));
const words=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').match(/[a-z]+/g)||[];
// Character n-gram nearest neighbour retrieval, grouped by service.
function vector(w){return new Set(('^'+w+'$').split('').slice(0,-2).map((_,i)=>('^'+w+'$').slice(i,i+3)))}
const examples=topics.map(t=>words(t[0]).map(vector));
function infer(q){
const scores=examples.map((group,i)=>[i,words(q).reduce((sum,w)=>{
const v=vector(w),best=Math.max(...group.map(g=>[...v].filter(x=>g.has(x)).length/Math.sqrt(v.size*g.size)));
return sum+(best>=.72?best:0)},0)*(travel&&i===4?.4:1)]);
scores.sort((a,b)=>b[1]-a[1]);return scores[0][1]>scores[1][1]?scores[0][0]:-1}
function answer(i){
const n=lang.selectedIndex,u=ui[n],t=topics[i],link=el('a'),a=el('article');
a.hidden=i===null;
a.textContent=t?t[n+1]+' · '+(travel&&i<3?u[9]+' · ':'')+t[n+5]+(travel?' '+u[7]:''):u[5];
link.href=travel?(i===3?'/school-trips':'/booking-request'):i===2?'/academy#start-here':'/instant-quote';
link.textContent=travel&&i===3||!travel&&i===2?t[n+1]+' →':u[travel?8:4]+' →';
}
function render(){
const n=lang.selectedIndex,u=ui[n],name=travel?'Augur AI':'Moses AI';
box.lang=['en','fr','sw','lg'][n];box.setAttribute('aria-label',name);
el('#launch').textContent='🌐 '+name+' · '+u[1];el('strong').textContent=name;
el('#close').setAttribute('aria-label',u[6]);el('p').textContent=u[2];field.setAttribute('aria-label',u[1]);el('form button').textContent=u[3];
el('section').replaceChildren(...topics.map((t,i)=>{const b=document.createElement('button');b.textContent=t[n+1];b.onclick=()=>answer(i);return b}));
field.value='';answer(null)}
el('#launch').onclick=()=>box.showModal();el('#close').onclick=()=>box.close();box.onclose=render;
el('form').onsubmit=e=>{e.preventDefault();answer(infer(field.value))};lang.onchange=render;render();
})();