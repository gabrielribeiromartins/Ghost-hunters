# Caça-Fantasmas (versão sem pastas)

Jogo de captura de fantasmas em HTML, CSS e JavaScript puro. Funciona no celular e no PC, sem instalação nem servidor.

## Como rodar

Extraia o .zip, deixe todos os arquivos juntos e abra `index.html` no navegador. No celular, use na horizontal.

## Como jogar

1. Escolha uma fase. Cada uma tem dificuldade (Fácil, Médio, Difícil).
2. Aponte o aspirador para os fantasmas e segure o botão para sugá-los.
3. Quando o tanque encher, volte ao trailer e fique no pátio tracejado. Os fantasmas são exorcizados e viram dinheiro.
4. Cuide da insanidade. Ela cai perto dos fantasmas e quando eles encostam em você. Se zerar, você perde a fase.
5. Use o dinheiro na Loja do trailer para melhorar o equipamento.

Controles no celular: joystick à esquerda e botão Aspirar à direita.
Controles no PC: setas ou WASD para andar, espaço para aspirar, P ou Esc para pausar.

## Arquivos

| Arquivo | O que faz |
| --- | --- |
| `index.html` | Página, HUD e telas. Carrega os outros arquivos. |
| `style.css` | Estilos. |
| `config.js` | Todos os números do jogo (fases, tipos de fantasma, upgrades). |
| `utils.js` | Utilidades, salvamento e entrada (teclado, joystick, botão). |
| `render.js` | Desenho no canvas. |
| `ui.js` | HUD, mensagens, telas, menu de fases e loja. |
| `game.js` | Estados do jogo e loop principal. |
| `ghost.js` | Fantasma: vagueia e foge. |
| `player.js` | Caçador: movimento, colisão e insanidade. |
| `vacuum.js` | Cone do aspirador e captura. |
| `trailer.js` | Exorcismo, dinheiro e upgrades. |
| `level.js` | Geração das fases. |

Os arquivos são carregados nesta ordem: `config.js`, `utils.js`, `ghost.js`, `player.js`, `vacuum.js`, `trailer.js`, `level.js`, `render.js`, `ui.js`, `game.js`. Não mude essa ordem no `index.html`.

Para balancear o jogo, edite apenas `config.js`.

O progresso (dinheiro, upgrades e fases desbloqueadas) é salvo no navegador. Para zerar, limpe os dados do site.
