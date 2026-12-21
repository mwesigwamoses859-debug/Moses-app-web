// Render a silent chapter recap after enrolment. Capture only our text canvas.
function chapterVideo(host,title,lesson,task,question,guide){
 const run=document.createElement('button')
 run.type='button';run.textContent='Play visual recap'
 const hint=document.createElement('p')
 hint.textContent='Silent revision slides. Supported browsers record a replay on this device. No camera or microphone is used.'
 host.append(run,hint)
 const canvas=document.createElement('canvas')
 canvas.width=960;canvas.height=540
 const ctx=canvas.getContext('2d')
 function lines(text){
  ctx.font='30px system-ui'
  const rows=[]
  for(const word of text.split(/\s+/)){
   const last=rows.pop()||''
   if(ctx.measureText(last+' '+word).width>804)rows.push(last,word)
   else rows.push((last+' '+word).trim())
  }
  return rows
 }
 const slides=[]
 for(const [label,body] of [['KEY IDEA',lesson],['LUGANDA',guide],['YOUR TURN',task],['CHECK YOURSELF',question]]){
  if(!body)continue
  const rows=lines(body)
  while(rows.length)slides.push([label,rows.splice(0,6)])
 }
 run.onclick=()=>{
  run.disabled=true
  host.append(canvas)
  let stream,recorder,frames=[],timer
  try{
   stream=canvas.captureStream(5)
   recorder=new MediaRecorder(stream,{videoBitsPerSecond:500000})
   recorder.ondataavailable=e=>{if(e.data.size)frames.push(e.data)}
   recorder.onstop=()=>{
    if(!host.isConnected||!frames.length)return
    const video=document.createElement('video')
    video.controls=true;video.playsInline=true
    const src=URL.createObjectURL(new Blob(frames,{type:recorder.mimeType}))
    video.src=src;canvas.replaceWith(video);run.remove()
    const watch=new MutationObserver(()=>{if(!video.isConnected){URL.revokeObjectURL(src);watch.disconnect()}})
    watch.observe(document.body,{childList:true,subtree:true})
   }
   recorder.start()
  }catch{hint.textContent='Playing the silent slides without recording.'}
  let start=performance.now(),i=0
  const tick=()=>{
   if(!host.isConnected||i===slides.length){
    clearInterval(timer)
    if(recorder?.state==='recording')recorder.stop()
    stream?.getTracks().forEach(t=>t.stop())
    run.disabled=false;run.textContent='Replay slides';return
   }
   const [label,rows]=slides[i],duration=Math.max(6000,rows.join(' ').split(' ').length*390)
   const elapsed=performance.now()-start
   ctx.fillStyle='#09294a';ctx.fillRect(0,0,960,540)
   ctx.fillStyle='#61ebcb';ctx.font='bold 22px system-ui';ctx.fillText('ACADEMY     /     '+label,65,70)
   ctx.fillText((i+1)+' / '+slides.length,810,70)
   ctx.fillStyle='white';ctx.font='bold 44px system-ui';ctx.fillText(title,65,151,830)
   ctx.font='30px system-ui';rows.forEach((row,n)=>ctx.fillText(row,65,230+n*42,830))
   ctx.fillStyle='#61ebcb';ctx.fillRect(65,493,830*Math.min(1,elapsed/duration),7)
   if(elapsed>=duration){start=performance.now();i++}
  }
  timer=setInterval(tick,200);tick()
 }
}
