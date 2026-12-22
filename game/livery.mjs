import {T,mergeGeometries} from './renderer.mjs'

// Shared painted skins. The two groups can move independently in the existing cinematic.
const models=new Map()
const metal=(color,metalness=.48,roughness=.42)=>new T.MeshStandardMaterial({color,roughness,metalness})
function paint(type,length){
 const canvas=document.createElement('canvas')
 canvas.width=2048;canvas.height=640
 const g=canvas.getContext('2d'),s=canvas.width/length
 g.fillStyle='#70744d';g.fillRect(0,0,2048,640)
 const stripe=(x,w,c)=>{g.fillStyle=c;g.fillRect(x*s,0,w*s,640)}
 const ivory='#e1d8bd',graphite='#252f30',bronze='#c39451',slate='#475338'
 const accent='#'+new T.Color(type.color).getHexString()
 stripe(0,.42,graphite);stripe(.42,.12,bronze);stripe(.57,1.16,slate)
 stripe(1.75,.18,ivory);stripe(1.96,.05,ivory)
 stripe(4.85,.64,slate);stripe(5.5,2.76,ivory);stripe(5.57,.065,graphite)
 stripe(5.7,.27,accent);stripe(6,.049,accent)
 stripe(7.65,.13,accent);stripe(7.83,.035,accent)
 stripe(8.08,.18,graphite);stripe(8.26,2.54,'#bbb99b')
 stripe(8.3,.045,bronze);stripe(9.38,.048,graphite);stripe(10.18,1,graphite)
 for(const x of [.76,1.7,2.24,3.55,4.83,5.12,5.33,6.17,7.56,8,8.76]){
  stripe(x,.014,'rgba(14,16,13,.68)');stripe(x+.014,.011,'rgba(248,240,211,.4)')
  for(let i=0;i<640;i+=20){
   g.fillStyle='#1e241fb0';g.fillRect((x-.032)*s,i,3,3)
   g.fillStyle='#d4ccae8e';g.fillRect((x-.032)*s,i+2,3,2)
  }
 }
 for(const row of [0,160,320,480]){
  g.fillStyle='#20241d4d';g.fillRect(0,row+77,1720,2)
  g.fillStyle='#dcd8ac33';g.fillRect(0,row+79,1720,2)
  g.strokeStyle='#253026a0';g.lineWidth=1.9
  g.beginPath();g.roundRect(2.5*s,row+48,117,55,8);g.stroke()
  for(let j=0;j<7;j++){g.fillStyle='#272b27a8';g.fillRect(2.56*s+j*13,row+60,7,30)}
 }
 for(const y of [160,480]){
  g.save()
  g.translate(0,y);g.textAlign='center';g.textBaseline='middle'
  g.save()
  if(y===160){g.translate(6.87*s,0);g.rotate(Math.PI);g.translate(-6.87*s,0)}
  g.fillStyle=graphite;g.font='800 47px Vazirmatn'
  g.fillText('آسمانِ آتش',6.87*s,0)
  g.restore();g.save()
  if(y===160){g.translate(3.98*s,0);g.rotate(Math.PI);g.translate(-3.98*s,0)}
  g.fillStyle=ivory;g.font='700 28px Vazirmatn'
  g.fillText('۰۷   /   دره',3.98*s,0)
  g.restore()
  for(const d of [-1,1]){
   g.fillStyle='#efdeab';g.fillRect(3.67*s,d*24,.62*s,1.7)
   g.fillStyle='#19271fb0';g.fillRect(6.34*s,d*33,1.05*s,1.6)
  }
  g.fillStyle='#f3bd53'
  for(let k=0;k<3;k++){
    let x=1.29*s+k*19
    g.beginPath();g.moveTo(x,15);g.lineTo(x+10,0);g.lineTo(x,-15);g.lineTo(x+8,-15);g.lineTo(x+18,0);g.lineTo(x+8,15);g.fill()
  }
  g.restore()
 }
 const texture=new T.CanvasTexture(canvas)
 texture.anisotropy=8;texture.colorSpace=T.SRGBColorSpace
 return new T.MeshStandardMaterial({map:texture,roughness:.49,metalness:.23})
}
function build(t,length,split){
 const model=new T.Group(),rear=new T.Group(),front=new T.Group()
 model.add(rear,front)
 const coat=paint(t,length),dark=metal(0x273032),lip=metal(0x9a9583,.75,.33),olive=metal(0x53593c,.28,.52)
 const amber=metal(0xd09c4c,.31,.36),black=metal(0x100f0c,.1,.96)
 const parts=new Map()
 function piece(group,mat,geo){
   if(!parts.has(group))parts.set(group,new Map())
   const list=parts.get(group)
   if(!list.has(mat))list.set(mat,[])
   list.get(mat).push(geo.index?geo.toNonIndexed():geo)
 }
 function turn(group,mat,profile){
   const geo=new T.LatheGeometry(profile.map(([r,z])=>new T.Vector2(r,z)),44)
   if(mat===coat){
    const uv=geo.attributes.uv
    for(let k=0;k<uv.count;k++)uv.setXY(k,geo.attributes.position.getY(k)/length,1-uv.getX(k))
   }
   piece(group,mat,geo.rotateX(Math.PI/2))
 }
 function band(group,z,r,depth,mat){
   turn(group,mat,[[r-.025,z-depth*.5],[r,z-depth*.32],[r,z+depth*.32],[r-.025,z+depth*.5]])
 }
 turn(rear,coat,[[.41,.035],[.46,.11],[.485,.32],[.5,.72],[.5,split-.12],[.477,split],[0,split]])
 const nose=[[0,split-.01],[.473,split-.01],[.49,split+.12],[.49,7.86],[.485,8.1]]
 for(let i=1;i<=36;i++){
  const u=i/36
  nose.push([.485*Math.pow(Math.max(0,1-u**1.83),.83),8.1+(length-8.1)*u])
 }
 turn(front,coat,nose)
 for(const z of [.59,1.71,3.55,4.87,5.23])band(rear,z,.511,z===5.23?.156:.035,z===5.23?dark:lip)
 band(rear,5.24,.515,.039,lip);band(front,5.51,.504,.1,dark)
 band(front,7.99,.497,.064,lip);band(front,8.19,.487,.033,amber)
 turn(rear,dark,[[.329,-.085],[.383,-.066],[.43,-.01],[.441,.063],[.455,.122]])
 turn(rear,lip,[[.31,-.119],[.355,-.116],[.36,-.08],[.366,-.056]])
 turn(rear,black,[[0,.21],[.205,.21],[.246,.078],[.312,-.12]])
 turn(rear,amber,[[.193,.152],[.21,.14],[.212,.125]])
 for(let i=0;i<16;i++){
   const a=i*Math.PI/8
   piece(rear,lip,new T.BoxGeometry(.038,.031,.15).translate(0,.418,.025).rotateZ(a))
 }
 function feather(group,mat,points,a){
   const path=new T.Shape(points.map(([z,r])=>new T.Vector2(r,z)))
   path.closePath()
   const geo=new T.ExtrudeGeometry(path,{depth:.025,bevelEnabled:true,bevelSegments:1,bevelThickness:.009,bevelSize:.009})
   geo.translate(0,0,-.0125).rotateX(Math.PI/2).rotateZ(a)
   piece(group,mat,geo)
 }
 for(let i=0;i<4;i++){
   const a=Math.PI/4+i*Math.PI/2
   feather(rear,olive,[[.18,.444],[.03,1.013],[.13,1.075],[.52,1.068],[1.58,.49]],a)
   feather(rear,amber,[[.045,1.014],[.135,1.085],[.516,1.077],[.572,1.058]],a)
   feather(front,dark,[[5.53,.47],[5.48,.686],[5.75,.687],[6.16,.475]],a)
   piece(rear,olive,new T.BoxGeometry(.13,.064,1.59).translate(0,.477,.976).rotateZ(a))
 }
 for(const a of [.88,-.88]){
    piece(rear,dark,new T.BoxGeometry(.084,.048,3.63).translate(0,.496,3.213).rotateZ(a))
    piece(rear,olive,new T.BoxGeometry(.068,.026,3.49).translate(0,.521,3.211).rotateZ(a))
 }
 for(const [group,batches] of parts){
  for(const [mat,pieces] of batches){
   const mesh=new T.Mesh(mergeGeometries(pieces,false),mat)
   mesh.castShadow=mesh.receiveShadow=true
   group.add(mesh)
  }
 }
 return model
}
export function livery(key,type,length,split){
 if(!models.has(key))models.set(key,build(type,length,split))
 const group=models.get(key).clone()
 if(type.heavy)group.scale.set(1.035,1.035,1)
 return {group,booster:group.children[0],upper:group.children[1],type:key,wh:type,length,boosterLen:split}
}
