/* Desenho no canvas. Não guarda estado: só lê o que o jogo mandar. */
(function () {
  const C = CF.Config;
  const TAU = Math.PI * 2;

  const dot = (ctx, x, y, r, color) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, TAU);
    ctx.fill();
  };

  function floor(ctx) {
    const { w, h } = C.WORLD;
    ctx.fillStyle = '#151a2e';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(255,255,255,.035)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = 0; x <= w; x += 40) { ctx.moveTo(x, 0); ctx.lineTo(x, h); }
    for (let y = 0; y <= h; y += 40) { ctx.moveTo(0, y); ctx.lineTo(w, y); }
    ctx.stroke();
  }

  function furniture(ctx, b) {
    ctx.fillStyle = 'rgba(0,0,0,.35)';
    ctx.fillRect(b.x + 4, b.y + 6, b.w, b.h);
    ctx.fillStyle = '#3a2d4a';
    ctx.fillRect(b.x, b.y, b.w, b.h);
    ctx.fillStyle = '#4d3c5e';
    ctx.fillRect(b.x, b.y, b.w, 5);
  }

  function trailer(ctx, t, loaded) {
    const { x, y, w, h, margin } = C.TRAILER;
    // Pátio de exorcismo: pisca quando há fantasmas para exorcizar
    ctx.save();
    ctx.setLineDash([6, 6]);
    ctx.lineWidth = 2;
    ctx.strokeStyle = loaded ? `rgba(127,242,198,${0.5 + 0.3 * Math.sin(t * 4)})` : 'rgba(127,242,198,.25)';
    ctx.strokeRect(x - margin, y - margin, w + margin * 2, h + margin * 2);
    ctx.restore();

    ctx.fillStyle = '#c9b89a';
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = '#8c4a3a';
    ctx.fillRect(x - 6, y - 10, w + 12, 12);
    ctx.fillStyle = '#f2b65a';
    ctx.fillRect(x + 18, y + 22, 36, 28);
    ctx.fillStyle = '#2a1f2e';
    ctx.fillRect(x + w - 48, y + 34, 28, h - 34);
    ctx.font = 'bold 13px Georgia, serif';
    ctx.fillStyle = '#2a1f2e';
    ctx.fillText('Trailer', x + 8, y + h - 10);
    dot(ctx, x + 28, y + h + 6, 9, '#111');
    dot(ctx, x + w - 28, y + h + 6, 9, '#111');
  }

  function ghost(ctx, g, t) {
    const r = g.r;
    const x = g.x, y = g.y + Math.sin(t * 3 + g.t) * 3;
    ctx.save();
    ctx.globalAlpha = 0.8 + 0.2 * Math.sin(t * 5 + g.t);
    ctx.fillStyle = g.T.color;
    ctx.shadowColor = g.T.color;
    ctx.shadowBlur = 14;
    ctx.beginPath();
    ctx.arc(x, y - 2, r, Math.PI, 0);
    ctx.lineTo(x + r, y + r);
    const step = r / 2;
    for (let i = 0; i < 4; i++) {
      ctx.quadraticCurveTo(x + r - (i + 0.5) * step, y + r + (i % 2 ? -5 : 4), x + r - (i + 1) * step, y + r);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    dot(ctx, x - r * 0.35, y - 4, r * 0.15, '#0c0e18');
    dot(ctx, x + r * 0.35, y - 4, r * 0.15, '#0c0e18');
    dot(ctx, x, y + r * 0.4, r * 0.18, '#0c0e18');

    if (g.progress > 0) {   // anel de progresso da sucção
      ctx.save();
      ctx.strokeStyle = '#7ff2c6';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(x, y, r + 8, -Math.PI / 2, -Math.PI / 2 + TAU * Math.min(1, g.progress));
      ctx.stroke();
      ctx.restore();
    }
  }

  function cone(ctx, p) {
    const a = C.PLAYER.angle, L = p.stats.range, base = Math.atan2(p.fy, p.fx);
    const grad = ctx.createRadialGradient(p.x, p.y, 8, p.x, p.y, L);
    grad.addColorStop(0, 'rgba(127,242,198,.5)');
    grad.addColorStop(1, 'rgba(127,242,198,0)');
    ctx.save();
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
    ctx.arc(p.x, p.y, L, base - a, base + a);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function hunter(ctx, p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.fillStyle = 'rgba(0,0,0,.35)';
    ctx.beginPath();
    ctx.ellipse(0, p.r, p.r, p.r * 0.45, 0, 0, TAU);
    ctx.fill();
    dot(ctx, 0, 0, p.r, '#2b6f77');
    ctx.fillStyle = '#f2b65a';          // boné
    ctx.beginPath();
    ctx.arc(0, -2, p.r, Math.PI, 0);
    ctx.fill();
    dot(ctx, p.fx * p.r * 0.55, p.fy * p.r * 0.55, 3.5, '#ece6d6');
    ctx.restore();
  }

  CF.Render = {
    draw(ctx, run, player, t) {
      floor(ctx);
      for (const b of run.rects) furniture(ctx, b);
      trailer(ctx, t, player.tank.length > 0);
      for (const g of run.ghosts) ghost(ctx, g, t);
      if (player.sucking) cone(ctx, player);
      hunter(ctx, player);
    }
  };
})();
