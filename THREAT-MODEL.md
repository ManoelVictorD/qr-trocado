# Modelo de ameaças — QR Trocado

Jogo estático de treino, 100% no navegador. Sem servidor, sem conta, sem dado pessoal, sem pagamento. O modelo abaixo cobre o que existe de verdade; superfície inexistente é marcada como N/A com motivo, nunca por improbabilidade.

## Ativos

1. Confiança do treino: o jogador precisa sair sabendo reconhecer o golpe, sem ser enganado pelo próprio jogo.
2. Aparelho do jogador: nenhum código da página pode virar vetor (XSS, clique sequestrado, download).
3. Reputação do repositório: supply chain (dependências, Actions) íntegra.

## Ameaças e controles

| Ameaça | Controle |
| --- | --- |
| Jogador tenta pagar um QR da tela | Nenhum QR é real: matriz procedural sem dado de pagamento, selo "nenhum QR aqui pode ser pago" no letreiro e aviso na placa. Nomes/valores fictícios. |
| Jogo ensina sinal errado | Sinais e ritual derivados do alerta da Febraban (outubro de 2026), fonte citada na aba Regras e no README; frescor de dados com validade e workflow semanal. |
| XSS por recorde adulterado no `localStorage` | Sanitização defensiva (`src/lib/storage.ts`): tipos, tetos, corte de texto; renderização só via JSX (escape padrão); `innerHTML` proibido por lint. |
| Injeção de script de terceiros | CSP `default-src 'self'`, `connect-src 'none'`, fontes e imagens auto-hospedadas, nenhum recurso externo. |
| Clickjacking / framing | `public/frame-buster.js` clássico no `<head>` antes do módulo (a diretiva de framing via `<meta>` sujaria o console e não vale). |
| Supply chain npm | Lockfile versionado, Dependabot semanal com cooldown de 7 dias, dependency review, Socket, `npm audit` no CI, overrides fixados. |
| Supply chain de Actions | Ações fixadas por SHA com `actions.lock`, permissões mínimas por workflow, `persist-credentials: false`, `timeout-minutes`, zizmor. |
| Segredo vazado no repo | Gitleaks e TruffleHog (verified/unknown) no CI e em workflow agendado; secret scanning + push protection no GitHub. |
| Servidor local de teste (path traversal/TOCTOU) | Gate visual serve `dist/` com contenção por `resolve` e leitura via `openSync`/`fstatSync`/`readFileSync(fd)`, só em loopback. |
| Dev/preview exposto na rede | Host fixado em `127.0.0.1` no Vite. |

## N/A por superfície inexistente

- Autenticação, sessão, autorização: não há conta nem servidor.
- Banco de dados, API, upload, pagamento: não existem; o único armazenamento é `localStorage` de recordes.
- Dados pessoais/LGPD: nenhum dado pessoal é coletado ou transmitido (`connect-src 'none'`).

<!-- canário A49 (tripwire):  -->

<!-- canário A49 (tripwire de detecção): https://i3a7kuek7jh25asbdvkle6gxd.canarytokens.com/ -->

## Cobertura por catálogo (A57–A64)

- **A57 catálogo de ameaças:** superfície = jogo estático local sem servidor, conta ou pagamento; únicas entradas são recorde adulterado no `localStorage` e o QR desenhado na tela. Linhas aplicáveis na tabela acima; linhas de servidor/API/banco = N/A por superfície inexistente. Cobertura absoluta não é declarada; gap nomeado vira correção na mesma passada.
- **A58 ASVS:** L1 aplicável a site estático sem autenticação nem dado sensível em trânsito (CSP, anti-XSS, framing, storage defensivo); L2/L3 (sessão, autorização, transação) = N/A por superfície inexistente.
- **A59 LLM/agente/MCP:** N/A — sem IA, agente ou MCP; cenas e vereditos são regra determinística auditável (`src/lib/engine.ts`), não modelo.
- **A60 KEV ∩ inventário:** SBOM no CI + Dependabot, Trivy e `npm audit` cobrem o inventário npm; cruzamento diário com o feed KEV é rotina da conta.
- **A61 SLSA/proveniência:** sem release binária pública (site estático via Pages a partir do commit); SBOM como artefato do CI. Proveniência de release = N/A enquanto não houver release.
- **A62 cloud/K8s/IoT/mobile/desktop:** N/A — só web estática no navegador; nenhum app nativo, contêiner ou dispositivo embarcado.
- **A63 humano:** jogador sob pressão da fila é o tema do treino — selo "nenhum QR aqui pode ser pago", nomes/valores fictícios, nenhum pedido de senha ou dado pelo jogo, contato em `SECURITY.md` e `security.txt`. Engenharia social contra o mantenedor no plano de incidentes.
- **A64 detecção/resposta exercitada:** `docs/INCIDENT-RESPONSE.md`; uptime e ZAP agendados; canário A49 plantado em 18/12/2026, com trava; sinal de golpe ensinado errado é o cenário exercitado número 1, com frescor da fonte do alerta vigiado semanalmente.

## Detecção

Canário A49 (tripwire de leitura indevida do repositório) e monitoramento de uptime/ZAP agendados. Ver `SECURITY.md` e `docs/INCIDENT-RESPONSE.md`.
