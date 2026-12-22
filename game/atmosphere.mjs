import {T} from './renderer.mjs'
let wind
export async function loadSky(){
 wind=await new T.TextureLoader().loadAsync('./assets/wind.webp')
 wind.wrapS=wind.wrapT=T.RepeatWrapping
}
export function daylight(sky,sun){
  sky.material=new T.ShaderMaterial({
   uniforms:{cirrus:{value:wind},sun:{value:sun},seconds:{value:0}},
   side:T.BackSide,depthWrite:false,fog:false,
   vertexShader:`
   varying vec3 dir;
   void main(){
    dir=position;
    vec4 p=projectionMatrix * modelViewMatrix * vec4(position,1.);
    gl_Position=p.xyww;
   }`,
   fragmentShader:`
    varying vec3 dir;
    uniform vec3 sun;
    uniform float seconds;
    uniform sampler2D cirrus;
    void main(){
     vec3 d=normalize(dir);
     float y=clamp(d.y,0.,1.);
     float day=smoothstep(-.185,.16,sun.y);
     float gold=smoothstep(-.14,.11,sun.y)*(1.-smoothstep(.12,.63,sun.y));
     float toward=max(dot(d,sun),0.);
     float fire=gold*(.25+.75*toward);
     vec3 zenith=mix(vec3(.009,.013,.033),vec3(.055,.225,.49),day);
     vec3 low=mix(vec3(.021,.034,.058),vec3(.89,.854,.735),day)+fire*vec3(.98,.16,-.285);
     vec3 mid=mix(vec3(.013,.023,.047),vec3(.232,.478,.717),day)+fire*vec3(.48,.078,-.225);
     vec3 col=mix(low,mid,smoothstep(.0,.34,y));
     col=mix(col,zenith,smoothstep(.16,.87,y));
     vec2 p=d.xz*vec2(.082,.142)/(.11+y)+vec2(.26+seconds*.00036,.137);
     float vapor=texture2D(cirrus,p).r*.77+texture2D(cirrus,p*2.8).r*.23;
     float mass=smoothstep(.514,.77,vapor)*smoothstep(.014,.133,y);
     float edge=smoothstep(.43,.68,texture2D(cirrus,p+sun.xz*.012).r);
     vec3 white=mix(vec3(.041,.059,.095),vec3(1.54,1.47,1.28),day)*(1.-.42*edge);
     white+=fire*vec3(1.32,.41,-.27);
     col=mix(col,white,mass*.76);
     vec3 glow=vec3(1.,.87,.64)-vec3(0.,.35,.42)*gold;
     col+=glow*(.35*pow(toward,13.)+1.4*pow(toward,290.)+16.*smoothstep(.99989,.999957,toward))*day*(1.-mass*.63);
     gl_FragColor=vec4(col,1.);
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
    }`
  })
  sky.renderOrder=2
  return sky.material.uniforms.seconds
}
export function mountain(t,layers){
 const before=t.onBeforeCompile
 t.onBeforeCompile=(s,renderer)=>{
   before(s,renderer)
   Object.assign(s.uniforms,{slab:{value:layers.rock.map},windMap:{value:wind}})
   s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 groundP; varying float hill;').replace('#include <begin_vertex>','#include <begin_vertex>\ngroundP=position;hill=smoothstep(.025,.31,1.-normal.y);')
   s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform sampler2D slab,windMap; varying vec3 groundP; varying float hill;').replace('#include <map_fragment>',`
   #include <map_fragment>
   vec2 xz=groundP.xz;
   float v=texture2D(windMap,xz*.0024).r;
   float silt=texture2D(windMap,xz*.013).r;
   vec3 cliff=texture2D(slab,vec2(.043*groundP.x+.026*groundP.z,groundP.y*.07+v*.27)).rgb;
   float strata=sin(.88*groundP.y+v*13.+.05*groundP.z)+.42*sin(2.4*groundP.y+silt*4.);
   vec3 colorVariation=mix(vec3(.736,.67,.52),vec3(1.08,1.03,.95),smoothstep(.23,.77,v*.62+silt*.38));
   diffuseColor.rgb*=colorVariation;
   diffuseColor.rgb=mix(diffuseColor.rgb,cliff*vec3(.75,.5,.32)*(.77+.23*strata),.65*hill);
   `)
 }
 t.customProgramCacheKey=()=>'sandstone'
}
