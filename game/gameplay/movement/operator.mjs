export default {
  version: 1, slot: 'movement',
  step({ dt, moveX, moveZ, vx, vy, vz, sprint, grounded, jump }) {
    const speed = (sprint ? 7.4 : 3.5);
    const accel = 1-Math.exp(-(grounded ? 11 : 2.3)*dt);
    return { vx:vx+(moveX*speed-vx)*accel, vz:vz+(moveZ*speed-vz)*accel, vy: grounded && jump ? 4.55 : vy };
  }
}
