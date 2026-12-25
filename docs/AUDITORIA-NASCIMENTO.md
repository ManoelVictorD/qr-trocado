# Auditoria de nascimento — QR Trocado (18/12/2026)

Gate de nascimento completo (piso dos 694 + design/QA visual + AUD-01–09 + especialistas ESP-01–21), conferido item a item antes de declarar publicado. Segunda verificação independente ao final.

## Produto

- Jogo jogável de verdade no navegador: 3 turnos (8/10/12 clientes), decisão aprovar/bloquear contra o relógio da fila, 7 sinais (borda descolando, brilho de adesivo, torto, sombra dupla, lacre rompido, recebedor errado, valor divergente), explicação em linguagem simples a cada rodada, placar de caixa/prejuízo, fechamento com nota e ritual de abertura (conferir recebedor, testar pagamento, lacrar).
- Dor real com fonte e data no jogo e no README: Febraban, outubro de 2026, QR Pix falso colado sobre o verdadeiro em bares/restaurantes/feiras/estacionamentos.
- QRs desenhados proceduralmente com seed; nenhum código pagável, simulação rotulada no letreiro e na placa.
- Identidade própria: balcão de bar brasileiro — madeira quente, verde garrafa, mostarda, letreiro à mão (Caveat + Archivo), tokens em `src/index.css` + `docs/DESIGN.md`, sem paleta Armadaine e sem repetir identidade de outro projeto. Resíduo do modelo estrutural: grep limpo.

## Piso executável (medido no nascimento)

- Testes: 44 verdes (motor, storage, fuzz, UI, teclado, temporizador, bootstrap).
- Cobertura v8 com threshold: linhas 99,52 / statements 98,76 / branches 96,15 / funções 98,46; piso travado 99/98/96/98.
- Mutação dirigida: 7 mutantes, break 100% (workflow semanal + `npm run mutation`).
- Axe: 0 violações em todos os impactos nos 3 viewports.
- Regressão visual: baselines versionadas 1440×900, 768×1024, 390×844, olhadas no nascimento (desktop, tablet e celular sem sobreposição, corte ou overflow), tolerância 1% justificada. Baselines atualizadas em 25/12/2026 após revisão visual das três capturas, que refletem o texto atual da interface sem travessão, sem sobreposição, corte ou overflow, com a tolerância de 1% inalterada.
- Performance: dist medido 400.867 bytes, orçamento 460.997 (+15%).
- Console silencioso provado jogando o nível 1 inteiro + 4 abas.
- `innerHTML` zero em `src/` e proibido por lint; App.tsx 427 linhas (≤500 ideal); estados início/jogando/retorno/pausa/fim/vazio; `prefers-reduced-motion`.
- Frescor de dados: alerta Febraban com validade de 180 dias e workflow semanal.

## CI e repositório

- Workflows: CI (lint/typecheck/cobertura/build/perf/frescor/console/gate visual/gitleaks/Trivy/Semgrep/CodeQL/SBOM/actions.lock/zizmor/audit/dependency-review), Pages, Scorecard, secret-scan (TruffleHog), socket, uptime, ZAP, mutação, frescor e canary-trava.
- Ações fixadas por SHA + `actions.lock`, permissões mínimas, `persist-credentials: false`, `timeout-minutes` em todos.
- Servidor local dos gates sem TOCTOU (`openSync`/`fstatSync`/`readFileSync(fd)`) e com contenção de caminho; dev/preview só em loopback.
- Licença MIT; README pt-BR; SECURITY, THREAT-MODEL, INCIDENT-RESPONSE, CODEOWNERS, matriz de testes, auditoria especializada e especialistas versionados.

## Ressalvas

Nenhuma ressalva de nascimento além do canário A49, registrado no log do lote: plantado via rota do lote 17/12 ou, se bloqueado, canary-trava vermelha de propósito como única ressalva honesta.
