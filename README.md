# Caça-Fantasmas

Jogo de captura de fantasmas em HTML, CSS e JavaScript puro. Funciona no celular e no PC, sem instalação nem servidor.

## Como rodar

Extraia o .zip e abra `index.html` no navegador. Para melhor resultado no celular, use na horizontal.

## Como jogar

1. Escolha uma fase. Cada uma tem dificuldade (Fácil, Médio, Difícil).
2. Ande pelo cômodo e aponte o aspirador para os fantasmas. Segure o botão para sugá-los.
3. Quando o tanque encher, volte ao trailer e fique no pátio tracejado. Os fantasmas são exorcizados e viram dinheiro.
4. Cuide da insanidade. Ela cai perto dos fantasmas e quando eles encostam em você. Se zerar, você perde a fase.
5. Use o dinheiro na Loja do trailer para melhorar o equipamento.

Controles no celular: joystick à esquerda e botão Aspirar à direita.
Controles no PC: setas ou WASD para andar, espaço para aspirar, P ou Esc para pausar.

## Estrutura

```
caca-fantasmas/
├── index.html            Página, HUD e telas
├── css/style.css         Estilos
└── js/
    ├── config.js         Todos os números do jogo (fases, tipos, upgrades)
    ├── utils.js          Utilidades, salvamento e entrada (teclado, joystick, botão)
    ├── render.js         Desenho no canvas
    ├── ui.js             HUD, mensagens, telas, menu de fases e loja
    ├── game.js           Estados do jogo e loop principal
    ├── entities/
    │   ├── ghost.js      Fantasma
    │   └── player.js     Caçador, colisão e insanidade
    └── systems/
        ├── vacuum.js     Cone do aspirador e captura
        ├── trailer.js    Exorcismo, dinheiro e upgrades
        └── level.js      Geração das fases
```

Para balancear, altere apenas `js/config.js`.

O progresso (dinheiro, upgrades e fases desbloqueadas) é salvo no navegador. Para zerar, limpe os dados do site.
