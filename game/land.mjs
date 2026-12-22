// One set of survey points drives the road mesh, navigation, terrain cut and both maps.
const points=[[0,140],[4,169],[27,193],[79,212],[155,214],[221,192],[274,174],[333,174],[390,201],[432,232],[486,247],[526,287],[535,344],[511,391],[455,431],[390,445],[320,436],[245,421],[189,404],[147,361],[104,333],[46,334],[14,321],[0,295]]
const smooth=x=>x<0?0:x>1?1:x*x*(3-2*x)
export function grade(x,z){
 return smooth((x-265)/260)*(19+7.8*Math.cos((z-210)*.019))
}
const station=[0,4,8,12,15,17,20,23]
const names=['دوراهی پایگاه','آب‌انبار','دروازهٔ سنگی','گردنهٔ شرقی','دکل مخابرات','آسانسور دوم','پیچ نخلستان','جادهٔ سکوها']
export const route=station.map((i,j)=>{const [x,z]=points[i];return [x,grade(x,z)+2,z,names[j]]})
const path=[]
const hash=new Map()
const cell=(x,z)=>Math.floor(x/48)+512*Math.floor(z/48)
function push(x,z){
 const prev=path.at(-1)
 const l=prev?Math.hypot(prev.x-x,prev.z-z):0
 const p={x,z,y:grade(x,z),d:(prev?.d||0)+l}
 if(prev){
   const ax=x-prev.x,az=z-prev.z
   prev.dx=ax;prev.dz=az;prev.il=1/(l*l)
   for(let k=-1;k<=1;k++)for(let m=-1;m<=1;m++){
     let code=cell(x+k*48,z+m*48)
     if(!hash.has(code))hash.set(code,[])
     hash.get(code).push(prev)
   }
 }
 path.push(p)
}
for(let j=0;j<points.length-1;j++){
 const [a,b,c,d]=[points[j-1]||[0,112],points[j],points[j+1],points[j+2]||[0,264]]
 const steps=Math.ceil(Math.hypot(c[0]-b[0],c[1]-b[1])/3)
 for(let i=0;i<steps;i++){
  const t=i/steps
  const spline=k=>b[k]+.5*t*(c[k]-a[k]+t*(2*a[k]-5*b[k]+4*c[k]-d[k]+t*(3*(b[k]-c[k])+d[k]-a[k])))
  push(spline(0),spline(1))
 }
}
push(...points.at(-1))
path.forEach((p,i)=>{
 const p0=path[i-1]||p,p1=path[i+1]||p
 p.h=Math.atan2(p1.x-p0.x,p1.z-p0.z);p.nx=Math.cos(p.h);p.nz=-Math.sin(p.h)
})
export const scenic=path
export function fromRoad(x,z){
 if(x< -44||x>590||z<95||z>495)return 1e3
 const list=hash.get(cell(x,z))
 let best=1e6
 if(list)for(const p of list){
   let a=x-p.x,b=z-p.z
   let t=Math.max(0,Math.min(1,(p.dx*a+p.dz*b)*p.il))
   a-=t*p.dx;b-=t*p.dz
   const d=a*a+b*b
   if(d<best)best=d
 }
 return Math.sqrt(best)
}
export function legIndex(n){
 const i=n%8
 return Math.floor(n/8)%2&&i?8-i:i
}
export function lineUp(n,slot){
 let x=0,z=22,psi=0
 if(n>0){
   const idx=legIndex(n-1)
   const [a,,b]=route[idx]
   const p=path.find(p=>p.x===a&&p.z===b)
   x=a;z=b
   const next=legIndex(n)
   psi=next===0&&idx!==1?Math.PI:idx===0&&next===7?0:(p?.h||0)+(next<idx?Math.PI:0)
 }
 const offset=slot%2?2.5:-2.5,dist=slot>=2?-8:0
 return [x+Math.cos(psi)*offset+Math.sin(psi)*dist,z-Math.sin(psi)*offset+Math.cos(psi)*dist,psi]
}
