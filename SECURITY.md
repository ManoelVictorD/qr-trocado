# Segurança — QR Trocado

## Reportar uma vulnerabilidade

Envie para **victorduarterabelo@gmail.com** (ou use o *private vulnerability reporting* do GitHub neste repositório). Descreva o problema, como reproduzir e o impacto. Não abra issue pública com detalhe explorável antes da correção.

## Escopo

Aplicação estática no navegador: sem servidor, sem conta, sem dado pessoal, sem pagamento. Todos os QRs exibidos são desenhos gerados por código e não podem ser pagos. Recordes ficam só no `localStorage` do aparelho.

## Práticas

- CSP restritiva (`default-src 'self'`, `connect-src 'none'`), frame-buster, nenhum recurso de terceiros.
- `innerHTML` proibido por lint; sanitização defensiva de tudo que vem do `localStorage`.
- CI com CodeQL, TruffleHog, gitleaks, Trivy, Semgrep, Scorecard, Socket, dependency review, zizmor e SBOM; ações fixadas por SHA (`actions.lock`), permissões mínimas, `persist-credentials: false`, `timeout-minutes`.
- Dependabot semanal com cooldown de 7 dias; PRs revisados manualmente, nunca merge automático.
- Console silencioso, axe e regressão visual como gates executáveis.
- Modelo de ameaças em `THREAT-MODEL.md`; resposta a incidentes em `docs/INCIDENT-RESPONSE.md`; contato também em `/.well-known/security.txt`.
