const RADICE=document.currentScript.src.replace(/[^/]*$/,"");
// Nomi delle città per la base di riserva: prima le più popolose, dove c'è posto e lontano dai punti dei monasteri.
// Una grande città che non trova spazio libero sta sopra i punti, che restano cliccabili.
// Se la pagina ha una funzione puntiMappa(), restituisce i punti da non coprire.
function nomi(map,radice){
  const s=document.createElement("script");s.src=radice+"luoghi.js";
  s.onload=()=>{const pane=map.createPane("nomi");pane.style.zIndex=300;pane.style.pointerEvents="none";const su=map.createPane("nomisu");su.style.zIndex=450;su.style.pointerEvents="none";
    const g=L.layerGroup().addTo(map),tela=document.createElement("canvas").getContext("2d");
    const disegna=()=>{g.clearLayers();const z=map.getZoom(),d=map.getSize(),b=map.getBounds().pad(.02),min=z<4.5?1e6:z<5.5?35e4:z<6.5?1e5:z<7.5?3e4:z<8.5?12e3:3e3;
      const celle=new Map,lato=40;for(const m of window.puntiMappa?puntiMappa():[]){if(m.lat===null||!b.contains([m.lat,m.lon]))continue;const p=map.latLngToContainerPoint([m.lat,m.lon]),k=Math.floor(p.x/lato)+","+Math.floor(p.y/lato);celle.has(k)?celle.get(k).push(p):celle.set(k,[p])}
      const coperti=(x,y,w,h)=>{let n=0;for(let i=Math.floor((x-6)/lato);i<=Math.floor((x+w+6)/lato);i++)for(let j=Math.floor((y-6)/lato);j<=Math.floor((y+h+6)/lato);j++)for(const p of celle.get(i+","+j)||[])if(p.x>x-6&&p.x<x+w+6&&p.y>y-6&&p.y<y+h+6)n++;return n};
      const presi=[],tetto=Math.max(18,Math.round(d.x*d.y/16000));let n=0;
      for(const[nome,la,lo,ab]of LUOGHI){if(ab<min||n>=tetto)break;if(!b.contains([la,lo]))continue;
        const p=map.latLngToContainerPoint([la,lo]),grande=ab>=5e5&&z<8,f=grande?15:13;tela.font=(grande?"700 ":"400 ")+f+'px "Alegreya Sans",sans-serif';const w=Math.ceil(tela.measureText(nome).width)+4,h=f+4;
        let scelto=null;for(const[x,y]of[[6,-h/2],[-w-6,-h/2],[-w/2,-h-5],[-w/2,5],[8,-h-6],[8,6],[-w-8,-h-6],[-w-8,6]]){const X=p.x+x,Y=p.y+y;if(X<2||Y<2||X+w>d.x-2||Y+h>d.y-2||presi.some(q=>X<q[2]+4&&X+w>q[0]-4&&Y<q[3]+2&&Y+h>q[1]-2))continue;
          const c=coperti(X,Y,w,h);if(!scelto||c<scelto.c)scelto={x,y,c,X,Y}}
        if(!scelto||scelto.c>(ab>=1.5e6?99:ab>=5e5?2:0))continue;presi.push([Math.min(scelto.X,p.x-3),Math.min(scelto.Y,p.y-3),Math.max(scelto.X+w,p.x+3),Math.max(scelto.Y+h,p.y+3)]);n++;
        const e=document.createElement("span");e.textContent=nome;e.style.cssText=`left:${scelto.x}px;top:${scelto.y}px;height:${h}px;line-height:${h}px;font-size:${f}px;font-weight:${grande?700:400}`;
        L.marker([la,lo],{pane:scelto.c?"nomisu":"nomi",interactive:false,keyboard:false,icon:L.divIcon({className:"citta",iconSize:[0,0],html:e})}).addTo(g)}};
    map.on("moveend resize puntimappa",disegna);disegna();document.fonts?.ready.then(disegna);map.attributionControl.addAttribution("GeoNames")};
  document.head.append(s)}
// Sfondo OpenStreetMap; dal disco (file://) OSM non risponde, quindi si usa la base Natural Earth inclusa.
function sfondo(map,radice){
  let fatto=false;
  const base=()=>{if(fatto)return;fatto=true;const s=document.createElement("script");s.src=radice+"base.js";
    s.onload=()=>{map.createPane("base").style.zIndex=150;L.geoJSON(topojson.feature(BASE,Object.values(BASE.objects)[0]),{pane:"base",renderer:L.canvas({pane:"base",padding:.5}),interactive:false,style:{color:"#a9b1cc",weight:1,fillColor:"#fff",fillOpacity:1}}).addTo(map);map.attributionControl.addAttribution("Natural Earth");nomi(map,radice)};document.head.append(s)};
  if(location.protocol==="file:")return base();
  const t=L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(map);
  let ok=false;t.on("tileload",()=>ok=true);t.on("tileerror",()=>{if(!ok)base()});
}
const mini=document.getElementById("mini");
if(mini){const c=[+mini.dataset.lat,+mini.dataset.lon];window.puntiMappa=()=>[{lat:c[0],lon:c[1]}];const a=mini.dataset.appr==="1",m=L.map(mini,{scrollWheelZoom:false}).setView(c,a?10:13);
  if(location.protocol==="file:")m.setZoom(8);sfondo(m,RADICE);L.circleMarker(c,{radius:10,color:"#fff",weight:3,fillColor:mini.dataset.col,fillOpacity:a?.6:1}).addTo(m)}
