// Only cache a generic offline notice. Course data and student pages always use the network.
self.addEventListener('fetch',event=>{
 if(event.request.mode==='navigate')event.respondWith(fetch(event.request).catch(()=>new Response('<meta name="viewport" content="width=device-width"><h1>MosesTechFix Academy</h1><p>Reconnect to load your account and lessons.</p><a href="/academy">Retry</a>',{headers:{'Content-Type':'text/html;charset=utf-8'}})))
})
