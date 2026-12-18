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
