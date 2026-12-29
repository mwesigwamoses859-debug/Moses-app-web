(()=>{
const find=id=>document.getElementById(id)
const groups=["Supermarkets", "Hotels", "Schools", "Hospitals", "Factories", "Security companies", "Restaurants", "Small shops & retail"]
const views={browse:['vacancies'],account:['account'],directory:['directory'],alerts:['alerts'],first:['first','practice','more'],feedback:['feedback','stories'],employers:['employers','premium'],review:['review']}
function route(scroll=true){
 const hash=location.hash.slice(1)||'vacancies'
 const active=Object.keys(views).find(k=>views[k].includes(hash))||'browse'
 for(const [key,ids] of Object.entries(views)){
 for(const id of key==='browse'?['browse']:ids)find(id).hidden=key!==active
 }
 for(const a of find('tabs').children){
 if(a.hash==='#'+(hash==='premium'?'premium':views[active][0]))a.setAttribute('aria-current','page')
 else a.removeAttribute('aria-current')
 }
 if(scroll)(['more','practice','premium'].includes(hash)?find(hash):find('tabs')).scrollIntoView({block:'start'})
}
route(false)
window.addEventListener('hashchange',()=>route())
const types=['Advertising & media','Shops & retail','Sales & marketing','IT & administration','Education','Health','Hospitality','Delivery & transport','Skilled trades','Manufacturing','Agriculture','Other',...groups]
for(const t of types)for(const key of ['sector','category'])find(key).add(new Option(t,t))
const date=n=>new Date(Date.now()+10800000+n*86400000).toISOString().slice(0,10)
find('closes').min=date(0);find('closes').max=date(90)
const el=(tag,text)=>{const node=document.createElement(tag);node.textContent=text;return node}
let local=[],remote=[],me,companies=[],pending,timeout
const tell=s=>{clearTimeout(timeout);find('notice').textContent=s;timeout=setTimeout(()=>find('notice').textContent='',5500)}
const link=(title,url)=>{const a=el('a',title);a.href=url;if(url.startsWith('https:')){a.target='_blank';a.rel='noreferrer'}return a}
const button=(title,fn)=>{const b=el('button',title);b.onclick=async()=>{b.disabled=true;try{await fn()}catch(e){tell(e.message)}finally{b.disabled=false}};return b}
const data=f=>Object.fromEntries(new FormData(f))
async function api(action,values={}){
 const res=await fetch('/api/jobs',action?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...values,action})}:{cache:'no-store'})
 const d=await res.json()
 if(!res.ok)throw Error(d.error||'Please retry.')
 return d
}
function category(j){
 if(j.category)return j.category
 if(j.company==='Educate!')return 'Education'
 const t=j.role.toLowerCase()
 return [/advertis|creative|media|design/,/retail|cashier|shop/,/sales|marketing/,/\bit\b|admin|software|data |technolog/,/educat|teacher/,/health|nurse/,/hotel|cook/,/driver|logistic/,/technician|mechanic/,/factory|manufactur/,/farmer|agricult/].map((r,i)=>r.test(t)?types[i]:'').find(Boolean)||'Other'
}
const feedback=j=>{find('outcome').elements.vacancy.value=j.ref;location.hash='feedback';route();find('result').focus({preventScroll:true})}
const track=async(j,stage,saveOnly=false)=>{
 if(saveOnly&&(await api()).tracks.some(x=>x.ref===j.ref))return tell('Already in My Jobs.')
 await api('track',{ref:j.ref,role:j.role,area:j.area,company:j.company,stage})
 await refresh()
 if(stage==='Hired'){find('result').value='Hired';consent();feedback(j)}
 else tell(stage==='Remove'?'Removed from My Jobs.':'Updated My Jobs · '+stage)
}
let jp=0,dp=0
function paginate(id,n,page,size,change){
 const box=find(id)
 box.replaceChildren()
 if(n<=size)return
 const show=i=>{change(i);find(id==='jobPages'?'resultTitle':'found').scrollIntoView({block:'start'})}
 const prev=button('← Previous',()=>show(page-1)),next=button('Next →',()=>show(page+1))
 prev.disabled=page===0;next.disabled=(page+1)*size>=n
 box.append(prev,el('span',(1+page*size)+'–'+Math.min(n,(page+1)*size)+' of '+n),next)
}
function draw(){
 const box=find('matches'),list=[...local,...remote].sort((a,b)=>Number(!b.external&&!!b.featured)-Number(!a.external&&!!a.featured)).filter(j=>(!j.until||Date.parse(j.until)>Date.now())&&(!j.closes||j.closes>=date(0)))
 const matches=list.filter(j=>[j.role,j.company,j.details].join(' ').toLowerCase().includes(find('query').value.toLowerCase().trim())&&j.area.toLowerCase().includes(find('area').value.toLowerCase().trim())&&(!find('sector').value||find('sector').value===j.category||({'Shops & retail':['Supermarkets','Small shops & retail'],Hospitality:['Hotels','Restaurants'],Health:['Hospitals'],Education:['Schools'],Manufacturing:['Factories']}[find('sector').value]||[]).includes(j.category))&&(!find('entry').checked||['No degree required','School leavers welcome'].includes(j.entry)))
 box.replaceChildren()
 if(!matches.length)box.append(el('p',find('entry').checked?'No matching roles explicitly welcome school leavers or waive degree requirements right now. Check the apprenticeship portal below.':list.length?'No matches. Try another area or remove a filter.':'No vacancies loaded yet. Check the employer directory below.'))
 jp=Math.max(0,Math.min(jp,Math.ceil(matches.length/6)-1))
 find('resultTitle').textContent='Open vacancies · '+matches.length
 paginate('jobPages',matches.length,jp,6,i=>{jp=i;draw()})
 for(const j of matches.slice(jp*6,jp*6+6)){
 const card=el('article',''),actions=el('div','')
 actions.className='actions'
 card.append(el('small',(!j.external&&j.featured?'SPONSORED · ':'')+(j.reviewed?'CHECKED '+j.reviewed:j.external?'EMPLOYER SITE':'LOCALLY REVIEWED')+' · '+j.category),el('h3',j.role),el('strong',j.company+' · '+j.area),el('p',[j.kind,j.entry,j.pay,j.reviewed?'Live refresh unavailable. Confirm this vacancy on the employer site.':j.closes?'Closes '+j.closes+(j.deadlineTime?' at '+j.deadlineTime:'')+' EAT':'Check deadline on employer site'].filter(Boolean).join(' · ')))
 if(j.details)card.append(el('p',j.details))
 card.append(j.external?link('View original and apply ↗',j.apply):link('Apply directly · '+j.apply,j.apply.includes('@')?'mailto:'+j.apply:'tel:'+j.apply.replace(/[ -]/g,'')),el('p','Ref '+j.ref+' · Got the job? Tell us below.'))
 actions.append(button('Save job',async()=>{if(!me){pending=j;location.hash='account';tell('Sign in as an applicant to save this job.');return}if(me.kind!=='Applicant')return tell('Use an applicant account to save jobs.');await track(j,'Saved',true)}),button('Feedback',()=>feedback(j)),link('Share via WhatsApp','https://wa.me/?text='+encodeURIComponent(j.role+' · '+j.company+' · '+j.area+' '+(j.external?j.apply:location.origin+'/jobs?q='+encodeURIComponent(j.role)))))
 const details=el('details',''),summary=el('summary',''),label=el('span','')
 const [source,title,company]=card.children
 label.append(title,company);summary.append(label,source)
 details.append(summary,...Array.from(card.children),actions)
 card.append(details);box.append(card)
 }
}
const reset=()=>{jp=0;for(const k of ['area','query','sector'])find(k).value='';find('entry').checked=false;draw()}
find('reset').onclick=reset
find('starter').onclick=()=>{reset();find('entry').checked=true;draw()}
const params=new URLSearchParams(location.search)
find('area').value=params.get('district')||''
find('query').value=params.get('q')||''
for(const k of ['area','query','sector','entry'])find(k).oninput=()=>{jp=0;draw()}
fetch('/api/openings?network=5',{cache:'no-store'}).then(r=>r.json()).then(d=>{
 remote=[...d.jobs,...(d.dated||[])].map(j=>({...j,category:category(j)}));directory()
 find('feed').textContent=d.sources.length?'Checked '+d.sources.length+' employer sources · '+new Date(d.checked).toLocaleString('en-GB',{timeZone:'Africa/Kampala'})+' EAT · Listings can change. Confirm eligibility on the original page.':'Employer feeds unavailable. Check links below.'
 draw()
}).catch(()=>find('feed').textContent='Employer feeds unavailable. Check links below.')
fetch('/api/academy?jobs=1',{cache:'no-store'}).then(r=>r.json()).then(d=>{
 if(!Array.isArray(d.jobs))throw Error()
 local=d.jobs;draw();directory()
 if(d.stories.length)find('stories').append(el('h2','Hiring stories shared by applicants'))
 for(const x of d.stories)find('stories').append(el('article',x.body))
}).catch(()=>find('matches').before(el('p','Local vacancies unavailable. Please refresh.')))
const network=[
 [
  "Carrefour Uganda",
  "Supermarkets",
  "Uganda",
  "Follow the recruitment portal and select Uganda.",
  "https://www.carrefouruganda.com/careers"
 ],
 [
  "K Hotels",
  "Hotels",
  "Entebbe, Wakiso",
  "Front office, housekeeping, kitchen and guest services.",
  "https://khotels.ug/careers/"
 ],
 [
  "Masindi Hotel",
  "Hotels",
  "Masindi",
  "Check the hotel’s current jobs page.",
  "https://www.masindihotel.com/jobs"
 ],
 [
  "Horizon International School",
  "Schools",
  "Jinja",
  "Teaching and school recruitment.",
  "https://horizon.ac.ug/careers"
 ],
 [
  "International School of Uganda",
  "Schools",
  "Lubowa, Wakiso",
  "Teaching and support staff opportunities.",
  "https://www.isu.ac.ug/work-at-isu/employment-opportunities"
 ],
 [
  "Mildmay Uganda",
  "Hospitals",
  "Uganda",
  "Clinical and non-clinical careers.",
  "https://careers.mildmay.or.ug/"
 ],
 [
  "Marie Stopes Uganda",
  "Hospitals",
  "Uganda",
  "Health centres and medical services.",
  "https://www.mariestopes.or.ug/careers/vacancies/"
 ],
 [
  "Napas Agro Processors",
  "Factories",
  "Kira, Wakiso",
  "Agro-processing and manufacturing.",
  "https://www.napas.co.ug/jobs-careers/"
 ],
 [
  "Corporate Security Services (U) Ltd",
  "Security companies",
  "Kampala",
  "Guarding assignments and general applications.",
  "https://corporatesecug.com/careers"
 ],
 [
  "Noble Security Services",
  "Security companies",
  "Uganda",
  "Check vacancies or express interest in future work.",
  "https://noblesecurity.co.ug/careers"
 ],
 [
  "Café Javas",
  "Restaurants",
  "Uganda",
  "Restaurant applications and staff recruitment.",
  "https://cafejavas.co.ug/user/career"
 ],
 [
  "Endiro Coffee",
  "Restaurants",
  "Uganda",
  "Café roles and internships. Choose a Uganda location.",
  "https://www.endirocoffee.com/careers"
 ],
 [
  "Abanista Uganda",
  "Small shops & retail",
  "Uganda",
  "Retail and online sales careers.",
  "https://www.abanista.com/ug/about/careers"
 ],
 [
  "St Mary’s Hospital Lacor",
  "Hospitals",
  "Gulu",
  "Check the date of each recruitment announcement.",
  "https://www.lacorhospital.org/"
 ],
 [
  "Mukwano Industries",
  "Factories",
  "Uganda",
  "Manufacturing and operations.",
  "https://www.mukwano.com/careers"
 ],
 [
  "Kakira Sugar",
  "Factories",
  "Kakira, Jinja",
  "Check each closing date. Previous adverts remain visible.",
  "https://kakirasugar.com/jobs-listing/"
 ],
 [
  "CURE Uganda",
  "Hospitals",
  "Mbale",
  "Children’s hospital. Check that the role is based in Uganda.",
  "https://uganda.cure.org/about/careers/"
 ],
 [
  "Joint Medical Store",
  "Health",
  "Uganda",
  "Health supply chain and distribution.",
  "https://jms.co.ug/careers"
 ],
 [
  "Educate!",
  "Education",
  "Uganda",
  "Search Uganda-based education programme roles.",
  "https://job-boards.greenhouse.io/educate"
 ],
 [
  "Dorndadda",
  "Small shops & retail",
  "Kisementi, Kampala",
  "Gift shop. Use the open positions section.",
  "https://dorndadda.com/careers/"
 ],
 [
  "Ofumbi",
  "Small shops & retail",
  "Kampala",
  "Fashion retail. Check the closing date before applying.",
  "https://ofumbi.com/pages/careers"
 ],
 [
  "GoldPlus Uganda",
  "Small shops & retail",
  "Wilson Road, Kampala",
  "Electronics showroom and retail careers.",
  "https://shopgoldplus.com/careers"
 ]
].map(([name,group,area,bio,url])=>({name,group,area,bio,url}))
for(const g of [...groups,'Other sectors','Verified local profiles'])find('industry').add(new Option(g,g))
const sources=[
 ['Standard Bank Group','Banking','https://careers.smartrecruiters.com/StandardBankGroup'],
 ['GiveDirectly','Cash assistance','https://job-boards.greenhouse.io/givedirectly'],
 ['One Acre Fund','Agriculture','https://job-boards.greenhouse.io/oneacrefunduganda'],
 ['SNV','Development','https://careers.smartrecruiters.com/SNV'],
 ['SGS','Testing and inspection','https://careers.smartrecruiters.com/SGS'],
 ['Education Development Center','Education','https://careers.smartrecruiters.com/EducationDevelopmentCenter']
].map(([name,bio,url])=>({name,bio,url,area:'Uganda · Check locations on site'}))
function directory(){
 const box=find('companies');box.replaceChildren()
 const rows=[];const selected=find('industry').value
 for(const j of [...companies,...network,...sources]){
 const group=groups.includes(j.group)?j.group:(!j.url?'Verified local profiles':'Other sectors')
 if(selected&&selected!==group)continue
 if(![j.name,j.bio,j.area,j.group,group].join(' ').toLowerCase().includes(find('lookup').value.toLowerCase().trim()))continue
 const c=el('article','')
 c.append(el('small',j.url?group+' · Public website':'Verified by MosesTechFix'),el('h3',j.name),el('strong',j.area),el('p',j.bio))
 if(j.url)c.append(link('Visit employer site ↗',j.url))
 if([...remote,...local].some(x=>x.company===j.name))c.append(button('View listed jobs',()=>{reset();find('query').value=j.name;draw();location.hash='vacancies'}));rows.push(c)
 }
 dp=Math.max(0,Math.min(dp,Math.ceil(rows.length/8)-1))
 box.append(...rows.slice(dp*8,dp*8+8));paginate('companyPages',rows.length,dp,8,i=>{dp=i;directory()})
 find('found').textContent=rows.length+' results · '+(selected||'All sectors')
 if(!box.children.length)box.append(el('p','No matching employers yet.'))
}
find('lookup').oninput=find('industry').onchange=()=>{dp=0;directory()}
find('sectorBrowse').onclick=()=>{dp=0;find('lookup').value='';find('industry').value=groups.includes(find('sector').value)?find('sector').value:'';directory()}
find('showSector').onclick=()=>{reset();find('sector').value=groups.includes(find('industry').value)?find('industry').value:'';draw()}
directory()
async function refresh(){
 const d=await api();me=d.user;companies=d.directory;directory()
 find('desk').hidden=!me;find('login').hidden=!!me
 const box=find('tracker');box.replaceChildren()
 if(!me)return
 const emp=me.kind==='Employer',f=find('profile')
 find('identity').textContent=me.uid+' · '+me.kind+(emp&&me.name?' · '+me.status:'')
 find('business').hidden=!emp
 find('who').textContent=emp?'Business name':'Name or nickname'
 find('about').textContent=emp?'Public business description':'Private skills and target role'
 for(const k of ['name','area','bio','contact'])f.elements[k].value=me[k]||''
 for(const k of ['contact','publish'])f.elements[k].required=emp
 f.elements.publish.checked=false;find('edit').open=!me.name
 if(emp){
 box.append(link('Post a vacancy','#employers'))
 if(me.name)find('vacancy').elements.company.value=me.name
 for(const j of d.posts){const c=el('article',j.role+' · '+j.ref+' · '+(date(0)>j.closes?'Expired':j.status))
 if(['Pending','Open'].includes(j.status))c.append(button('Close vacancy',async()=>{await api('close',{ref:j.ref});local=local.filter(x=>x.ref!==j.ref);draw();await refresh()}))
 box.append(c)}
 }else{
 box.append(el('h3','My applications · '+d.tracks.length))
 if(!d.tracks.length)box.append(link('Browse vacancies to save a job','#vacancies'))
 for(const j of d.tracks){
 const c=el('article',''),s=el('select','')
 for(const v of ['Saved','Applied','Interview','Hired','Unsuccessful','Remove'])s.add(new Option(v,v))
 s.value=j.stage;s.setAttribute('aria-label','Stage for '+j.role)
 c.append(el('strong',j.role+' · '+j.company+' · '+j.area),el('p',j.ref),link('Find current listing','/jobs?q='+encodeURIComponent(j.role)+'#vacancies'),s,button('Update',()=>track(j,s.value)));rows.push(c)
 }
 }
}
for(const id of ['login','profile'])find(id).onsubmit=async e=>{
 e.preventDefault();const f=e.target,o=f.querySelector('output')
 try{await api(id==='login'?e.submitter?.value||'login':'profile',data(f));f.reset();o.textContent='';await refresh();tell('Account updated.')
 if(pending&&me.kind==='Applicant'){const j=pending;pending=null;await track(j,'Saved',true)}
 }catch(err){o.textContent=err.message}
}
find('logout').onclick=async()=>{try{await api('logout');location.reload()}catch(e){tell(e.message)}}
refresh().catch(()=>tell('Could not load Jobs account. Please refresh.'))
async function review(){
 if(location.hash!=='#review')return
 const box=find('checks');find('review').hidden=false;find('review').scrollIntoView()
 try{
 const d=await api('review');box.replaceChildren()
 if(!d.profiles.length)box.textContent='No business profiles submitted.'
 for(const j of d.profiles){
 const c=el('article',''),label=el('label',''),check=el('input','')
 check.type='checkbox';label.append(check,' I independently checked this profile.')
 c.append(el('h3',j.name+' · '+j.status),el('p',j.area+' · '+j.bio),el('p','Private contact · '+j.contact),label)
 for(const status of ['Verified','Rejected'])c.append(button(status,async()=>{await api('decision',{uid:j.uid,revision:j.revision,status,confirm:check.checked});await review();await refresh()}))
 box.append(c)}
 }catch(e){box.textContent=e.message}
}
window.addEventListener('hashchange',review);review()
find('featureRequest').onsubmit=e=>{
 e.preventDefault()
 const ref=find('featureRef').value.trim().toUpperCase()
 if(!/^JOB-[A-F0-9]{14}$/.test(ref))return tell('Enter your vacancy reference from the free listing submission.')
 location.href='https://wa.me/256708262179?text='+encodeURIComponent('Hello Moses, I would like to enquire about the UGX 20,000 featured Uganda Jobs advert for '+ref+'. Please confirm eligibility, availability and payment instructions before I pay.')
}
find('ask').onsubmit=e=>{
 e.preventDefault();const d=data(e.target),area=d.district.trim()
 if(!area)return tell('Enter your district.')
 location.href='https://wa.me/256708262179?text='+encodeURIComponent('Hello Moses, please send me WhatsApp job alerts for '+area+' district'+(d.role?' in '+d.role:'')+'. I agree to receive these alerts until I send STOP. '+location.origin+'/jobs?district='+encodeURIComponent(area))
}
const questions=[
 ['Tell us about yourself.','Give one relevant skill, a real example and why you want this role.'],
 ['A customer says their change is wrong. What would you do?','Explain how you would listen, check the receipt, recount the money and involve a supervisor if needed.'],
 ['How would you promote a product to someone who has never used it?','Ask about the customer’s needs. Explain one useful benefit honestly and check their understanding.'],
 ['Tell us about a mistake you corrected.','Describe what you did, how you fixed it and how you prevented it happening again.'],
 ['What experience can you bring to your first job?','Choose a school, volunteer or home responsibility. Explain the task and a result you can demonstrate.']]
