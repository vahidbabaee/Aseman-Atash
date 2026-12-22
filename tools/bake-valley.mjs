import * as ii from 'three'
import {fromRoad,grade,scenic} from '../game/land.mjs'
import fs from 'node:fs'
import {Gu,oe} from './relief-source.mjs'
const land=new Gu(new ii.Scene(),new ii.MeshBasicMaterial(),1.48)
const fields=[],needed=new Map()
function at(x,y,z,k=1.48){
 land.k=k;let points=[]
 land.collect([new ii.Vector3(x,y,z)],-65536,-65536,131072,points)
 for(let n of points){let key=land.key(n);if(!needed.has(key))needed.set(key,n)}
}
for(let k of [1.48,1.3,1.6,1.05]){
 for(let z=-450;z<585;z+=28)at(0,5,z,k)
 for(let i=0;i<scenic.length;i+=8)at(scenic[i].x,6,scenic[i].z,k)
}
for(let z=-460;z<=600;z+=54)for(let x of [-61,64])at(x,4,z)
for(let [x,z] of [[6800,-8400],[-9500,-8750],[22400,-24000],[-5200,-31000]]){
 at(x,62,z)
 for(let i=0;i<=12;i++)at(x*i/12,8000*Math.sin(Math.PI*i/12)+85,z*i/12)
}
console.log('new cells', [...needed.values()].filter(Boolean).length)
for(const [key,tile] of needed) {
 if(!tile)continue
 const v=land.createLeaf(tile)
 land.group.remove(v.mesh)
 const attr=v.mesh.geometry.attributes,n=v.n.s>=768?13:25,count=n*n
 const data=Buffer.alloc(count*9+16)
 data.writeInt32LE(v.n.x,0);data.writeInt32LE(v.n.z,4);data.writeInt32LE(v.n.s,8);data.writeInt32LE(count,12)
 for(let p=0;p<count;p++){
   const i=16+p*9
   data.writeFloatLE(attr.position.getY(p),i)
   data.writeInt8(Math.round(attr.normal.getX(p)*127),i+4);data.writeInt8(Math.round(attr.normal.getZ(p)*127),i+5)
   for(let a=0;a<3;a++)data.writeUInt8(Math.min(255,Math.round(Math.sqrt(attr.color.array[p*3+a])*255)),i+6+a)
 }
 fields.push(data)
}
const terrain=Buffer.concat(fields)
fs.writeFileSync('game/assets/valley.bin',terrain)
console.log(fields.length,terrain.length)
const h=Buffer.alloc(256*256)
for(let r=0;r<256;r++)for(let c=0;c<256;c++){
 const y=oe((c-127.5)*24000/256,(r-127.5)*24000/256)
 h[r*256+c]=Math.min(255,Math.max(0,Math.round((y+40)/800*255)))
}
fs.writeFileSync('game/assets/horizon.bin',h)
for(const z of [-87,-81,-78,-68,-47,-2,0,35,180,281,415,530]) console.log(z,[-20,-10,-6,0,6,10,20].map(x=>Math.round(oe(x,z)*100)/100))
