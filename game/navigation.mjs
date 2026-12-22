import {baseName,tx} from './language.mjs'
import {scenic,route,legIndex} from './land.mjs'
const fa=n=>String(n).replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d])
const atlas=new Image(),base=new Image()
export async function loadMaps(){
 atlas.src='./assets/atlas.webp';base.src='./assets/base.webp'
 await Promise.all([atlas.decode(),base.decode()])
}
function cartography(g,ctx,s,mini=false){
  const jeep=g.entry==='jeep'||g.patrol
  const active=jeep?legIndex(g.patrol?.leg||g.tripLeg||0):-1
  const rect=(x,z,w,h,ink,outline)=>{
    ctx.fillStyle=ink;ctx.fillRect(x-w/2,z-h/2,w,h)
    if(outline){ctx.strokeStyle=outline;ctx.lineWidth=1/s;ctx.strokeRect(x-w/2,z-h/2,w,h)}
  }
  const dot=(x,z,r,c,a)=>{
    ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,z,r/s,0,Math.PI*2);ctx.fill()
    if(a){ctx.strokeStyle=a;ctx.lineWidth=1.4/s;ctx.stroke()}
  }
  ctx.lineJoin='round';ctx.lineCap='round'
  ctx.beginPath();ctx.moveTo(0,-78);ctx.lineTo(0,516)
  ctx.moveTo(0,140)
  for(let i=0;i<scenic.length;i+=mini?4:1)ctx.lineTo(scenic[i].x,scenic[i].z)
  ctx.lineTo(0,295)
  ctx.strokeStyle='#122227';ctx.lineWidth=11.6+3.7/s;ctx.stroke()
  ctx.strokeStyle='#e5dfca';ctx.lineWidth=10;ctx.stroke()
  ctx.lineWidth=3.1;ctx.strokeStyle=jeep?'#e79533':'#b7b3a1';ctx.stroke()
  rect(0,520,236,70,'#4c5b5b','#90aaa6')
  for(let i=0;i<6;i++)rect(-90+i*36,520,15,27,'#7a7863','#ebc878')
  rect(215,382,20,19,'#6a7667','#fef1a3')
  for(const [x,z,w,d] of [[-38,34,16,9],[-38,58,14,8],[40,40,12,8],[-60,90,24,14],[60,100,24,14],[30,12,5,5],[137,237,12,12],[426,465,7,7]])rect(x,z,w,d,'#abc0b8','#132d30')
  for(const z of [12,20])dot(-52,z,Math.max(2,3*s),'#aac5b7','#294348')
  rect(0,-146,11.4,136,'#527990','#9ecbdc')
  ctx.strokeStyle='#e6fff3';ctx.setLineDash([4/s,3/s]);ctx.lineWidth=1.15/s;ctx.beginPath();ctx.moveTo(0,-215);ctx.lineTo(0,-78);ctx.stroke();ctx.setLineDash([])
  rect(0,-283,60,138,'#1e3945','#79bed1')
  rect(0,-402,60,100,'#203e49','#79bed1')
  rect(-21,-282.5,18,15,'#4b7688','#f6d991')
  rect(-62,-282.5,15,27,'#465763','#79d6ef')
  rect(0,-409,5,3,'#fcb669')
  if(g.player.y< -20&&g.player.pos.x>117){
   rect(215,382,30,28,'#213f4b','#76b1cb')
   rect(235,382,10,8,'#213f4b','#76b1cb')
  }
  for(const v of g.vehicles){
   if(v===g.driving)continue
   ctx.save();ctx.translate(v.pos.x,v.pos.z);ctx.rotate(-v.heading)
   const big=v.kind==='tel'
   rect(0,0,Math.max(big?3:2,2.8/s),Math.max(big?12.5:4.8,4/s),!big?'#65d6f8':v.assigned?'#ffb858':'#9ab0b2')
   ctx.restore()
   if(v.consoleObj)dot(v.consoleObj.pos.x,v.consoleObj.pos.z,2.6,'#9fe8ff')
  }
  if(jeep||!mini){
   route.forEach(([x,,z],i)=>{
     if(i===active)dot(x,z,mini?8:15,'#ffd16455')
     dot(x,z,i===active?(mini?4.1:8):(mini?2.25:5),i===active?'#ffbf56':'#ecdfba','#1c2525')
   })
  }
  if(g.patrol)for(const v of g.patrol.peers.values()){
    let p=v.model.root.position;dot(p.x,p.z,6,v.color,'#202a30')
  }
}
function projected(ctx,x,z,s,theta=0){
 ctx.translate(x,z);ctx.rotate(theta);ctx.scale(s,s)
}
function marker(ctx,x,y,color){
 ctx.save();ctx.translate(x,y);ctx.rotate(Math.PI/4);ctx.fillStyle=color;ctx.fillRect(-3.6,-3.6,7.2,7.2)
 ctx.strokeStyle='#102224';ctx.lineWidth=1.35;ctx.strokeRect(-3.6,-3.6,7.2,7.2)
 ctx.restore()
}
export function minimap(g,objective){
 const ctx=g.ui.mapCtx,actor=g.driving||g.player,at=actor.pos
 const zoom=actor.y< -19&&at.z< -201&&!g.driving?1.61:g.driving?.kind==='jeep'?.51:.60
 const angle=g.cam.yaw,cos=Math.cos(angle),sin=Math.sin(angle)
 ctx.save();ctx.setTransform(2,0,0,2,0,0);ctx.fillStyle='#2a4647';ctx.fillRect(0,0,240,168)
 ctx.save()
 projected(ctx,120,91,zoom,angle);ctx.translate(-at.x,-at.z)
 ctx.drawImage(base,-1728,-1152,3456,2304)
 ctx.globalAlpha=.23
 ctx.fillStyle='#10272c';ctx.fillRect(at.x-410,at.z-410,820,820);ctx.globalAlpha=1
 cartography(g,ctx,zoom,true)
 ctx.restore()
 const pin=g.bigmap?.pin
 for(const p of [objective.pos,pin]){
  if(!p)continue
  const x=p.x-at.x,z=p.z-at.z
  const u=(x*cos-z*sin)*zoom,v=(z*cos+x*sin)*zoom
  const lim=Math.max(1,Math.abs(u)/110,Math.abs(v)/(v>0?67:81))
  marker(ctx,120+u/lim,91+v/lim,p===pin?'#ff7fcb':'#ffc14f')
 }
 ctx.save();ctx.translate(120,91)
 ctx.rotate(angle+Math.PI-actor.heading)
 ctx.fillStyle='#ffffff';ctx.strokeStyle='#0d2126';ctx.lineWidth=1.7
 ctx.beginPath();ctx.moveTo(0,-9.2);ctx.lineTo(-6.3,7.2);ctx.lineTo(0,3);ctx.lineTo(6.3,7.2);ctx.closePath();ctx.stroke();ctx.fill();ctx.restore()
 ctx.fillStyle='#11202be6';ctx.beginPath();ctx.arc(17,17,12,0,Math.PI*2);ctx.fill()
 ctx.translate(17,17);ctx.rotate(angle);ctx.fillStyle='#ffc96e';ctx.beginPath();ctx.moveTo(0,-10);ctx.lineTo(4,-4);ctx.lineTo(-4,-4);ctx.fill()
 ctx.rotate(-angle);ctx.fillStyle='#fff';ctx.font='bold 10px sans-serif';ctx.textAlign='center';ctx.fillText('N',0,3.5)
 ctx.restore()
}
export function terrainMap(m,c){
 const {s,cx,cz}=m.view, g=m.game
 c.save()
 projected(c,m.W/2,m.H/2,s);c.translate(-cx,-cz)
 c.drawImage(atlas,-44000,-46000,102400,65536)
 if(s>.165&&Math.abs(cx)<1800&&Math.abs(cz)<1750){
  c.globalAlpha=Math.min(1,(s-.165)*4.4)
  c.drawImage(base,-1728,-1152,3456,2304)
  c.globalAlpha=1
 }
 c.restore()
 c.fillStyle='rgba(7,19,26,.27)';c.fillRect(0,0,m.W,m.H)
 if(s<.13){
  c.save();c.fillStyle='#f5ead4b0';c.font='700 '+Math.max(18,m.H*.023)+'px Vazirmatn'
  c.textAlign='center';c.shadowColor='#091e29';c.shadowBlur=4
  for(const [x,z,text] of [[-4400,-20200,'کوه‌های غربی'],[13300,-26700,'ارتفاعات مهتاب'],[6300,-15200,'دشت سنگی'],[18300,-4200,'کوهستان شرقی']]){
   c.fillText(tx(text),...m.toScreen(x,z))
  }
  c.restore()
 }
}
export function baseMap(m,c){
 const {s,cx,cz}=m.view
 c.save();projected(c,m.W/2,m.H/2,s);c.translate(-cx,-cz)
 cartography(m.game,c,s)
 c.restore()
 const labels=[[0,-418,baseName(),0,-26],[0,-255,'سالن لانچرها',52,0],[0,-78,'دهانهٔ تونل',0,26],[0,520,'سکوهای پرتاب',0,25],[-62,-282,'سکوی قله',-12,-8]]
 for(const [x,z,title,dx,dy] of labels){
  const [u,v]=m.toScreen(x,z)
  if(u<0||u>m.W||v<0||v>m.H)continue
  m.label(c,title,u+dx,v+dy,'#a7e3f2',13,dx<0?'right':dx>0?'left':'center')
 }
 if(s>.57){
  const d=legIndex(m.game.patrol?.leg||m.game.tripLeg||0)
  route.forEach(([x,,z,name],i)=>{
    const [u,v]=m.toScreen(x,z)
    if(s<.8&&!([0,2,3,5,7].includes(i)))return
    m.label(c,fa(i+1)+' · '+name,u,v+([3,4,5,6].includes(i)?25:-14),i===d?'#ffce72':'#f3e7d0',12.2)
  })
 }
}
