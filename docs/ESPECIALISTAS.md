# Especialistas por disciplina — QR Trocado (A110/F93)

Camada adicional aos 9 auditores AUD-01–09 e à auditoria mecânica:
nenhum substitui o outro. Numeração ESP-01–21 alinhada ao ROSTER de
especialistas em 18/12/2026 (parecer ESP-01–07 da rotação 06:15: o
registro do nascimento divergia — ESP-01 constava como "Engenharia
de software" e ESP-06 como "Acessibilidade", então produto e dados
nunca tinham sido avaliados como produto e dados). Vereditos
verdadeiros do nascimento preservados e remapeados para o
departamento certo; ESP-01 e ESP-06 registram o parecer real da
rotação, sem aprovação inventada. Referência → decisão → evidência
em cada linha; departamento sem superfície é N/A justificado,
nunca pulado.

| ID | Departamento | Veredito | Referência → decisão → evidência |
|---|---|---|---|
| ESP-01 | Produto/requisitos | PASSA (elevação nomeada) | Parecer ESP-01 18/12: dor datada com fonte (Febraban out/2026, quishing físico — QR falso colado por cima do da loja) → jogo que treina o ritual de abertura do balcão, demo imediata sem cadastro; game design a serviço da dor (dificuldade crescente, metade trocado, bônus pequeno, nota de fechamento) e sinais físicos/de tela com ritual + MED/BO se descobrir a troca (aba Ritual, `SINAIS`/`RITUAL`). Elevação registrada, não maquiada: métrica de aprendizagem (acerto antes/depois do treino) não definida |
| ESP-02 | Arquitetura de software | PASSA | Parecer ESP-02 18/12: motor puro `src/lib/engine.ts` sem DOM, storage isolado, UI `App.tsx` — fronteira motor/storage/UI/scripts; estático local sem servidor; decisões registradas (seed, dinheiro em centavos, QR desenhado procedural, máquina de estados explícita) em `docs/architecture.md`. Candidato nomeado: extrair máquina de estados da UI quando crescer |
| ESP-03 | UX/UI/design system | PASSA | Parecer ESP-03 18/12: balcão de bar como cena única de decisão (letreiro, placa e celular), tokens próprios madeira/garrafa/mostarda, Caveat + Archivo, nunca paleta Armadaine; retorno imediato com o sinal explicado onde o olho bate; baselines 390/768/1440 olhadas (`docs/DESIGN.md`, `src/index.css`) |
| ESP-04 | Front-end | PASSA (elevação nomeada) | Parecer ESP-04 18/12: React 19 + TS estrito, sem framework CSS, CSP `connect-src 'none'`, storage validado (`src/lib/storage.ts`), console zero. Elevação registrada: medir bundle no gate (sem dist local na passada) |
| ESP-05 | Back-end/API | N/A | Parecer ESP-05 18/12: front estático/local, sem servidor (serve só de desenvolvimento) — superfície inexistente |
| ESP-06 | Dados/BI | N/A | Parecer ESP-06 18/12: jogo sem dataset/dashboard/KPI — superfície inexistente. O que há está certo: QR procedural rotulado "nenhum QR pode ser pago", fictício declarado no README; fonte Febraban out/2026 com frescor executável (`scripts/frescor-dados.json`) |
| ESP-07 | Mobile | NÃO PASSA (PWA) | Parecer ESP-07 18/12: núcleo mobile passa (viewport, breakpoints 860/640px, alvo 44×44, 71 KB), mas sem manifest/service worker não instala nem abre offline — PWA não reivindicada e não entregue. Correção é decisão do Manoel (PWA para toda UI web ou só app de uso recorrente); registrada aqui sem virar PASSA disfarçado |
| ESP-08 | Desktop | N/A | Sem app desktop empacotado: superfície inexistente |
| ESP-09 | IoT/embarcado | N/A | Sem firmware/hardware: superfície inexistente |
| ESP-10 | Cloud/DevOps/SRE | PASSA | Workflows com permissões mínimas, timeout, persist-credentials false, Pages por workflow, custo zero (`.github/workflows/`) |
| ESP-11 | Segurança ofensiva | PASSA | Abuse cases do domínio atacados: QR falso como vetor treinado sem código pagável, storage hostil validado na leitura, anti-XSS, frame-buster (`THREAT-MODEL.md`, lint) |
| ESP-12 | Segurança defensiva/AppSec | PASSA | CSP restritiva, canário A49, secret scanning, push protection, TruffleHog/gitleaks (workflows, settings do repo) |
| ESP-13 | Privacidade/LGPD/governança IA | PASSA | Zero coleta, zero transmissão (`connect-src 'none'`), recordes locais apagáveis (aba Recordes); sem IA própria |
| ESP-14 | QA/testes todas camadas | PASSA | Unidade, fuzz, UI, teclado, temporizador, cobertura com threshold, mutação break 100%, regressão visual 3 viewports com baselines olhadas, overflow zero, console zero (`docs/MATRIZ-TESTES.md`, `scripts/visual-check.mjs`) |
| ESP-15 | Performance | PASSA | Orçamento de bytes medido +15%, fontes só latinas, sem data URI (`scripts/perf-budget.json`) |
| ESP-16 | Acessibilidade | PASSA | axe zero, teclado completo, foco visível, AA, reduced-motion, sinais descritos (gate visual, `tests/App.test.tsx`) |
| ESP-17 | Código limpo/higiene | PASSA | Lint e typecheck reais, arquivos coesos, sem resíduo do modelo estrutural (grep de resíduo limpo no nascimento) |
| ESP-18 | Documentação/DX | PASSA | README, DESIGN, matriz de testes, threat model, incidente, adversário, changelog (`docs/`, raiz); conteúdo pt-BR simples com fonte+data do alerta (aba Regras e fontes) |
| ESP-19 | Release/supply chain | PASSA | Lockfile, cooldown, dependency review, Socket, Scorecard, Actions por SHA + actions.lock (CI) |
| ESP-20 | Observabilidade/incidente | PASSA | Uptime e ZAP agendados, frescor de dados semanal, mutação semanal (workflows agendados) |
| ESP-21 | Dados/ML/IA | N/A | Sem modelo/ML/IA própria: superfície inexistente |

