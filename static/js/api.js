function handle({node,update:u}){$('log').textContent+=`${new Date().toLocaleTimeString()} ${node} ${u.next?'→ '+u.next:u.error||'terminé'}\n`;
if(node=='team_supervisor'){state.status[node]=u.next=='end'?'done':'running';if(u.next&&u.next!='end')state.status[u.next]='running'}else state.status[node]=u.error?'error':'done';
if(u.error)$('status').textContent=u.error;
renderReport(u);drawTopology()}
$('run').onclick=async()=>{state.status={team_supervisor:'running'};state.report='';$('status').textContent='';$('log').textContent='';$('nav').innerHTML='';$('report').textContent='Analyse en cours…';drawTopology();$('run').disabled=true;
try{const r=await fetch('/api/analyze',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({portfolio:state.portfolio,query:$('query').value})});
if(!r.ok)throw Error('Erreur serveur '+r.status);const rd=r.body.getReader(),d=new TextDecoder();let buf='';
for(;;){const{done,value}=await rd.read();if(done)break;buf+=d.decode(value,{stream:true});const lines=buf.split('\n');buf=lines.pop();lines.forEach(l=>handle(JSON.parse(l)))}}
catch(e){$('status').textContent=e.message;state.status.team_supervisor='error';drawTopology()}$('run').disabled=false};
