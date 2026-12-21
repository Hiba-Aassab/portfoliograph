const $=i=>document.getElementById(i),esc=v=>String(v).replace(/[&<>"]/g,c=>`&#${c.charCodeAt(0)};`);
const state={portfolio:[],report:'',status:{}};
