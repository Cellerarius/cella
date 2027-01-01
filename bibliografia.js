{const q=document.getElementById("bq"),r=document.getElementById("br"),n=s=>String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim();
const T=window.TITOLI||{},B=BIBLIO.map(x=>[x[0],x[1],x[2],T[x[3]]||x[3],n(x[2]+" "+x[3]+" "+(T[x[3]]||""))]);
q.oninput=()=>{const k=n(q.value);if(!k){r.replaceChildren();return}const w=k.split(" "),v=B.filter(x=>w.every(y=>x[4].includes(y)));
 const st=document.createElement("p");st.className="muted";st.textContent=v.length?v.length+" "+tl(v.length===1?"sigla":"sigle")+(v.length>100?tl("; ne elenco 100"):""):tl("Nessuna sigla corrisponde.");
 const u=document.createElement("ul");u.className="piano";u.append(...v.slice(0,100).map(([id,f,s,t])=>{const l=document.createElement("li"),a=document.createElement("a"),m=document.createElement("small");a.href=f+".html#"+id;a.textContent=s;m.textContent=t||tl("Da sciogliere");l.append(a,m);return l}));r.replaceChildren(st,u)}}
