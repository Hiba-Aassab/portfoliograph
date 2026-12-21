const AGENTS=['read_portfolio_agent','search_agent','doc_writer_agent'],LABELS=['Read Portfolio','Search Agent','Doc Writer'];
function drawTopology(){$('topo').innerHTML=AGENTS.map((a,i)=>`<path class="${state.status[a]||'idle'}" d="M300 70L${100+i*200} 150"/>`).join('')+
[['team_supervisor','Supervisor',300,20],...AGENTS.map((a,i)=>[a,LABELS[i],100+i*200,150])].map(([k,n,x,y])=>`<g class="${state.status[k]||'idle'}"><rect x="${x-80}" y="${y}" width="160" height="55" rx="10"/><text x="${x}" y="${y+23}">${n}</text><text x="${x}" y="${y+43}">${state.status[k]||'idle'}</text></g>`).join('')}
