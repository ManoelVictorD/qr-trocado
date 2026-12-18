# Produto — QR Trocado — treine reconhecer o QR Pix falso do balcão

QR Trocado — jogo em pt-BR de inspeção do balcão que treina reconhecer QR Pix falso colado sobre o QR da loja (alerta Febraban, outubro de 2026). Cenas de balcão com sinais físicos e de tela, decisão contra o relógio da fila, placar, fechamento do caixa e ritual de abertura. QRs desenhados por código, nenhum pagável. 100% local, sem conta.

## Persona
Quem sente a dor que este projeto resolve, no contexto de uso real
descrito no README. Sem persona inventada além do uso documentado.

## Métrica de sucesso
A tarefa principal conclui sem erro e sem vazamento: suíte verde,
console limpo, demonstração abrindo e fluxo principal executável de
ponta a ponta por um usuário novo seguindo o "Como usar".

## Critérios de aceite
- Fluxo principal funciona como documentado, com estados de erro claros.
- Nenhum dado sai do dispositivo/serviço sem necessidade declarada
  (ver PRIVACY.md quando aplicável).
- Acessível por teclado, com foco visível e movimento reduzido.
- Regressão coberta por teste automatizado no CI.
