import {tx,english} from './language.mjs'
import {T} from './renderer.mjs'
import {scenic,grade,fromRoad,route} from './land.mjs'
import {paint} from './bunker.mjs'
import {layers} from './finishes.mjs'

const at=(p,u,d=0)=>[p.x+p.nx*u-p.nz*d,p.z+p.nz*u+p.nx*d]
function pathMesh(root,w,pts,widths,mat){
 const verts=[],tex=[],idx=[],k=widths.length
 for(let j=0;j<pts.length;j++){
  const p=pts[j]
  for(let i=0;i<k;i++){
   const [x,z]=at(p,widths[i][0]),v=j*k+i
   verts.push(x,grade(x,z)+widths[i][1],z)
   tex.push(widths[i][2],p.d/21)
   if(j&&i)idx.push(v-k-1,v-1,v-k,v-k,v-1,v)
  }
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(verts,3))
 geo.setAttribute('uv',new T.Float32BufferAttribute(tex,2))
 geo.setIndex(idx);geo.computeVertexNormals()
 const mesh=new T.Mesh(geo,mat)
 mesh.receiveShadow=true
 root.add(mesh)
}
const std=(color,roughness=.75,metalness=.15)=>new T.MeshStandardMaterial({color,roughness,metalness})
export function installRoad(r,root,b,w,oe,random){
 landmarks(r,b,w,oe)
 const faded=std(0xd8c7a7),trim=std(0x424849,.47,.55),signal=std(0xe28a26),gravel=std(0xcdb595,.99,.01)
 gravel.map=layers.sand.map
 const road=w.asphalt.clone()
 road.map=w.asphalt.map
 road.color.set(0xc1b4a4)
 road.polygonOffsetFactor=-2;road.polygonOffsetUnits=-3
 const centre=[[-5.35,.053,0],[-3,.069,.219],[0,.08,.5],[3,.069,.781],[5.35,.053,1]]
 pathMesh(root,w,scenic,centre,road)
 for(const s of [-1,1]){
  const edge=[[5.32*s,.045,.08],[6.1*s,.064,.23],[8.04*s,-.028,.77]]
  pathMesh(root,w,scenic,s<0?edge.reverse():edge,gravel)
  b.box(gravel,1.8,.065,485,6.82*s,.008,242.5,0,8)
  for(let z=10;z<475;z+=15.2){
   if(s===1&&(z>119&&z<192||z>252&&z<331))continue
   b.box(faded,.15,.78,.14,7.11*s,.39,z)
   b.box(trim,.16,.22,.15,7.11*s,.65,z)
   b.box(signal,.14,.117,.17,7.11*s,.65,z)
  }
 }
 for(let j=8;j<scenic.length-9;j+=5){
  const p=scenic[j]
  for(const s of [-1,1]){
   const [x,z]=at(p,6.41*s)
   if(x<11||s>0&&x>306)continue
   const y=grade(x,z)
   b.box(faded,.12,.9,.116,x,y+.41,z,p.h)
   b.box(trim,.13,.19,.129,x,y+.722,z,p.h)
   b.box(signal,.105,.11,.163,x,y+.73,z,p.h)
  }
 }
 for(let j=0;j<scenic.length-1;j++){
  const p=scenic[j],q=scenic[j+1]
  if(p.x<311||q.x<311)continue
  const [x,z]=at(p,6.22),[X,Z]=at(q,6.22),y=grade(x,z),Y=grade(X,Z)
  b.box(trim,.115,.87,.114,x,y+.425,z,p.h)
  const span=Math.hypot(x-X,z-Z,y-Y)
  const phi=Math.atan2(X-x,Z-z),theta=-Math.asin((Y-y)/span)
  b.box(w.metalOut,.154,.245,span+.019,(x+X)*.5,(y+Y)*.5+.764,(z+Z)*.5,phi,3,theta)
  if(!(j%4))b.box(signal,.18,.14,.12,x,y+.923,z,p.h)
 }
 // Roadside signs are part of the world and use the same points and names as the maps.
 const labels=[
  [-9,65,Math.PI,'سکوها','۴۵۰ متر   ↑','01'],[9,122,Math.PI,'مسیر دره','گردنهٔ شرقی   ↖','02'],
  [-9,238,Math.PI,'جادهٔ سکوها','۲۸۰ متر   ↑','01'],[9,351,Math.PI,'پایگاه','مسیر اصلی   ↑','01'],
  [9,463,Math.PI,'سکوهای پرتاب','۱   ۲   ۳   |   ۴   ۵   ۶','01'],
  [-9,92,0,'تونل مرکزی','ورودی پایگاه   ↑','03']
 ]
 for(const i of [1,2,3,4,5,6]){
  const [ax,,az,name]=route[i],p=scenic.find(v=>v.x===ax&&v.z===az)
  const [x,z]=at(p,-8.4)
  labels.push([x,z,Math.PI+p.h,name,'جادهٔ حلقه‌ای','0'+(i+1)])
 }
 for(const [x,z,h,title,sub,id] of labels){
   const tex=paint(512,224,(g,w,h)=>{
    g.fillStyle='#1d4c48';g.fillRect(0,0,w,h)
    g.strokeStyle='#e9e7cf';g.lineWidth=5;g.strokeRect(6,6,w-12,h-12)
    g.fillStyle='#e8b752';g.fillRect(25,27,85,62);g.fillStyle='#222d27';g.font='bold 45px monospace';g.fillText(id,40,74)
    g.fillStyle='#fff8dc';g.textAlign='right';g.direction=english()?'ltr':'rtl';g.font='800 58px Vazirmatn';g.fillText(tx(title),477,95,345)
    g.font='700 40px Vazirmatn';g.fillText(tx(sub),475,171,436)
   },true)
   const y=oe(x,z)
   const plaque=new T.Mesh(new T.PlaneGeometry(4.8,2.1),new T.MeshStandardMaterial({map:tex,roughness:.65,emissiveMap:tex,emissive:0x312f25}))
   plaque.position.set(x+Math.sin(h)*.094,y+3.25,z+Math.cos(h)*.094);plaque.rotation.y=h
   root.add(plaque)
   b.box(trim,4.86,2.17,.165,x,y+3.25,z,h)
   for(const s of [-1,1]){
    const px=x+s*1.62*Math.cos(h),pz=z-s*1.62*Math.sin(h)
    b.cyl(trim,.074,.112,4.17,px,y+1.76,pz,8)
    b.box(w.concreteOut,.52,.48,.52,px,y+.124,pz,h)
   }
 }
}