## Correção CodeQL js/file-system-race — 2026-12-19 (auditoria recorrente 04:40)

HEAD base auditado (remoto, antes deste commit): `f7fd6b8a4e0d2b226fb58d41e632a70b253f85a9`.
Alerta CodeQL #6 (`js/file-system-race`, CWE-367) em
`scripts/format-check.mjs`: checagem `statSync(p)` seguida de leitura
`readFileSync(p)` pelo caminho. Correção aplicada também a
`scripts/lint-real.mjs`, mesma classe: abertura única com `openSync(p, 'r')`,
tipo por `fstatSync(fd)`, leitura `readFileSync(fd, 'utf8')` e fechamento em
`finally`. Especialistas envolvidos: ESP-11/ESP-12 (a janela TOCTOU some
porque checagem e leitura passam a ser o mesmo descritor aberto), ESP-14
(regressão real em `tests/format-check-race.test.ts`, 4 testes executando os scripts em árvore
temporária limpa, suja e com link simbólico) e ESP-17 (padrão antigo travado
fora por teste, sem dispensa de alerta e sem enfraquecer gate). Evidência:
suíte completa 51/51 testes, `format ok: 61 arquivos`,
`lint ok: 11 arquivos`, typecheck e lint limpos.

| Auditor | Veredito | Evidência desta passada |
|---|---|---|
| AUD-01 | PASSA | diff restrito a scripts, teste e docs; identidade visual intocada |
| AUD-02 | PASSA | nenhuma tela alterada; saída e código de saída dos gates preservados e provados pela regressão |
| AUD-03 | PASSA | interface dos gates inalterada, exercida em árvore temporária limpa e suja |
| AUD-04 | PASSA | sem superfície de acessibilidade ou performance alterada; nenhuma dependência nova |
| AUD-05 | PASSA | front-end e console intocados; nenhum padrão proibido novo |
| AUD-06 | PASSA | TOCTOU eliminado por descritor único com fechamento em `finally`; suíte 51/51 verde |
| AUD-07 | PASSA | gates ponta a ponta: limpo aprova, sujo reprova com saída 1 nos três defeitos exercidos |
| AUD-08 | PASSA | recomendação oficial CodeQL/CWE-367 aplicada: descritor em vez de caminho entre checagem e uso |
| AUD-09 | PASSA | grep cético sem checagem por caminho nos dois scripts e suíte completa rodada após a correção |

Operacao: procedimento em [RUNBOOK.md](RUNBOOK.md) (ESP-20, 2026-12-23).

## ESP-01 Produto: passada de 27/12/2026

