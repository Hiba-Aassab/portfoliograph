function renderReport(u){
if(u.research&&!u.report)$('report').textContent=u.research.map(r=>r.title+'\n'+r.content).join('\n\n');
if(u.report){state.report=u.report;let i=0;$('nav').innerHTML='';$('report').innerHTML=esc(state.report).replace(/^## (.*)$/gm,(_,t)=>{$('nav').innerHTML+=`<a href="#h${i}">${t}</a>`;return`<h3 id="h${i++}">${t}</h3>`})}
}
