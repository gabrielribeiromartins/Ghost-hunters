/* Caçador: movimento, colisão com móveis, tanque do aspirador e insanidade. */
(function () {
  const C = CF.Config;
  const U = CF.Utils;
  const F = C.FEAR;

  class Player {
    // stats: atributos já com upgrades aplicados (vem de CF.Trailer.stats())
    constructor(stats) {
      this.stats = stats;
      this.r = C.PLAYER.r;
    }

    start(x, y) {
      this.x = x;
      this.y = y;
      this.fx = 1; this.fy = 0;      // direção do aspirador (vetor unitário)
      this.tank = [];                // fantasmas capturados
      this.sanity = this.stats.maxSanity;
      this.hitCd = 0;
      this.sucking = false;
    }

    move(dt, v, rects, world) {
      const m = Math.hypot(v.x, v.y);
      if (m > 0.2) { this.fx = v.x / m; this.fy = v.y / m; }
      this.x += v.x * this.stats.speed * dt;
      this.y += v.y * this.stats.speed * dt;
      for (const b of rects) this.pushOut(b);
      this.x = U.clamp(this.x, this.r, world.w - this.r);
      this.y = U.clamp(this.y, this.r, world.h - this.r);
    }

    // Empurra para fora de um retângulo (colisão círculo x retângulo)
    pushOut(b) {
      const cx = U.clamp(this.x, b.x, b.x + b.w);
      const cy = U.clamp(this.y, b.y, b.y + b.h);
      const dx = this.x - cx, dy = this.y - cy, d = Math.hypot(dx, dy);
      if (d > 0 && d < this.r) {
        const k = (this.r - d) / d;
        this.x += dx * k;
        this.y += dy * k;
      }
    }

    // Atualiza a insanidade. Retorna true se ela zerou (morte).
    fear(dt, ghosts, mult, safe) {
      this.hitCd -= dt;
      let loss = 0, calm = true;
      for (const g of ghosts) {
        const d = Math.hypot(g.x - this.x, g.y - this.y);
        if (d < F.quiet) calm = false;
        if (safe) continue;
        if (d < F.range) loss += F.drain * mult * (1 - d / F.range) * dt;
        if (d < this.r + g.r && this.hitCd <= 0) {
          loss += F.hit * mult;
          this.hitCd = F.hitCd;
        }
      }
      if (safe) this.sanity += F.safeRegen * dt;
      else if (calm) this.sanity += F.regen * dt;
      this.sanity = U.clamp(this.sanity - loss, 0, this.stats.maxSanity);
      return this.sanity <= 0;
    }
  }

  CF.Player = Player;
})();
