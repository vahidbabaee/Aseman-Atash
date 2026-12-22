import {baseName,tx,english,onLocale} from './language.mjs'
import {T} from './renderer.mjs'
let panel,shade,white
const pi=Math.PI
export function paint(width,height,fn,localized=false){
 const canvas=document.createElement('canvas')
 canvas.width=width;canvas.height=height;fn(canvas.getContext('2d'),width,height)
 const map=new T.CanvasTexture(canvas)
 if(localized)onLocale(()=>{
   const c=canvas.getContext('2d')
   c.resetTransform();c.clearRect(0,0,width,height)
   fn(c,width,height);map.needsUpdate=true
 },localized==="name")
 map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 return map
}
export async function loadStation(){
 panel=await new T.TextureLoader().loadAsync('./assets/control.webp')
 panel.colorSpace=T.SRGBColorSpace;panel.anisotropy=4
 shade=paint(128,128,(c,w,h)=>{
   let g=c.createRadialGradient(64,64,0,64,64,64)
   g.addColorStop(0,'#000e');g.addColorStop(.42,'#0009');g.addColorStop(1,'#0000');c.fillStyle=g;c.fillRect(0,0,w,h)
 })
 white=paint(256,256,(c,w,h)=>{
   let g=c.createRadialGradient(128,128,0,128,128,128)
   g.addColorStop(0,'#fffc');g.addColorStop(.22,'#fff4');g.addColorStop(1,'#fff0');c.fillStyle=g;c.fillRect(0,0,w,h)
 })
}
export function bigScreen(ctx,w,h,time){
 ctx.drawImage(panel.image,0,0,w,h)
 for(let cx of [242,2367]){
   ctx.save();ctx.translate(cx,268);ctx.rotate(time*.78+cx)
   const sweep=ctx.createConicGradient(0,0,0)
   sweep.addColorStop(0,'#60ffd300');sweep.addColorStop(.21,'#60ffd366');sweep.addColorStop(.213,'#fdfff398');sweep.addColorStop(.214,'#60ffd300')
   ctx.fillStyle=sweep;ctx.beginPath();ctx.arc(0,0,203,0,7);ctx.fill()
   ctx.restore()
 }
 ctx.fillStyle='#eebb65';ctx.fillRect(0,h-8,(.5+Math.sin(time*.34)*.48)*w,3)
}
const std=(color,roughness=.55,metalness=.33)=>new T.MeshStandardMaterial({color,roughness,metalness})
const light=(hex,brightness=1)=>new T.MeshBasicMaterial({color:new T.Color(hex).multiplyScalar(brightness)})
const shadowMat=()=>new T.MeshBasicMaterial({map:shade,transparent:true,opacity:.88,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4})
function label(text,small,bg='#172e35'){
  return new T.MeshBasicMaterial({map:paint(768,222,(c,w,h)=>{
    c.fillStyle=bg;c.fillRect(0,0,w,h)
    c.fillStyle='#ffae43';c.fillRect(0,0,22,h)
    c.fillStyle='#ebede4';c.font='800 85px Vazirmatn';c.textAlign='center';c.direction=english()?'ltr':'rtl';c.fillText(typeof text==='function'?text():tx(text),390,117,704)
    c.font='bold 34px monospace';c.direction='ltr';c.fillStyle='#9fbfbd';c.fillText(small,388,180)
  },"name")})
}
export function grounding(g){
 const shadows=[]
 const add=(obj,width,depth,car)=>{
  const m=new T.Mesh(new T.PlaneGeometry(width,depth).rotateX(-pi/2),shadowMat())
  g.scene.add(m);shadows.push([obj,m,car])
 }
 for(const op of [g.player.soldier,...g.npcs])add(op.group,1.64,1.07,null)
 for(const car of g.vehicles){
   const tel=car.kind==='tel'
   add(car.group,tel?6.2:3.7,tel?20:8.6,car)
 }
 return ()=>{
   for(const [obj,shadow,car] of shadows){
     shadow.visible=obj.visible&&obj.position.distanceToSquared(g.camera.position)<24000
     if(!shadow.visible)continue
     shadow.position.copy(obj.position)
     shadow.position.y=car?car.y+.106:obj.position.y+.026
     if(car)shadow.rotation.set(-car.pitch,car.heading,car.roll,'YXZ')
     else shadow.rotation.y=obj.rotation.y
   }
 }
}
export function furnish(r,b,group,w,screens){
 const F=-28
 const frame=std(0x46535a,.44,.56),dark=std(0x202b33,.52,.61),chair=std(0x323c3c,.72,.14)
 const ochre=std(0xc48940,.73,.12), ivory=std(0xc6bfa8,.76,.18),caution=std(0xc6712b,.47,.22)
 const cyan=light(0x9ffbff,2.3),orange=light(0xff8434,2.45),key=light(0xe3f7fc,2.7),button=light(0xff542a,1.63)
 const shadeMat=shadowMat(),gloss=std(0x13232d,.27,.34)
 const lampHalo=new T.MeshBasicMaterial({map:white,transparent:true,blending:T.AdditiveBlending,opacity:.25,color:0xff9c4b,depthWrite:false})
 const box=(mat,dx,dy,dz,x,y,z,roll=0,tilt=0)=>b.box(mat,dx,dy,dz,x,F+y,z,0,3,tilt,roll)
 const cyl=(mat,radius,len,x,y,z,axis='y')=>b.cyl(mat,radius,radius,len,x,F+y,z,10,axis==='z'?pi/2:0,0,axis==='x'?pi/2:0)
 const plane=(mat,dx,dy,x,y,z,tilt=0,ry=0)=>b.add(new T.PlaneGeometry(dx,dy),mat,b.mat4(x,F+y,z,tilt,ry))
 const contact=(x,z,a,d)=>plane(shadeMat,a,d,x,.012,z,-pi/2)
 const beam=(x,z,len,h,mat=frame)=>{
  box(mat,len,.28,.37,x,h,z)
  for(const q of [-1,1])box(mat,len,.078,.68,x,h+.2*q,z)
 }
 const rack=(x,z)=>{
   box(dark,1.39,2.6,.96,x,1.3,z)
   box(frame,1.47,.11,1.02,x,2.6,z)
   for(const k of [-1,1])box(frame,.065,2.44,.065,x+k*.656,1.32,z+.5)
   for(let i=0;i<12;i++){
     let y=.23+i*.194
     box(i===11?frame:w.black,1.21,.148,.085,x,y,z+.5)
     box(i%3?cyan:orange,.031,.035,.027,x-.49,y,z+.55)
     if(i%4===2)box(ivory,.21,.04,.024,x+.28,y,z+.55)
     box(dark,.56,.09,.024,x-.037,y,z+.55)
   }
   contact(x,z,2.8,2.5)
   r.solid(x-.74,x+.74,z-.54,z+.54,'rack')
 }
 const monitor=(x,y,z,id)=>{
    box(frame,.075,.31,.062,x,y-.22,z-.091)
    box(w.black,.916,.56,.07,x,y,z)
    plane(screens.deskMats[id%3],.86,.49,x,y,z+.036)
    box(cyan,.035,.009,.02,x+.38,y-.259,z+.035)
 }
 function seat(x,z){
   cyl(w.black,.058,.42,x,.245,z)
   cyl(frame,.23,.07,x,.07,z)
   box(chair,.55,.12,.56,x,.48,z)
   box(w.black,.47,.56,.064,x,.78,z+.24,0,.11)
   box(chair,.55,.54,.116,x,.81,z+.21,0,.11)
   for(const k of [-1,1]){box(frame,.038,.25,.06,x+k*.29,.59,z+.03);box(w.black,.065,.051,.33,x+k*.29,.72,z)}
   contact(x,z,1.4,1.4)
 }
 const desk=(x,z,id)=>{
   box(frame,3.28,.094,1.3,x,.86,z)
   box(w.black,3.22,.075,1.27,x,.932,z)
   for(let s of [-1,1]){
     box(frame,.102,.82,1.08,x+s*1.5,.41,z)
     box(w.black,.22,.053,1.18,x+s*1.5,.035,z)
   }
   box(dark,3,.45,.2,x,.6,z-.393)
   box(orange,.66,.024,.01,x-.82,.86,z+.659)
   for(let i=-1;i<=1;i++)monitor(x+i*1.02,1.38,z-.29,id+i+3)
   for(let i of [-1,1])box(gloss,.59,.052,.247,x+i*.58,1.01,z+.3,0,.12)
   seat(x+.25,z+1.08);contact(x,z,5.5,2.84)
   r.solid(x-1.64,x+1.64,z-.67,z+.69,'desk')
 }
 for(let sign of [-1,1]){
   for(let z of [-442,-429,-416,-403,-390,-377,-364]){
     box(w.wall,1,10,1.5,sign*15,5,z)
     box(frame,1.12,.2,1.57,sign*15,1.56,z)
     box(caution,1.03,.63,1.53,sign*15,1,z)
     box(dark,1.26,.28,1.83,sign*15,.14,z)
     box(frame,.45,4.6,.65,sign*13.4,7.97,z,-sign*.75)
     box(key,.11,2.47,.1,sign*14.65,4.49,z+.8)
     box(w.steelDark,1.26,.35,2.1,sign*15,8.32,z)
     contact(sign*15,z,3.9,3.8)
   }
   for(let q=0;q<3;q++)cyl(q===0?w.pipeRed:q===1?frame:w.pipeGray,.145+.065*q,96,sign*(10.5+q*.65),8.53,-402,'z')
   for(let z=-449;z<-355;z+=6.5){
     beam(sign*11,z,3.55,8.15)
     box(frame,.065,1.64,.1,sign*9.65,8.95,z)
     box(frame,.065,1.64,.1,sign*12.34,8.95,z)
   }
   for(let z of [-439,-418,-411,-389,-381,-373]){
     desk(sign*8.4,z,Math.abs(z)%3)
     desk(sign*12.1,z,(Math.abs(z)+1)%3)
   }
   for(let z of [-438,-404,-384])for(let i=0;i<3;i++)rack(sign*(5.33+1.52*i),z)
   for(let i=0;i<4;i++)rack(sign*(8+i*1.51),-448)
   for(let z of [-439,-413,-399,-385,-371]){
     box(frame,.22,1.15,.22,sign*4.23,.575,z)
     box(ochre,.24,.3,.24,sign*4.23,.8,z)
     box(orange,.26,.076,.26,sign*4.23,1.14,z)
     box(dark,.36,.08,.36,sign*4.23,.04,z)
   }
   for(let z of [-437,-407,-397,-387,-377,-367]){
     box(ochre,.099,.006,9.6,sign*3.68,.009,z)
     box(ivory,.027,.005,9.6,sign*3.82,.009,z)
     for(let k=0;k<15;k++)box(ochre,.31,.006,.067,sign*3.42,.009,z-4.45+.628*k)
   }
   for(let z of [-434,-421,-408,-395,-382,-369]){
     box(w.black,.48,1.27,.58,sign*6.15,8.96,z)
     box(dark,.51,.29,4.5,sign*6.15,8.33,z)
     box(key,.24,.06,4.34,sign*6.15,8.15,z)
   }
   for(let z=-446;z<-354;z+=8){
     box(dark,.25,.3,7.98,sign*3.1,9.16,z)
     box(frame,.43,.087,7.98,sign*3.1,8.96,z)
   }
   // Service lanes in the vehicle hangar
   for(let z=-345;z<-225;z+=12){
     box(dark,.32,.028,11.93,sign*6.42,.018,z)
     box(frame,.19,.02,11.93,sign*6.42,.033,z)
     box(orange,.12,.031,2.19,sign*6.42,.057,z)
     box(ochre,.09,.012,10.9,sign*6.01,.009,z)
     for(let n=0;n<9;n++)box(w.black,.196,.01,.084,sign*6.42,.051,z+1.2+.51*n)
   }
   for(let z=-327;z<-222;z+=20){
    if(sign<0&&Math.abs(z+282.5)<15)continue
    box(w.steelDark,1.61,6,1.61,sign*28.63,3,z)
    box(caution,1.66,1.45,1.66,sign*28.63,1.31,z)
    box(key,.16,3.02,.152,sign*27.78,4.16,z)
   }
   for(let k=0;k<3;k++)rack(sign*(10+k*1.5),-218)
   box(w.steelDark,1.2,8.7,1.42,sign*6.6,4.36,-215.35)
   box(orange,.12,5.1,.12,sign*6.17,4.94,-216.13)
   box(caution,1.29,1.16,1.52,sign*6.6,1.28,-215.35)
   box(dark,.33,3.6,.11,sign*6.51,4.43,-216.1)
   for(let q=0;q<3;q++)box(cyan,.16,.55,.13,sign*6.51,3.5+q*.95,-216.14)
 }
 for(let z=-442;z<-354;z+=13){
   beam(0,z,60,8.81)
   for(let k=-13;k<14;k+=2)box(frame,.09,2.22,.12,k,9.33,z,Math.sign(k)*1.09)
   for(let k of [-3,3]){
    box(dark,.27,2.13,.23,k,8.52,z)
    box(orange,.13,.17,.52,k,7.5,z)
   }
 }
 // Suspended command marker
 for(let k of [-2.55,2.55])cyl(frame,.035,3.8,k,6.92,-411)
 box(dark,6.12,1.83,.31,0,4.75,-411)
 plane(label(baseName,'OPERATIONS    /    01'),5.96,1.71,0,4.75,-410.839)
 box(orange,5.95,.03,.04,0,3.86,-410.829)
 for(let k of [-2.85,2.85]){
   plane(lampHalo,2.46,2.46,k,3.81,-410.67)
   box(dark,.94,.38,.8,k,.21,-410.15)
   box(w.steel,.6,.45,.61,k,.63,-410.15)
   box(frame,.65,.206,.68,k,.96,-410.15)
   box(orange,.55,.056,.57,k,1.108,-410.15)
   contact(k,-410.15,2.31,2.18)
 }
 const z=-410
 contact(0,z,6.3,3.52)
 box(dark,3.65,.18,1.58,0,.15,z)
 box(frame,3.41,.76,1.46,0,.61,z)
 box(w.black,3.61,.127,1.7,0,1.05,z)
 box(ochre,3.56,.035,.021,0,1.029,z+.855)
 for(let k of [-1,1]){
   box(w.steelDark,.6,.73,.044,k*1.244,.61,z+.753)
   for(let i=0;i<9;i++)box(w.black,.45,.018,.027,k*1.244,.37+i*.061,z+.782)
   box(orange,.08,.08,.03,k*1.497,.89,z+.786)
   box(w.black,.66,.36,.54,k*1.39,1.28,z-.165)
   for(let j of [-1,0,1])box(j===0?orange:cyan,.106,.02,.02,k*1.39+.155*j,1.337,z+.11)
   box(dark,.12,.5,.2,k*.58,1.3,z-.31)
 }
 box(w.black,1.956,.93,.119,0,1.65,z-.198,0,-.16)
 plane(screens.deskScreenMat,1.853,.79,0,1.66,z-.135,-.16)
 box(gloss,.77,.049,.37,0,1.155,z+.398)
 for(let k=-5;k<=5;k++)for(let j=0;j<4;j++)box(k===5&&j===3?button:frame,.055,.012,.056,k*.066,1.184,z+.297+j*.066)
 const folder=r.folder=new T.Group()
 const body=new T.Mesh(new T.BoxGeometry(.52,.046,.54),std(0xd6a156,.85,.04))
 const pages=new T.Mesh(new T.BoxGeometry(.442,.01,.46),ivory)
 pages.position.y=.028
 folder.add(body,pages)
 folder.rotation.y=.18;folder.position.set(1.13,F+1.142,z+.468);group.add(folder)
 const band=new T.Mesh(new T.BoxGeometry(.434,.01,.036),ochre);band.position.set(0,.034,-.153);folder.add(band)
 for(let i of [-.04,.042,.081]){
   const l=new T.Mesh(new T.BoxGeometry(.28,.003,.009),frame);l.position.set(-.043,.034,i);folder.add(l)
 }
 for(let k of [-1,1]){
   for(let i=0;i<32;i++)box(frame,5.36,.09,.175,k*10.6,8.6+i*.158,-214.17)
   box(w.black,5.45,5.25,.132,k*10.6,10.97,-214.03)
   for(let i=0;i<9;i++)box(dark,1.2,.49,1.1,k*16.33,1.25+i*.665,-214.77)
   box(key,.29,4.12,.18,k*15.65,4.93,-214.82)
 }
}
export function tunnel(b,len,w){
 const orange=light(0xff8737,2.9),blue=light(0xa7f4ff,2.3)
 for(let side of [-1,1]){
   for(let d=1;d<len-2;d+=6){
    b.box(w.steelDark,.16,.26,5.99,5.4*side,1.12,d+2.5)
    b.box(orange,.16,.071,3.31,5.294*side,1.12,d+2.5)
    b.box(w.steelDark,.21,.05,5.98,4.85*side,.043,d+2.5)
    b.box(blue,.118,.056,.52,4.85*side,.064,d)
    b.box(w.steel,.32,4.13,.18,5.39*side,2.05,d)
    for(const [r,y,x] of [[.23,5.8,5],[.18,5.2,5.1]])b.cyl(w.steel,r,r,.155,x*side,y,d,14,pi/2)
    b.box(w.steelDark,.24,2.77,.28,4.6*side,6.35,d,0,4,0,side*.8)
    b.box(blue,.1,1.48,.08,4.41*side,6.2,d,0,4,0,side*.8)
   }
 }
}
