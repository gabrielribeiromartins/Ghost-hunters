/* Trailer: zona segura, exorcismo (vira dinheiro) e loja de upgrades. */
(function () {
  const C = CF.Config;
  const S = CF.Save;
  const TR = C.TRAILER;

  CF.Trailer = {
    // Pátio do trailer: onde dá para exorcizar e se recuperar
    contains(x, y) {
      const m = TR.margin;
      return x > TR.x - m && x < TR.x + TR.w + m && y > TR.y - m && y < TR.y + TR.h + m;
    },

    level(id) { return S.data.up[id] || 0; },
    upgrade(id) { return C.UPGRADES.find(u => u.id === id); },
    cost(u) { return u.base * (this.level(u.id) + 1); },

    buy(id) {
      const u = this.upgrade(id);
      if (this.level(id) >= u.max) return 'max';
      const c = this.cost(u);
      if (S.data.money < c) return 'poor';
      S.data.money -= c;
      S.data.up[id] = this.level(id) + 1;
      S.write();
      return 'ok';
    },

    // Atributos do caçador com os upgrades aplicados
    stats() {
      const v = id => this.upgrade(id).effect(this.level(id));
      return {
        speed: C.PLAYER.speed * v('speed'),
        range: C.PLAYER.range * v('range'),
        suction: C.PLAYER.suction * v('suction'),
        exorcTime: C.PLAYER.exorcTime * v('exorcism'),
        tankCap: v('tank'),
        maxSanity: v('sanity')
      };
    },

    // Exorciza um fantasma a cada exorcTime segundos, enquanto o caçador está no trailer.
    // Devolve o dinheiro ganho neste frame (0 se nada foi exorcizado).
    exorcise(dt, run, player) {
      if (!player.tank.length) { run.exorc = 0; return 0; }
      run.exorc += dt;
      if (run.exorc < player.stats.exorcTime) return 0;
      run.exorc = 0;
      const g = player.tank.pop();
      const gain = Math.round(g.T.value * run.tier.mult);
      S.data.money += gain;
      S.write();
      run.gain += gain;
      run.done++;
      return gain;
    }
  };
})();
