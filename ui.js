/* Interface em DOM: HUD, mensagens, telas, menu de fases e loja. */
(function () {
  const C = CF.Config;
  const S = CF.Save;
  const $ = id => document.getElementById(id);
  let msgTime = 0;

  CF.UI = {
    // Atualiza a barra de insanidade, o tanque, o dinheiro e os fantasmas restantes
    hud(run, player) {
      const pct = Math.max(0, player.sanity / player.stats.maxSanity);
      const fill = $('sanity-fill');
      fill.style.width = (pct * 100).toFixed(1) + '%';
      fill.style.background = pct < 0.3 ? '#e0505a' : '#7ff2c6';
      $('fear').style.opacity = Math.min(0.9, (1 - pct) * 1.2).toFixed(2);
      $('tank').textContent = `${player.tank.length}/${player.stats.tankCap}`;
      $('money').textContent = `$${S.data.money}`;
      $('left').textContent = run.total - run.done;
    },

    msg(text, ms = 1500) {
      const el = $('msg');
      el.textContent = text;
      el.classList.remove('hidden');
      msgTime = ms;
    },

    tick(dt) {
      if (msgTime > 0) {
        msgTime -= dt * 1000;
        if (msgTime <= 0) $('msg').classList.add('hidden');
      }
    },

    // Mostra ou esconde o HUD e os controles de toque
    setGame(on) {
      $('hud').classList.toggle('hidden', !on);
      $('controls').classList.toggle('hidden', !on);
      if (!on) $('fear').style.opacity = 0;
    },

    // name: 'menu', 'shop', 'pause' ou 'end'. null esconde todas.
    screen(name) {
      document.querySelectorAll('.screen').forEach(s => s.classList.toggle('hidden', s.id !== 'screen-' + name));
    },

    end(title, text, label) {
      $('end-title').textContent = title;
      $('end-text').textContent = text;
      $('btn-end-main').textContent = label;
    },

    buildMenu(onPlay) {
      $('menu-money').textContent = `Dinheiro: $${S.data.money}`;
      const box = $('levels');
      box.innerHTML = '';
      C.LEVELS.forEach((lv, i) => {
        const tier = C.TIERS[lv.tier];
        const locked = i >= S.data.unlocked;
        const b = document.createElement('button');
        b.className = 'lvl';
        b.style.setProperty('--c', tier.color);
        b.disabled = locked;
        b.innerHTML = `<span><b>${i + 1}. ${lv.name}</b><br><small>${lv.ghosts} fantasmas</small></span>` +
                      `<span class="tag">${locked ? 'Bloqueada' : tier.label}</span>`;
        b.onclick = () => onPlay(i);
        box.appendChild(b);
      });
    },

    buildShop() {
      const T = CF.Trailer;
      $('shop-money').textContent = `Dinheiro: $${S.data.money}`;
      const box = $('upgrades');
      box.innerHTML = '';
      C.UPGRADES.forEach(u => {
        const lvl = T.level(u.id), max = lvl >= u.max, cost = T.cost(u);
        const row = document.createElement('div');
        row.className = 'up';
        row.innerHTML = `<div><b>${u.name}</b> <small>nível ${lvl}/${u.max}</small><br><small>${u.desc}</small></div>`;
        const b = document.createElement('button');
        b.textContent = max ? 'Máximo' : `$${cost}`;
        b.disabled = max || S.data.money < cost;
        b.onclick = () => { T.buy(u.id); CF.UI.buildShop(); };
        row.appendChild(b);
        box.appendChild(row);
      });
    }
  };
})();
