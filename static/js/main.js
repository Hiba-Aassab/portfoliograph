$('file').onchange=async e=>{try{const d=JSON.parse(await e.target.files[0].text());if(!Array.isArray(d)||d.some(p=>!p))throw 0;state.portfolio=d;renderPortfolio()}catch{$('status').textContent='Fichier illisible : une liste JSON de positions est attendue.'}};
$('filter').oninput=renderPortfolio;$('theme').onclick=()=>document.body.classList.toggle('light');
$('copy').onclick=()=>navigator.clipboard.writeText(state.report);
$('md').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([state.report]));a.download='rapport.md';a.click()};
drawTopology();fetch('/api/sample').then(r=>r.json()).then(d=>{state.portfolio=d;renderPortfolio()});