let qi=0
function practice(){const [q,h]=questions[qi];find('prompt').textContent=(qi+1)+' / '+questions.length+' · '+q;find('hint').open=false;find('hint').querySelector('p').textContent=h;find('practice').querySelector('textarea').value=''}
find('next').onclick=()=>{qi=(qi+1)%questions.length;practice()};practice()
const consent=()=>{const show=find('result').value==='Hired';find('consent').style.display=show?'block':'none';if(!show)find('outcome').elements.share.checked=false}
find('result').onchange=consent
for(const action of ['vacancy','outcome']){
 const form=find(action)
 form.onsubmit=async e=>{
 e.preventDefault()
 const button=form.querySelector('button'),out=form.querySelector('output')
 if(button.disabled)return
 button.disabled=true;out.textContent='Submitting…'
 try{
 const r=await fetch('/api/academy',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action,...Object.fromEntries(new FormData(form))})})
 const d=await r.json()
 if(!r.ok||!d.ref)throw Error(d.error||'Submission not confirmed.')
 form.reset();consent();if(action==="vacancy")refresh().catch(()=>{})
 out.textContent='Saved · '+d.ref+(action==='vacancy'?' · Awaiting review. Save your reference.':' · Thank you. Save this reference for corrections.')
 if(action==='vacancy'){const field=find('featureRef');field.value=d.ref;out.append(document.createTextNode(' · '),link('Optional featured advert','#premium'));}
 }catch(error){out.textContent=error.message+' If unsure, contact Moses before resubmitting.'}
 finally{button.disabled=false}
 }
}
})()
