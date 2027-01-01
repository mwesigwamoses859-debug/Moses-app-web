(()=>{
const $=s=>document.querySelector(s)
const html=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const fee=n=>'UGX '+n.toLocaleString('en-US')
if('serviceWorker' in navigator)navigator.serviceWorker.register('/academy-sw.js',{scope:'/academy'}).catch(()=>{})
window.addEventListener('beforeinstallprompt',ev=>{
ev.preventDefault()
const b=$('#install');if(!b)return
b.hidden=false;b.onclick=()=>{ev.prompt();b.hidden=true}
})
const area=$('#classes')
if(!area)return
fetch('/api/academy?catalogue=2',{cache:'no-store'}).then(r=>r.json()).then(d=>{
if(!d.courses?.length)throw Error()
if(d.announcement)$('#news').textContent=d.announcement
if(!d.payments)$('#news').textContent+=' Payments closed. Do not pay.'
const go=id=>'<a class="enrol" href="/academy-office?course='+encodeURIComponent(id)+'">Choose '+html(id)+'</a>'
$('#plans').innerHTML=Object.entries(d.passes).map(([name,n],i)=>'<article><small>'+['7 DAYS','30 DAYS','3 MONTHS','12 MONTHS'][i]+'</small><h3>'+fee(n)+'</h3>'+go(name)+'</article>').join('')
const first=['Advanced Microsoft Excel','Microsoft Office 365','Computer Basics for Beginners','Website Development']
const order=c=>first.includes(c.id)?first.indexOf(c.id):first.length
d.courses.sort((a,b)=>order(a)-order(b))
const groups=[...new Set(d.courses.map(x=>x.group))]
$('#subject').innerHTML+='<option>'+groups.join('</option><option>')+'</option>'
const slug=id=>'/learn-'+id.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/-$/,'')
let page=0
const draw=()=>{
const filtered=d.courses.filter(c=>(!$('#subject').value||$('#subject').value===c.group)&&[c.id,...c.outline].join(' ').toLowerCase().includes($('#find').value.trim().toLowerCase()))
$('#count').textContent=filtered.length+' of '+d.courses.length+' courses'
$('#coursePages').hidden=filtered.length<=8
$('#prevCourse').disabled=page===0
$('#nextCourse').disabled=(page+1)*8>=filtered.length
$('#range').textContent=(page*8+1)+'–'+Math.min(filtered.length,(page+1)*8)+' of '+filtered.length
area.innerHTML=filtered.slice(page*8,page*8+8).map(c=>'<details class="tile"><summary><span><small>'+html(c.group)+'</small><strong>'+html(c.id)+'</strong></span><span class="cost">Self-study · '+(c.passOnly?'Included in passes':fee(c.price))+'</span></summary><div class="sample"><p>4 chapters · '+(c.id==='Microsoft Office 365'?'11 video activities':c.video?'Video tutorial':'Practical workbook')+' · Exam</p><b>Free sample</b><h4>'+html(c.sample[0])+'</h4><p>'+html(c.sample[1])+'</p><b>Try this</b><p>'+html(c.sample[2])+'</p><b>Course outline</b><ol>'+c.outline.map(t=>'<li>'+html(t)+'</li>').join('')+'</ol>'+'<p><a href="'+slug(c.id)+'">Read course guide →</a></p><a class="enrol" href="/academy-office?course='+encodeURIComponent('Live online · '+c.id)+'">Live online · '+fee(c.livePrice)+'</a>'+'<p><a class="live-enquiry" style="display:inline-block;min-height:44px;padding:10px 0;max-width:100%;overflow-wrap:anywhere" href="https://wa.me/256708262179?text='+encodeURIComponent('Hello Moses, I would like to ask about live online '+c.id+'. What evening or weekend times are available?')+'">Ask about class times on WhatsApp</a></p>'+(c.passOnly?'<a class="enrol" href="#passes">Compare passes</a>':'<a class="enrol" style="background:var(--pale);color:var(--ink)" href="/academy-office?course='+encodeURIComponent(c.id)+'">Self-study · '+fee(c.price)+'</a>')+'</div></details>').join('')||'<p>Try a different subject or clear the search.</p>'
}
$('#subject').onchange=$('#find').oninput=()=>{page=0;draw()}
$('#prevCourse').onclick=()=>{if(page>0){page--;draw();$('#courses').scrollIntoView()}}
$('#nextCourse').onclick=()=>{if(!$('#nextCourse').disabled){page++;draw();$('#courses').scrollIntoView()}}
draw()
}).catch(()=>{
 $('#news').textContent='Only free lessons are available here right now. Please wait for live enrolment before paying.'
 $('.filters').style.display='none'
 $('#coursePages').style.display='none'
 $('#classes').style.display='block'
 area.innerHTML='<a class="enrol" href="/course-guide">Search all 29 free course guides →</a>'
 for(const el of [$('#passes'),$('#lessons')]){el.nextElementSibling.style.display='none';el.textContent=el.id==='passes'?'Passes temporarily unavailable':'Start with a free lesson above'}
 $('#office365').style.display='none'
 })
})()
