(()=>{
const page=location.pathname
if(!navigator.globalPrivacyControl&&navigator.doNotTrack!=='1'&&['mosestechfixsolution.com','www.mosestechfixsolution.com'].includes(location.hostname)){
 fetch('/api/academy',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'view',page}),credentials:'omit',referrerPolicy:'no-referrer'}).catch(()=>{})
}
const voices=document.querySelector('#voices')
if(voices)fetch('/api/academy?reviews=1').then(r=>r.json()).then(d=>{
 for(const {comment} of d.reviews){const q=document.createElement('blockquote');q.textContent=comment;voices.append(q)}
}).catch(()=>{})
const quiz=document.querySelector('#quickQuiz')
if(!quiz)return
const questions=[
 ['Which formula adds B2 through B4?',['=B2+B4','=SUM(B2:B4)','=COUNT(B2:B4)'],1,'SUM adds all values in the range.'],
 ['Two devices print locally but cannot reach any website. What should you check next?',['The printer ink','The keyboard','The shared internet connection'],2,'Both devices can reach the printer locally.'],
 ['What confirms that an enquiry arrived?',['A matching office record','An open messaging app','The form title'],0,'A matching reference connects the form to the saved request.'],
 ['Which information should you keep private?',['Business hours','A MoMo PIN','A public website address'],1,'Never enter your PIN in an enquiry.'],
 ['Where should you keep a backup?',['Only beside the original on the same disk','Only in the recycle bin','On separate storage that you have tested'],2,'A verified independent copy helps when a device fails.']
]
quiz.innerHTML=questions.map(([q,options],i)=>'<fieldset><legend>'+q+'</legend>'+options.map((x,j)=>'<label><input type="radio" required name="q'+i+'" value="'+j+'"> '+x+'</label>').join('')+'</fieldset>').join('')+'<button class="cta">Check my answers</button>'
quiz.onsubmit=e=>{
 e.preventDefault()
 const data=new FormData(quiz),review=questions.filter((x,i)=>Number(data.get('q'+i))!==x[2])
 document.querySelector('#quizScore').textContent=(questions.length-review.length)+'/5. '+(review.map(x=>x[3]).join(' ')||'All correct. Try a full Academy lesson.')
}
})()
