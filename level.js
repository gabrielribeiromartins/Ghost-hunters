/* Monta uma fase: móveis (obstáculos), trailer e fantasmas. */
(function () {
  const C = CF.Config;
  const U = CF.Utils;
  const W = C.WORLD;
  const TR = C.TRAILER;
  const SPAWN = { x: 330, y: 300 };

  // Retângulos se sobrepõem (com folga)?
  const overlap = (a, b, pad) =>
    a.x < b.x + b.w + pad && a.x + a.w + pad > b.x &&
    a.y < b.y + b.h + pad && a.y + a.h + pad > b.y;

  CF.Level = {
    build(index) {
      const def = C.LEVELS[index];
      const tier = C.TIERS[def.tier];
      const trailer = { x: TR.x, y: TR.y, w: TR.w, h: TR.h };
      const rects = [trailer];

      // Móveis aleatórios, sem bloquear o trailer nem o ponto de partida
      for (let tries = 0; rects.length < tier.obstacles + 1 && tries < 400; tries++) {
        const vert = Math.random() < 0.5;
        const w = vert ? U.rand(26, 52) : U.rand(50, 130);
        const h = vert ? U.rand(50, 130) : U.rand(26, 52);
        const b = { x: U.rand(20, W.w - w - 20), y: U.rand(20, W.h - h - 20), w, h };
        if (overlap(b, trailer, 40)) continue;
        if (rects.some(o => overlap(o, b, 20))) continue;
        if (b.x < SPAWN.x + 60 && b.x + w > SPAWN.x - 60 && b.y < SPAWN.y + 60 && b.y + h > SPAWN.y - 60) continue;
        rects.push(b);
      }

      // Fantasmas longe do ponto de partida e do trailer
      const types = Object.keys(C.TYPES);
      const ghosts = [];
      for (let i = 0; i < def.ghosts; i++) {
        let x, y, k = 0;
        do {
          x = U.rand(40, W.w - 40);
          y = U.rand(40, W.h - 40);
          k++;
        } while ((Math.hypot(x - SPAWN.x, y - SPAWN.y) < 170 || CF.Trailer.contains(x, y)) && k < 60);
        ghosts.push(new CF.Ghost(types[U.pick(def.weights)], x, y, tier.speed));
      }

      return { index, def, tier, rects, ghosts, spawn: SPAWN, total: def.ghosts, done: 0, exorc: 0, gain: 0, won: false };
    }
  };
})();
