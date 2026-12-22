import { T, GLTFLoader, skeletonClone } from './renderer.mjs'

let template, clips
export async function loadCrew() {
  const result=await fetch('./assets/operator.glb')
  if(!result.ok)throw new Error('Operator model could not be loaded')
  const gltf=await new GLTFLoader().parseAsync(await result.arrayBuffer(),'./assets/')
  template=gltf.scene
  clips=Object.fromEntries(gltf.animations.map(a=>[a.name,a]))
  template.traverse(m=>{
    if(!m.isMesh)return
    m.frustumCulled=false
    m.castShadow=true
    m.receiveShadow=true
    const vis=m.material.name.includes('Visor')
    m.material.roughness=vis?.21:.69
    m.material.metalness=vis?.65:.18
    m.material.envMapIntensity=vis?1.2:.63
    m.material.normalScale.setScalar(.88)
    if (vis) {
      m.material.color.set(0xeec58e)
      m.material.emissive.setRGB(.055,.037,.015)
    }
  })
}
export class Crew {
  constructor(role='soldier',phase=0) {
    this.group=new T.Group()
    this.rig=skeletonClone(template)
    this.group.add(this.rig)
    this.rig.rotation.y=Math.PI
    this.rig.scale.setScalar(role==='tech'?.966:1)
    this.mixer=new T.AnimationMixer(this.rig)
    this.actions=['Idle','Walk','Run'].map(name=>this.mixer.clipAction(clips[name]).setEffectiveWeight(name==='Idle'?1:0).play())
    this.actions[0].time=phase*.71
    this.mixer.update(0)
    this.bones={}
    this.rig.traverse(n=>{
      if(n.isBone)this.bones[n.name.replace(/^mixamorig:?/,'')]=n
      if(n.isMesh&&role!=='soldier'&&!n.material.name.includes('Visor')){
        n.material=n.material.clone()
        n.material.color.set(role==='tech'?0xffb273:0x769dbb)
      }
    })
    this.head=this.bones.Head
    this.armL={sh:this.bones.LeftArm,el:this.bones.LeftForeArm}
    this.armR={sh:this.bones.RightArm,el:this.bones.RightForeArm}
    this.legL={hip:this.bones.LeftUpLeg,knee:this.bones.LeftLeg}
    this.legR={hip:this.bones.RightUpLeg,knee:this.bones.RightLeg}
    this.walk=this.run=this.bounce=this.age=0
    this.accel=this.turn=this.lastSpeed=this.sway=0
  }
  animate(dt,speed,greet=0,heading=0) {
    this.age+=dt
    const f=1-Math.exp(-dt*13)
    this.walk+=(T.MathUtils.smoothstep(speed,.05,2.6)-this.walk)*f
    this.run+=(T.MathUtils.smoothstep(speed,3.75,7)-this.run)*f
    const [idle,w,r]=this.actions
    idle.weight=1-this.walk
    w.weight=this.walk*(1-this.run)
    r.weight=this.walk*this.run
    w.timeScale=Math.max(.65,Math.min(1.75,speed/2.3))
    r.timeScale=Math.max(.9,Math.min(1.33,speed/5.7))
    this.mixer.update(dt)
    // Damped body roll. Use the live stride phase for the shoulder camera.
    const delta=heading-(this.lastHeading??heading)
    const turn=Math.atan2(Math.sin(delta),Math.cos(delta))/Math.max(.001,dt)
    const accel=(speed-this.lastSpeed)/Math.max(.001,dt)
    this.lastSpeed=speed;this.lastHeading=heading
    const a=1-Math.exp(-dt*7)
    this.accel+=(T.MathUtils.clamp(accel/28,-1,1)-this.accel)*a
    this.turn+=(T.MathUtils.clamp(turn*.29,-1,1)*this.walk-this.turn)*a
    const step=this.run>.5?r:w
    const beat=step.time/step.getClip().duration*Math.PI*2
    this.sway=(Math.cos(beat*2)*(.009+.014*this.run))*this.walk
    this.rig.rotation.set(this.accel*.053+this.run*.055,Math.PI,-this.turn*(.081+.075*this.run),'ZXY')
    if(greet)this.head.rotateY(.22*Math.sin(this.age)*greet)
  }
}
