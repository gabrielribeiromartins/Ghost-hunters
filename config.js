/* Todos os números do jogo ficam aqui. Ajuste para balancear sem mexer na lógica. */
window.CF = window.CF || {};

CF.Config = {
  WORLD: { w: 900, h: 560 },

  PLAYER: { r: 14, speed: 170, range: 170, angle: 0.6, suction: 0.9, exorcTime: 1.6 },

  // Insanidade: cai perto de fantasmas e ao ser tocado; sobe longe deles ou no trailer
  FEAR: { range: 120, quiet: 200, drain: 9, hit: 14, hitCd: 1.2, regen: 3, safeRegen: 20 },

  TRAILER: { x: 375, y: 420, w: 150, h: 100, margin: 36 },
  GHOST: { r: 15 },

  // Dificuldade: mult = dinheiro, drain = perda de insanidade, speed = velocidade dos fantasmas
  TIERS: {
    facil:   { label: 'Fácil',   color: '#7ff2c6', mult: 1.0, drain: 0.8,  speed: 0.8,  obstacles: 4 },
    medio:   { label: 'Médio',   color: '#f2b65a', mult: 1.6, drain: 1.0,  speed: 1.0,  obstacles: 7 },
    dificil: { label: 'Difícil', color: '#e0505a', mult: 2.4, drain: 1.4,  speed: 1.25, obstacles: 10 }
  },

  // value = dinheiro base, resist = resistência à sucção, size = tamanho
  TYPES: {
    fraco: { name: 'Fraco', value: 15, resist: 1.0, size: 1.0,  color: '#b7f7ff' },
    medio: { name: 'Médio', value: 30, resist: 1.8, size: 1.1,  color: '#c9a7ff' },
    forte: { name: 'Forte', value: 60, resist: 2.8, size: 1.25, color: '#ff8fa3' }
  },

  // weights = chance de [fraco, médio, forte]
  LEVELS: [
    { name: 'Quarto Vazio',        tier: 'facil',   ghosts: 4,  weights: [1, 0, 0] },
    { name: 'Sala de Jantar',      tier: 'facil',   ghosts: 5,  weights: [0.8, 0.2, 0] },
    { name: 'Cozinha Torta',       tier: 'medio',   ghosts: 6,  weights: [0.5, 0.4, 0.1] },
    { name: 'Porão Úmido',         tier: 'medio',   ghosts: 7,  weights: [0.4, 0.4, 0.2] },
    { name: 'Cemitério Velho',     tier: 'dificil', ghosts: 8,  weights: [0.3, 0.4, 0.3] },
    { name: 'Hospital Abandonado', tier: 'dificil', ghosts: 9,  weights: [0.2, 0.4, 0.4] },
    { name: 'Mansão Maldita',      tier: 'dificil', ghosts: 10, weights: [0.2, 0.3, 0.5] },
    { name: 'Pesadelo Final',      tier: 'dificil', ghosts: 12, weights: [0.1, 0.3, 0.6] }
  ],

  // Custo = base × (nível atual + 1). effect(nível) devolve o valor do atributo.
  UPGRADES: [
    { id: 'suction',  name: 'Sucção',    desc: 'Captura mais rápido',        base: 80,  max: 5, effect: l => 1 + 0.25 * l },
    { id: 'tank',     name: 'Tanque',    desc: 'Leva mais fantasmas',        base: 60,  max: 5, effect: l => 3 + 2 * l },
    { id: 'sanity',   name: 'Sanidade',  desc: 'Mais insanidade máxima',     base: 70,  max: 5, effect: l => 100 + 25 * l },
    { id: 'speed',    name: 'Pernas',    desc: 'Anda mais rápido',           base: 60,  max: 5, effect: l => 1 + 0.12 * l },
    { id: 'range',    name: 'Alcance',   desc: 'Aspirador chega mais longe', base: 90,  max: 4, effect: l => 1 + 0.15 * l },
    { id: 'exorcism', name: 'Exorcismo', desc: 'Exorciza mais rápido',       base: 100, max: 4, effect: l => 1 - 0.15 * l }
  ]
};
