# Especialistas por disciplina — QR Trocado (nascimento, 18/12/2026)

Camada de especialistas (ESP-01–21) aplicada ao nascimento, por cima das auditorias AUD-01–09. Cada linha: disciplina, o que foi aplicado neste projeto e onde está a evidência. N/A só por superfície inexistente.

| ID | Disciplina | Aplicação no QR Trocado | Evidência |
| --- | --- | --- | --- |
| ESP-01 | Engenharia de software | Motor puro determinístico separado da UI; dinheiro em centavos; máquina de estados explícita | `src/lib/engine.ts`, `docs/architecture.md` |
| ESP-02 | Arquitetura | Estático local sem servidor; módulos com fronteira clara (motor/storage/UI/scripts) | `docs/architecture.md` |
| ESP-03 | Front-end | React 19 + TS estrito, sem framework CSS, UI ≤500 linhas | `src/App.tsx` (427 linhas) |
| ESP-04 | Design de produto/UX | Letreiro, balcão, placa e celular como cena única de decisão; retorno imediato com o sinal | `docs/DESIGN.md`, baselines |
| ESP-05 | Design visual/identidade | Tokens próprios madeira/garrafa/mostarda, Caveat + Archivo, nunca paleta Armadaine | `src/index.css`, `docs/DESIGN.md` |
| ESP-06 | Acessibilidade | axe zero, teclado completo, foco visível, AA, reduced-motion, sinais descritos | gate visual, `tests/App.test.tsx` |
| ESP-07 | Conteúdo/linguagem | pt-BR simples, sinal explicado onde o olho bate, fonte+data do alerta | aba Regras e fontes, README |
| ESP-08 | Game design | Dificuldade crescente, metade trocado, bônus pequeno, nota de fechamento, ritual como recompensa útil | `NIVEIS`/`avaliar`/`resumir` testados |
| ESP-09 | Segurança de aplicação | CSP, frame-buster, anti-XSS, storage defensivo | `THREAT-MODEL.md`, lint |
| ESP-10 | Cybersecurity/defesa | Canário A49, secret scanning, push protection, TruffleHog/gitleaks | workflows, settings do repo |
| ESP-11 | Supply chain | Lockfile, cooldown, dependency review, Socket, Scorecard, SHA + actions.lock | CI |
| ESP-12 | Testes/QA | Unidade, fuzz, UI, teclado, temporizador, cobertura com threshold, mutação break 100% | `docs/MATRIZ-TESTES.md` |
| ESP-13 | QA visual | Regressão 3 viewports com baselines olhadas, overflow zero, console zero | `scripts/visual-check.mjs` |
| ESP-14 | Performance | Orçamento de bytes medido +15%, fontes só latinas, sem data URI | `scripts/perf-budget.json` |
| ESP-15 | DevOps/CI-CD | Workflows com permissões mínimas, timeout, persist-credentials false, Pages por workflow | `.github/workflows/` |
| ESP-16 | Observabilidade/operação | Uptime e ZAP agendados, frescor de dados semanal, mutação semanal | workflows agendados |
| ESP-17 | Dados/privacidade (LGPD) | Zero coleta, zero transmissão, recordes locais apagáveis | `connect-src 'none'`, aba Recordes |
| ESP-18 | Domínio Pix/golpes | Sinais físicos e de tela do quishing, ritual de abertura, MED/BO se descobrir a troca | aba Ritual, `SINAIS`/`RITUAL` |
| ESP-19 | Código limpo/higiene | Lint, typecheck, sem resíduo do modelo estrutural, arquivos coesos | grep de resíduo limpo no nascimento |
| ESP-20 | Documentação | README, DESIGN, matriz, threat model, incidente, adversário, changelog | `docs/`, raiz |
| ESP-21 | Backend/banco/embarcados | N/A — superfície inexistente (estático local) | motivo registrado |
