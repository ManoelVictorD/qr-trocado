# Resposta a incidentes — QR Trocado

Projeto estático, sem servidor e sem dado pessoal: o incidente realista é conteúdo errado, dependência comprometida ou página fora do ar.

1. **Conteúdo/sinal errado reportado** — corrigir no motor (`src/lib/engine.ts`), cobrir com teste, publicar e registrar no `CHANGELOG.md`. Se a fonte do alerta mudar, atualizar fonte/data e o frescor (`scripts/frescor-dados.json`).
2. **Dependência vulnerável** — Dependabot/dependency review apontam; atualizar com lockfile regenerado, CI verde antes do merge; nunca merge automático.
3. **Segredo vazado** — revogar/rotacionar na origem primeiro, depois limpar o histórico; gitleaks/TruffleHog e push protection são a detecção.
4. **Página fora do ar** — workflow de uptime detecta; verificar Pages/Actions, republicar pelo workflow de deploy.
5. **Canário A49 disparou** — alguém leu os arquivos do repositório fora do esperado; revisar acessos e registrar a ocorrência.

Contato: victorduarterabelo@gmail.com (também em `/.well-known/security.txt`).
