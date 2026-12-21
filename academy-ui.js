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
const paths={
 Networks:'M12 8h16v10H12zM3 32h12v9H3zM25 32h12v9H25zM20 18v7M9 32v-7h22v7',
 Office:'M7 5h19l8 8v27H7zM25 5v10h9M13 22h15M13 28h15M13 34h9',
 Security:'M20 4L4 10v10q0 13 16 21q16-8 16-21V10zM12 21l6 6 11-13',
 Hardware:'M6 8h28v28H6zM13 15h14v14H13zM14 3v5m12-5v5M14 36v5m12-5v5M1 16h5m-5 12h5m28-12h5m-5 12h5',
 Programming:'M13 11L2 22l11 11M27 11l11 11-11 11M24 5L16 39',
 Design:'M6 39l4-13L30 6l9 9-20 20zM10 26l9 9M26 10l9 9',
 AI:'M20 4v36M2 22h36M7 9l26 26M33 9L7 35M20 12a10 10 0 1 0 .1 0'}
fetch('/api/academy?catalogue=2',{cache:'no-store'}).then(r=>r.json()).then(d=>{
if(!d.courses?.length)throw Error()
if(d.announcement)$('#news').textContent=d.announcement
if(!d.payments)$('#news').textContent+=' Payments closed. Do not pay.'
const go=id=>'<a class="enrol" href="/academy-office?course='+encodeURIComponent(id)+'">Choose '+html(id)+'</a>'
$('#plans').innerHTML=Object.entries(d.passes).map(([name,n],i)=>'<article><small>'+['7 DAYS','30 DAYS','3 MONTHS','12 MONTHS'][i]+'</small><h3>'+fee(n)+'</h3>'+go(name)+'</article>').join('')
const groups=[...new Set(d.courses.map(x=>x.group))]
$('#subject').innerHTML+='<option>'+groups.join('</option><option>')+'</option>'
const slug=id=>'/learn-'+id.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/-$/,'')
const draw=()=>{
const filtered=d.courses.filter(c=>(!$('#subject').value||$('#subject').value===c.group)&&[c.id,...c.outline].join(' ').toLowerCase().includes($('#find').value.trim().toLowerCase()))
$('#count').textContent=filtered.length+' of '+d.courses.length+' courses'
area.innerHTML=filtered.map(c=>'<article class="tile"><div class="thumbnail" style="--h:'+([213,171,258,196,226,322,265][groups.indexOf(c.group)])+'"><svg width="50" height="50" viewBox="0 0 42 46" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"><path d="'+paths[c.group]+'"/></svg><span>'+html(c.group.toUpperCase())+' / '+String(d.courses.indexOf(c)+1).padStart(2,'0')+'</span></div><h3>'+html(c.id)+'</h3><strong>Live online · '+fee(c.livePrice)+'</strong><br>Self-study · '+(c.passOnly?'Included in passes':fee(c.price))+'<p>4 chapters · '+(c.id==='Microsoft Office 365'?'11 video activities':c.video?'Video tutorial':'Practical workbook')+' · Exam</p><details><summary>Try a free sample</summary><h4>'+html(c.sample[0])+'</h4><p>'+html(c.sample[1])+'</p><b>Try this</b><p>'+html(c.sample[2])+'</p><b>Course outline</b><ol>'+c.outline.map(t=>'<li>'+html(t)+'</li>').join('')+'</ol></details>'+'<p><a href="'+slug(c.id)+'">Read course guide →</a></p><a class="enrol" href="/academy-office?course='+encodeURIComponent('Live online · '+c.id)+'">Live online · '+fee(c.livePrice)+'</a>'+(c.passOnly?'<a class="enrol" href="#passes">Compare passes</a>':'<a class="enrol" style="background:var(--pale);color:var(--ink)" href="/academy-office?course='+encodeURIComponent(c.id)+'">Self-study · '+fee(c.price)+'</a>')+'</article>').join('')||'<p>Try a different subject or clear the search.</p>'
}
$('#subject').onchange=$('#find').oninput=draw;draw()
}).catch(()=>{area.textContent='The catalogue could not load. Please refresh before paying.'})
})()
