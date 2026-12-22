import {melty} from '/_melty/sdk.js'
import {T} from './renderer.mjs'

import {route,legIndex,lineUp,scenic} from './land.mjs'
const fa=n=>String(n).replace(/\d/g,v=>'۰۱۲۳۴۵۶۷۸۹'[v])
const colors=['#93ebff','#ffc36f','#87f5be','#f6adff']
const signs=['یوز','تندر','آذرخش','پلنگ']
const clamp=(v,lo,hi)=>Math.min(hi,Math.max(lo,v))
const delta=v=>Math.atan2(Math.sin(v),Math.cos(v))
const codeOf=room=>{
 const code=String(room?.code||'').replace(/[\s-]/g,'').toUpperCase()
 return /^[A-Z0-9]{6}$/.test(code)?code:''
}
const nameOf=p=>{
 const raw=String((p.me&&melty.player?.name)||p.name||'').trim()
 const local=p.me?!melty.player?.signedIn:/^(?:local[-:]|guest[-:])/i.test(p.user||'')
 if(local||melty.env.local||!raw||/^(?:local[-:]|player[ _-]|guest[ _-])/i.test(raw))return signs[(p.peer-1)%4]+' '+fa(p.peer)
 return Array.from(raw.replace(/[\u0000-\u001f\u202a-\u202e\u2066-\u2069]/g,'')).slice(0,22).join('')
}
function unpack(v){try{return v?.json?.()||{}}catch{return {}}}
const valid=t=>t?.length===7&&t.every(n=>Number.isFinite(n)&&Math.abs(n)<2e5)
function html(parent,tag,cls='',str=''){
 const el=document.createElement(tag);el.className=cls;el.textContent=str;parent.append(el);return el
}
const posOf=v=>[...v.group.position.toArray(),...v.group.quaternion.toArray()]
const snapOf=(v,g)=>({v:Math.round(v.speed),p:+(g.mode==='paused'),spin:Math.round((v.spin%6.283)*100),steer:Math.round(v.steer*100)})

