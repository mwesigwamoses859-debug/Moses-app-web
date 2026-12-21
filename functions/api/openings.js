// Only public recruiting boards. Return short metadata and let the employer handle applications.
const boards=[
 ['One Acre Fund','oneacrefunduganda'],['GiveDirectly','givedirectly'],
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
 if(!role||!/^[-a-z0-9]+$/i.test(String(row.id||'')))continue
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
export async function onRequestGet({request,waitUntil}){
 const key=new Request(new URL('/api/openings?v=1',request.url))
 const cache=globalThis.caches?.default
 const hit=await cache?.match(key)
 if(hit)return hit
 const results=await Promise.allSettled(boards.map(read))
 const jobs=results.flatMap(x=>x.value||[])
 const sources=boards.filter((_,i)=>results[i].status==='fulfilled').map(b=>b[0])
 const res=Response.json({jobs,sources,checked:new Date().toISOString()},{headers:{'Cache-Control':'public, max-age='+(sources.length?900:60)}})
 if(cache)waitUntil(cache.put(key,res.clone()).catch(()=>{}))
 return res
}
