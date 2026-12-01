/* Aspirador: cone à frente do caçador. Suga fantasmas até completar a captura. */
(function () {
  const C = CF.Config;

  CF.Vacuum = {
    // Marca os fantasmas no cone e acumula a sucção.
    // Devolve os fantasmas capturados neste frame.
    apply(player, ghosts, dt) {
      const captured = [];
      const cone = Math.cos(C.PLAYER.angle);
      for (const g of ghosts) {
        const dx = g.x - player.x, dy = g.y - player.y;
        const d = Math.hypot(dx, dy);
        if (d < 1 || d > player.stats.range + g.r) continue;
        if ((dx * player.fx + dy * player.fy) / d < cone) continue;
        g.sucked = true;
        g.progress += dt * player.stats.suction / g.T.resist;
        if (g.progress >= 1) captured.push(g);
      }
      return captured;
    }
  };
})();
