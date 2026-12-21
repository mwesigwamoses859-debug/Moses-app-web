"""Run with Python 3 after editing assets/unified.css or the navigation in assets/mt.js."""
from pathlib import Path
import re
root=Path(__file__).resolve().parents[1]
css=(root/'assets/unified.css').read_text()
js=(root/'assets/mt.js').read_text()
menu=js[js.index('const q='):js.index('const form=')]
guide=menu[menu.index('const guide='):menu.index('function paint')]
menu=menu.replace(guide,'')
for p in root.glob('*.html'):
 s=p.read_text()
 if 'id="mtNav"' not in s:continue
 # Preserve critical layout and navigation on the first load even if an edge has old assets.
 fallback="""<script data-layout="navigation">
document.addEventListener('DOMContentLoaded',()=>{
if(!document.getElementById('mtMenu').onclick){
"""+menu+"\n}\n"
 if p.stem=='course-guide':
  fallback+="if(!document.getElementById('guideCount').textContent){const q=s=>document.querySelector(s)\n"+guide+"}\n"
 fallback+="})\n</script>"
 style='<style data-layout="shared">\n'+css+'</style>'+fallback
 s,n=re.subn(r'<link rel="stylesheet" href="/assets/unified.css\?v=1">|<style data-layout="shared">.*?</style><script data-layout="navigation">.*?</script>',lambda _:style,s,flags=re.S)
 assert n==1,p
 p.write_text(s)
