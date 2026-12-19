# QR Trocado — treine reconhecer o QR Pix falso do balcão

Jogo em português brasileiro de inspeção do balcão: o golpista colou um QR Pix falso por cima do QR da loja, e você é quem confere cada pagamento antes de a fila andar. Aprove o pagamento verdadeiro, bloqueie o trocado, feche o caixa sem prejuízo e aprenda o ritual de abertura que evita o golpe.

**Jogar:** https://manoelvictord.github.io/qr-trocado/

## Captura de tela

![Captura de tela da interface do projeto](tests/visual/baselines/desktop-1440x900.png)

## A dor real

A Febraban (Federação Brasileira de Bancos) alertou em **outubro de 2026** para criminosos colando um QR Pix falso sobre o código verdadeiro de bares, restaurantes, feiras e estacionamentos — o chamado *quishing* físico. O cliente escaneia, paga achando que pagou a loja, e o dinheiro cai na conta do golpista. O buraco só aparece no fechamento do caixa, justamente no mês de maior venda do comércio.

Diferente de treinos de loja online falsa, aqui o treino é o **QR físico do caixa**: a placa no balcão, o adesivo colado por cima e a tela do celular do cliente.

## Como joga

Três turnos com dificuldade crescente:

| Turno | Clientes | Tempo por cliente | Sinais |
| --- | --- | --- | --- |
| Nível 1 — Feira da manhã | 8 | 20s | Dois sinais físicos + recebedor errado na tela |
| Nível 2 — Almoço no bar | 10 | 15s | Um sinal físico + um de tela (recebedor ou valor) |
| Nível 3 — Sexta à noite, fila cheia | 12 | 10s | Um sinal só, sutil; recebedor quase igual ao da loja |

Em cada cena você olha a **placa no balcão** (borda descolando, brilho de adesivo novo, QR torto, sombra de outro código embaixo, lacre rompido) e a **tela do celular do cliente** (recebedor e valor). Decide com os botões ou pelo teclado: **A** aprova, **B** bloqueia, **P** pausa. A cada rodada, o sinal é explicado em linguagem simples. No fechamento, nota, caixa, prejuízo evitado (ou não) e o **ritual de abertura da loja**: conferir o recebedor, testar um pagamento de R$ 0,01 e lacrar a placa.

Metade das cenas de cada turno é QR trocado, em posições embaralhadas por uma *seed* determinística: o primeiro turno de cada nível é sempre igual (dá para comparar), os seguintes embaralham de novo para ninguém decorar a fila.

## Segurança do treino

- **Nenhum QR aqui pode ser pago.** Todos os códigos da tela são desenhos gerados por código (matriz procedural com *seed*), sem dado de pagamento, sem correção de erro de QR Code e sem destino. Loja, clientes, recebedores e valores são fictícios e rotulados como simulação.
- **100% local, sem conta.** Nada é enviado para servidor; recordes ficam no `localStorage` do seu aparelho, com validação defensiva.
- CSP restritiva, nenhum recurso de terceiros, fontes auto-hospedadas, console silencioso verificado em CI.

## Rodando localmente

Requer Node.js 24+.

```bash
npm ci
npm run dev        # desenvolvimento (127.0.0.1)
npm run build      # typecheck + build de produção
npm test           # testes (motor, interface, teclado, fuzz)
npm run test:coverage
npm run lint
npm run mutation   # mutação dirigida nos módulos críticos (break 100%)
npm run visual-check   # regressão visual 3 viewports + axe + console zero
npm run console-check -- http://127.0.0.1:4173/qr-trocado/
```

## Estrutura

- `src/lib/engine.ts` — motor puro do jogo: geração determinística de cenas, sinais, avaliação, resumo do fechamento, ritual e matriz decorativa do QR.
- `src/lib/storage.ts` — recordes locais com sanitização.
- `src/App.tsx` — interface (letreiro, balcão, placa, celular do cliente, placar, fechamento).
- `src/index.css` — tokens da identidade (madeira quente, verde garrafa, mostarda) — ver `docs/DESIGN.md`.
- `scripts/` — gates executáveis: console silencioso, regressão visual + axe, mutação, orçamento de performance e frescor de dados.
- `docs/` — design, matriz de testes, auditoria especializada, especialistas e arquitetura. Modelo de ameaças em `THREAT-MODEL.md`.

## Qualidade e segurança (nascimento completo)

Cobertura com *threshold* medido, mutação dirigida com *break* de 100%, axe sem violações *critical/serious*, regressão visual com *baselines* versionadas em 1440×900, 768×1024 e 390×844, orçamento de performance, `innerHTML` proibido por lint, CI com CodeQL, TruffleHog, Scorecard, *dependency review*, zizmor, gitleaks, Trivy, Semgrep e SBOM — ações fixadas por SHA com `actions.lock`, permissões mínimas e `timeout-minutes` em todos os *workflows*. Detalhes em `docs/MATRIZ-TESTES.md` e `docs/AUDITORIA-NASCIMENTO.md`.

<!-- canário A49 (tripwire):  -->

<!-- canário A49 (tripwire de detecção): https://i3a7kuek7jh25asbdvkle6gxd.canarytokens.com/ -->

## Licença

MIT — ver `LICENSE`.

## Como usar

```bash
npm ci --ignore-scripts
npm run dev
```

Testes: rode a suíte do repositório antes de qualquer mudança (comando no `package.json`/CI). Contribuição: veja `CONTRIBUTING.md`.
