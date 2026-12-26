// Files are assembled on the user's device. No records go to a conversion service.
const CampusFiles=(()=>{
const bytes=s=>new TextEncoder().encode(s)
function save(data,name,type){
 const href=URL.createObjectURL(new Blob([data],{type}))
 const link=document.createElement('a');link.href=href;link.download=name;link.click()
 setTimeout(()=>URL.revokeObjectURL(href),60000)
}
function pdf(title,subtitle,sections,footer,filename){
 const pages=[]
 let stream,y
 const safe=x=>String(x).replace(/[‘’]/g,"'").replace(/[“”]/g,'"').replace(/[–—]/g,'-').replace(/[·•→]/g,' / ').replace(/ŋ/g,'ng').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^\x20-\x7e]/g,' ').replace(/[()\\]/g,'\\$&')
 const put=(s,x,z,size,bold=false,color='0.09 0.18 0.28')=>stream+='BT /F'+(bold?2:1)+' '+size+' Tf '+color+' rg '+x+' '+z+' Td ('+safe(s)+') Tj ET\n'
 function start(){
 stream='0.04 0.17 0.29 rg 0 730 595 112 re f\n0.03 0.61 0.54 rg 0 724 595 6 re f\n'
 put(/^(Estimate|Invoice|Receipt|Business)/.test(title)?'MOSESTECHFIX    /    SOLUTIONS':'MOSESTECHFIX    /    ACADEMY',42,811,11,true,'0.48 0.95 0.84')
 put(title,42,775,Math.min(20,840/title.length),true,'1 1 1')
 put(subtitle,42,746,10,false,'1 1 1');y=689
 }
 function finish(){
 stream+='0.75 0.84 0.86 rg 42 58 510 1 re f\n'
 put(footer.slice(0,87),42,36,9);put(String(pages.length+1),534,36,10,true);pages.push(stream)
 }
 start()
 for(const [heading,body] of sections){
 if(y<148){finish();start()}
 if(heading){put(heading,42,y,Math.min(15,840/heading.length),true,'0.02 0.36 0.34');y-=25}
 for(const paragraph of String(body).split(/\r?\n/)){
 let t=paragraph.trim()
 while(t){
 let n=t.length>84?t.lastIndexOf(' ',84):t.length
 if(n<30&&t.length>84)n=84
 if(y<82){finish();start()}
 const line=t.slice(0,n);put(line,42,y,Math.min(11.5,790/Math.max(1,safe(line).length)));y-=17;t=t.slice(n).trimStart()
 }
 y-=6
 }
 y-=10
 }
 finish()
 const objects=['<< /Type /Catalog /Pages 2 0 R >>','<< /Type /Pages /Count '+pages.length+' /Kids ['+pages.map((_,i)=>(5+i*2)+' 0 R').join(' ')+'] >>','<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>','<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>']
 pages.forEach((s,i)=>objects.push('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents '+(6+i*2)+' 0 R >>','<< /Length '+s.length+' >>\nstream\n'+s+'endstream'))
 let data='%PDF-1.4\n',offsets=''
 objects.forEach((body,i)=>{offsets+=String(data.length).padStart(10,'0')+' 00000 n \n';data+=(i+1)+' 0 obj\n'+body+'\nendobj\n'})
 const pos=data.length
 data+='xref\n0 '+(objects.length+1)+'\n0000000000 65535 f \n'+offsets+'trailer\n<< /Size '+(objects.length+1)+' /Root 1 0 R >>\nstartxref\n'+pos+'\n%%EOF'
 save(data,filename+'.pdf','application/pdf')
}
function workbook(rows,name){
 const files={}
 const rel='http://schemas.openxmlformats.org/officeDocument/2006/relationships'
 const schema='http://schemas.openxmlformats.org/spreadsheetml/2006/main'
 const links=(type,path)=>'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="'+rel+'/'+type+'" Target="'+path+'"/></Relationships>'
 files['[Content_Types].xml']='<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/></Types>'
 files['_rels/.rels']=links('officeDocument','xl/workbook.xml')
 files['xl/workbook.xml']='<workbook xmlns="'+schema+'" xmlns:r="'+rel+'"><sheets><sheet name="Academy" sheetId="1" r:id="rId1"/></sheets></workbook>'
 files['xl/_rels/workbook.xml.rels']=links('worksheet','worksheets/sheet1.xml')
 const xml=x=>String(x??'').replace(/[\x00-\x1f]/g,' ').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
 files['xl/worksheets/sheet1.xml']='<worksheet xmlns="'+schema+'"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" state="frozen"/></sheetView></sheetViews><cols><col min="1" max="15" width="26" customWidth="1"/></cols><sheetData>'+rows.map(row=>'<row>'+row.map(v=>typeof v==='number'?'<c><v>'+v+'</v></c>':'<c t="inlineStr"><is><t>'+xml(v)+'</t></is></c>').join('')+'</row>').join('')+'</sheetData><autoFilter ref="A1:'+String.fromCharCode(64+rows[0].length)+rows.length+'"/></worksheet>'
 const out=[],dir=[],u=n=>[n&255,n>>>8&255],d=n=>[...u(n),...u(n>>>16)]
 for(const [path,content] of Object.entries(files)){
 const v=bytes(content),f=bytes(path)
 let crc=-1
 for(const x of v){crc^=x;for(let i=0;i<8;i++)crc=(crc>>>1)^((crc&1)?0xedb88320:0)}
 const header=[20,0,0,0,0,0,0,0,33,0,...d(~crc),...d(v.length),...d(v.length),...u(f.length),0,0]
 dir.push(...d(0x02014b50),20,0,...header,...Array(10).fill(0),...d(out.length),...f)
 out.push(...d(0x04034b50),...header,...f)
 for(const x of v)out.push(x)
 }
 const count=Object.keys(files).length,offset=out.length
 out.push(...dir,...d(0x06054b50),0,0,0,0,...u(count),...u(count),...d(dir.length),...d(offset),0,0)
 save(new Uint8Array(out),name+'.xlsx','application/vnd.openxmlformats-officedocument.spreadsheetml.sheet')
}
return {pdf,workbook,save}
})()
