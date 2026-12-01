/* Fantasma: vagueia, foge do caçador e do aspirador. Atravessa móveis. */
(function () {
  const C = CF.Config;
  const clamp = CF.Utils.clamp;

  class Ghost {
    constructor(type, x, y, speedMul) {
      this.type = type;
      this.T = C.TYPES[type];
      this.r = C.GHOST.r * this.T.size;
      this.x = x;
      this.y = y;
      this.speed = (40 + Math.random() * 25) * speedMul;
      this.a = Math.random() * Math.PI * 2;  // direção de vagueio
      this.t = Math.random() * 10;           // fase da animação
      this.progress = 0;                     // 0 a 1: quanto já foi sugado
      this.sucked = false;                   // marcado pelo aspirador neste frame
    }

    update(dt, world, player) {
      this.t += dt;
      this.a += Math.sin(this.t * 1.1) * 0.9 * dt;

      const dx = this.x - player.x, dy = this.y - player.y;
      const d = Math.hypot(dx, dy) || 1;
      let v = this.speed;
      let mx = Math.cos(this.a), my = Math.sin(this.a);

      if (this.sucked) {                 // sendo sugado: foge devagar
        v *= 0.4; mx = dx / d; my = dy / d;
      } else {
        this.progress = Math.max(0, this.progress - dt * 0.4);
        if (d < 110) { v *= 1.5; mx = dx / d; my = dy / d; }  // foge do caçador
      }
      this.sucked = false;

      this.x += mx * v * dt;
      this.y += my * v * dt;

      const r = this.r;
      if (this.x < r || this.x > world.w - r) { this.x = clamp(this.x, r, world.w - r); this.a = Math.PI - this.a; }
      if (this.y < r || this.y > world.h - r) { this.y = clamp(this.y, r, world.h - r); this.a = -this.a; }
    }
  }

  CF.Ghost = Ghost;
})();
