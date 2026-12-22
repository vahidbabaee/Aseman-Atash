export default {
  version:1, slot:'camera',
  step({x,y,z,yaw,pitch}) {
    return {x:x+4.2*Math.cos(pitch)*Math.sin(yaw),y:y+1.55-4.2*Math.sin(pitch),z:z+4.2*Math.cos(pitch)*Math.cos(yaw),targetX:x,targetY:y+1.55,targetZ:z};
  }
}
