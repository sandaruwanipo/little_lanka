export function inside(p,r){let hit=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const a=r[i],b=r[j];if((a[1]>p[1])!==(b[1]>p[1])&&p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0])hit=!hit}return hit}
export function distance(p,a,b){const x=b[0]-a[0],z=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*x+(p[1]-a[1])*z)/(x*x+z*z||1)));return Math.hypot(p[0]-a[0]-t*x,p[1]-a[1]-t*z)}
export function allowed(x,z,side,rings,radius=.5){return Math.abs(x)<=side/2-radius&&Math.abs(z)<=side/2-radius&&!rings.some(r=>inside([x,z],r)||r.some((a,i)=>distance([x,z],a,r[(i+1)%r.length])<radius))}
export function geo(x,z,lat,lon){return [lat-z/110540,lon+x/(111320*Math.cos(lat*Math.PI/180))]}

export function approach(value,target,step){return value+Math.sign(target-value)*Math.min(Math.abs(target-value),Math.max(0,step))}
