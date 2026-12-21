function renderPortfolio(){const f=$('filter').value.toLowerCase(),K=['symbol','sector','quantity','purchase_price','total_invested','purchase_date'],S={};
let T=0;state.portfolio.forEach(p=>{T+=+p.total_invested||0;S[p.sector]=(S[p.sector]||0)+(+p.total_invested||0)});
const s=Object.entries(S).sort((a,b)=>b[1]-a[1]);
$('kpi').innerHTML=`Capital investi <b class="n">${T.toLocaleString('fr-FR')}</b><br>Positions <b class="n">${state.portfolio.length}</b><br>Secteur dominant <b>${esc(s[0]?.[0]??'')}</b><br>Date d’exécution <b class="n">${new Date().toLocaleDateString('fr-FR')}</b>`;
$('table').innerHTML='<tr>'+K.map(k=>`<th>${k}</th>`).join('')+'</tr>'+state.portfolio.filter(p=>(p.symbol+' '+p.sector).toLowerCase().includes(f)).map(p=>'<tr>'+K.map(k=>`<td class="n">${esc(p[k])}</td>`).join('')+'</tr>').join('');
$('chart').innerHTML=s.map(([n,v])=>`<p>${esc(n)} <span class="n">${(v/T*100).toFixed(1)} %</span><div class="bar" style="width:${v/T*100}%"></div>`).join('');
$('json').textContent=JSON.stringify(state.portfolio,null,2)}
