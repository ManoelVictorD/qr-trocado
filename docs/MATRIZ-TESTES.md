# Matriz de testes — QR Trocado

Cada camada aplicável tem teste executável ou N/A por superfície inexistente (motivo escrito). Menção em documento não conta: o comando precisa existir e passar.

| Camada | Como é testada | Comando/gate |
| --- | --- | --- |
| Unidade (motor) | Geração determinística por seed, proporção de QR trocado, sinais por nível, avaliação das 4 decisões + tempo, resumo/notas, formatação, matriz do QR | `npm test` (`tests/engine.test.ts`) |
| Unidade (storage) | Sanitização, limite de 5, dado corrompido/gigante, storage que lança erro | `npm test` (`tests/storage.test.ts`) |
| Fuzz | Seeds/niveis extremos, valores extremos, lixo arbitrário no storage | `npm test` (`tests/fuzz.test.ts`) |
| Componente/UI | Turno completo até o fechamento, recorde gravado/apagado, abas, pausa | `npm test` (`tests/App.test.tsx`) |
| Teclado/acessibilidade | A aprova, B bloqueia, P pausa/retoma; papéis ARIA; descrição acessível dos sinais físicos | `tests/App.test.tsx` + axe no gate visual |
| Temporizador | Relógio zera e a fila anda (fake timers) | `tests/App.test.tsx` |
| Bootstrap | `main.tsx` monta no `#root` e falha claro sem ele | `tests/main.test.tsx` |
| Cobertura | v8 sobre `src/lib`, `App.tsx`, `main.tsx`, threshold medido (ratchet) | `npm run test:coverage` |
| Mutação | 7 mutantes dirigidos nos módulos críticos, break 100% | `npm run mutation` + workflow semanal |
| Tipos | TypeScript estrito | `npm run typecheck` (dentro do build) |
| Lint | ESLint + react-hooks + proibição de `innerHTML` | `npm run lint` |
| Build | Vite produção, assets sem data URI | `npm run build` |
| Performance | Orçamento de bytes do `dist/` medido + 15% | `npm run perf-budget` |
| Console silencioso | Chromium headless jogando o nível 1 inteiro + 4 abas, zero mensagens | `npm run console-check` |
| Regressão visual | Baselines versionadas 1440×900 / 768×1024 / 390×844, tolerância 1% justificada (antialiasing entre Chromium local e Chrome do CI) | `npm run visual-check` |
| Acessibilidade (axe) | Zero violações critical/serious nos 3 viewports | `npm run axe-check` (dentro do visual-check) |
| Overflow | Zero overflow horizontal nos 3 viewports | gate visual |
| Frescor de dados | Fonte/data/validade do alerta Febraban conferidos no código | `npm run check:frescor` + workflow semanal |
| Segurança estática | CodeQL, Semgrep, gitleaks, TruffleHog, Trivy, zizmor, SBOM | CI |
| Supply chain | Dependency review, Socket, Scorecard, Dependabot com cooldown, actions por SHA + `actions.lock` | CI + agendados |
| DAST/uptime | ZAP baseline e monitoramento do Pages | workflows agendados |
| Canário A49 | URL https do canary token no README + THREAT-MODEL (nunca acessada) | workflow `canary-trava` |

## N/A por superfície inexistente

- Integração com API/banco, E2E de servidor, contrato, carga, migração: não há servidor, API nem banco — app estático local.
- Firmware/HIL, embarcados, mobile nativo: superfície inexistente.
- Pagamento real: proibido por desenho — nenhum QR é pagável; testado por construção (matriz sem dado) e rotulagem.
