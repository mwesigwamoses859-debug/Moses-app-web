// Only public recruiting boards. Return short metadata and let the employer handle applications.
const boards=[
 ['Educate!','educate'],['One Acre Fund','oneacrefunduganda'],['GiveDirectly','givedirectly'],
 ['Standard Bank Group','StandardBankGroup',true],['SGS','SGS',true],
 ['SNV','SNV',true],['Education Development Center','EducationDevelopmentCenter',true]
]
async function read([company,key,smart]){
 const url=smart?'https://api.smartrecruiters.com/v1/companies/'+key+'/postings?country=ug&limit=100':'https://boards-api.greenhouse.io/v1/boards/'+key+'/jobs?content=true'
 const res=await fetch(url,{headers:{Accept:'application/json'},signal:AbortSignal.timeout(6500)})
 if(!res.ok)throw Error()
 const data=await res.json(),out=[]
 for(const row of smart?data.content:data.jobs){
 const area=smart?[row.location?.city,'Uganda'].filter(Boolean).join(', '):row.location?.name||''
 const role=smart?row.name:row.title
 if(!role||/future opportunities|talent pool|expression of interest/i.test(role)||!/^[-a-z0-9]+$/i.test(String(row.id||'')))continue
 if(smart?row.location?.country?.toLowerCase()!=='ug':!(/\b(Uganda|Kampala)\b/i.test(area)||key==='oneacrefunduganda'))continue
 const apply=smart?'https://jobs.smartrecruiters.com/'+key+'/'+row.id:'https://job-boards.greenhouse.io/'+key+'/jobs/'+row.id
 const body=(row.content||'').replace(/&lt;.*?&gt;|<[^>]*>|&nbsp;|&amp;nbsp;/gi,' ').replace(/\s+/g,' ')
 const deadline=body.match(/(?:application deadline|closing date|apply by)\s*[:–-]?\s*(\d{1,2} [a-z]+ 20\d\d)/i)
 const end=deadline&&Date.parse(deadline[1]+' 23:59:59 GMT+0300')
 if(end&&end<Date.now())continue
 const closes=end?new Date(end).toISOString().slice(0,10):''
 out.push({company,area:area||'Uganda',role,apply,closes,ref:key+'-'+row.id,kind:row.typeOfEmployment?.label||'Employer listing',external:true,entry:/\b(no degree required|no degree necessary|school leavers? welcome)\b/i.test(body)?'No degree required':''})
 }
 return out
}
// Check the employer's public hiring signals on every refresh. Never infer jobs from talent pools.
const pages=[
 ['GoldPlus Uganda','Wilson Road, Kampala','Small shops & retail','https://shopgoldplus.com/careers','goldplus'],
 ['Dorndadda','Kisementi, Kampala','Small shops & retail','https://dorndadda.com/careers/','dorndadda'],
 ['K Hotels','Entebbe, Wakiso','Hotels','https://khotels.ug/careers/','khotels'],
 ['Horizon International School','Jinja','Schools','https://horizon.ac.ug/careers','horizon'],
 ['Corporate Security Services (U) Ltd','Kampala','Security companies','https://corporatesecug.com/careers','cssl'],
 ['CURE Uganda','Mbale','Hospitals','https://uganda.cure.org/about/careers/','cureug']
]
async function publicPage([company,area,category,apply,key]){
 const r=await fetch(apply,{signal:AbortSignal.timeout(7000),redirect:'error'})
 if(!r.ok||!r.headers.get('content-type')?.includes('text/html'))throw Error()
 const raw=await r.text()
 const s=raw.replace(/<(script|style|noscript)\b[^>]*>[\s\S]*?<\/\1>/gi,' ').replace(/<[^>]*>/g,' ').replace(/&amp;|&#38;/gi,'&').replace(/&nbsp;|&#160;/gi,' ').replace(/\s+/g,' ')
 const out=[]
 function add(role,id,kind='Employer listing'){
 out.push({company,area,category,apply,role,ref:key+'-'+id,kind,external:true,entry:'',closes:''})
 }
 if(key==='goldplus'&&/Applications close at 5 PM Kampala time on Monday, 4 January 2027/i.test(s)&&Date.now()<Date.parse('2027-01-04T17:00:00+03:00')){
 for(const [id,role] of ['Brand Creator','Showroom Executive','Cashier','Business Development Manager'].entries()){
 if(!s.includes(role))continue
 add(role,'jan27-'+id)
 Object.assign(out.at(-1),{closes:'2027-01-04',until:'2027-01-04T17:00:00+03:00',deadlineTime:'17:00'})
 }
 }
 if(key==='dorndadda'&&s.split(/Closed Positions/i)[0].split(/Open Positions/i)[1]?.includes('Corporate Sales Assistant'))add('Corporate Sales Assistant','sales')
 if(key==='khotels'){
 const section=s.split(/Open roles/i).slice(1).join(' ').split(/Not the role/i)[0]
 for(const [id,role] of ['Front Office Receptionist','F&B Assistant Manager','Assistant Accountant','HR Assistant','Security Officer'].entries()){
 const chunk=section.split(role)[1]?.split(/\bApply\b/i)[0]
 if(chunk&&chunk.length<450&&/Now hiring/i.test(chunk))add(role,id)
 }
 }
 if(key==='horizon'&&/Now Recruiting\s+Expatriate Primary Homeroom Teacher\s+\d+ Vacancies.{0,18}Ongoing.{0,15}View Job Profile/i.test(s))add('Expatriate Primary Homeroom Teacher','primary')
 if(key==='cssl'&&/Security Guard Opportunities.{0,20}Kampala.{0,20}Full-time.{0,180}Apply now/i.test(s))add('Security Guard','guard','Full-time')
 if(key==='cureug'&&/Nurse Manager \(Uganda\).{0,100}Mbale, Uganda/i.test(s)&&raw.includes('cure.applytojob.com/apply/OAARTjNpzi'))add('Nurse Manager','OAARTjNpzi','Full-time')
 return out
}
export async function onRequestGet({request,waitUntil}){
 const key=new Request(new URL('/api/openings?v=network3',request.url))
 const cache=globalThis.caches?.default
 const hit=await cache?.match(key)
 if(hit)return hit
 const results=await Promise.allSettled([...boards.map(read),...pages.map(publicPage)])
 const jobs=results.flatMap(x=>x.value||[])
 const sources=[...boards,...pages].filter((_,i)=>results[i].status==='fulfilled').map(b=>b[0])
 const res=Response.json({jobs,sources,checked:new Date().toISOString()},{headers:{'Cache-Control':'public, max-age='+(sources.length?900:60)}})
 if(cache)waitUntil(cache.put(key,res.clone()).catch(()=>{}))
 return res
}
