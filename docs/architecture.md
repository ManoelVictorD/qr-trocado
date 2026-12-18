# Arquitetura — QR Trocado

Aplicação estática React + TypeScript + Vite, publicada no GitHub Pages. Sem servidor, sem conta, sem rede em tempo de execução (`connect-src 'none'`).

## Módulos

- `src/lib/engine.ts` — motor puro e determinístico: RNG com seed (mulberry32), geração de cenas por nível (metade QR trocado, sinais físicos e de tela), avaliação de decisão (aprovar/bloquear/tempo) com pontos e caixa em centavos, resumo do fechamento com nota, ritual de abertura e matriz decorativa do QR (sem dado de pagamento). Nenhuma dependência de DOM.
- `src/lib/storage.ts` — recordes em `localStorage` com sanitização defensiva (tipos, tetos, corte, limite de 5, teto de tamanho antes do parse).
- `src/App.tsx` — interface: máquina de estados `inicio → jogando ⇄ pausa → retorno → fim`, relógio por cena, teclado (A/B/P), abas (Jogar, Ritual, Recordes, Regras e fontes), placa com sinais desenhados e celular do cliente.
- `src/index.css` — tokens e layout da identidade (ver `docs/DESIGN.md`); sem framework CSS.
- `scripts/` — gates executáveis (console, visual+axe, mutação, performance, frescor). O servidor local do gate visual usa contenção de caminho e leitura sem TOCTOU (`openSync`/`fstatSync`/`readFileSync(fd)`), só em loopback.

## Decisões

- **Seed determinística no primeiro turno de cada nível**: regressão visual estável e comparação justa entre jogadores; turnos seguintes embaralham.
- **Dinheiro em centavos inteiros**: sem erro de ponto flutuante no caixa.
- **QR desenhado, nunca codificado**: impossível pagar por engano; o treino é visual/comportamental, não de leitura de código.
- **Fontes auto-hospedadas** (Fontsource): CSP `font-src 'self'` sem terceiros e sem data URI.
- **Sem PWA/service worker**: o modelo estrutural do programa não o usa; evita cache velho de treino e superfície extra. O jogo é leve e abre direto no navegador.
