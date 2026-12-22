import {T} from './renderer.mjs'
const maps={}
export function loadSurfaces(){
 const loader=new T.TextureLoader()
 return Promise.all(['hangar','steel','wall','rock','sand','concrete','asphalt','camo','corr','hazard','rubber'].map(async key=>{
   const [color,n]=await Promise.all(['','-n'].map(s=>loader.loadAsync('./assets/'+key+s+'.webp')))
   for(const t of [color,n]){t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4}
   color.colorSpace=T.SRGBColorSpace
   maps[key]={map:color,normalMap:n}
 }))
}
export function finishMaterials(p,w) {
  function use(target,name,normal=.6) {
    Object.assign(target,maps[name])
    if(!target.isMaterial)return
    target.normalScale?.set(normal,normal)
    target.roughnessMap=target.normalMap
    target.defines={...target.defines,USE_PACKED_NORMALMAP:1}
    const key=target.customProgramCacheKey()
    const compile=target.onBeforeCompile
    target.onBeforeCompile=function(shader,renderer){
      compile.call(this,shader,renderer)
      shader.fragmentShader=shader.fragmentShader
        .replace('#include <roughnessmap_fragment>',T.ShaderChunk.roughnessmap_fragment.replace('texelRoughness.g','(0.59 + 0.71*texelRoughness.b)'))
    }
    target.customProgramCacheKey=()=>key+'-surface'
  }
  use(w.floor,'hangar',.42);w.floor.color.set(0xdce2e7);w.floor.roughness=.37;w.floor.metalness=.18
  use(w.wall,'wall',.68);w.wall.color.set(0x8a969c);w.wall.roughness=.82
  use(w.ceil,'concrete',.55);w.ceil.color.set(0x4d575f)
  for(const mat of [w.steel,w.steelDark,w.metalOut,w.metalOutDark,w.crate,w.crateTan])use(mat,'steel',.28)
  use(w.concreteOut,'concrete');use(w.rock,'rock',.86)
  for(const mat of [w.paintGray,w.paintWhite,w.missileBody,w.olive]){
    mat.defines={...mat.defines,USE_PACKED_NORMALMAP:1};mat.normalMap=maps.steel.normalMap
    mat.normalScale.set(.16,.16)
  }
  for(const mat of [w.camo,w.camoDark]){mat.defines={...mat.defines,USE_PACKED_NORMALMAP:1};mat.normalMap=maps.steel.normalMap;mat.normalScale.set(.32,.32);mat.metalness=.28;mat.roughness=.58}
  w.pipeRed.color.set(0x873424);w.pipeBlue.color.set(0x375064);w.pipeYellow.color.set(0xa27635);w.lamp.emissive.setRGB(.72,.92,1);w.lamp.emissiveIntensity=2.55
  w.lampWarm.emissive.setRGB(1,.36,.085)
  Object.assign(p.floorT,maps.hangar);Object.assign(p.concrete,maps.wall)
  Object.assign(p.sand,maps.sand);Object.assign(p.asphalt,maps.asphalt);Object.assign(p.concreteOut,maps.concrete)
  p.sand.normalMap=p.sand.normalMap.clone();p.sand.normalMap.needsUpdate=true
}
export const layers=maps
