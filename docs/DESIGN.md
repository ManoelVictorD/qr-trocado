# Design — QR Trocado

## Identidade

Balcão de bar brasileiro, reinterpretado como interface de jogo: madeira quente ao fundo (tábuas verticais desenhadas em CSS), letreiro verde-garrafa com o nome da loja pintado à mão, placa de papel creme no balcão e o celular do cliente ao lado. Nenhuma cor da paleta Armadaine é usada; a identidade é própria e não repete paleta/layout dos outros projetos do programa.

## Tokens (`src/index.css`)

| Token | Valor | Uso |
| --- | --- | --- |
| `--madeira-900/800/600/400` | `#2a180c` `#3b2416` `#5c3a21` `#8a5a33` | fundo, balcão, bordas |
| `--garrafa-900/700/500` | `#0d3320` `#14532d` `#1b6b4a` | letreiro, aprovar, acerto |
| `--mostarda-500/300` | `#e3a008` `#f2c230` | destaques, foco, selo, relógio urgente |
| `--papel` / `--papel-escuro` | `#fff6e3` / `#f3e3c2` | cartões, placa, tela do celular |
| `--tinta` | `#2a1a0e` | texto sobre papel |
| `--pimenta` / `--pimenta-escuro` | `#b3352b` / `#8c2620` | bloquear, erro, prejuízo |

Tipografia auto-hospedada (Fontsource): **Archivo Variable** para interface e números, **Caveat Variable** para o letreiro pintado à mão (nome da loja, "Pague com Pix", nota do fechamento). Raio padrão 14px, sombra quente única.

Contraste (WCAG AA): papel sobre garrafa-700 ≈ 8,6:1; tinta sobre papel ≈ 13,9:1; tinta sobre mostarda-500 ≈ 6,4:1; branco sobre garrafa-500 ≈ 5,9:1; branco sobre pimenta ≈ 5,6:1; papel sobre madeira-800 ≈ 11,8:1.

## Layout e estados

- Letreiro no topo, abas (Jogar, Ritual de abertura, Recordes, Regras e fontes), palco em duas colunas (balcão + placar fixo) que vira uma coluna abaixo de 860px; cena (placa + celular) vira uma coluna abaixo de 640px. Sem overflow horizontal nos três viewports do gate visual.
- Estados completos: início (escolha de turno), jogando (relógio + barra da fila), retorno de acerto/erro com explicação do sinal, pausa, fechamento com nota e ritual, recordes vazios e preenchidos.
- Sinais físicos são desenhados, não só descritos: borda levantada (gradiente no canto), brilho de adesivo (faixa de luz), QR torto (rotação de −4°), sombra dupla (sombra deslocada), lacre rompido (moldura tracejada cortada). A descrição acessível da placa (`aria-label`) nomeia os mesmos sinais para quem usa leitor de tela — a inspeção é justa para todos.
- Foco visível mostarda em botões e links; alvos de toque grandes (botões de decisão); `prefers-reduced-motion` desliga transições.
- Dados extremos: recebedor longo quebra linha (`overflow-wrap`), valores com algarismos tabulares, placar sem salto de layout.

## QA visual

Gate executável `scripts/visual-check.mjs`: regressão visual com baselines versionadas em 1440×900, 768×1024 e 390×844 (estado jogando, nível 1 determinístico), axe sem violações critical/serious, zero overflow horizontal e console silencioso. Baselines só mudam com revisão visual registrada em `docs/AUDITORIA-NASCIMENTO.md`.
