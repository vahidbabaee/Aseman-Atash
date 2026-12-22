import {T} from './renderer.mjs'
import {paint} from './bunker.mjs'
export function trimVehicle(b,w,jeep){
 const black=w.rubber,steel=w.metalOutDark,rim=w.metalOut,green=w.olive
 const tail=new T.MeshStandardMaterial({color:0xb0281b,emissive:0xc51705,emissiveIntensity:1.65})
 const turn=new T.MeshStandardMaterial({color:0xe7a22d,emissive:0xc25b04,emissiveIntensity:1.2})
 const plate=new T.MeshStandardMaterial({map:paint(384,106,(g,W,H)=>{
  g.fillStyle='#f8f1d9';g.fillRect(0,0,W,H);g.fillStyle='#1a4162';g.fillRect(0,0,58,H)
  g.fillStyle='white';g.font='bold 34px monospace';g.fillText('AA',10,64)
  g.fillStyle='#151b1b';g.textAlign='center';g.font='800 68px Vazirmatn'
  g.fillText(jeep?'۲۸   د   ۴۵۳':'۵۱   س   ۲۰۷',224,76)
 }),metalness:.18})
 plate.map.repeat.set(4/.748,4/.186)
 const span=jeep?1.1:1.62,back=jeep?-2.57:-6.54,level=jeep?.84:1.13
 b.box(steel,span*2+.09,.23,.25,0,level-.12,back)
 b.box(black,.806,.225,.1,0,level-.12,back-.136)
 b.plane(plate,.748,.186,0,level-.12,back-.193,0,Math.PI)
 for(const s of [-1,1]){
   const x=(span-.255)*s
   b.box(black,.41,.238,.167,x,level+.117,back)
   b.box(tail,.245,.125,.052,x-.063*s,level+.138,back-.091)
   b.box(turn,.09,.125,.054,x+.118*s,level+.138,back-.091)
   b.box(black,.27,.243,.305,s*span,level-.12,back)
   b.box(w.metalOut,.19,.17,.15,s*span*.55,level-.255,back-.043)
   b.box(black,.38,.38,.068,s*(span-.13),jeep?.454:.61,jeep?-2.11:-5.87)
 }
 if(!jeep){
   for(const s of [-1,1]){
    b.box(steel,.2,.15,7.92,s*1.47,1.597,-2.56)
    b.box(green,.52,.71,1.64,s*1.36,1.08,-.08)
    b.box(steel,.061,.45,1.52,s*1.641,1.11,-.08)
    for(let j=0;j<3;j++)b.box(rim,.025,.045,.78,s*1.68,1+j*.106,-.1)
    b.box(w.hazardOut,.324,.39,.052,s*.953,1.87,-6.32,0,.48)
    b.box(w.metalOut,.132,.201,.131,s*1.44,1.47,-6.31)
    b.box(turn,.124,.103,.063,s*1.443,1.5,-6.411)
    for(let j=0;j<3;j++){
      b.box(steel,.13,.42,.68,s*1.44,2.13+j*.48,4.2)
    }
   }
   b.box(green,2.62,.81,3.48,0,2.133,-.38)
   for(const k of [-1,1]){
     b.box(steel,.17,.635,2.62,1.384*k,2.25,-1)
     for(const j of [1.7,-1.7])b.box(steel,.176,.96,.167,1.26*k,2.093,j-.38)
   }
   for(let i=-5;i<=5;i++)b.box(steel,.097,.652,.056,i*.117,1.978,6.329)
   return
 }
 b.box(black,1.88,.41,.081,0,1.263,2.473)
 for(let j=-4;j<=4;j++)b.box(green,.065,.44,.091,j*.128,1.268,2.521)
 for(const s of [-1,1]){
    b.box(steel,.089,.31,3.61,.983*s,.688,-.054)
    b.box(steel,.22,.08,1.704,1.065*s,.694,.013)
    b.box(steel,.08,.101,1.703,.99*s,1.771,-1.543)
    b.box(rim,.194,.08,1.19,s*.992,1.18,-.06)
    b.box(steel,.28,.114,.27,s*1.056,1.95,1.175)
    b.box(black,.222,.265,.115,s*1.18,2.01,1.08)
    b.box(rim,.186,.218,.033,s*1.18,2.01,1.015)
    b.box(steel,.06,.055,1.65,s*.917,2.7,.489)
    b.cyl(steel,.052,.052,2.31,s*.898,1.985,-1.19,9,1.01)
    b.box(black,.09,.13,.17,s*.85,1.67,-2.545)
    for(const z of [-1.52,1.55]){
      b.box(black,.379,.187,1.19,s,1.023,z)
      b.box(green,.392,.061,1.22,s,1.135,z)
      for(const k of [-1,1])b.box(black,.33,.41,.108,s, .849,z+k*.638,0,2,k*.275)
    }
    for(let j=0;j<3;j++)b.box(steel,.044,.152,.174,s*1.006,1.27,-1.95+j*.39)
    b.box(steel,.08,.064,1.193,s*.963,1.755,.272)
    b.box(turn,.08,.09,.129,s*1.046,1.254,2.302)
 }
 b.box(steel,1.88,.07,1.617,0,2.756,.477)
 b.box(w.camoDark,1.86,.07,1.61,0,2.799,.472)
 b.box(rim,1.5,.115,.067,0,2.708,1.29)
 for(const s of [-1,1]){
    b.box(steel,.073,.37,.073,.879*s,2.54,1.155,0,2,-.071)
    b.box(black,.556,.176,.151,.528*s,2.81,1.237)
    for(let i=-1;i<2;i++)b.box(w.lamp,.126,.103,.069,.528*s+i*.156,2.81,1.32)
 }
 b.box(steel,1.75,.071,.108,0,1.818,-2.477)
 b.box(w.camo,.63,.47,.84,-.459,1.675,-1.85)
 for(let j of [-.66,-.31])b.box(steel,.069,.493,.86,j,1.679,-1.85)
 b.box(green,.403,.585,.251,.653,1.438,-2.675)
 for(let a of [-.51,.51])b.box(steel,.058,.546,.038,.653,1.438,-2.816,0,2,0,a)
 b.box(steel,.307,.055,.122,.663,1.759,-2.679)
 b.cyl(black,.013,.021,1.733,-.918,2.387,-2.28,6,.083)
 b.cyl(steel,.068,.076,.24,-.918,1.842,-2.326,8)
 b.cyl(black,.476,.476,.301,-.165,1.441,-2.682,32,Math.PI/2)
 b.cyl(green,.294,.294,.051,-.165,1.441,-2.844,22,Math.PI/2)
 b.cyl(steel,.182,.182,.078,-.165,1.441,-2.883,18,Math.PI/2)
 b.cyl(rim,.082,.082,.072,-.165,1.441,-2.927,10,Math.PI/2)
 for(let i=0;i<32;i++){
   const a=i*Math.PI/16,x=Math.sin(a),y=Math.cos(a)
   b.box(black,.076,.06,.304,x*.472-.165,y*.472+1.441,-2.698,0,.24,0,-a)
   if(!(i%4))b.cyl(black,.036,.036,.04,x*.22-.165,y*.22+1.441,-2.871,7,Math.PI/2)
 }
}
