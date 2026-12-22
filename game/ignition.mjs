// Visual and audio choreography. All timing follows the simulation clock.
const smooth=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t)}
const mix=(a,b,t)=>a+(b-a)*t
const ivory=[.85,.85,.84],ash=[.42,.409,.399],sand=[.62,.515,.4],rust=[.49,.44,.4],hot=[3.9,1.66,.38],cool=[1.16,.24,.021]
export function exhaust(fx,s){
 const t=s.t
 const throttle=smooth(.27,.93,t)*(.38+.62*smooth(1.21,2.4,t))*(1-smooth(2.83,3.86,t))
 const rate=t<.34?23:19+69*throttle
 while(s.acc>1/rate){
  s.acc-=1/rate
  const a=fx.r(0,6.283),dx=Math.sin(a),dz=Math.cos(a)
  const ring=fx.r(.28,1.08)+throttle*.85
  const speed=fx.r(1.82,4)+fx.r(10,25)*throttle
  const dust=fx.r()<.46&&t>.53
  const x=s.x+dx*ring,z=s.z+dz*ring
  fx.smoke.spawn(x,s.y+(dust?.24:.52),z,dx*speed,.43+fx.r(.65,dust?1.31:3.57),dz*speed,
    fx.r(2.8,5.6),fx.r(.48,1.3)+throttle*1.33,fx.r(4,7)+throttle*(dust?9:6),(.21+.22*throttle)*(1-smooth(2.9,4.1,t)),0,
    dust?sand:ivory,dust?rust:ash,fx.r(.92,1.52),dust?-.19:-.76,fx.r(-.9,.9))
  if(throttle>.09&&t<2.94){
   fx.fire.spawn(x,s.y+.45,z,dx*speed*.55,fx.r(.17,.88),dz*speed*.55,.19+throttle*.19,.6+throttle*1.15,2.4+throttle*1.6,.47,0,hot,cool,1.54,0,.1)
   if(fx.r()>.4)fx.spark.spawn(x,s.y+.22,z,dx*speed,fx.r(1,5),dz*speed,fx.r(.24,.82),.14,.035,.98,0,hot,cool,1.25,9,.25)
  }
 }
}
export function kindle(f){
 const t=f.t,g=f.game,h=f.basePos()
 const push=smooth(.255,.638,t)*(.265+.735*smooth(.79,2.41,t))
 const pulse=1+.036*Math.sin(58*t)+.042*Math.sin(116*t)+.024*Math.sin(9.8*t)
 if(!f.lit&&t>.33){
  f.lit=true
  if(g.camFlight===f){g.audio.ax?.play('kindle');g.cam.addShake(.144)}
 }
 f.plume.userData.setStrength(push*pulse)
 f.plume.userData.tick(t,.57+.43*push)
 g.fx.flash(0,h.x,h.y-.72,h.z,1900*push*pulse,0xff9e44)
 if(g.camFlight===f)g.cam.shake=Math.max(g.cam.shake,.082*push*pulse)
 g.rocketSound?.(push*.87,f)
}
// Pan past the nozzle, cut wide for the full vehicle, then rise alongside
// the livery before blending into the free orbit camera.
export function launchShot(e,i){
 const t=i.t,u=i.tBoost||0,v=i.vehicle,h=v.heading
 const close=t<1.04,f=smooth(.72,2.49,t),ease=smooth(.08,2.4,u)
 const side=close?5.7-1.16*t:16.2+1.38*f+5.71*ease
 const back=close?-4.62-1.29*t:-16.75+3.71*f+7.1*ease
 const ang=h+e.oy
 const dx=(Math.cos(ang)*side+Math.sin(ang)*back)*e.dist
 const dz=(-Math.sin(ang)*side+Math.cos(ang)*back)*e.dist
 const floor=v.y
 const baseY=i.origin.y-8.3
 const gain=i.pos.y-i.origin.y
 let y=close?baseY+.31+t*.47:floor+2.74-.92*f+gain*smooth(.05,1.62,u)*.985+ease*6.25
 y+=Math.sin(e.op)*Math.hypot(dx,dz)
 e.pos.set(i.pos.x+dx,y,i.pos.z+dz)
 const aimAt=close?baseY+.72+t*1.02:i.pos.y-2.68+ease*4.74
 e.look.set(i.pos.x,aimAt,i.pos.z)
 e.rel.copy(e.pos).sub(i.pos)
 const lens=close?45-t*3:50.8+f*3.3+ease*3.2
 if(close!==e.detail){e.fov=lens;e.detail=close}
 return lens
}