Veredito ESP-01: PASSA nesta passada, amarrado ao HEAD base `cf1d99ca401d` relido no remoto antes da edição e ao commit filho direto desta passada, que contém este registro; o HEAD final publicado e o CI são conferidos no relatório do grupo H da passada de 27/12/2026 às 06:15. Aplicado em `docs/PRODUTO.md`, preservando tudo o que existia, as oito práticas: feature toggles com ciclo de vida, árvore de oportunidade e solução com North Star sem telemetria afirmada, Kano com 10 itens, 2 por classe nas classes obrigatória, desempenho, atrativa, indiferente e reversa, CD3 com 5 candidatos ordenados pela razão com valores estimados próprios do repo, pré-mortem com 5 causas com mitigação e dono, mapeamento de suposições em desejabilidade, viabilidade e factibilidade com teste mais barato, mapa de impacto de Gojko Adzic com ator, impacto, entregável e suposição, e teste de porta falsa com hipótese, limiar prévio, registro do resultado e retirada do artefato. Nenhum número, usuário, métrica ou amostra inventado; hipótese registrada como hipótese. Vereditos existentes das demais disciplinas preservados sem alteração.

## Registro de 31/12/2026, práticas A200 no balcão do QR

Base conferida: 692caa820dc20c51260e719e260f4a9f14aa1de7. Quem joga confere placa, recebedor e valor antes de a fila andar, e é dessa cena que saem os vereditos abaixo.

- Desktop, ESP-08, N/A: procurei Electron e Tauri nos manifestos e janela própria no código; o jogo roda no navegador e no celular, sem janela desktop exibindo dado sensível para capturar.
- IoT, ESP-09, N/A: nenhum aparelho, sensor ou canal de dispositivo existe neste jogo de balcão simulado.
- SRE, ESP-10, PASSA: sintoma de fora é a cena não abrir ou não responder ao toque; por dentro, placar, caixa em centavos e console explicam a causa, conforme docs/SLO.md.
- Ofensiva, ESP-11, N/A: sem cadastro, sem senha e sem recuperação; o placar local não responde sobre pessoa alguma.
- AppSec, ESP-12, PASSA: docs/CODIFICACAO-SEGURA.md fixa as regras TypeScript do motor de cenas e o ESLint do repositório reprova a entrega fora do padrão.
- Privacidade, ESP-13, N/A: nenhum operador trata dado pessoal; os QR desenhados não são pagáveis e nada sai do navegador.
- QA, ESP-14, PASSA: tests/a200-especialistas.test.ts prova no MC/DC que QR falso e botão bloquear decidem o acerto de forma independente em avaliar.

## ESP-15 a ESP-21 (2027-01-01)

| Disciplina | Veredito |
|---|---|
| ESP-15 performance | N/A |
| ESP-16 acessibilidade | PASSA |
| ESP-17 código limpo | PASSA |
| ESP-18 documentação e DX | PASSA |
| ESP-19 release e supply chain | PASSA |
| ESP-20 observabilidade | PASSA |
| ESP-21 dados, ML e IA | N/A |

Performance, ESP-15, N/A: varri HTML, componentes e CSS atrás de imagem de conteúdo e achei só o QR desenhado em SVG, ícones do manifesto e capturas de baseline; sem foto na página, srcset e sizes não têm onde morar.

Acessibilidade, ESP-16, PASSA aplicada: as abas Jogar, Ritual de abertura, Recordes e Regras e fontes agora trocam o título da página junto com a vista, sem placar nem nome de quem joga no título.

Código limpo, ESP-17, PASSA aplicada: o registro do service worker deixou de engolir a falha em silêncio e declara no lugar que offline é opcional; o arquivo ilegível do check-links também ganhou justificativa, e o armazenamento local já explicava a queda para memória.

Documentação, ESP-18, PASSA aplicada: .env.example novo lista CHROME_PATH, CHROMIUM_EXECUTABLE e CI, separa BASE_URL e PROD do Vite e marca GITHUB_TOKEN como secret do Actions; o .gitignore já protegia .env e variantes com exceção do exemplo.

Supply chain, ESP-19, PASSA conferida: dependency review só em pull request, fail-on-severity high e action fixada pelo SHA completo bbc44d14a204704ccc493733616cd1e93a0321ec, relido no workflow.

Observabilidade, ESP-20, PASSA aplicada: docs/SLO.md ganhou o critério de chamado deste balcão, exigindo cena travada, conserto executável e dano visível juntos antes de interromper uma pessoa.

Dados e IA, ESP-21, N/A: o golpista da cena é regra determinística com semente, sem treino, inferência, embedding ou biblioteca de modelo na busca executada; não há esquema de treino ou serviço para validar.
