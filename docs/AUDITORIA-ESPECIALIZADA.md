# Auditoria especializada — QR Trocado (nascimento, 18/12/2026)

Nove auditores dedicados (AUD-01–09) sobre o nascimento. PASSA = verificado com evidência executável; N/A só por superfície inexistente, com motivo.

| Auditor | Escopo | Veredito | Evidência |
| --- | --- | --- | --- |
| AUD-01 Segurança de aplicação | CSP, XSS, framing, storage | PASSA | CSP `default-src 'self'`/`connect-src 'none'`; `innerHTML` proibido por lint; sanitização testada; frame-buster; CodeQL/Semgrep no CI |
| AUD-02 Supply chain | Dependências, Actions, segredos | PASSA | Lockfile, Dependabot cooldown 7d, dependency review, Socket, Scorecard, gitleaks, TruffleHog, ações por SHA + `actions.lock`, zizmor |
| AUD-03 Testes e cobertura | Unidade, fuzz, UI, teclado, mutação | PASSA | 44 testes; cobertura 99,52 linhas / 98,76 statements / 96,15 branches / 98,46 funções com threshold; mutação dirigida break 100% |
| AUD-04 Design e QA visual | Identidade, hierarquia, viewports, estados | PASSA | Tokens próprios (madeira/garrafa/mostarda), baselines 1440×900/768×1024/390×844 olhadas, zero sobreposição/corte/overflow, estados início/jogando/retorno/pausa/fim/vazio |
| AUD-05 Acessibilidade | axe, teclado, foco, contraste, movimento | PASSA | axe 0 violações em todos os impactos nos 3 viewports; A/B/P; foco visível; AA conferido; `prefers-reduced-motion`; sinais físicos descritos para leitor de tela |
| AUD-06 Backend/API/dados/segurança | Servidor, API, banco, dados locais e frescor | PASSA | Sem servidor/API/banco (`connect-src 'none'`); superfície de dados real = recordes no `localStorage` + `scripts/frescor-dados.json`, verificada com testes adversários: `tests/storage.test.ts` (JSON quebrado, 70k chars, tipos errados, tetos, storage que lança) e `tests/fuzz.test.ts` verdes, sanitização em `src/lib/storage.ts`, frescor da fonte com validade de 180 dias checado por `scripts/check-frescor.mjs` no workflow semanal; re-verificado na auditoria recorrente de 18/12/2026 |
| AUD-07 Dados e privacidade (LGPD) | Coleta, transmissão, retenção | PASSA | Nenhum dado pessoal; `connect-src 'none'`; recordes só no aparelho, apagáveis |
| AUD-08 Performance e operação | Orçamento, console, uptime, frescor | PASSA | Budget medido +15%; console silencioso jogando; uptime/ZAP agendados; frescor da fonte com validade |
| AUD-09 Cético | "O que pode estar errado e ninguém viu?" | PASSA com observações abaixo | Verificação independente item a item antes da declaração de publicado |

## AUD-09 — olhar cético

- **O QR pode ser confundido com real?** Mitigado por selo no letreiro, aviso na placa, matriz sem dado e nomes fictícios. Risco residual aceito e registrado: desenho realista é o ponto do treino.
- **O jogo ensina a bloquear demais?** Bloquear o verdadeiro custa a venda e é explicado; metade das cenas é verdadeira e desgaste de placa aparece como distração, não como sinal.
- **Relógio pune quem lê devagar?** Pausa a qualquer momento (P), tempos generosos no nível 1 e bônus de rapidez é pequeno perto do acerto.
- **Baseline visual pode mascarar quebra?** Tolerância de 1% justificada por antialiasing entre navegadores; quebra de layout real passa muito disso; baselines foram olhadas no nascimento.
- **Fonte do alerta envelhece?** Frescor com validade de 180 dias e workflow semanal reprova dado vencido.
