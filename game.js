/* Controle principal: estados do jogo, início de fases e loop de atualização. */
(function () {
  const C = CF.Config;
  const S = CF.Save;
  const I = CF.Input;
  const UI = CF.UI;
  const T = CF.Trailer;

  const canvas = document.getElementById('game');
  const ctx = canvas.getContext('2d');
  const K = Math.min(2, window.devicePixelRatio || 1);   // nitidez em telas de celular
  canvas.width = C.WORLD.w * K;
  canvas.height = C.WORLD.h * K;
  ctx.scale(K, K);

  let state = 'menu';   // menu | play | pause | shop | end
  let run = null;       // fase atual
  let player = null;    // caçador da fase atual
  let last = performance.now();
  let t = 0;

  // Troca de estado e de telas
  function go(next) {
    state = next;
    I.suck = false;
    UI.setGame(next === 'play' || next === 'pause');
    UI.screen(next === 'play' ? null : next);
    if (next === 'menu') UI.buildMenu(startLevel);
    if (next === 'shop') UI.buildShop();
  }

  function startLevel(index) {
    run = CF.Level.build(index);
    player = new CF.Player(T.stats());
    player.start(run.spawn.x, run.spawn.y);
    UI.msg(`Fase ${index + 1}: ${run.def.name}`, 2200);
    go('play');
  }

  function finish(won) {
    run.won = won;
    if (won) {
      S.data.unlocked = Math.max(S.data.unlocked, Math.min(run.index + 2, C.LEVELS.length));
      S.write();
      UI.end('Fase concluída!',
        `Todos os fantasmas exorcizados. Você ganhou $${run.gain} nesta fase.`,
        run.index + 1 < C.LEVELS.length ? 'Próxima fase' : 'Menu');
    } else {
      UI.end('Você enlouqueceu',
        'A insanidade zerou e os fantasmas do aspirador escaparam. O dinheiro já exorcizado foi mantido.',
        'Tentar de novo');
    }
    go('end');
  }

  function endMain() {
    if (!run.won) return startLevel(run.index);
    return run.index + 1 < C.LEVELS.length ? startLevel(run.index + 1) : go('menu');
  }

  function togglePause() {
    if (state === 'play') go('pause');
    else if (state === 'pause') go('play');
  }

  // Um quadro de jogo
  function update(dt) {
    const p = player, w = C.WORLD;

    // Movimento
    p.move(dt, I.vec(), run.rects, w);

    // Aspirador: captura só enquanto há espaço no tanque
    const room = p.stats.tankCap - p.tank.length;
    p.sucking = I.suck && room > 0;
    if (I.suck && room <= 0) UI.msg('Tanque cheio! Volte ao trailer.', 100);
    if (p.sucking) {
      const got = CF.Vacuum.apply(p, run.ghosts, dt).slice(0, room);
      if (got.length) {
        p.tank.push(...got);
        run.ghosts = run.ghosts.filter(g => !got.includes(g));
        UI.msg(`Capturado! ${p.tank.length}/${p.stats.tankCap}`, 900);
      }
    }

    // Fantasmas se movem
    for (const g of run.ghosts) g.update(dt, w, p);

    // Insanidade (no trailer ela se recupera e não cai)
    const safe = T.contains(p.x, p.y);
    const dead = p.fear(dt, run.ghosts, run.tier.drain, safe);

    // Exorcismo no trailer
    if (safe) {
      const gain = T.exorcise(dt, run, p);
      if (gain) UI.msg(`+$${gain}`, 900);
      else if (p.tank.length) UI.msg(`Exorcizando… ${Math.round(100 * run.exorc / p.stats.exorcTime)}%`, 100);
    }

    if (dead) return finish(false);
    if (run.done >= run.total) return finish(true);
    UI.hud(run, p);
  }

  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    t += dt;

    if (I.pauseReq) { I.pauseReq = false; togglePause(); }
    if (state === 'play') update(dt);
    if (run) CF.Render.draw(ctx, run, player, t);
    UI.tick(dt);
    requestAnimationFrame(frame);
  }

  function wire() {
    const on = (id, fn) => document.getElementById(id).addEventListener('click', fn);
    on('btn-shop', () => go('shop'));
    on('btn-shop-back', () => go('menu'));
    on('btn-pause', togglePause);
    on('btn-resume', () => go('play'));
    on('btn-quit', () => go('menu'));
    on('btn-end-main', endMain);
    on('btn-end-menu', () => go('menu'));
  }

  // Inicialização
  S.load();
  I.init();
  wire();
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && state === 'play') go('pause');   // pausa ao sair do app
  });
  go('menu');
  requestAnimationFrame(frame);
})();