// Landmarks sit on foundations that extend below the irregular ground.
// The road surface around each stop stays open for a convoy in either direction.
function landmarks(world,b,w,h){
 const steel=w.metalOutDark,light=w.paintWhite,base=w.concreteOut
 const span=(m,a,c,t)=>{
  const [x,y,z]=a,[X,Y,Z]=c,d=Math.hypot(X-x,Y-y,Z-z)
  b.box(m,t,t,d,(x+X)/2,(y+Y)/2,(z+Z)/2,Math.atan2(X-x,Z-z),4,-Math.asin((Y-y)/d))
 }
 const turquoise=std(0x37777a,.67,.11),lacquer=std(0xb95431,.51,.19)
 // Two old water tanks and an access ladder above the south bank.
 {
  const x=137,z=237,y=h(x,z)+3.94
  b.box(base,13,7.4,10,x,y-3.7,z)
  world.solid(x-6.5,x+6.5,z-5,z+5,'cistern')
  for(const i of [-1,1]){
    const px=x+3.1*i
    b.cyl(light,2.76,2.76,6.2,px,y+3.1,z,24)
    b.cyl(turquoise,.54,2.89,.88,px,y+6.62,z,24)
    b.cyl(steel,.6,.6,.19,px,y+7.13,z,16)
    for(let j=0;j<5;j++)b.cyl(j===2?turquoise:steel,2.79,2.79,j===2?1.11:.077,px,y+.3+1.4*j,z,24)
    b.cyl(turquoise,.135,.135,4.4,px,y+1.1,z-1.98,8,Math.PI/2)
    b.cyl(steel,.129,.129,5,px,y-1.3,z-4.1,8)
    b.cyl(steel,.058,.058,6.88,x+i*.31,y+3.39,z-2.61,8)
  }
  for(let j=0;j<17;j++)b.box(steel,.65,.043,.065,x,y+.25+j*.38,z-2.606)
  b.box(steel,6.64,.19,1.42,x,y+6.25,z-1.73)
  b.box(steel,6.6,.087,.095,x,y+7.18,z-1.13)
  for(const i of [-3,-1,1,3])b.box(steel,.08,.99,.08,x+i,y+6.72,z-1.13)
 }
 // Lattice relay tower visible high over the eastern pass.
 {
  const x=426,z=465,y=h(x,z)+2.8
  b.box(base,7,6.5,7,x,y-3.25,z)
  world.solid(x-3.5,x+3.5,z-3.5,z+3.5,'mast')
  const pt=(i,j)=>{const t=2.54-.206*j;return [x+(i%4<2?t:-t),y+j*4,z+([1,2].includes(i%4)?t:-t)]}
  for(let j=0;j<10;j++){
   const m=j%4<2?lacquer:light
   for(let i=0;i<4;i++){
    span(m,pt(i,j),pt(i,j+1),.27)
    span(m,pt(i,j),pt(i+1,j),.14)
    span(m,pt(i+(j%2),j),pt(i+(1-j%2),j+1),.13)
   }
  }
  for(let j of [7,9,10]){
   b.box(steel,3.78,.22,3.78,x,y+j*4,z)
   for(const i of [-1,1])b.box(light,.43,2.18,.37,x+i*1.66,y+j*4+1,z)
  }
  for(const a of [0,2,4])b.sphere(light,1.32,x+1.5*Math.sin(a),y+27,z+1.5*Math.cos(a),14,8,1,1,.36)
  b.cyl(steel,.066,.165,6,x,y+42.92,z,9)
  b.sphere(w.lampRed,.32,x,y+46,z,8,6)
 }
 const rock=w.rock.clone();rock.color.set(0x9b7056)
 for(const s of [-1,1]){
  for(let i=0;i<9;i++){
   const p=scenic.find(p=>p.x>=370+i*5), [x,z]=at(p,s*(13.7+Math.sin(i*4+s)*2.1))
   const k=2.3+Math.sin(i*3+s*.36)**2*1.66
   b.sphere(rock,k,x,h(x,z)-.66,z,6,5,1.1,1.38+.74*Math.cos(i+1),1.22)
   world.solid(x-k*.76,x+k*.76,z-k*.76,z+k*.76,'rocks')
  }
 }
 // Short utility line from the guardhouse, with slack between the poles.
 const post=std(0x685344)
 for(let i=0;i<9;i++){
   let x=-14,z=10+49*i
   b.cyl(post,.104,.21,9.18,x,4.53,z,8)
   b.box(steel,3.32,.167,.19,x,8.52,z)
   b.box(base,.61,.58,.61,x,.27,z)
   for(let offset of [-1.36,0,1.36]){
    b.cyl(light,.105,.073,.396,x+offset,8.817,z,7)
    if(i===8)continue
    const at=t=>[x+offset,9-1.22*4*t*(1-t),z+t*49]
    for(let j=0;j<7;j++)span(steel,at(j/7),at((j+1)/7),.034)
   }
   world.solid(x-.25,x+.25,z-.25,z+.25,'post')
 }
 for(let [x,z,d,l,y] of [[-38,34,16,9,4.6],[-38,58,14,8,4],[40,40,12,8,4.2]]){
  let side=x<0?1:-1
  b.box(base,d+.09,.34,l+.09,x,.165,z)
  b.box(steel,d*.46,.13,2.16,x-d*.12,y-.88,z-l/2-.96)
  b.box(steel,d*.39,3.36,.09,x-d*.12,1.68,z-l/2-.07)
  for(let j=0;j<13;j++)b.box(w.paintGray,d*.36,.206,.092,x-d*.12,.22+j*.238,z-l/2-.124)
  b.box(w.metalOut,1.63,2.45,.141,x+d*.274,1.22,z-l/2-.08)
  b.box(w.glassOut,1.14,.61,.18,x+d*.274,1.77,z-l/2-.102)
  b.box(w.lampWarm,.71,.114,.24,x+d*.274,2.67,z-l/2-.102)
  for(let j of [-.302,0,.302]){
   b.box(steel,.18,1.36,2.091,x+side*(d/2+.083),2.44,z+j*l)
   b.box(w.glassOut,.2,1.19,1.95,x+side*(d/2+.121),2.44,z+j*l)
   b.box(w.paintGray,.23,1.2,.083,x+side*(d/2+.13),2.44,z+j*l)
   b.box(steel,.73,.09,2.38,x+side*(d/2+.23),3.22,z+j*l)
  }
  for(const i of [-1,1])b.cyl(steel,.067,.067,y-.86,x-d*.12+i*d*.209,(y-.86)/2,z-l/2-1.91,7)
  b.box(w.paintGray,2.61,1.17,1.88,x+2.13,y+.79,z+2.11)
  for(let j=-3;j<=3;j++)b.box(steel,2.43,.063,.098,x+2.13,y+.79+j*.118,z+1.151)
 }
}
