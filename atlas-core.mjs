export const R=6371008.8;
export function haversine(a,b){const r=d=>d*Math.PI/180,dLat=r(b[1]-a[1]),dLon=r(b[0]-a[0]);const h=Math.sin(dLat/2)**2+Math.cos(r(a[1]))*Math.cos(r(b[1]))*Math.sin(dLon/2)**2;return 2*R*Math.asin(Math.sqrt(h))}
export function pathLength(pts){let s=0;for(let i=1;i<pts.length;i++)s+=haversine(pts[i-1],pts[i]);return s}
export function ringArea(ring){const k=Math.cos(ring[0][1]*Math.PI/180),m=ring.map(p=>[p[0]*111320*k,p[1]*110540]);let s=0;for(let i=0,j=m.length-1;i<m.length;j=i++)s+=m[j][0]*m[i][1]-m[i][0]*m[j][1];return Math.abs(s/2)}
export function kind(p={}){if(p.highway)return 'Road';if(p.amenity==='place_of_worship'||/temple|church|mosque|shrine|cathedral/.test(p.building||''))return 'Worship';if(p.shop||/retail|commercial|supermarket/.test(p.building||''))return 'Commercial';if(/house|residential|apartments|detached/.test(p.building||''))return 'Residential';if(p.amenity)return 'Amenity';if(p.building)return 'Other building';return 'Other'}
export function centroid(g){let a=g.coordinates;while(Array.isArray(a[0]?.[0]))a=a[0];if(typeof a[0]==='number')return a;const n=a.length-(a.length>3&&a[0][0]===a.at(-1)[0]?1:0);let x=0,y=0;for(let i=0;i<n;i++){x+=a[i][0];y+=a[i][1]}return [x/n,y/n]}
export function walkMinutes(m,kmh=4.8){return m/(kmh*1000/60)}
export function fmtDist(m){return m<1000?Math.round(m)+' m':(m/1000).toFixed(2)+' km'}
export function stats(features){const s={count:{},buildings:0,footprint:0,roadMeters:0,named:0};for(const f of features){const p=f.properties||{},k=kind(p);s.count[k]=(s.count[k]||0)+1;if(p.name)s.named++;if(f.geometry.type==='LineString'&&p.highway)s.roadMeters+=pathLength(f.geometry.coordinates);else if(p.building&&f.geometry.type==='Polygon'){s.buildings++;s.footprint+=ringArea(f.geometry.coordinates[0])}}return s}
export function nearby(features,ll,radius){return features.map(f=>({f,d:haversine(ll,centroid(f.geometry))})).filter(x=>x.d<=radius).sort((a,b)=>a.d-b.d)}
export function search(features,q){q=q.trim().toLowerCase();if(!q)return [];return features.filter(f=>{const p=f.properties||{};return [p.name,p['name:en'],p.amenity,p.shop,p.building,p.highway].some(v=>v&&String(v).toLowerCase().includes(q))}).slice(0,30)}
export function toGPX(pts,name='Little Lanka route'){return `<?xml version="1.0" encoding="UTF-8"?><gpx version="1.1" creator="Little Lanka" xmlns="http://www.topografix.com/GPX/1/1"><trk><name>${name.replace(/[<&>]/g,'')}</name><trkseg>${pts.map(p=>`<trkpt lat="${p[1].toFixed(6)}" lon="${p[0].toFixed(6)}"/>`).join('')}</trkseg></trk></gpx>`}
export function encodeHash(c,z){return `#${c[1].toFixed(5)},${c[0].toFixed(5)},${z}`}
export function decodeHash(h){const m=/^#(-?\d+\.?\d*),(-?\d+\.?\d*),(\d+)$/.exec(h||'');return m?{lat:+m[1],lon:+m[2],zoom:+m[3]}:null}
