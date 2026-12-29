const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const vm = require('node:vm')
const path = require('node:path')
const source = name=>fs.readFileSync(path.join(__dirname,'..',name),'utf8')
test('Homepage keeps five main journeys, working local routes and existing enquiry controls',()=>{
 const s=source('index.html')
 const ids=['services','courses','software','selected-projects','contact'].map(id=>s.indexOf('id="'+id+'"'))
 assert.ok(ids.every(v=>v>0));assert.ok(ids.every((v,i)=>i===0||v>ids[i-1]))
 for(const required of ['id="mtEnquiry"','name="service"','name="message"','/jobs','/academy-office','/business-manager','/digital-shop','/portfolio','/cctv-cameras-uganda','/dstv-tv-decoders-uganda','/appointments?service=sitecare','/leave-review'])assert.ok(s.includes(required),required)
 assert.match(s,/From UGX 400,000/);assert.match(s,/UGX 200,000 per course/);assert.match(s,/No payment is required to enquire/)
})
function quote(service) {
 const els=new Map()
 const el=(id)=>els.get(id)||els.set(id,{value:'',validity:{valid:true},closest:()=>true,focus(){},scrollIntoView(){}}).get(id)
 const document={
  getElementById:el,
  createElement:()=>({innerHTML:''}),
  querySelectorAll:()=>[],
  dispatchEvent:()=>{},
 }
 el('choices').append=(node)=>{const input=node.innerHTML.match(/id="([^"]+)" value="([^"]+)"/);assert.ok(input);el(input[1]).value=input[2]}
 el('service').addEventListener=()=>{}
 const ctx={document,URLSearchParams,location:{search:'?service='+service,hash:''},crypto:{getRandomValues:a=>a.fill(10)},encodeURIComponent,CampusFiles:{},CustomEvent:class{}}
 vm.runInNewContext(source('quotation.js'),ctx)
 return {el}
}
for(const [service,price] of [['sitecare','50,000'],['basic','120,000'],['business','250,000'],['pro','500,000']]){
 test('Monthly quote preselects '+service+' and shows correct price',()=>{
  const {el}=quote(service);assert.equal(el(service).value,'1');assert.equal(el('web').value,'0');assert.equal(el('total').textContent,'From UGX '+price)
  assert.match(decodeURIComponent(el('wa').href),/x 1 month\b/)
 })
}
test('Repair quote does not invent a price',()=>{const {el}=quote('repair');assert.equal(el('total').textContent,'Price on request');assert.equal(el('web').value,'0')})
test('Unknown service is not converted into a paid selection',()=>{assert.equal(quote('private').el('total').textContent,'Choose a service')})
test('Receipts are tracked separately from WhatsApp handoffs and no request data enters analytics',()=>{
 const events=new Map(),window={location:new URL('https://mosestechfixsolution.com/appointments?service=pro&name=private')},document={referrer:'',head:{appendChild(){}},createElement:()=>({}),addEventListener:(n,h)=>events.set(n,h)}
 vm.runInNewContext(source('assets/analytics.js'),{window,document,navigator:{},URL})
 const handler=events.get('mosestechfix:enquiry-received')
 handler({detail:{source:'appointments',receipt:'PRIVATE-SENSITIVE'}})
 handler({detail:{source:'unexpected',receipt:'IGNORE'}})
 const tracked=window.dataLayer.map(a=>Array.from(a)).filter(a=>a[0]==='event')
 assert.equal(tracked.length,1);assert.equal(tracked[0][1],'service_enquiry_received');assert.equal(tracked[0][2].service_type,'monthly_it_support')
 assert.doesNotMatch(JSON.stringify(tracked),/PRIVATE|private|IGNORE/)
})
test('Public payment guidance explicitly avoids confusing a contact number for a payment destination',()=>{
 const s=source('connect.html')
 assert.ok(!s.includes('All payments can be made to this number'));assert.match(s,/Do not treat a contact number as a payment destination/);assert.match(s,/\/appointments#payment/)
})

test('Corporate review keeps existing service paths and uses direct WhatsApp quote',()=>{const h=source('index.html');assert.match(h,/Get a quote on WhatsApp/);assert.match(h,/https:\/\/wa.me\/256708262179\?text=/);assert.match(h,/corpFrame/);assert.equal((h.match(/class="corpProjectImage"/g)||[]).length,4);assert.match(source('assets/mt.css'),/Corporate review variant/);assert.match(source('computer-repair.html'),/Repair appointments and device drop-offs are by arrangement/);assert.doesNotMatch(source('computer-repair.html'),/published contact hours/)});

test('Glass edition preserves accessible fallbacks without new dependencies',()=>{const css=source('assets/mt.css');assert.match(css,/Modern glass edition/);assert.match(css,/@supports \(\(backdrop-filter/);assert.match(css,/@media\(prefers-reduced-motion:reduce\)/);assert.match(css,/@media\(prefers-reduced-transparency:reduce\)/);assert.match(css,/@media\(forced-colors:active\)/);assert.match(css,/max-width:800px/);const h=source('index.html');assert.match(h,/v=glassinteractions20261229/);assert.match(h,/class="mc corporateWhatsApp"/);});

test('Software CTA foreground and background meet WCAG AA',()=>{const css=source('assets/mt.css');assert.match(css,/#software \.mlink a\.mc\{background:#184a9c;color:#fff!important/);assert.match(css,/#software \.mlink a\.mc:hover\{background:#123b80;color:#fff!important/);const l=hex=>{const channels=hex.match(/../g).map(v=>parseInt(v,16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return channels[0]*.2126+channels[1]*.7152+channels[2]*.0722};for(const bg of ['184a9c','123b80'])assert.ok(1.05/(l(bg)+.05)>=4.5)});

test('Liquid glass variant preserves the controls with floating navigation and fallback',()=>{const css=source('assets/mt.css');assert.match(css,/Liquid Glass-inspired review/);assert.match(css,/width:min\(1220px,94%\)/);assert.match(css,/backdrop-filter:blur\(16px\)/);assert.match(css,/prefers-reduced-transparency:reduce/);assert.match(css,/#mtDock\{/);assert.match(css,/#software \.mlink a\.mc\{background:#184a9c;color:#fff!important/);const h=source('index.html');assert.match(h,/glassinteractions20261229/);assert.match(h,/id="mtMenu"/);assert.match(h,/id="mtTheme"/);assert.match(h,/id="mtEnquiry"/)});

test('Liquid navigation tabs have visible hover, focus and touch feedback',()=>{const css=source('assets/mt.css');assert.match(css,/Liquid Glass tabs/);assert.match(css,/@media\(hover:hover\)/);assert.match(css,/#mtSub>summary\):hover\{color:#10456b!important;background:#cceafa!important/);assert.match(css,/#mtSub>div a:hover\{color:#075c4e!important;background:#d1f3e9!important/);assert.match(css,/#mtSub>summary\):hover\{color:#f1fcff!important;background:#335c76!important/);assert.match(css,/@media\(hover:none\)/);assert.match(css,/:focus-visible/);assert.match(css,/prefers-reduced-motion:reduce/)});

test('Home glass gallery is progressively enhanced and retains genuine projects',()=>{const h=source('index.html'),css=source('assets/mt.css'),js=source('assets/home-interactions.js');assert.equal((h.match(/class="glassJourneyIcon"/g)||[]).length,5);assert.match(h,/id="projectGallery" role="region"/);assert.match(h,/data-gallery-controls hidden/);for(const l of ['https://augurtravel.com/','https://piduganda.org/','https://lively-toffee-b2c02d.netlify.app/','https://v-learning-uganda-app.pages.dev/'])assert.ok(h.includes('href="'+l+'"'));assert.match(css,/scroll-snap-type:x mandatory/);assert.match(css,/prefers-reduced-motion:no-preference/);assert.match(js,/IntersectionObserver/);assert.match(js,/observer.unobserve/);assert.doesNotMatch(js,/fetch\(|setInterval\(|localStorage/)});
