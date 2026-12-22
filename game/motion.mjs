import {T} from './renderer.mjs'

// Coordinates are measured in the vehicle's cab. A planted boot or hand
// remains at the contact point even while the pelvis and shoulders move.
const V=T.Vector3, Q=T.Quaternion
const clamp=t=>Math.min(1,Math.max(0,t))
const curve=t=>t*t*(3-2*t)
const ease=(t,a,b)=>curve(clamp((t-a)/(b-a)))
const mix=(a,b,t)=>a+(b-a)*t
const up=new V(0,1,0),right=new V(1,0,0)
const sideNames=['Left','Right']
const yawQ=new Q(),euler=new T.Euler()
const tmp=new V(),tmp2=new V(),q=new Q(),q2=new Q(),q3=new Q(),q4=new Q(),inv=new T.Matrix4()
const root=new V(),knee=new V(),ankle=new V(),aim=new V(),pole=new V(),dir=new V(),p=new V(),target=new V(),foot=new V(),wrist=new V(),hand=new V()
const mat=new T.Matrix4()
function grasp(c,weight){
 for(const {bone,base,curl} of c.fingers)bone.quaternion.copy(base).multiply(q.setFromAxisAngle(right,weight*curl))
}
function restPose(m){
 let skin
 m.rig.traverse(b=>{if(b.isSkinnedMesh&&!skin)skin=b.skeleton})
 skin.pose()
 m.rig.rotation.set(0,Math.PI,0)
 m.group.position.set(0,0,0);m.group.rotation.set(0,0,0)
 m.group.updateWorldMatrix(true,true)
 inv.copy(m.group.matrixWorld).invert()
 const rest={}
 const fingers=[]
 for(const [name,bone] of Object.entries(m.bones)){
  mat.multiplyMatrices(inv,bone.matrixWorld)
  const pos=new V(),rot=new Q()
  mat.decompose(pos,rot,tmp)
  rest[name]={bone,pos,rot}
  if(/Hand(Index|Middle|Ring|Pinky)[123]$/.test(name))
   fingers.push({bone,base:bone.quaternion.clone(),curl:name.endsWith('1')?.44:.61})
 }
 const limb=(s,a,b,d)=>{
  const A=rest[s+a],B=rest[s+b],D=rest[s+d]
  const u=B.pos.clone().sub(A.pos),v=D.pos.clone().sub(B.pos)
  return {A,B,D,l:u.length(),r:v.length(),u:u.normalize(),v:v.normalize()}
 }
 return {rest,fingers,legs:sideNames.map(s=>limb(s,'UpLeg','Leg','Foot')),arms:sideNames.map(s=>limb(s,'Arm','ForeArm','Hand'))}
}
// Set an absolute orientation relative to the cab, preserving bind-pose roll.
function orient(joint,orientation,cab){
 const b=joint.bone
 b.parent.getWorldQuaternion(q3).invert()
 b.quaternion.copy(q3).multiply(cab).multiply(orientation)
 b.updateWorldMatrix(false,false)
}
function point(joint,axis,delta,rotation,cab){
 tmp.copy(axis).applyQuaternion(rotation)
 q.setFromUnitVectors(tmp,delta.normalize())
 q.multiply(rotation).multiply(joint.rot)
 orient(joint,q,cab)
}
function solve(limb,goal,bend,rotation,cab){
 const {A,B,D,l,r,u,v}=limb
 root.setFromMatrixPosition(A.bone.matrixWorld).applyMatrix4(inv)
 dir.subVectors(goal,root)
 const d=Math.max(.035,Math.min(l+r-.001,dir.length()))
 dir.normalize()
 const along=(l*l-r*r+d*d)/(2*d)
 pole.copy(bend).addScaledVector(dir,-dir.dot(bend)).normalize()
 knee.copy(root).addScaledVector(dir,along).addScaledVector(pole,Math.sqrt(Math.max(0,l*l-along*along)))
 ankle.copy(root).addScaledVector(dir,d)
 point(A,u,aim.subVectors(knee,root),rotation,cab)
 point(B,v,aim.subVectors(ankle,knee),rotation,cab)
}
// Cubic Hermite interpolation with independent foot plant intervals.
function follow(out,keys,t){
 let j=1
 while(j<keys.length-1&&t>keys[j][0])j++
 const a=keys[j-1],b=keys[j],pre=keys[j-2]||a,post=keys[j+1]||b
 const dt=b[0]-a[0],k=clamp((t-a[0])/dt),f=curve(k)
 for(let i=1;i<a.length;i++){
  const m=(a[i]-pre[i])*(b[i]-a[i])<=0?0:(b[i]-pre[i])*dt/(b[0]-pre[0])
  const n=(post[i]-b[i])*(b[i]-a[i])<=0?0:(post[i]-a[i])*dt/(post[0]-a[0])
  out[i-1]=mix(a[i],b[i],f)+k*(1-k)*((1-k)*m-k*n)
 }
 return out
}
function step(out,from,to,t,lo,hi,lift){
 const f=ease(t,lo,hi)
 out.lerpVectors(from,to,f);out.y+=lift*4*f*(1-f)
 return out
}
function plan(a,ground){
 const {S}=a,truck=S.closed,H=S.floorY,W=S.hw,Z=S.seatZ
 const x=ground.x,y=ground.y,z=ground.z
 const baseY=y+.996
 const sx=S.step[0][0],sy=S.step[0][1]+.036,sz=S.stepZ
 const X=S.seatX,J=H+.544
 const anchors=[
  [0,x,baseY,z,-1.39,.07,.005],
  [.12,x-.05,baseY-.096,z+.048,-1.32,.29,-.06],
  [.26,W+.61,baseY+.006,sz-.077,-1.32,.31,-.085],
  [.43,W+.382,sy+.847,sz-.015,-1.21,.36,.036],
  [.57,W+.188,(truck?1.02:.88)+.774,sz+.01,-.976,.42,.063],
  [.71,W-.052,H+.497,Z+.122,-.58,.469,.061],
  [.835,X+.214,H+.63,Z+.039,-.196,.363,-.037],
  [.931,X+.02,J-.036,Z+.052,-.018,.244,-.012],
  [1,X,J,Z+.043,0,.19,0]
 ]
 const heels=[new V(x-.054,y+.135,z+.142),new V(x+.084,y+.135,z-.146)]
 // First transfer weight onto the lower tread, then bring the outside leg inside.
 const treads=[new V(sx,sy+.13,sz+.121),truck?new V(S.step[1][0],S.step[1][1]+.167,sz-.139):new V(sx,sy+.136,sz-.174)]
 const floor=[new V(X+.144,H+.142,Z+.44),new V(X-.133,H+.142,Z+.48)]
 return {anchors,heels,treads,floor,transition:new V(W-.12,H+.208,Z+.45),baseY,x,y,z,arr:[]}
}
const cab=new Q()
// u always points from the sill to the seat. Reversing direction preserves contacts.
// Reach and release operate independently so the hand can follow the swinging door.
export function driverPose(v,u,reach=0,turn=0,time=0,away=0){
 const a=v.ax,m=a.drv,S=a.S,F=S.floorY,group=m.group,truck=S.closed
 const rig=a.kinematics||(a.kinematics=restPose(m))
 const c=a.travel||(a.travel=plan(a,{x:S.hw+.68,y:0,z:S.seatZ}))
 let [x,y,z,yaw,lean,roll]=follow(c.arr,c.anchors,u)
 const seated=ease(u,.76,1),pulse=Math.sin(time*2.3)
 const reachDown=1-ease(u,.06,.27)
 const stepAway=ease(away,.02,.92),shift=Math.sin(stepAway*Math.PI)
 x=mix(x,S.exitG.x,stepAway);z=mix(z,S.exitG.z,stepAway)
 y+=.038*Math.sin(away*4*Math.PI)*shift
 yaw=mix(yaw,0,stepAway)
 lean+=.13*reachDown*reach+.022*pulse*seated
 roll+=.08*reach*seated-.036*turn*seated+.035*shift
 if(u===1){x+=.02*turn;y+=.008*pulse;lean+=.065*Math.min(1,Math.abs(v.accelS||0)*.06)}
 // Hip arc, torso duck and head anticipation are separate rotations.
 const heading=yaw+reachDown*.15*reach
 yawQ.setFromAxisAngle(up,heading)
 group.quaternion.setFromEuler(euler.set(lean,heading,roll,'YXZ'))
 group.position.set(x,y,z).sub(tmp.copy(rig.rest.Hips.pos).applyQuaternion(group.quaternion))
 const head=rig.rest.Head
 const glance=.23*Math.sin(2.86*u)-.17*reachDown+.28*turn*seated+.57*reach*seated+.045*Math.sin(time*.79)
 q.setFromEuler(euler.set(-lean*.54+.14*Math.sin(Math.PI*u),glance,-roll*.45,'YXZ'))
 q.multiply(head.rot)
 head.bone.parent.updateWorldMatrix(true,false)
 group.parent.getWorldQuaternion(cab)
 q2.copy(group.quaternion).multiply(q)
 orient(head,q2,cab)
 group.updateWorldMatrix(true,true)
 inv.copy(group.parent.matrixWorld).invert()
 const swing=a.door.rotation.y
 const wheel=a.wheel.position
 for(let i=0;i<2;i++){
  const sign=i?-1:1,leg=rig.legs[i],arm=rig.arms[i]
  // Heel placements, with a lead boot clearing the rocker before being planted.
  if(away>0){
   const start=i?.015:.355
   const end=i?.57:.986
   const exitY=(a.exitSurface??c.y)+.135
   step(foot,c.heels[i],tmp2.set(S.exitG.x+sign*.137,exitY,S.exitG.z+sign*.147),away,start,end,.155)
  }else if(!i){
   if(u<.32)step(foot,c.heels[0],c.treads[0],u,.06,.282,.19)
   else if(u<.67)step(foot,c.treads[0],c.transition,u,.526,.67,.225)
   else step(foot,c.transition,c.floor[0],u,.67,.971,.049)
  }else{
   if(u<.562)step(foot,c.heels[1],c.treads[1],u,.288,.559,.188)
   else step(foot,c.treads[1],c.floor[1],u,.602,.906,.338)
  }
  const footYaw=heading+.114*sign+.38*Math.sin(u*Math.PI)
  target.set(sign*.17,0,1).applyQuaternion(yawQ)
  solve(leg,foot,target,yawQ,cab)
  q.setFromAxisAngle(up,footYaw).multiply(leg.D.rot)
  orient(leg.D,q,cab)
  // Grip the lower rail, then the jamb. The near hand catches the inside pull.
  wrist.set(.267*sign,-.407,.068+.058*Math.sin(i*3.14+away*6.28)).applyQuaternion(yawQ)
  wrist.add(tmp.set(x,y+.431,z))
  const rail=ease(u,.025,.25)*(1-ease(u,.66,.906))
  if(i){
   hand.set(S.hw+.075,F+(truck?.196:.12)+.36*ease(u,.268,.596),S.dz0+.023)
  }else{
   hand.set(S.hw+.085,F+(truck?.203:.138)+.36*ease(u,.25,.6),S.dz1-.032)
  }
  wrist.lerp(hand,rail)
  const wheelAngle=-turn*1.05,wx=sign*.172*Math.cos(wheelAngle)-.047*Math.sin(wheelAngle),wy=sign*.172*Math.sin(wheelAngle)+.047*Math.cos(wheelAngle)
  hand.set(wheel.x+wx,wheel.y+wy*.63,wheel.z+wy*.75-.124)
  wrist.lerp(hand,ease(u,i?.57:.736,i?.85:.986))
  const openingGrip=i?0:Math.max(reachDown*reach,reach*seated)
  if(openingGrip>.001){
   const l=S.dz1-S.dz0
   const off=seated>.5?-l*.73:-l+.215
   const beyond=seated>.5?-.124:.14
   hand.set(a.door.position.x+Math.cos(swing)*beyond+Math.sin(swing)*off,
     F+(seated>.5?(truck?.67:.355):(truck?.195:.296)),
     a.door.position.z-Math.sin(swing)*beyond+Math.cos(swing)*off)
   wrist.lerp(hand,openingGrip)
  }
  target.set(sign*.84,-.88,-.46).applyQuaternion(yawQ)
  solve(arm,wrist,target,yawQ,cab)
  arm.D.bone.quaternion.identity()
 }
 grasp(rig,.42+.35*Math.max(seated,reach))
}
export function boardingPath(v,ground){
 v.ax.travel=plan(v.ax,ground)
}
// Fixed-lens, cab-relative tracking during entry, then a short ease back
// to the ordinary camera. The scene never advances while paused.
export function boardingCamera(g,dt){
 const D=g.ax?.driver
 if(!D||!D.busy||!D.v||D.mode==='walk')return false
 const v=D.v,a=v.ax,S=a.S,truck=S.closed
 const shot=D.shot||(D.shot={pos:new V(),look:new V(),fov:42,from:new V(),to:new V()})
 const u=D.amount||0,f=ease(u,0,1),t=D.age||0
 const focus=shot.look,cam=shot.pos
 const h=mix(D.ground?.y||0,S.floorY*.895,f)
 const moving=ease(t,0,2.8),dolly=truck?1:.78
 const x=mix(D.ground.x,S.seatX,f)
 focus.set(x-.18,h+1.033-(truck?.073:.03)*f,S.seatZ+.112)
 if(D.mode==='exitClose')focus.x=mix(focus.x,S.exitG.x-.1,ease(D.t,0,1))
 cam.set(S.hw+dolly*(4.17+.27*f),h+(truck?1.36:1.31)+.18*moving,
   S.seatZ-dolly*(2.33-.89*moving+.26*f))
 const followCamera=g.cam
 v.group.localToWorld(focus);v.group.localToWorld(cam)
 const direction=tmp.copy(cam).sub(focus)
 const len=direction.length()
 if(len>.001){
   direction.multiplyScalar(1/len)
   let dist=g.world.arch.distance(focus.x,focus.y,focus.z,direction.x,direction.y,direction.z,len)
   if(Math.abs(v.pos.x)<6.3&&v.pos.z> -218&&v.pos.z< -61&&v.y<0&&Math.abs(direction.x)>.001){
    const edge=(Math.sign(direction.x)*5.22-focus.x)/direction.x
    if(edge>0)dist=Math.min(dist,edge)
   }
   if(dist<len)cam.copy(focus).addScaledVector(direction,Math.max(1.25,dist-.18))
   shot.fov=Math.min(67,(truck?40.5:45.5)+Math.max(0,3.6-dist)*11-2*f)
 }
 cam.y=Math.min(cam.y,followCamera.ceilingAt(cam.x,cam.y,cam.z)-.06)
 followCamera.manual=shot
 followCamera.update(dt,g.input,g.player.pos,{})
 return true
}

