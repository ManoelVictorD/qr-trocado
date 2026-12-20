# Mobile/PWA — molde ESP-07

Breakpoint movel testado, safe-area, manifest com icones maskable
distintos, service worker com cache versionado quando PWA, alvo de
toque >= 44px e texto legivel sem zoom forcado.

## Manifest rico (ESP-07, baseline A125, 20/12/2026)

Atalhos do app no manifest, apontando para rota ou âncora que existe
na página: Jogar agora (./#jogar); Ritual de abertura (./#ritual); Recordes (./#recordes). Ícone de cada atalho é o ícone já servido do app.

Capturas no manifest: `screenshots/desktop.png` (1440x1033, wide) e
`screenshots/celular.png` (390x844, narrow), copiadas da baseline
visual versionada (`tests/visual/baselines/desktop-1440x900.png` e `tests/visual/baselines/celular-390x844.png`) para o caminho servido
em `public/screenshots/`, com tamanho e tipo conferidos no PNG. Nas capturas de página inteira mais altas que a tela, foi versionado o recorte do topo na altura da tela.

share_target: N/A justificado. O jogo não recebe conteúdo compartilhado de outros apps e nenhum handler lê título, texto ou URL de compartilhamento. Nenhum QR real é lido ou pago no treino.
Criar a entrada sem destino real seria decorativo. Revisitar somente
se surgir uma entrada real por compartilhamento, com handler que leia
os parâmetros e trate o conteúdo recebido com validação.