export class Patrol{
 constructor(g,room){
  this.g=g
  this.room=room
  this.peers=new Map()
  this.pool=[]
  this.leg=0;this.pairs=0;this.passed=new Set()
  this.sent=this.check=this.labels=this.hint=this.lastValid=0
  this.pingAt=-4000
  this.aim=new T.Vector3()
  this.pointer=new T.Vector3()
  this.panel=document.querySelector('#wingPanel')
  this.invite=this.panel.querySelector('.invite')
  this.copy=this.panel.querySelector('.copyWing')
  this.copy.onclick=async()=>{
    if(this.room.closed){await this.reconnect();return}
    const res=await melty.invite.copy()
    if(!res.ok||!res.value?.copied){
      const text=this.invite.textContent||codeOf(this.room)
      let done=false
      if(text&&navigator.clipboard)try{await navigator.clipboard.writeText(text);done=true}catch{}
      if(!done&&text){getSelection().selectAllChildren(this.invite)}
      this.copy.textContent=done?'دعوت کپی شد':'پیوند را کپی کن'
    }else this.copy.textContent='دعوت کپی شد'
    clearTimeout(this.copyEnd);this.copyEnd=setTimeout(()=>this.drawRoster(),2400)
  }
  this.panel.hidden=false
  this.layer=html(document.body,'div','patrolLayer')
  this.badge=html(this.layer,'div','tripInfo')
  this.lead=html(this.badge,'strong')
  this.nav=html(this.badge,'span')
  this.extra=html(this.badge,'span')
  this.status=html(this.layer,'div','wingStatus')
  this.crew=html(this.status,'strong')
  this.help=html(this.status,'span','','P · علامت  /  Esc · دعوت')
  this.gate=html(this.layer,'div','tripGate')
  html(this.gate,'i')
  this.range=html(this.gate,'b')
  this.notice=html(this.layer,'div','radioText')
  this.notice.hidden=true
  this.radar=html(this.badge,'canvas','wingRadar')
  this.radar.width=this.radar.height=164
  this.ctx=this.radar.getContext('2d')
  for(let i=0;i<3;i++){
   const model=g.createRemoteCar()
   model.root.visible=false
   const tag=html(this.layer,'div','wingTag')
   tag.hidden=true
   this.pool.push({model,tag,screen:new T.Vector3()})
  }
  document.body.classList.add('onPatrol')
  this.connect(room)
  this.timer=setInterval(()=>{
   if(!this.room.closed&&(g.mode==='paused'||document.hidden))this.update(performance.now(),false)
  },90)
  window.addEventListener('pagehide',()=>this.leave(),{once:true})
 }
 get target(){return route[legIndex(this.leg)]}
 get car(){return this.g.jeep}
 get host(){return this.room.master===this.room.peer}
 get info(){
   return {connected:!this.room.closed,players:this.players.length,visible:this.peers.size,leader:this.host,leg:this.leg,pairs:this.pairs,
   signal:this.signalCount||0,distance:Math.round(this.distance||0),
   wing:[...this.peers.values()].map(v=>v.model.root.position.toArray().map(Math.round))}
 }
 say(str,seconds=3){
   this.notice.textContent=str;this.notice.hidden=false
   this.hint=performance.now()+seconds*1000
 }
 connect(room){
  this.room=room
  this.code=codeOf(room)||this.code;this.lost=false
  this.players=room.players()
  const old=room.getState('patrol')
  this.shared=old?.version||0
  if(old)this.read(unpack(old.value),true)
  if(!old&&this.host)room.setState('patrol',{n:0,pairs:0},{expectVersion:0})
  const roster=()=>{this.players=room.players();this.drawRoster()}
  room.on('peer-joined',roster)
  room.on('peer-left',({peer})=>{this.remove(peer);roster()})
  room.on('despawned',e=>this.remove(e.owner))
  room.on('master',()=>{this.sending=0;roster()})
  room.on('state',e=>{
   if(e.key==='patrol'&&e.version>this.shared){this.shared=e.version;this.sending=0;this.read(unpack(e.value))}
  })
  room.on('state-reject',()=>{this.sending=0})
  room.on('event',({from,type})=>{
   if(type!=='flare')return
   const v=this.peers.get(from)
   if(v&&!(v.flash>performance.now())){
    v.flash=performance.now()+4300;this.signalCount=(this.signalCount||0)+1
    this.say(v.name+' موقعیتش را علامت زد')
    this.g.audio.radio()
   }
  })
  room.on('close',()=>{
   if(this.leaving||this.room!==room)return
   for(const peer of this.peers.keys())this.remove(peer)
   this.lost=true;this.drawRoster()
   this.g.pause();this.g.input.unlock()
  })
  this.drawRoster()
 }
 read(s,quiet=false){
  if(!Number.isSafeInteger(s.n)||s.n<0||s.n>1000000||!Number.isSafeInteger(s.pairs)||s.pairs<0||s.pairs>s.n)return
  const last=this.target,paired=s.pairs>this.pairs
  if(!quiet&&s.n>this.leg){
    this.say(s.n%8===0?'دور گشت کامل شد · مسیر برگشت باز شد':last[3]+(paired?' · عبور دونفره':' · ثبت شد'))
    this.g.audio.confirm()
  }
  this.leg=s.n;this.pairs=s.pairs
 }
 drawRoster(){
   const room=this.room
   const code=this.code=codeOf(room)||this.code||''
   const label=room.closed?'ارتباط قطع شد':code||'در حال اتصال'
   this.crew.textContent='گشت گروهی · '+fa(this.players.length)+' از ۴'
   this.panel.querySelector('.roomCode').textContent=label
   const url=code&&(melty.invite.link(code)||location.origin+location.pathname+'#join='+code)
   this.invite.textContent=url&&!/local-|[?&#]join=[a-z0-9-]{10,}/i.test(url)?url:''
   this.copy.textContent=room.closed?'اتصال دوباره':'کپی پیوند دعوت'
   this.copy.disabled=!code
   const list=this.panel.querySelector('.wingList')
   list.replaceChildren()
   for(const p of this.players){
     const row=html(list,'div')
     row.style.borderColor=colors[(p.peer-1)%4]
     html(row,'b','',nameOf(p));html(row,'span','',p.master?'سرگروه':p.me?'شما':'راننده')
     const v=this.peers.get(p.peer)
     if(v)v.name=nameOf(p)
   }
 }
 async reconnect(){
   if(!this.room.closed||!this.code||this.busy)return
   this.busy=true;this.copy.textContent='در حال اتصال…'
   const r=await melty.net.join({room:this.code,maxPlayers:4})
   this.busy=false
   if(!r.ok){this.copy.textContent='اتصال ناموفق · تلاش دوباره';return}
   if(this.leaving){r.value.close();return}
   this.connect(r.value)
   this.g.resetSession()
   this.g.resume()
 }
 leave(){
  this.leaving=true;clearInterval(this.timer);clearTimeout(this.copyEnd)
  if(!this.room.closed){this.room.despawn(1);this.room.close()}
 }
 remove(peer){
  const e=this.peers.get(peer)
  if(!e)return
  e.model.root.visible=false;e.tag.hidden=true;e.flash=0
  this.peers.delete(peer);this.pool.push(e)
 }
 form(){
  const car=this.car,room=this.room
  const slot=Math.max(0,this.players.findIndex(p=>p.me))
  const [x,z,heading]=lineUp(this.leg,slot)
  car.place(x,z,heading)
  this.g.cam.yaw=heading+Math.PI;this.g.cam.pitch=.21;this.g.cam.idle=0
  this.g.cam.snap()
  if(!room.closed){
    if(this.spawned!==room){room.spawn(1,7,posOf(car),snapOf(car,this.g));this.spawned=room}
    else room.snapshot(1,posOf(car),snapOf(car,this.g))
    this.sent=performance.now()
  }
 }
 signal(){
  if(this.room.closed||performance.now()-this.pingAt<2200)return
  this.pingAt=performance.now();this.room.send('flare',{n:this.leg})
  this.say('موقعیتت برای گروه فرستاده شد',1.8);this.g.audio.radio()
 }
 track(now,draw){
   const room=this.room
   for(const entity of room.entities()){
    if(entity.kind!==7||entity.localId!==1)continue
    const peer=entity.owner
    const pose=room.sample(entity.key)
    if(!pose||!valid(pose.transform))continue
    const p=pose.transform
    let v=this.peers.get(peer)
    if(!v){
     if(!this.pool.length)continue
     v=this.pool.pop()
     v.name=nameOf(this.players.find(t=>t.peer===peer)||{peer})
     v.tag.style.color=v.color=colors[(peer-1)%4]
     v.slot=peer;this.peers.set(peer,v)
    }
    const d=unpack(pose.payload)
    const root=v.model.root
    root.position.fromArray(p)
    root.quaternion.fromArray(p,3).normalize()
    root.visible=!d.d
    v.paused=!!d.p
    if(!draw||!root.visible){v.tag.hidden=true;continue}
    const dist=this.g.camera.position.distanceTo(root.position)
    if(dist<260){
     for(const wheel of v.model.wheels)wheel.rotation.x=clamp(+d.spin||0,-630,630)*.01
     for(const link of v.model.steerWheels)link.rotation.y=clamp(+d.steer||0,-100,100)*.009
    }
    const h=v.screen.copy(root.position)
    h.y+=2.65;h.project(this.g.camera)
    const front=h.z>=-1&&h.z<1&&Math.abs(h.x)<.96&&Math.abs(h.y)<.86
    v.tag.hidden=!front||dist<2||dist>640
    if(!v.tag.hidden){
     v.tag.style.transform='translate(-50%,-100%) translate('+((h.x+1)*innerWidth/2|0)+'px,'+((1-h.y)*innerHeight/2|0)+'px)'
     if(now>=this.labels)v.tag.textContent=(v.flash>now?'◈ ':'')+v.name+' · '+fa(Math.round(dist))+' م'+(v.paused?' ‖':'')
    }
   }
 }
 scan(a,now){
  const [x,y,z]=this.target
  const close=pt=>Math.hypot(pt.x-x,pt.z-z,(pt.y-y)*1.25)<25
  if(this.waitLeg!==this.leg){
    this.waitLeg=this.leg;this.crossedAt=null;this.passed.clear()
  }
  if(a&&this.g.mode==='play'&&close(a.group.position))this.passed.add(this.room.peer)
  for(const [peer,v] of this.peers){
    const root=v.model.root
    if(root.visible&&!v.paused&&close(root.position))this.passed.add(peer)
  }
  const n=this.passed.size,paired=+(n>1)
  if(n&&!paired&&this.players.length>1){
    if(this.crossedAt==null)this.crossedAt=now
    if(now-this.crossedAt<1750)return
  }
  if(n&&(!this.sending||now-this.sending>1350)){
   this.sending=now
   this.room.setState('patrol',{n:this.leg+1,pairs:this.pairs+paired},{expectVersion:this.shared})
  }
 }
 instrument(a,now){
  const [x,y,z,name]=this.target
  const speed=fa(Math.round(Math.abs(a.speed)*3.6))
  a={x:a.pos.x,z:a.pos.z,y:a.y,psi:a.heading}
  const dx=x-a.x,dz=z-a.z,bearing=delta(Math.atan2(dx,dz)-a.psi)
  const dist=this.distance=Math.hypot(dx,dz,y-a.y)
  const range=dist<1000?fa(Math.round(dist))+' متر':fa((dist/1000).toFixed(1))+' کیلومتر'
  const dir=Math.abs(bearing)<.045?'روبه‌رو':fa(Math.round(Math.abs(bearing)*180/Math.PI))+'° '+(bearing>0?'چپ':'راست')
  this.lead.textContent=fa(1+this.leg%8)+' از ۸ · '+name
  this.nav.textContent=dir+' · '+range
  this.extra.textContent=speed+' کیلومتر بر ساعت · دور '+fa(1+Math.floor(this.leg/8))
  this.range.textContent=fa(Math.round(dist))+' م'
  this.crew.textContent='گشت '+fa(this.players.length)+' از ۴ · عبور مشترک '+fa(this.pairs)
  const c=this.ctx
  c.clearRect(0,0,164,164)
  c.save();c.translate(82,82)
  c.save()
  c.beginPath();c.arc(0,0,77,0,2*Math.PI);c.clip()
  c.rotate(a.psi);c.scale(-.49,-.49);c.translate(-a.x,-a.z)
  c.strokeStyle='#85a8a9';c.lineWidth=11;c.beginPath()
  c.moveTo(0,0);c.lineTo(0,490)
  for(const [i,p] of scenic.entries())i?c.lineTo(p.x,p.z):c.moveTo(p.x,p.z)
  c.stroke();c.restore()
  c.lineWidth=1.6;c.strokeStyle='#a0edff55'
  for(const r of [37,77]){c.beginPath();c.arc(0,0,r,0,Math.PI*2);c.stroke()}
  c.beginPath();c.moveTo(-76,0);c.lineTo(76,0);c.moveTo(0,76);c.lineTo(0,-76);c.stroke()
  c.fillStyle='white';c.beginPath();c.moveTo(0,-11);c.lineTo(7,8);c.lineTo(0,4);c.lineTo(-7,8);c.fill()
  const dot=(px,pz,color,t)=>{
    const b=delta(Math.atan2(px-a.x,pz-a.z)-a.psi)
    const d=clamp(Math.hypot(px-a.x,pz-a.z)*.49,10,70)
    c.fillStyle=color;c.beginPath();c.arc(-Math.sin(b)*d,-Math.cos(b)*d,t,0,Math.PI*2);c.fill()
  }
  dot(x,z,'#ffd06b',6)
  for(const v of this.peers.values()){
   const p=v.model.root.position
   if(v.model.root.visible)dot(p.x,p.z,v.color,v.flash>now?9:5)
  }
  c.restore()
 }
 update(now,draw=true){
   const a=this.car,room=this.room
   if(room.closed)return
   if(!this.code&&room.code)this.drawRoster()
   if(this.lost||!a&&this.g.mode==='ready')return
   if(a&&now-this.sent>=Math.max(32,room.sendEveryMs-3)){
    this.sent=now
    const p=posOf(a)
    if(valid(p))room.snapshot(1,p,snapOf(a,this.g))
   }
   if(draw)this.g.camera.updateMatrixWorld()
   this.track(now,draw)
   if(now>this.check&&this.host){this.check=now+65;this.scan(a,now)}
   if(!draw||!a)return
   if(this.hint&&now>this.hint){this.notice.hidden=true;this.hint=0}
   const [x,y,z]=this.target
   const p=this.pointer.set(x,y,z).project(this.g.camera)
   this.gate.hidden=p.z>1||p.z< -1||Math.abs(p.x)>.93||Math.abs(p.y)>.87
   if(!this.gate.hidden)this.gate.style.transform='translate(-50%,-50%) translate('+((p.x+1)*innerWidth/2|0)+'px,'+((1-p.y)*innerHeight/2|0)+'px)'
   if(now>=this.labels){
     this.labels=now+90
     this.instrument(a,now)
   }
 }
}

