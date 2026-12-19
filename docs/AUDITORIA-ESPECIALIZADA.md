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

## Passada cética independente — 18/12/2026 (auditoria especializada 05:30)

Auditor diferente do construtor, sem herdar veredito: demo ao vivo capturada
fresca nos 3 viewports (1440/768/390) e olhada com rubrica, console lido,
axe executado, suíte completa rodada localmente e tentativas de refutação
registradas. Critério canônico AUD-01..09 de `AUDITORES.md` do programa.

| Auditor | Veredito | Evidência desta passada |
|---|---|---|
| AUD-01 design/personalidade | PASSA | Metáfora própria (balcão de bar, letreiro verde, madeira/mostarda, Caveat+Archivo); sem gêmeo com o outro repo da frente (`voo-direito-api`: painel de embarque navy/creme) |
| AUD-02 layout visual | NÃO PASSA → corrigido → PASSA | Defeito real achado e olhado nos 3 viewports: spans inline do cartão de nível colavam meta/nome/descrição ("CLIENTEFeira da manhãMovimento calmo"). Correção: `.nivel > span { display: block }` + margem no nome; re-screenshot desktop/mobile limpo; regressão geométrica nova em `scripts/visual-check.mjs` (linhas do cartão sem sobreposição) — o gate antigo só fotografava o estado jogando e não via a tela inicial |
| AUD-03 UX/navegação | PASSA | Fluxo exercido: escolher turno → cena do balcão → pausa (P); abas próprias (Jogar/Ritual/Recordes/Regras), teclas A/B/P |
| AUD-04 acessibilidade/performance | PASSA | axe 0 violações (desktop+mobile, todos os impactos) e gate visual 0 critical/serious nos 3 viewports; contraste legível nas capturas |
| AUD-05 front-end/console | PASSA | Console 0 erros/0 avisos na home e jogando; sem `innerHTML`/`dangerouslySetInnerHTML`/`eval` em `src/` |
| AUD-06 back-end/API/dados | PASSA | Sem servidor/API/banco (superfície inexistente); dado local (recordes) com sanitização e testes adversários verdes; frescor com validade |
| AUD-07 full-stack | N/A | Um lado só (jogo 100% local, `connect-src 'none'`): não há costura front-back |
| AUD-08 arsenal/referências | PASSA | `docs/ARSENAL-2026-12-18.md`: referência → decisão → evidência conferidos no código (gate visual, mutação, seed determinística, fontes por subconjunto) |
| AUD-09 cético | PASSA após correção | Refutação prosperou no AUD-02 (defeito acima, corrigido e re-verificado); demais PASSA se sustentaram na fonte viva. Suíte 47/47, lint e typecheck limpos, gate visual verde |

## Correção CodeQL js/file-system-race — 2026-12-19 (auditoria recorrente 04:40)

HEAD base auditado (remoto, antes deste commit): `f7fd6b8a4e0d2b226fb58d41e632a70b253f85a9`.
Alerta CodeQL #6 (`js/file-system-race`, CWE-367, aberto nesse HEAD):
`scripts/format-check.mjs` checava `statSync(p).isDirectory()` na linha 8 e
depois lia `readFileSync(p, 'utf8')` pelo caminho na linha 10, janela TOCTOU
entre checar e usar. Correção no código, sem dispensa de alerta e sem
enfraquecer detector, gate ou orçamento: cada entrada é aberta uma única vez
com `openSync(p, 'r')`, o tipo vem de `fstatSync(fd)`, a leitura é
`readFileSync(fd, 'utf8')` no mesmo descritor e o descritor fecha em
`finally { closeSync(fd); }`, inclusive antes de recursar em diretório.
Link simbólico continua seguido pelo descritor aberto, como antes. A mesma
classe foi corrigida na mesma passada em `scripts/lint-real.mjs`, que tinha o
mesmo padrão checar-pelo-caminho e ler-pelo-caminho.

Regressão real em `tests/format-check-race.test.ts` (4 testes): executa os dois scripts de
verdade em árvore temporária, aprova árvore limpa aninhada com link
simbólico, reprova espaço no fim de linha, arquivo sem quebra final e padrão
proibido no lint, e trava o retorno de `statSync`/`existsSync`/leitura por
caminho nos dois scripts. Evidência local desta passada: suíte completa
51/51 testes, `format ok: 61 arquivos`, `lint ok: 11 arquivos`,
typecheck e lint do repositório limpos. O estado do alerta após o push é
conferido na API do GitHub e reportado ao coordenador; nenhuma superfície
visual, de API ou de dados foi alterada nesta correção.

| Auditor | Veredito | Evidência desta passada |
|---|---|---|
| AUD-01 | PASSA | diff restrito a scripts, teste e docs; identidade e layout intocados, veredito anterior mantido sem regressão visual possível |
| AUD-02 | PASSA | nenhuma tela ou texto público alterado; scripts seguem imprimindo o mesmo resultado e código de saída, provado pela regressão executando os scripts |
| AUD-03 | PASSA | fluxo de uso dos gates inalterado (`format-check` e `lint-real` com mesma interface e mensagens), exercido em árvore temporária limpa e suja |
| AUD-04 | PASSA | acessibilidade e performance sem superfície alterada; leitura por descritor não adiciona dependência nem custo por arquivo além da abertura já necessária |
| AUD-05 | PASSA | console e front-end intocados; nenhum `innerHTML` novo; scripts sem saída nova além das mensagens já existentes |
| AUD-06 | PASSA | segurança do caminho corrigido: abertura única, decisão e leitura no descritor, fechamento em `finally`; suíte 51/51 verde |
| AUD-07 | PASSA | ponta a ponta dos gates provada: árvore limpa aprova, espaço final, falta de quebra e padrão proibido reprovam com saída 1 |
| AUD-08 | PASSA | recomendação oficial do CodeQL para CWE-367 aplicada literalmente: descritor em vez de nome de arquivo entre checagem e uso |
| AUD-09 | PASSA | re-verificação cética nesta passada: grep sem `statSync`/`existsSync`/leitura por caminho nos dois scripts, regressão nomeada pelo alerta #6 e suíte completa rodada após a correção |
