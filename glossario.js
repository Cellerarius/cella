// Glossario: filtra i termini mentre si scrive, in tutte e tre le lingue.
{const n=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[’']/g," ").toLowerCase(),q=document.getElementById("qg"),
t=[...document.querySelectorAll(".ter")].map(e=>[e,n(e.querySelector(".eq").textContent+" "+e.querySelector(".uso").textContent.split("Si trova")[0]+" "+e.children[1].textContent)]);
document.getElementById("cercag").hidden=false;
q.oninput=()=>{const p=n(q.value).split(/\s+/).filter(Boolean);let k=0;
for(const[e,x]of t){const ok=p.every(y=>x.includes(y));e.hidden=!ok;k+=ok}
document.querySelectorAll("main section").forEach(s=>s.hidden=!s.querySelector(".ter:not([hidden])"));
document.getElementById("ng").textContent=p.length?(k===1?"1 termine":k+" termini"):""}}
