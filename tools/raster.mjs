import {oe} from './relief-source.mjs'
import fs from 'node:fs'
fs.mkdirSync('tmp',{recursive:true})
for(const [name,x,z,dx,dz,width,height] of [['atlas',-44000,-46000,102400,65536,2400,1536],['base',-1728,-1152,3456,2304,1728,1152]]){
 let a=new Float32Array(width*height)
 for(let j=0;j<height;j++)for(let i=0;i<width;i++)a[j*width+i]=oe(x+(i+.5)*dx/width,z+(j+.5)*dz/height)
 fs.writeFileSync('tmp/'+name+'.f32',new Uint8Array(a.buffer))
 console.log(name,width,height)
}
