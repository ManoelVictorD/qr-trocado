# SLO e recuperação — QR Trocado — treine reconhecer o QR Pix falso do balcão

- **Objetivo:** demonstração/serviço disponível e íntegro; orçamento
  de erro mensal de 1% das verificações de uptime (quando há uptime).
- **Detecção:** workflow de uptime/console do CI; falha abre alerta e
  só fecha com recuperação verificada, nunca por silêncio.
- **Recuperação:** rollback pela release anterior (docs/ROLLBACK.md);
  dado local do usuário não é tocado pela recuperação.
- **Revisão:** SLO e orçamento revistos a cada rotação de especialistas.

## Caixa-preta e caixa-branca em 31/12/2026

Referência: Google SRE Book, capítulo Monitoring Distributed
Systems. Sintoma caixa-preta deste produto: a página do jogo abrir no GitHub Pages e a cena responder ao toque de aprovar ou bloquear. Sinal
caixa-branca correspondente: o placar, o caixa em centavos e os erros de console registrados pela suíte e pelo console-check. Chamado imediato só quando o
sintoma atinge quem usa ou quando a causa iminente está nomeada e
bem definida; detalhe interno sem sintoma vai para painel e
registro de investigação, sem chamado por cada variação interna.
Falha escondida por repetição automática conta como causa a
investigar no sinal interno, mesmo com a tela ainda respondendo.

## Quando chamar uma pessoa (ESP-20, 2027-01-01)

Chamar gente só quando três coisas aparecem juntas neste balcão: a
cena para de responder ao toque de aprovar ou bloquear para quem
joga agora, existe uma ação concreta a fazer (republicar a página,
reverter a última entrega ou corrigir o motor de cenas) e o dano é
visível, como placar zerado ou caixa em centavos divergindo da cena.
Sem esse trio, variação de console, falha isolada de captura visual
ou registro offline recusado vira anotação no painel de investigação,
porque acordar alguém por ruído ensina a ignorar o chamado de verdade.
