import {T,mergeGeometries} from './renderer.mjs'
import {paint} from './bunker.mjs'
import {fromRoad,scenic} from './land.mjs'

const pi=Math.PI
function fronds(random){
 const tex=paint(256,512,(g,W,H)=>{
    for(let side of [-1,1]){
     for(let i=0;i<85;i++){
       const v=i/85,t=24+v*471
       const spread=Math.pow(Math.sin(v*pi),.48)*(88+25*random())
       const end=side*spread+128
       const color=['#7e833c','#667331','#a4a35c','#a9ab53','#566438','#65743d']
       g.fillStyle=color[Math.floor(random()*color.length)]
       g.beginPath()
       g.moveTo(127,t)
       g.quadraticCurveTo(end,t+41,end,t+55*random()+31)
       g.quadraticCurveTo(end-side*7,t+48,131,t+9)
       g.fill()
     }
    }
    g.fillStyle='#b4ab60';g.beginPath();g.moveTo(121,0);g.lineTo(128,510);g.lineTo(134,0);g.fill()
 })
 const canopy=[]
 for(let k=0;k<21;k++){
  const mesh=new T.PlaneGeometry(1,1,2,6)
  const pos=mesh.attributes.position,uv=mesh.attributes.uv
  const angle=k*2.4
  const length=(2.7+random()*.75)*(1-.45*k/20),lift=(k*.118-.92)+random()*.48
  for(let i=0;i<pos.count;i++){
    let u=uv.getX(i)*2-1,t=1-uv.getY(i)
    const height=lift*t+Math.sin(t*pi)*(.65+lift*.38)-u*u*.24
    pos.setXYZ(i,u*(.72-.24*k/20),height,t*length)
  }
  mesh.rotateY(angle)
  mesh.computeVertexNormals();canopy.push(mesh)
 }
 return [mergeGeometries(canopy),new T.MeshStandardMaterial({map:tex,side:T.DoubleSide,alphaTest:.53,roughness:1})]
}
function scrub(random){
 const vertices=[],colors=[]
 const v=(x,y,z,c)=>{vertices.push(x,y,z);colors.push(...c.toArray())}
 const base=new T.Color(0x614225)
 for(let i=0;i<74;i++){
   const a=random()*pi*2,u=Math.sin(a),w=Math.cos(a),h=.25+random()*.65,d=.18+random()*.72
   const s=.022+random()*.027
   const leaf=new T.Color([0xb38c4f,0xc2aa6a,0x939044,0xdab479,0x767734][i%5])
   v(u*d*.32+w*s,-.05,w*d*.32-u*s,base)
   v(u*d*.35-w*s,-.05,w*d*.35+u*s,base)
   v(u*d,h*(1-.6*d),w*d,leaf)
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
 geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 geo.computeVertexNormals()
 return geo
}
export function plants(root,oe,random,w,world){
 const [leaf,mat]=fronds(random)
 const pts=[]
 for(const [cx,cz,r,count] of [[17,28,4,2],[-17,67,5,3],[48,90,4,2],[-21,132,8,4],[-105,384,12,7],[-105,456,12,3],[95,299,13,7],[118,312,15,4],[65,358,12,6],[43,369,17,4],[154,232,9,5],[284,203,17,6],[396,404,16,4],[491,224,13,3],[-58,217,22,6],[84,434,12,4]]){
  for(let j=0;j<count;j++){
   const x=cx+(random()-.5)*2*r,z=cz+(random()-.5)*2*r
   if(Math.abs(x)<11||fromRoad(x,z)<12||pts.some(p=>Math.hypot(p.x-x,p.z-z)<3.3))continue
   pts.push({x,z,y:oe(x,z),h:4.6+random()*5.4,a:random()*6.28,k:.84+random()*.42})
  }
 }
 const trunk=new T.CylinderGeometry(.184,.365,1,9,11),pos=trunk.attributes.position
 for(let i=0;i<pos.count;i++){
   const y=pos.getY(i)+.5
   const t=1+.09*Math.cos(y*53)
   pos.setXYZ(i,pos.getX(i)*t+.89*y*y,y,pos.getZ(i)*t)
 }
 trunk.computeVertexNormals()
 const wood=new T.MeshStandardMaterial({color:0x735034,map:w.rock.map,roughness:.87})
 const stem=new T.InstancedMesh(trunk,wood,pts.length),crown=new T.InstancedMesh(leaf,mat,pts.length)
 const obj=new T.Object3D()
 pts.forEach(({x,z,y,h,a,k},i)=>{
   obj.position.set(x,y-.39,z);obj.rotation.set(0,a,0)
   obj.scale.set(k,h+.39,k);obj.updateMatrix();stem.setMatrixAt(i,obj.matrix)
   obj.position.set(x+.89*k*Math.cos(a),y+h-.14,z-.89*k*Math.sin(a))
   obj.scale.setScalar(k);obj.updateMatrix();crown.setMatrixAt(i,obj.matrix)
   crown.setColorAt(i,new T.Color().setScalar(.68+random()*.65))
   world.solid(x-.255,x+.255,z-.255,z+.255,'palm')
 })
 for(let mesh of [stem,crown]){mesh.castShadow=mesh.receiveShadow=true;root.add(mesh)}
 const bushes=new T.InstancedMesh(scrub(random),new T.MeshStandardMaterial({roughness:1,vertexColors:true,side:T.DoubleSide}),1650)
 let idx=0
 const place=(x,z,k)=>{
   if(idx>=bushes.count||Math.abs(x)<8||fromRoad(x,z)<7.4||Math.abs(x)<117&&z>481&&z<565||Math.abs(x-215)<19&&Math.abs(z-382)<20)return
   if(z<111&&(Math.abs(x)>25&&Math.abs(x)<81||z<7))return
   obj.position.set(x,oe(x,z)-k*.031,z);obj.rotation.y=random()*6.28
   obj.scale.set(k,k*(.7+random()*.84),k);obj.updateMatrix()
   bushes.setMatrixAt(idx,obj.matrix)
   bushes.setColorAt(idx++,new T.Color().setScalar(.72+random()*.53))
 }
 for(let i=0;i<187;i++){
  const x=(i%2?1:-1)*(8.2+random()**2*42),z=random()*470
  for(let j=0;j<3;j++)place(x+random()*3-1.5,z+random()*4,.25+random()*.96)
 }
 for(let j=0;j<scenic.length;j++){
   const p=scenic[j]
   for(let side of [-1,1]){
    const d=side*(7.5+random()**2*26)
    place(p.x+p.nx*d,p.z+p.nz*d,.3+random()*.89)
   }
 }
 for(let i=0;i<720;i++)place(random()*900-310,random()*660,.52+random()*1.37)
 bushes.count=idx;bushes.receiveShadow=true;root.add(bushes)
}
