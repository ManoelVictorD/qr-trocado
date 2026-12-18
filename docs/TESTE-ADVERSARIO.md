# Teste adversário — QR Trocado

Tentativas de abuso pensadas contra este jogo específico, e o resultado esperado:

| Ataque | Resultado |
| --- | --- |
| Escanear o QR da tela com app de banco | Nada acontece: a matriz é desenho sem dado, não é QR Code válido nem Pix. |
| Adulterar recordes no `localStorage` (valores gigantes, HTML, tipos errados) | Sanitização corta/limita; renderização via JSX escapa; jogo não quebra (testado). |
| Injetar script via nome de turno/recorde | Sem `innerHTML` (lint reprova); texto sempre escapado. |
| Embutir o jogo em iframe de golpe para colher clique | Frame-buster no `<head>` rompe o enquadramento. |
| Servir o build local e pedir `../` ou caminho absoluto ao gate visual | Contenção por `resolve` devolve 404; leitura sem TOCTOU via fd. |
| Decorar a fila para "zerar" sem aprender | Primeiro turno é fixo para comparar; os seguintes embaralham por seed nova. |
| Jogar só pelo teclado / leitor de tela | A/B/P completos; descrição acessível nomeia os sinais físicos da placa. |
| Deixar o relógio zerar sempre | Tempo esgotado conta como não conferir: prejuízo no QR trocado, venda perdida no verdadeiro. |
