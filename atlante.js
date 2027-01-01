{const $=i=>document.getElementById(i),E=(t,p={},...k)=>{const e=Object.assign(document.createElement(t),p);e.append(...k);return e};
const norm=s=>String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim();
const V=x=>(window.VALORI||{})[x]||x,X=(...k)=>window.VALORI?" "+norm(k.map(V).join(" ")):"";
const {ordini,paesi,tipi,schede,comu,edif}=ATLANTE;
const S=schede.map(([id,voce,latino,luogo,p,t,o,lat,lon,appr,fond,ded,dioc,cm,ed,lett,vedi])=>({cm,ed,lett,vedi,id,voce,luogo,p,t,o,lat,lon,appr,fond,k:norm([voce,latino,luogo,paesi[p],tipi[t],ded,dioc,vedi].join(" ")),x:X(paesi[p]||"",tipi[t]||"",(ordini[o]||[""])[0],dioc||"")})).map(m=>(m.k+=m.x,m));
const url=m=>m.lett?"indice/"+m.lett+".html#v"+m.id:"schede/"+m.id+".html",sotto=m=>m.lett?tl("vedi")+" "+(m.vedi||"?"):[m.luogo!==m.voce&&V(m.luogo),V(tipi[m.t]),V(m.fond),m.lat===null&&tl("senza posizione")].filter(Boolean).join(", ");
const par=new URLSearchParams(location.search);
const conta=(k,n)=>{const c=Array(n).fill(0);S.forEach(m=>c[m[k]]++);return c};
const co=conta("o",ordini.length),cp=conta("p",paesi.length);
$("ordine").append(...ordini.map(([n],i)=>co[i]&&E("option",{value:n,textContent:`${V(n)} (${co[i]})`})).filter(Boolean));
$("paese").append(...paesi.map((n,i)=>cp[i]&&n&&E("option",{value:n,textContent:`${V(n)} (${cp[i]})`})).filter(Boolean).sort((a,b)=>window.VALORI?a.textContent.localeCompare(b.textContent):0));
for(const[i,k,v]of[["comu","cm",comu],["edif","ed",edif]]){const c=Array(v.length).fill(0);S.forEach(m=>m.lett||c[m[k]]++);$(i).append(...[...v.keys()].slice(1).concat(0).filter(j=>c[j]).map(j=>E("option",{value:v[j],textContent:`${V(v[j])} (${c[j]})`})));$(i).value=par.get(i)||""}
$("q").value=par.get("q")||"";$("ordine").value=par.get("ordine")||"";$("paese").value=par.get("paese")||"";
for(const i of["ordine","paese","comu","edif"])if($(i).selectedIndex<0)$(i).value="";
const map=L.map("map",{preferCanvas:true,minZoom:3,maxZoom:18}).setView([46.6,7.5],5);window.puntiMappa=()=>viste;
const tela=L.canvas({padding:.3,tolerance:4}),punti=L.layerGroup().addTo(map);let viste=[],quante=100;sfondo(map,RADICE);
const raggio=()=>{const z=map.getZoom();return z<5?3:z<6?4:z<7?5.5:8};
const voce=m=>E("a",{className:"voce",href:url(m)},m.voce,E("small",{textContent:sotto(m)}));
function apri(m){const p=map.latLngToLayerPoint([m.lat,m.lon]),r=raggio()+2,v=viste.filter(x=>x.lat!==null&&map.latLngToLayerPoint([x.lat,x.lon]).distanceTo(p)<=r);
  L.popup({maxWidth:300}).setLatLng([m.lat,m.lon]).setContent(E("div",{},...v.slice(0,40).map(voce),v.length>40?E("small",{textContent:tl("e altre %d: avvicina la mappa",v.length-40)}):"")).openOn(map)}
function mappa(){punti.clearLayers();const r=raggio();for(const m of viste)if(m.lat!==null)L.circleMarker([m.lat,m.lon],{renderer:tela,radius:r,color:"#fff",weight:r<5?1:1.5,fillColor:ordini[m.o][1],fillOpacity:m.appr?.6:1}).on("click",e=>{L.DomEvent.stop(e);apri(m)}).addTo(punti);map.fire("puntimappa")}
function righe(){$("righe").replaceChildren(...viste.slice(0,quante).map(m=>{const d=E("i",{className:"d"});d.style.background=ordini[m.o][1];return E("a",{className:"voce",href:url(m)},d,E("span",{},E("b",{textContent:m.voce}),E("small",{textContent:sotto(m)})))}));$("altre").hidden=viste.length<=quante}
function filtra(){const q=norm($("q").value),k=q?q.split(" "):[],o=$("ordine").value,p=$("paese").value,cv=$("comu").value,ev=$("edif").value;
  viste=S.filter(m=>(!o||ordini[m.o][0]===o)&&(!p||paesi[m.p]===p)&&(!cv||!m.lett&&comu[m.cm]===cv)&&(!ev||!m.lett&&edif[m.ed]===ev)&&k.every(w=>m.k.includes(w)));quante=100;
  const rv=viste.filter(m=>m.lett).length,n=viste.length-rv,s=viste.filter(m=>!m.lett&&m.lat===null).length;
  $("stato").textContent=viste.length?[n&&`${n} ${tl(n===1?"monastero":"monasteri")}${s?` (${tl("%d senza posizione sulla mappa",s)})`:""}`,rv&&`${rv} ${tl(rv===1?"rinvio":"rinvii")}`].filter(Boolean).join(tl(" e ")):tl("Nessuna scheda corrisponde alla ricerca.");
  const u=new URLSearchParams;if($("q").value.trim())u.set("q",$("q").value.trim());if(o)u.set("ordine",o);if(p)u.set("paese",p);if(cv)u.set("comu",cv);if(ev)u.set("edif",ev);
  try{history.replaceState(null,"",(u+""?"?"+u:location.pathname))}catch{}
  map.closePopup();righe();mappa()}
let zr=raggio();map.on("zoomend",()=>{if(raggio()!==zr){zr=raggio();mappa()}});
let t;$("q").oninput=()=>{clearTimeout(t);t=setTimeout(filtra,150)};$("ordine").onchange=$("paese").onchange=$("comu").onchange=$("edif").onchange=()=>{filtra();const c=viste.filter(m=>m.lat!==null).map(m=>[m.lat,m.lon]),eu=c.filter(([a,b])=>a>25&&a<72&&b>-25&&b<60);if(c.length)map.fitBounds(eu.length?eu:c,{padding:[30,30],maxZoom:9})};
let piena=0;const tutto=()=>{if(piena)return;piena=1;const e=E("script",{src:RADICE+"dati/ricerca.js"});e.onload=()=>{S.forEach((m,i)=>m.k=RICERCA[i]+m.x);if($("q").value.trim())filtra()};e.onerror=()=>piena=0;document.head.append(e)};
$("q").addEventListener("focus",tutto);$("q").addEventListener("input",tutto);if($("q").value)tutto();
$("altre").onclick=()=>{quante+=200;righe()};filtra()}
