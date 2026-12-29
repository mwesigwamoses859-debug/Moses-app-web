(()=>{
const $=id=>document.getElementById(id),val=id=>$(id).value,txt=id=>$(id).selectedOptions[0]?.text||'',params=new URLSearchParams(location.search);
const labels=["Restaurant websites","Hotels & lodges","Real estate","Churches","Schools","Supermarkets","CV writing","Computer supply"];
if([...$('svc').options].some(o=>o.value===params.get('service')))$('svc').value=params.get('service');
if(params.has('sector')&&labels[params.get('sector')])$('brief').value=String(labels[params.get('sector')])+' project: ';
const offers={"consult": [30000, "per hour"], "remote": [50000, "per session"], "cv": [30000, ""], "logo": [50000, ""], "inspection": [50000, ""], "staff": [500000, "from"], "lab": [500000, "from"]};
const monthly={sitecare:50000,basic:120000,business:250000,pro:500000};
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
if(offers[k])amount=intl?0:offers[k][0];
terms=offers[k]?(intl?'Request a tailored quote.':offers[k][1]==='from'?'Starting fee. Confirm group size, venue and dates with Moses.':'Confirm the scope and timing before payment.'):monthly[k]?(intl?'Request a tailored remote support quote.':'Monthly starting price. Confirm scope, visits, licences and parts separately.'):k==='web'?'First year domain and hosting included in standard package. Renewals and extras separate.':k==='school'?'One-time development fee. Confirm modules, hosting and support separately.':amount?'Confirm course dates and availability.':'Scope and cost to be agreed before work begins.';
$('cost').textContent=(amount?(monthly[k]||offers[k]?.[1]==='from'?'From ':'')+'UGX '+amount.toLocaleString('en-US')+(monthly[k]?' per month':offers[k]?.[1]?.startsWith('per')?' '+offers[k][1]:''):'Request an itemised quote')+'\n'+terms;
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
let stream='0.05 0.19 0.34 rg 0 725 595 117 re f\nq 106 0 0 74 445 745 cm /Logo Do Q\n';
lines.slice(0,36).forEach((l,i)=>{stream+=(i<4?'1 1 1':'0.05 0.19 0.34')+' rg BT /F '+(i===0?20:11)+' Tf 46 '+(805-i*20-(i>3?22:0))+' Td ('+l.replace(/[()\\]/g,'\\$&')+') Tj ET\n'});
const obj=['<< /Type /Catalog /Pages 2 0 R >>','<< /Type /Pages /Kids [3 0 R] /Count 1 >>','<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /Logo 6 0 R >> /Font << /F 4 0 R >> >> /Contents 5 0 R >>','<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>','<< /Length '+stream.length+' >>\nstream\n'+stream+'endstream','<< /Type /XObject /Subtype /Image /Width 240 /Height 168 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter [/ASCIIHexDecode /DCTDecode] /Length 16483 >>\nstream\nffd8ffe000104a46494600010100000100010000ffdb0043000403030303020403030304040405060a06060505060c0809070a0e0c0f0e0e0c0d0d0f1116130f1015110d0d131a131517181919190f121b1d1b181d16181918ffdb0043010404040605060b06060b18100d101818181818181818181818181818181818181818181818181818181818181818181818181818181818181818181818181818ffc000110800a800f003012200021101031101ffc4001d000100020301010101000000000000000000080905060704030201ffc400561000010303020402030b0608090c030000010203040005060711081221314151136171091419223252568195d2d31518237591a4173738425772a1b31633436282b1b2b4d12435364446536373748592e1c1c2f0ffc4001b01010002030101000000000000000000000004050103060207ffc4003111010002010204030507050000000000000001020304110506213112619122415181a113151671c1d1e12332333472ffda000c03010002110311003f009fd4a52814a52814a52814a52814a52814a579e74e856cb73f70b8cb662446105c75f7d61086d23b9528f40283d14a8c199f1eba138add1cb7db655db2675a572adcb4c7059ff45c71490af68dc7aebdba61c6e6916a76690712890b21b55da7b8198ad4b87e910eacf87334a56ded200f5d0492a52940a57e1d75a61853cfba869b40dd4b5a8242479927b5700d41e33f42b00bcb7685644bbfcdf4c969e4d91224371c6fb152dcdc27a77d9249f550482a579adf3e15d6d51ae76d92dca8729a4bcc3ed1dd2e214374a81f2208af065793d9f0bc22e9965fe52635b6d91972a43a7c1291bec3cc9e800f12450662955d186fba3d91c6cbe68ceb0d893ec4fc95ae39b6abd14988d157c5410a252e6c3cf9493e353b74e350f1bd53d39819be26ec972d73b9fd1992c969c052a2950293e4411b8247ae836aa579ae171b7da6dce5c2eb3e34188d0ddc9125d4b4da0799528802b4eb26b4693e499a3788e3fa858fdd2f4ea54a6e143969756be51bab6e5241200276df7d81a0dea94a50294a50294a50294a50294a50294a50294a50294a502aadb8d6e236ed9f6a4ced34c6ee2e318a591f54790185ec2e1252765a97b77424ee948edb827caace32096f5bf12ba4f8e09763c475e46df3928511fda2a85e5487a5ce7a5c95a96f3ce29c716a3b952892493f59a0dc34bb4ab32d5fcf18c530bb6aa54956cb7df5fc5662b7bec5c715e091fb4f61bd5adf0fbc33613a0f8f25c88db776c9df6f9665f1e6f659dfba1a077f468f6753e24f8463f7352fd6462f39ce34f169bbc496e34b60a880a7596cad2b48f3d8ad27ebab0aa052a24711fc6659f00b99d3fd33723de32b71e11e54c4fe923dbb73b14f4f96eff9bd93e3d7a574ed4de2834bb47730b662b9eccb847b84c84262d51a37a743009e5017ca7981242bb03da836ad71c5dcccf870cd71960a83f32d0f86794ec4b89495a07d6a48154804107623635669af9c72e1169d294b1a377c62f590dd429a43e595a536e4762e2d2b0375f5f8a3623c4f6d8d66b8e2de796eb8ae65ad454a3db726824fe8e71bd9e691e9347c1538f5bf21621b8af79489efad2a8ed1ebe8b64f700ee475e80ede558cd71e3233bd6ed396f0b9f63b6d8ade64a6449fc9ee2d46484fc942b989f8a0fc6d8772079570dc730ccbb2f92a8f8a63177bd3a9f949b7c471fe5f6f283b7d75e9c8f4ef3ec41a0ee5585dfaccd1db6727c175941dff00ce5240a0d6c02a504a46e4f402aef3443124601c396218c389434b856a68c83d807549e7709ff494aaa42a961a31c4fd9a4690de745f5fee17a9b89c889cb0ae7014a54d8dca410cf30eaa49dbe293bedd8f43d03b271f9acb865db47a069ee2b965b2eb717eea8767c781212f165b692a202ca77037594f4dfc2a10e8f66634f75e314ccdc714862d97265e7c8dff00c4f372b9dba9f8855d2a43627abbc2158f38b563d65d055ccb4ca9488d32ff00934af4eeb4d2cf2970347993d37dfa149ef5c53884d297747b5e2ef8a35cce5a96a132d5209dc3d15cdca0efd891d527d69a0b75c6b5934ab30b0c9bd6379fd867c288d17e4b889494a98401b9538856ca401eb02a344ef7447028dadbf9018c7e549c310af40bc810b3e94af9b6f4a9676ead7d7cc7bede155a4871c6f9bd1ad49e6052794edb83dc7b2b278ce3976cbb30b662f628c64dcae525116335bedccb59d875f01417b363bed9b26c7a25f71fb9c6b95b65b61d625c5702d0e24f6208ff00f85642b42d17d31b769068a59303b7b85e30dae7932093fa67d6799c5fa81513b0f00056fb40a52940a52940a52940a52940a52940afe121292a51000ea49f0afcbaeb4c30b7df710db4da4ad6b59d92903a9249ec2aba38b5e33179089da65a497153769eac5cafac2b633076534c1ee1bf02bfe7761d3a90cff171c66210dcfd2dd21b9732c8547bae40c2ba0ee14c473e7e0a707b13e755f94ace6258764f9de551b1ac42cb2eef7390766e3c64151dbc54a3d9291e2a3b0141f2c6328c870cca626498b5de4daaeb117cec4a8cae5524ff00a883e20f43e35dc724e36f880c9b0877189591c286dbed165f9b02225892e248d88e707e2ee3c5201acfdd3dcfcd7f83123bd059c7ae6b71b0a7198f7008532a3dd24b89483b7982456c1827b9d9aa377bab6acf6f768c72dc950f4898cefbee42d3e21213f101f5957d541cc3849d24b86ad71236a5bd1d6e596cafa2e97490adf97950ae64364fce5ac01b79731f0af27166f66b3b8acca6e99ad8a75a5c7e494406a4a7e2aa236391a5215d940a520ee3c49f1ab59d2ad26c2f473026b14c2adc23b0085c892e7c67e5b9b6c5c755e27d5d876005695c5a586c176e123349b79b2c29efdbedce4886ebed052e3ba3a05a15dd246fe07dbbd0537577ce14387d3aefaaee337853cce2d674a645cdd6894a9edc9e4610af02a20ee7c120f8ed5c0ead07dce8b7408fc32ddee2c251efb957d752fa80ebb21a6c2013f593b7afd74129718c531bc2f1b8f8fe29658768b6c7484b71a2361091eb3e24facee4d7bae36db75ded8f5b6eb063ce86f24a1d8f25b0e2163c8a4f435eaa5055df1a9c325b349eeb175030386a8f8b5cdef4122124952604820a80493d7d1a803b0f0236ec45445ab90e2fadd0ae3c1767499cda141886890d157f35c43c82923d7bf4faea9be837fd29d19d40d64ca9364c26c8ec94a543df33dc0511a224ff0039c73b0f60dc9f0156cb6dd03c42eda378d61daaf6ab5e6b71b3db9103f2b4a8dcae909e83917bf3a401b0efe1bf8d726f73bd4e1e146625480122fd20255cbb6ffa36ba6fe3ff00dd4b3a0abbe2d38416f48addfc2069f39265628b74372e1beae772daa51d9279bba9a27a6e7a83b03befbd44d813a65aee91ae56e92ec59719d4bccbed2b954dad2774a81f020806af1f55acb6fc8b43b2eb2dd1095c49368928702bb0fd12883f5100fd5546141721a37c47e9de73a3b8f5e2fd9d6396dbf3d0d22e1065dc1a65c6df4fc559295286c094950f5115d8edb74b65e6dc8b85a2e312e111cdf92444792eb6adbbeca4920d50655a87b9e929d7b84b7a3b89504c7bdc94a09dfaa4a5b574f56e4ff6d04aea52940a52940a52940a52940af25cee76eb2d9e4ddaef39885062b65d7e4c858421a401b95289e8057832ccb71cc1b109b94657768f6cb543473bd21f56c079003b951ec00ea4d5557133c58649adf77771fb197ecf84c770fa1840f2bb34827675fd8fec4761eb3d6836ee2af8c7b86a63b2f00d3792f40c3d2a2dca9a0143d75dbc3cd0cefd877578f4e9510abeb1a3499b31a890e3bb2243aa086da69254b5a8f40001d493e553bf870e039e9a21e69adcc2d98fba5d8f8ca55b2dc1dc192a1f247fe183bf991da823ce81f0c19f6bade11220b2ab4632d39cb2af929b3c9b0ee9693fe517ea1d078915695a41a218068a6262cd865ad287dc48f7ddcdf015265a878ad7b76dfb24741e55bedbedd02d36b62d96a851e1428e80db31a3b61b6db48ec1291d00af4d0294a502abe78b1e33ac37dc6af9a49a7305bb9c5968542b95ea4021bdb7f8c9613dc9dc7cb3d3c81ef560d558dc48f08ba8f2b89fb9c8d2fc325dd2c97c3f9490eb1cadb115d5a8fa56d4b51094fc6dd406fd943ca821d54d9f73df59ad98be5b75d29c86637163df1d4cab63aeab64fbe80e5535bf9ad213b7ad1b78d721d50e10357f4a34cdacdb2089025c30be598d5b5d2fae083d94e7c50394f6dc1201ef5c19b71c65e43acb8a6dc428292b41d8a48ec41f03417f94aaa9d36e3df58b07b23567bf316ecc22b290869db915a24a40e8017527e37b5409f5d66733f744b562fd6576df8be3f65c616e029331b2a94f241f9bcfb241f5f29a0ec9ee826b45aad5a6cd68f59e6a1ebc5d5d6e45c90dab731a320f3252af252d413d3c927cc556d57b2ed77ba5faf726f17ab849b85c25385d7e54970b8e3aa3dca947a935d5f42b40ae1abefddaf376bd378b61b668eb7ae5914a40534ca82774a00247328f427af41eb2010c8681f14d9fe843bf932dc18bbe32ebc5e916695f14731d8296d2c75428803cc1dba8ab68c032f673ed32b26691adb2edacdda2225b7126001d6d2a1b80ad8eddba8f51155bb8bf04c2fd9b59e5d8357308caf1254b42e7c9b7cd0890dc607759f4477f8db0236e6f1af6eaf71cba8f1f3bbde2ba5132d566c5603a605ba4330d2e3c5a6c7273a54adc004a491b0e836a093fc68eb95a34d743ae388429c8565191c65c38f19b57c7618582971e5790e52523cc9f51aa9aac8dfb20be6519049bee47769774b94a5f3bf2e5ba5c71c3eb26b1c3a1a0b31e0bf874c05ce1f6d79e66f845b6eb7dba3ee4b8cedcd80f7a28e0f2b7ca856e9ebca55bedfce1531a242876f8688902231163a06c86986c2109f601d0570de13b5b6c3abfa1f0a3c48f1add7ab0b0d40b85b5801086f953ca871b4f836a09e9e4411e15de6814a52814a5281587ca32bc6f0bc664645965ea1da2d71c6ee4a96e04247901e64edd00dc9f0aca4890c4486ecb92ea5a6594171c7147609481b927d400354e5c4cebedeb5c755e54844979ac6203aa66d30028f2040247a650dfaad7df7f0040a099d93fba2fa4b69b9ae2e3b8d6437f69076f7d25288cdabd69e73cdb7b40af6593dd0ed14b858664bbb5b722b4cd8ed15b709c8e97bdf2af04216856c0ff005b94557b49d10d5f8784a72f93a7191b564537e944d5425f2847cf236dc27d646d5a0d0760d7ce22735d79cb7df77975502c51567f27d9595fe8981f395f3dc23ba8fb06c2b47d3dd3ccb35473c8987e196b5cfb9493bedbf2a1a40f94e38aec940f127fd645632db8d5faf164bade6db6b9122df69692f4f9484fe8e3a54b084f32bb6e54a000ee7ea3524f815cb9ac3b55f29b898624bee597d13293d0255e9db3b93df6d87857aa526f68ad7bb567cf4c18e72e49dab1dd34b877e13b08d11b7317898d337dcc5481e96ecfa3e2c7247544749f903c39be51f303a5484a8c179d4bcbef0e283974722b255cc198dfa3036edd475f0f3ad7ff002dde79f9ff002b4ee7f9de9d5bfeddeac6bc32f31ed59ca65e70c15b6d8f1ccc7a7ee97f4a8c365d4ccbed0f2796eaecb6b7dcb524fa407eb3d476f0ff00f26bb0e21aab63c91d44194936f9eae896d67742cf9255e7edad19b45931c6fde167a0e61d26b27c1bf86df09fd25bed294a86bd294a507ca4c68d321bb126476a44775250e32ea02d0b49e84107a107c8d519ea8b962775af2c56316f66059ff2b494c38acee10db41d50484824ec361daaf2e5b065407e30756c975b537e911f291b82371bf88deab8352bdceaceadd31d9fa6b93c2c8e3ad455ef4b911124a773f3baa17eddd3eca08b982e906a66a5c09d3703c36e57d8f05696e4b9152086d4a0481d48dcec0f41bff6d64729d02d64c270f7b2acb34faef69b430a4a1d95250901054764ee37dc6e7a6fb78d5b7683e92db346344ad386424a172d080fdc64a4759125601715bf903b247a922b74c9f1bb3e5f875cf16bfc44cab65ca3ae2c9655fce4286c76f223b83e04034142e92028120100f63e356919a6873baf1c1ee116ad24c9a161f605416677e444462234c714807f4ab49e6dd2ae6ee15b9ea7a806b8ce21ee794e733b9c73bcf2dd071c625ad111301c4ae5cc681f8aa254395adc6dbfca3d7b54efc0b19c3b4e701b6e0f8ac86dab65bda2861b7a57a57362adc92a2773ba95ecebb0dab3b31e28df6dd507abba01a9fa0efc077338d15862e0b71b8932df2c3a874a002a1d36527a287702b9cd86cb3f24ca6db8f5a9a0eceb8ca6e247413b0538e2825209f01b9156ddc58e825ef5f74cecf69c6ae96e8570b6ce32d0b9c541b710a6d49524148241ea93e5d2a3df0ffc106a4e09c4658b2fcedeb0b965b438a963de7294eadd742486c04940e81442893e55865ce59e19747b4a26995c42eb45abdf11f652f19c6897e52cfcc5ab6e64ff00f11ed15b26af70079030fb191e874c17db2cee57136c9cf25a91192bea0a5c56c9711b11df650f5f7ae11c55ff002cad41fd68aff6135707877f17560fd5b1ff00ba4d072de1a787ab3681e9c2a1071b9d925c821cbb5c00e8a5241e569be9b86d3b9dbc49249f003b652940a52940a52941cfb5d53775f0d39d356161e7ee2e592534c34c24a96b529b5276481d49209d80a8c3c2c704f1b18f796a16b0406e55e86cf41b0ba399b847b85bc3b2dcf109ec9f1dcf69bf4a0fe7227d1f2728e5db6e5dba6de554f5c62e1560c178b8c8ad58dc76a2c1928667fbd59002185ba8e65a401d8736ea03c39bcaa7bf131c58e35a2369771fb2162f39b3edfe8a0a540b70811d1c7c83d3cc23b9f50eb558686f50b5c358965289991e557c91ccb213ba967b6e76e884246de41207aa83bbe94c7908f730f59e52d0430e5d61210ae5ee52b679baf8fca4d6a5c27ff18b7bfd5a3fbd4d4bbd57d2789a31ee595f708656dbd31a6a3bf7092d8e8fc95ca68ad43d43a247a922a19f0d17355af3bbc3a96438556fe5d89db6fd224d4ad144ce7ac4297986f14e1d9ad3db6fd6131295aa232f782be3c1411ea5906b290b23b74b5042d463acf60e763f5d74d38ad1ee7c829abc579da2597afe8252a0a49208ea08f0afe0208dc1dc52b5a4ba5619ab771b0a530af697ae3077df9c1e6791ea049008f51aee969beda2f90d326d53d992d91bfc45751ed1dc7715107a01b93b01e358b7b3476c920aec92dc4ca1b8f4ad2ca40fac77f6542cbc3ab9a77a749745a0e6bcba1af8751ed57ebf2f8a6b5d2ed6cb25b5cb85de7b10e2b6375baf2c24015c92f5c4b6116f905ab6c3b85d00dc7a46d21b413b1ec5477237dbc3c7c6a306419564394ce12f20bb499ce00027d2abe2a401b7448e82b0f5b30705a446f96779f246e21cff00a8bdb6d1d22b1f19eb3fb47d52b6d9c4fe1f25f0ddcecb758093fe51212f247ec20f97856f92b55f0866c4ddd225dd1392e825b6a3825648f050fe6f877feda82d5eb8171956e921d8ebdbe720fc950f58ad993836199deb3308fa5e7cd752b35cd15b79edb4c7a749496beeb4dfe63ea6ecac330237500a93cee9efdcefb0f0edfb6b47b864d905d16a54fbbcb78ab6dc1708076edd056b36cbbc5b9b3bb6a08700f8cd28f51ff115ee5adb69b2b7169424772a3b0a534d4c5d22ad79f8bea7571e2be4998fcf68f4ecfab8e3ae7cb716adfbf3289af92a5221b7cee494b23bf31572d6b774ca928259b680b3d8bca1d3ea1e3edad59e7de90e971f756e28f8a8ef52e98267ba933710ad276a75975283a82fda5ee681934861436f90e288e9fd9e27f6d6f98debf4c8ef36c5d24c6b8b3d0124843bb6fe1bf73eda8db5f971c6da473b8a091e66b193418af1ed43669398f5ba6b44e2b6de5d76f4ec8e5c47dd99bef1539c5de3b4b6da917252d295904edca91bf4f3db7faeae4f0efe2eac1fab63ff00749aa43d475a5cd54be2d2774992763f50abbcc3bf8bab07ead8ff00dd26b92cb58aded58f74bee3a3cb39b4f8f2dbbda227d619aa5295ad24a52940a52940afcad1e91a53654a4f3023749d88f61afd52822f5eb809d11bf65726fd3e6e5ab7a53aa79f4aae7e93d22c92492b5a0abc7c493ebaec5a65a27a65a416e7236058bc6b73aea425f98b25d90f01f39c512adbd4361eaadfe941c138d2fe44b9a7f5237fbd35559fa16fb91f2eb92db237f7a750477f8e9ab30e34bf912e69fd48dfef4d55656897fd2ab8ff00e93ffdc54ce1ff00ec5147cc9113c37344fc3f584836ae8d2ba3a8523d63a8af5b6fb2eede8dd4a8edbec0f5fd9597c334933cce9685d96c8ea222bfebb281699dbcc288f8ddbc37aee18ff08b14464b994654ea9e2012d5bda0129f5732bbfec15d2e5d7e1c5d2d6eaf93e8f96759ad8f161c7311f19e91f5eff270887759f07a4790a09f9aaea3f61af7ff0085574db6d98f6f27ff007527a3f0c5a64c470d917971406c566694ee7cf6000ac7dcf857c26575b75f6fd00f97a64ba3fb53bff6d45fbd74d33d627d16bf82b8ae3afb368fcb7fe118655d27cc1ff2994b527e683b0fd82b18e4e8cd8ff18147c91d6bafe53c2b6716d49918fdc61df1b1b9f464fa07401dba2ba1fdb5c6afb8c6438cce30f20b3ccb7ba0ec03ed94857b0f63f554dc3aac5963fa730a2d6703d5e9277d55263cfddebd61f17ae8b248650123cd5d4d79552e4ad5b97d7f51dbfd55f1a56fdd12b8eb5ed0fa07de1d9e707b146bd2c5c5d6f64bbfa44f99ef5e2a537666959ef0d8589087501d6567a7d4457ddc7de7400ebce2c0edcca276ad69a75c65c0b6d5b1ff005d66a34a6e4a3a1d960754d7a89dd132629a76ecfbd7de2c39535ff431185babf248ededf2acb593199573297dfe6622f7e6dbe32ffabff1adf61418b02306223496d03beddd5eb27c6b564cd15e91dd234da0b65f6add21abd874d6fd7fbab16e8ca65321f56c94f556de655b0e80789acae47c33ea7c043b2a2220de1093d1b88fecbdbd49581ff1a913a3f8b885685e47290448940b6c83e0dee3afd6477f2ae9d545a8e2b92b936a6db43e91c239334b934b1933ef16b758da7b47bbcbaf7516ea6dbe6dab57720b6dca2bb165c796a6dd61d4f2a90a1dc115771877f17560fd5b1ffba4d53e7157fcb2b507f5a2bfd84d5c1e1dfc5d583f56c7fee9354d7b78ad369f7bbcc18a30e3ae28ed5888f466a94a5796d294a50294a50294a50294a50704e34bf912e69fd48dfef4d5436f73db17b0e4baef908bf5b189e88766f4ecb6fa799095fa76c736dd89009a997c6734e3bc1366c1b429652d4751d876024b649aafee10b5cb15d0bd5abadf33087707add71b6985e920a12e2da57a442c129246e0f26ddfa6f5989989de1e6d4ade26b68de16f0db6db4d86da425084f40948d80faabf55157e108e1ffe6e55f66a7f129f08470fff00372afb353f89587a4aaa5455f842387ff9b957d9a9fc4a7c211c3ffcdcabecd4fe2504aaaf0ddacb68bedbd502f56c8b3e32ba16a4b4169fd86a31fc211c3ffcdcabecd4fe253e108e1ffe6e55f66a7f12b313b75862d58b46d31d1b466bc2ae357671c99875c57647cee7deaf02f304fa8fca4ff6fb2b80e4ba21a998bac9978dc898c83b07e00f7c24fd49ea3eb15d5be108e1ff00e6e55f66a7f129f08470ff00f372afb353f89561878a66c7d26778f3733aee52d0ea67c548f04f976f4ede9b23648892a1b85b9519e6163ba5d41491f51afc36db8eaf91a6d6b579246e6a464ae3d786d9ab0a996dc824281dc17ad0dac8f0f172be6d71dbc32b323d3b366be36eedcbe91166682b6efb6fcf533efae9fd9f5fe149f80faff9fa7fcff2e598ce906a2658fa516cc66636d13b1912d0586d3f5abbfd5bd491d39e18f1dc74a6e398bc8be4fe5f8b1d21486193e63aeeb3eb3d3d55a7fc211c3ffcdcabecd4fe253e108e1ffe6e55f66a7f12a1e7e27972c6d1d23c977c3b94f45a49f1dfdbb79f6f4fdf775bbd68c5a9fddcb0cd720abfee9eddc40f61f95fb49af359f459862e01dbddcd32e38ebe858494731f227cbd95cb7e108e1ffe6e55f66a7f129f08470fff00372afb353f8951e3599b6f0f89633c0b4337fb4fb38dfe7b7a764a86d0869a4b4da42509012903c00afd5455f842387ff9b957d9a9fc4a1f742787f009e4cacfabf26a7f12a32d902f8aadbf3c9d42db7ff9d55dff00a89ab84c3bf8bab07ead8ffdd26a95758f3381a91af994e6d6788fc78777b82e44765fdbd2049e83980246e76df6dfc6aeb31369c6701b232f21487116f612a4a86c524369041a0cc5294a05294a05294a05294a05294a0c5e498eda32dc42e58c5fa2265db2e51d7164b2afe7214363ec3e47c0ed55ad9f7b9e9ab169caa4a700976cc82caa5931d7264a6348427c12e255f1491e60f5f21daacf694152df986f11ff0046ad3f6ab1f7a9f986f11ff46ad3f6ab1f7aada694152df986f11ff46ad3f6ab1f7a8380de23cffd99b50ffdd58fbd56d34a0a96fcc3788ffa3569fb558fbd4fcc3788ff00a3569fb558fbd56d34a0a089b11f8172910252391f8eea99713befb2924823f68af856632d505e7f7c58df655c2411bffe62ab0f40aef788f06daef9be0f6bcbb1eb05b9eb5dce3a64c671cb8b2da9485762524ee3ebae095751c32ff242d3bfd471ff00d9a0aecfcc3788fdf6ff00066d5edfcaac7dea7e61bc47fd1ab4fdaac7deab69a5054b7e61bc47fd1ab4fdaac7dea7e61bc47fd1ab4fdaac7deab69a5054b7e61bc47fd1ab4fdaac7dea7e61bc47fd1ab4fdaac7deab69a5057d6827007905b33a83956b14bb7221c079321ab1c377d3992b49dc0796072846e372124efdba75ab05a52814a52814a52814a52814a52814a52814a52814a52820afba0babf9ee1d75c6708c4b209b64853e2393a63d01d2cbcf10be44a39d2428246c4ec0f5246fdaa0d7f0b1aa5fd2465bf6bc8fbf56edae1c3c603af567831b2d1362cdb7957bd2e301610eb415b7324f3021493b0e847b36ae11f06de96fd3acb7f77fc3a0801fc2c6a97f49196fdaf23efd0eabea89041d47cb083d0837691f7ea7ff00c1b7a5bf4eb2dfddff000e9f06de96fd3acb7f77fc3a0ad3716b75d53ae2d4b5a895294a3b924f726bf3565df06de96fd3acb7f77fc3a7c1b7a5bf4eb2dfddff000e82b46b6783a93a896bb6b36fb6e7992c388c2036d478f7379b6db48ec1290ad80f50ab07f836f4b7e9d65bfbbfe1d3e0dbd2dfa7596feeff008741003f858d52fe9232dfb5e47dfa7f0b1aa5fd2465bf6bc8fbf53ffe0dbd2dfa7596feeff874f836f4b7e9d65bfbbfe1d0475e11b5cf5462f1458d6373f31bc5e2d17b9261cb857296e4941050ae55a79c9e552480771e1b83d2ad6aa3a68d7065a5fa379eb799c09d78be5de3a54988e5cd6df2462a052a5252848dd5b12373bedb9dbaf5a91740a52940a52940a52940a52940a52940a52940a52940a52940a52940a52940a52940a52940a52940a52940a52940a52940a52940a52940a52941ffd9>\nendstream'];let pdf='%PDF-1.4\n',x='xref\n0 7\n0000000000 65535 f \n';obj.forEach((o,i)=>{x+=String(pdf.length).padStart(10,'0')+' 00000 n \n';pdf+=(i+1)+' 0 obj\n'+o+'\nendobj\n'});pdf+=x+'trailer\n<< /Size 7 /Root 1 0 R >>\nstartxref\n'+pdf.length+'\n%%EOF';let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([pdf],{type:'application/pdf'}));a.download=ref+'.pdf';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)};
const training=[["mobile money merchant code pay payment invoice momo deposit pin","For an agreed invoice only, use MTN MoMoPay merchant 551052. Confirm the merchant name and amount first. Never share a PIN."],["school system school fees reports school management student records attendance school database learner marks","Uganda school management development is UGX 500,000 once. International development is UGX 800,000. Ask about hosting, support and a demonstration."],["school website admissions website developer school web design parents prospectus school site","A standard public school website costs UGX 400,000 in Uganda with first-year hosting and domain. Student records require a separate school management system."],["course training teach classes learn classes windows excel office word practical microsoft lessons repair class computer classes","In Uganda, Office 365 costs UGX 300,000, Windows training UGX 150,000 and the repair course UGX 500,000. Ask Moses about dates."],["repair repairs fixing broken laptop pc computer repair printer issues hardware technician boot faulty troubleshoot wont start crashes screen slow keyboard virus desktop","Select Computer repair. Include the model, symptoms and location. Labour and parts are quoted separately after assessment. Do not include passwords."],["international remote kenya rwanda tanzania sudan canada uk america usa europe outside uganda international website abroad foreign overseas","The international business website package is UGX 500,000, with first-year hosting and domain registration. Confirm time zone and any extra features."],["website websites web page design domain online hosting developer portfolio site development business restaurant hotel church website cost price uganda","A standard Uganda business website costs UGX 400,000 with first-year hosting and domain. The international rate is UGX 500,000. Renewals and custom features are separate."],["hours open location address office nansana where visit wakiso kampala time book schedule appointment sunday saturday","Moses is based in Nansana. Request a time Monday to Friday 9am–6pm or Saturday 10am–4pm Uganda time. Wait for confirmation."],["curriculum vitae cv resume cover letter job application write cv","Choose CV writing. Share a vacancy link, work history and deadline. Ask for a quote before sending documents."],["supermarket system till stock cashier retail sales inventory barcode pos","Choose Supermarket management. Tell Moses about your tills, branches and receipt printers for a custom proposal."],["supply purchase equipment procurement desktop buy laptop installation purchase computer supplier computers quotation","Choose Computer supply and installation. Give a budget, quantity, software and town. Confirm equipment, warranty, setup and transport in writing."],["review testimonial reviews feedback google","The Review us on Google link at the bottom opens the review form. Please share only your own experience."],["whatsapp contact telephone call email phone number owner moses","WhatsApp or call 0708 262 179. Email mosestechfixsolutions@gmail.com. To share an estimate, use the send buttons above."]];
training.push(['maintenance monthly maintain plans basic professional support contracts ngo clinics shop office workstation computers care subscription','Uganda monthly plans start at UGX 50,000 for website maintenance, 120,000 for small offices, 250,000 for shops or clinics and 500,000 for schools or organisations. Confirm scope and visits with Moses.']);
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
const secret=Array.from(crypto.getRandomValues(new Uint8Array(24)),b=>b.toString(16).padStart(2,'0')).join('')
$('direct').onclick=async()=>{
 const out=$('directResult'),contact=val('replyTo').trim()
 if(!update()||contact.length<6){out.textContent='Check your preferred time and enter a phone or email.';return}
 $('direct').disabled=true;out.textContent='Sending…'
 try{
 const response=await fetch('/api/academy',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'enquire',contact,brief:message,ref,secret})})
 const data=await response.json()
 if(!response.ok||data.ref!==ref)throw Error(data.error||'Check the details.')
 out.textContent='Received · '+ref+'. Keep this code private. In My service requests, select Link request using this code — '
 const code=document.createElement('code');code.textContent=secret;out.append(code)
 $('direct').textContent='Request received'
 document.dispatchEvent(new CustomEvent('mosestechfix:enquiry-received',{detail:{source:'appointments'}}))
 }catch(e){out.textContent='Could not confirm delivery. Retry here with the same details or contact Moses with '+ref+'. '+e.message;$('direct').disabled=false}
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
