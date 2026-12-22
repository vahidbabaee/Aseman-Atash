import { T, MeshBVH } from './renderer.mjs'

// World-space batches of the built room meshes. Moving lift gates and vehicles use their own contacts.
export function architecture(meshes) {
  const data=[]
  for(const m of meshes){
    if(!m.isMesh||m.material.transparent||!m.geometry.attributes.position)continue
    const g=m.geometry, pos=g.attributes.position, indices=g.index?.array
    for(let i=0,n=indices?.length||pos.count;i<n;i+=3){
      const a=indices?indices[i]:i,b=indices?indices[i+1]:i+1,c=indices?indices[i+2]:i+2
      const lo=Math.min(pos.getY(a),pos.getY(b),pos.getY(c)),hi=Math.max(pos.getY(a),pos.getY(b),pos.getY(c))
      if(hi<-27.85)continue
      for(const k of [a,b,c])data.push(pos.getX(k),pos.getY(k),pos.getZ(k))
    }
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(data,3))
  const tree=new MeshBVH(geo,{maxLeafSize:12})
  const up=new T.Vector3(0,1,0),seg=new T.Line3(),bounds=new T.Box3(),a=new T.Vector3(),b=new T.Vector3(),offset=new T.Vector3(),ray=new T.Ray()
  let rad
  const filter={
   intersectsBounds:box=>box.intersectsBox(bounds),
   intersectsTriangle:tri=>{
     const d=tri.closestPointToSegment(seg,a,b)
     if(d<rad && d>1e-6){
       offset.subVectors(b,a).divideScalar(d)
       if(Math.abs(offset.dot(up))>.72)return
       offset.y=0;offset.normalize().multiplyScalar(rad-d)
       seg.start.add(offset);seg.end.add(offset)
     }
   }
  }
  return {
    move(pos,y,radius){
      if(pos.z>-75||pos.z<-458||Math.abs(pos.x)>34||y>-.05)return
      rad=radius
      seg.start.set(pos.x,y+.52,pos.z)
      seg.end.set(pos.x,y+1.42,pos.z)
      bounds.set(seg.start,seg.end).expandByScalar(radius+.05)
      tree.shapecast(filter)
      pos.x=seg.start.x;pos.z=seg.start.z
    },
    distance(x,y,z,dx,dy,dz,max) {
      if(z>-56||z<-475||Math.abs(x)>50||y>10)return max
      ray.origin.set(x,y,z)
      ray.direction.set(dx,dy,dz).normalize()
      const hit=tree.raycastFirst(ray,T.DoubleSide,.02,max+.21)
      return hit?Math.max(.41,Math.min(max,hit.distance-.21)):max
    }
  }
}
