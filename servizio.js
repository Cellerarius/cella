// «Come citare» e «Segnala un errore»: con ?scheda=NUMERO compilano il testo per quella scheda.
{const n=+new URLSearchParams(location.search).get("scheda"),m=n&&ATLANTE.schede.find(x=>x[0]===n);
if(m){const g=new Date,v={n,voce:m[1],vol:m[17],col:m[18],oggi:document.documentElement.lang==="en"?g.toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"}):g.getDate()+"/"+(g.getMonth()+1)+"/"+g.getFullYear()},u=m[15]?"indice/"+m[15]+".html#v"+n:"schede/"+n+".html";
document.querySelectorAll("[data-v]").forEach(e=>{if(e.dataset.v==="link")e.href=u;else e.textContent=v[e.dataset.v]});if(!m[17])document.querySelectorAll("[data-c]").forEach(e=>e.remove());document.getElementById("una").hidden=false;
const p=document.getElementById("posta");if(p)p.href+="?subject="+encodeURIComponent(tl("Scheda")+" "+n+", "+m[1])}}
