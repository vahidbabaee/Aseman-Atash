export default {
  version:1, slot:'camera',
  step({x, y, z, yaw, pitch}) {
    const side=0.59, boom=3.14, targetY=y+1.34;
    const s=Math.sin(yaw), c=Math.cos(yaw);
    const targetX=x+side*c, targetZ=z-side*s;
    return {x:targetX+boom*Math.cos(pitch)*s,y:targetY-boom*Math.sin(pitch),z:targetZ+boom*Math.cos(pitch)*c,targetX,targetY,targetZ};
  }
}
