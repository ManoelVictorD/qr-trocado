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

## Detecção

Canário A49 (tripwire de leitura indevida do repositório) e monitoramento de uptime/ZAP agendados. Ver `SECURITY.md` e `docs/INCIDENT-RESPONSE.md`.
