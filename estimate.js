(()=>{
const by=id=>document.getElementById(id);
const area=by('areaPick'),scope=by('scopePick'),goal=by('website-goal'),budget=by('website-budget');
const project=new URLSearchParams(location.search).get('project');
function update(){
const custom=scope.selectedIndex===1;
by('totalPick').textContent=custom?'Custom project · request an itemised quote':area.selectedIndex?'UGX 500,000 · international business package':'UGX 400,000 · Uganda business package';
}
function apply(){
budget.selectedIndex=scope.selectedIndex?2:area.selectedIndex;
if(scope.selectedIndex)goal.selectedIndex=3;
else if(goal.selectedIndex===3)goal.selectedIndex=0;
budget.dispatchEvent(new Event('change',{bubbles:true}));
}
if(project==='international')area.selectedIndex=1;
if(project==='shops')scope.selectedIndex=1;
if(project==='clinics')goal.selectedIndex=2;
if(project==='ngos')goal.selectedIndex=1;
if(['international','shops','clinics','ngos'].includes(project))apply();
area.onchange=scope.onchange=update;
by('applyPick').addEventListener('click',apply);update();
})();