/* Utilidades, salvamento (localStorage) e entrada do jogador. */
(function () {
  CF.Utils = {
    clamp: (v, a, b) => Math.max(a, Math.min(b, v)),
    rand: (a, b) => a + Math.random() * (b - a),

    // Sorteia um índice de acordo com os pesos
    pick(weights) {
      const total = weights.reduce((s, w) => s + w, 0);
      let r = Math.random() * total;
      for (let i = 0; i < weights.length; i++) {
        r -= weights[i];
        if (r < 0) return i;
      }
      return weights.length - 1;
    }
  };

  const KEY = 'caca-fantasmas-save-v1';
  CF.Save = {
    data: { money: 0, unlocked: 1, up: {} },
    load() {
      try { Object.assign(this.data, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) { /* sem armazenamento: joga sem salvar */ }
      return this.data;
    },
    write() {
      try { localStorage.setItem(KEY, JSON.stringify(this.data)); } catch (e) { /* ignora */ }
    }
  };

  const MAP = { ArrowLeft: 'l', a: 'l', ArrowRight: 'r', d: 'r', ArrowUp: 'u', w: 'u', ArrowDown: 'd', s: 'd' };
  const held = new Set();
  const keyOf = e => (e.key.length === 1 ? e.key.toLowerCase() : e.key);

  CF.Input = {
    suck: false,          // aspirar (espaço ou botão)
    pauseReq: false,      // P ou Esc
    joy: { x: 0, y: 0 },  // joystick virtual, de -1 a 1

    // Direção combinada de teclado e joystick, com módulo máximo 1
    vec() {
      let x = this.joy.x, y = this.joy.y;
      if (held.has('l')) x -= 1;
      if (held.has('r')) x += 1;
      if (held.has('u')) y -= 1;
      if (held.has('d')) y += 1;
      const m = Math.hypot(x, y);
      return m > 1 ? { x: x / m, y: y / m } : { x, y };
    },

    init() {
      addEventListener('keydown', e => {
        const k = keyOf(e);
        if (MAP[k]) { held.add(MAP[k]); e.preventDefault(); }
        if (k === ' ') { this.suck = true; e.preventDefault(); }
        if (k === 'p' || k === 'Escape') this.pauseReq = true;
      });
      addEventListener('keyup', e => {
        const k = keyOf(e);
        if (MAP[k]) held.delete(MAP[k]);
        if (k === ' ') this.suck = false;
      });
      addEventListener('blur', () => { held.clear(); this.suck = false; });

      // Joystick virtual (funciona com toque e mouse)
      const joy = document.getElementById('joy');
      const knob = document.getElementById('knob');
      const R = 50;
      let id = null;
      const move = e => {
        const b = joy.getBoundingClientRect();
        let dx = e.clientX - (b.left + b.width / 2);
        let dy = e.clientY - (b.top + b.height / 2);
        const m = Math.hypot(dx, dy), k = m > R ? R / m : 1;
        dx *= k; dy *= k;
        this.joy.x = dx / R; this.joy.y = dy / R;
        knob.style.transform = `translate(${dx}px, ${dy}px)`;
      };
      joy.addEventListener('pointerdown', e => { id = e.pointerId; joy.setPointerCapture(id); move(e); });
      joy.addEventListener('pointermove', e => { if (e.pointerId === id) move(e); });
      const release = e => {
        if (e.pointerId !== id) return;
        id = null; this.joy.x = 0; this.joy.y = 0; knob.style.transform = '';
      };
      joy.addEventListener('pointerup', release);
      joy.addEventListener('pointercancel', release);

      // Botão de aspirar
      const btn = document.getElementById('btn-suck');
      const setSuck = on => { this.suck = on; btn.classList.toggle('on', on); };
      btn.addEventListener('pointerdown', e => { e.preventDefault(); btn.setPointerCapture(e.pointerId); setSuck(true); });
      ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(ev => btn.addEventListener(ev, () => setSuck(false)));
    }
  };
})();
