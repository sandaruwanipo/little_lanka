import * as A from './atlas-core.mjs';
const $=id=>document.getElementById(id),COL={Residential:'#e0a458',Commercial:'#d1495b',Worship:'#8e5ea2',Amenity:'#2e86ab','Other building':'#8a9a8f',Road:'#444',Other:'#999'};
const start=A.decodeHash(location.hash)||{lat:7.484,lon:80.365,zoom:16};
const map=L.map('map').setView([start.lat,start.lon],start.zoom);
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© OpenStreetMap contributors'}).addTo(map);
const data=await fetch('kurunegala.geojson').then(r=>r.json()).catch(()=>({features:[]}));const F=data.features;
const groups={},lay=L.layerGroup().addTo(map);
for(const k of Object.keys(COL))groups[k]=L.layerGroup().addTo(lay);
const info=f=>{const p=f.properties||{},k=A.kind(p);return `<b>${p.name||p['name:en']||'Unnamed '+k.toLowerCase()}</b><br>${k}${p.building?' · building='+p.building:''}${p.highway?' · '+p.highway:''}<br><small>${p['@id']||''}</small>`};
for(const f of F){const k=A.kind(f.properties),c=COL[k];L.geoJSON(f,{style:{color:c,weight:f.properties.highway?3:1,fillOpacity:.45}}).bindPopup(info(f)).addTo(groups[k])}
$('layers').innerHTML=Object.keys(COL).filter(k=>F.some(f=>A.kind(f.properties)===k)).map(k=>`<label class="l"><input type="checkbox" data-k="${k}" checked><span class="sw" style="background:${COL[k]}"></span>${k}</label>`).join('');
$('layers').onchange=e=>{const k=e.target.dataset.k;e.target.checked?groups[k].addTo(lay):lay.removeLayer(groups[k])};
// stats
const s=A.stats(F);$('stats').innerHTML=`Buildings: <b>${s.buildings}</b><br>Total footprint: <b>${(s.footprint/1e4).toFixed(2)} ha</b><br>Mapped road length: <b>${A.fmtDist(s.roadMeters)}</b><br>Named features: <b>${s.named}</b><br>`+Object.entries(s.count).map(([k,v])=>`${k}: ${v}`).join('<br>');
// search
$('q').oninput=e=>{const r=A.search(F,e.target.value);$('res').replaceChildren(...r.map(f=>{const b=document.createElement('button');b.textContent=(f.properties.name||A.kind(f.properties))+' · '+A.kind(f.properties);b.onclick=()=>{const c=A.centroid(f.geometry);map.setView([c[1],c[0]],18);L.popup().setLatLng([c[1],c[0]]).setContent(info(f)).openOn(map)};return b}))};
// heat grid
let heat;const cell=0.0015;$('heat').onchange=e=>{if(heat){map.removeLayer(heat);heat=null}if(!e.target.checked)return;const g={};for(const f of F)if(f.properties.building){const c=A.centroid(f.geometry),key=Math.floor(c[0]/cell)+','+Math.floor(c[1]/cell);g[key]=(g[key]||0)+1}const mx=Math.max(1,...Object.values(g));heat=L.layerGroup(Object.entries(g).map(([k,n])=>{const [i,j]=k.split(',').map(Number);return L.rectangle([[j*cell,i*cell],[(j+1)*cell,(i+1)*cell]],{stroke:false,fillColor:'#d1495b',fillOpacity:.15+.6*n/mx}).bindTooltip(n+' buildings')})).addTo(map)};
// measure
let on=false,pts=[],line=L.polyline([],{color:'#00a5cf',weight:4,dashArray:'6 6'}).addTo(map),dots=L.layerGroup().addTo(map);
$('measure').onclick=()=>{on=!on;$('measure').classList.toggle('on',on)};
const upd=()=>{line.setLatLngs(pts.map(p=>[p[1],p[0]]));const d=A.pathLength(pts);$('mout').textContent=pts.length<2?'Tap more points…':`${A.fmtDist(d)} · ~${Math.round(A.walkMinutes(d))} min walk · ~${Math.round(A.walkMinutes(d,15))} min by bike`;$('gpx').disabled=pts.length<2};
$('clear').onclick=()=>{pts=[];dots.clearLayers();upd();$('mout').textContent='Cleared.'};
map.on('click',e=>{if(!on)return;pts.push([e.latlng.lng,e.latlng.lat]);L.circleMarker(e.latlng,{radius:4,color:'#00a5cf'}).addTo(dots);upd()});
const dl=(name,text,type)=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1e3)};
$('gpx').onclick=()=>dl('little-lanka-route.gpx',A.toGPX(pts),'application/gpx+xml');
// nearby
let ring;$('rad').oninput=e=>$('rv').textContent=e.target.value+' m';
map.on('contextmenu',e=>{const r=+$('rad').value,n=A.nearby(F.filter(f=>f.properties.name||f.properties.amenity||f.properties.shop),[e.latlng.lng,e.latlng.lat],r);if(ring)map.removeLayer(ring);ring=L.circle(e.latlng,{radius:r,color:'#236b53',fillOpacity:.08}).addTo(map);$('near').innerHTML=n.length?`<b>${n.length} places within ${r} m</b><br>`+n.slice(0,12).map(x=>`${x.f.properties.name||A.kind(x.f.properties)} — ${A.fmtDist(x.d)} (${Math.round(A.walkMinutes(x.d))} min)`).join('<br>'):'No named places or amenities inside this radius in the bundled data.'});
// theme, share, export
const th=localStorage.getItem('ll-theme')||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');document.documentElement.dataset.theme=th;
$('theme').onclick=()=>{const t=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=t;try{localStorage.setItem('ll-theme',t)}catch{}};
map.on('moveend',()=>history.replaceState(null,'',A.encodeHash([map.getCenter().lng,map.getCenter().lat],map.getZoom())));
$('share').onclick=async()=>{try{await navigator.clipboard.writeText(location.href);$('share').textContent='✔ Copied'}catch{prompt('Copy link',location.href)}};
$('exp').onclick=()=>dl('little-lanka.geojson',JSON.stringify(data),'application/geo+json');
