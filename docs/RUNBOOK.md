# RUNBOOK de operacao: QR Trocado (ESP-20)

Superficie operada: jogo estatico no GitHub Pages (https://manoelvictord.github.io/qr-trocado/), sem servidor, sem conta e sem dado pessoal. Procedimento derivado do
proprio repositorio (README, workflows, docs/SLO.md, docs/ROLLBACK.md,
SUPPORT.md e SECURITY.md) em 2026-12-23. Nada aqui inventa servico,
contato ou numero que o repositorio nao declare.

## Subida

`npm ci --ignore-scripts`, `npm run build` (typecheck mais build de producao) e publicacao pelo `pages.yml`; local com `npm run dev` em 127.0.0.1. Antes de publicar: CI verde no HEAD, design-lint e
orcamento de performance verdes, e conferencia visual da pagina ou
do painel quando a mudanca toca interface.

## Saude

`uptime.yml` confere a pagina; `npm run console-check`, `npm run visual-check` com axe e `npm run perf-budget` rodam no CI. Objetivo e orcamento de erro em docs/SLO.md.

## Sintomas e primeiros sinais

Pagina fora do ar ou com conteudo estranho, workflow de uptime ou de
CI em falha, relato de usuario pela issue ou pelo canal de seguranca,
e alerta de dependencia (Dependabot, CodeQL ou secret scanning).

## Onde olhar: logs, métricas e health

Aba Actions do repositorio (CI, Pages, uptime, ZAP), logs do servico
quando auto-hospedado, e docs/SLO.md para o objetivo medido. O
canario de seguranca do repositorio nunca e acessado nem citado por
URL neste procedimento.

## Diagnóstico passo a passo

1. Confirmar o sintoma na superficie real, sem acessar link suspeito.
2. Identificar o ultimo commit e a ultima release boa.
3. Separar falha de publicacao, de dependencia e de conteudo.
4. Reproduzir localmente antes de corrigir, com teste que falha.

## Mitigação

conteudo ou sinal errado: corrigir no motor `src/lib/engine.ts`, cobrir com teste, publicar e registrar no CHANGELOG; dependencia comprometida: atualizar ou remover e republicar (docs/INCIDENT-RESPONSE.md).

## Rollback

ultima release boa, redeploy do commit dela pelo `pages.yml`, conferir 200 e console silencioso (docs/ROLLBACK.md). Procedimento completo em docs/ROLLBACK.md.

## Alerta por taxa de queima do orçamento de erro

Com o orcamento de erro de docs/SLO.md: queima de 14,4x em janela de
1 h com confirmacao em 5 min pede mitigacao imediata; queima de 6x
em janela de 6 h com confirmacao em 30 min pede correcao no mesmo
dia. Abaixo disso, registrar e acompanhar no ciclo normal.

## Escalação

Mantenedor unico: Manoel Victor Duarte. issue pelos templates (SUPPORT.md); seguranca por victorduarterabelo@gmail.com ou reporte privado do GitHub (SECURITY.md).

## Pós-incidente

Registrar causa, impacto, correcao e teste de regressao no
CHANGELOG e, quando houver licao de processo, em
docs/INCIDENT-RESPONSE.md. Fechar so com CI verde no HEAD publicado
e a superficie conferida ao vivo.
