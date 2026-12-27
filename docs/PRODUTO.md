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

## ESP-01 Produto: práticas vigentes (passada de 27/12/2026)

Registro de produto sem número inventado: hipótese aparece como hipótese, sem amostra, usuário ou métrica afirmada. Medição é local quando existir, sem telemetria de terceiros. As oito práticas desta passada: feature toggles com ciclo de vida, árvore de oportunidade e solução com North Star, Kano, CD3, pré-mortem, mapeamento de suposições, mapa de impacto e teste de porta falsa.

### Feature toggles com ciclo de vida

Fonte: Hodgson e Fowler, Feature Toggles. Todo toggle admitido tem tipo, dono, prazo ou condição de remoção e teste nos dois estados; experimento só liga com hipótese e métrica de guarda registradas antes.

| Toggle | Tipo | Dono | Remoção | Teste nos dois estados |
|---|---|---|---|---|
| ritual de abertura da loja no fechamento do turno | liberação | mantenedor | remover se o ritual virar tela própria consolidada e testada | fechamento com ritual e sem ritual conferidos no mesmo turno |
| recordes locais validados no aparelho | ops | mantenedor | sem remoção, é a memória do treino revisada a cada formato | recorde gravado só local e recusado se adulterado |

### Árvore de oportunidade e solução (OST)

North Star (definição registrada, sem telemetria afirmada): turnos concluídos em que a pessoa bloqueia o QR trocado e aprova o verdadeiro antes do fechamento, com o ritual de abertura lido no fim. Definição registrada sem telemetria coletada hoje; métrica como hipótese e instrumentação futura local, sem inventar dado.

Oportunidades a partir da dor real:
- adesivo falso sobre a placa passa despercebido na fila cheia
- recebedor quase igual ao da loja engana quem só olha o valor
- buraco só aparece no fechamento, quando o dinheiro já foi
- treino com QR pagável de verdade criaria o risco que ensina a evitar

Soluções comparadas:

| Solução | Decisão | Motivo |
|---|---|---|
| jogo de inspeção do balcão com placa e tela do cliente, três turnos contra o relógio | adotada | treina o olhar no sinal físico e no de tela |
| cartilha do ritual de abertura sem jogo | descartada | não treina a decisão com a fila andando |
| leitor de QR real para conferir pagamento | descartada | QR do treino não pode ser pagável nem parecido com ordem real |

Hipótese e teste de suposição com limiar antes de construir: olhar placa e tela juntos faz a pessoa bloquear o trocado mesmo com um sinal só. Teste: turno 3 de exemplo com recebedor quase igual; limiar hipotético de bloquear o trocado e aprovar o verdadeiro. Sem amostra coletada.

### Kano (hipótese, sem amostra)

Classificação hipotética com 10 itens, 2 por classe nas classes obrigatória, desempenho, atrativa, indiferente e reversa, sem questionário aplicado e sem coeficiente inventado. Regra de decisão: obrigatória incompleta reprova lançamento; indiferente e reversa só permanecem ou são recusadas com a justificativa registrada.

| Funcionalidade | Classe Kano | Justificativa |
|---|---|---|
| nenhum QR da tela pode ser pago | obrigatória | QR pagável no treino é o risco central |
| sinal explicado em linguagem simples a cada rodada | obrigatória | sem explicação, o bloqueio vira chute |
| três turnos com tempo por cliente decrescente | desempenho | quanto mais fila, mais perto da decisão real |
| metade das cenas trocadas, embaralhadas por semente | desempenho | impede decorar a fila e mantém comparação |
| ritual de abertura com teste de um centavo e lacre | atrativa | leva o treino para a abertura da loja de verdade |
| fechamento com nota, caixa e prejuízo evitado | atrativa | mostra o custo do sinal perdido |
| tema visual do balcão | indiferente | não decide o QR; justificativa registrada |
| recorde decorativo por turno | indiferente | ajuda pouco além da nota; mantido só com custo baixo |
| gerar QR Pix válido para praticar | reversa | ordem de pagamento no jogo; recusado |
| conta para guardar o desempenho da loja | reversa | dado da loja sem necessidade; recusada |

### CD3: custo de atraso dividido pela duração

Custo de atraso por semana em ordem de grandeza declarada como estimativa de produto, unidade relativa própria deste repo, sem dado financeiro medido. Duração até resultado utilizável em semanas, também estimada. Fila ordenada da maior para a menor razão; dependência obrigatória e item de data fixa não são substituídos pela razão. Recalcular quando escopo ou prazo mudar.

| Item candidato | Custo de atraso por semana (estimativa) | Duração até utilizável (semanas, estimativa) | CD3 |
|---|---:|---:|---:|
| cena nova de placa trocada inteira, sem adesivo por cima | 16 | 2 | 8 |
| guia de abertura para imprimir e colar perto do caixa | 7,5 | 1 | 7,5 |
| turno de feira com valor trocado e recebedor certo | 8 | 2 | 4 |
| revisão dos sinais perdidos no fechamento, cena a cena | 6 | 2 | 3 |
| modo sem relógio para treinar funcionário novo | 5 | 2 | 2,5 |

### Pré-mortem

Premissa: daqui a um ano o produto fracassou de forma espetacular e pública. Causas plausíveis específicas escritas antes da discussão, cada uma convertida em mitigação, sinal de alerta precoce ou decisão registrada, com dono da mitigação:

- Causa: pessoa decora a posição das cenas trocadas. Resposta: mitigação: embaralhamento por semente depois do primeiro turno comparável; dono: mantenedor.
- Causa: sinal sutil do turno 3 frustra e a pessoa desiste. Resposta: mitigação: dificuldade crescente com explicação a cada rodada; dono: mantenedor.
- Causa: QR desenhado é confundido com código pagável. Resposta: mitigação: matriz procedural sem dado de pagamento, declarada como simulação; dono: mantenedor.
- Causa: ritual de abertura é lido como garantia contra o golpe. Resposta: mitigação: ritual apresentado como conferência, não como selo; dono: mantenedor.
- Causa: alerta da Febraban envelhece e o jogo perde a fonte. Resposta: sinal precoce: fonte datada de outubro de 2026; decisão: cena nova entra com fonte nova; dono: mantenedor.

### Mapeamento de suposições

Cada crença classificada em desejabilidade, viabilidade ou factibilidade e posicionada por importância e evidência observável. O quadrante importante e sem evidência é testado primeiro pelo teste mais barato registrado; opinião sem observação conta como ausência de evidência. Decisão de perseverar, pivotar ou encerrar registrada com o resultado do teste.

| Suposição | Tipo | Importância | Evidência | Teste mais barato do quadrante importante sem evidência | Decisão registrada |
|---|---|---|---|---|---|
| quem confere pagamento aprende o sinal físico no jogo | desejabilidade | alta | baixa | cena nova fora dos turnos apresentada depois do jogo | perseverar se bloquear o trocado; reforçar a explicação se aprovar |
| relógio da fila aproxima a decisão real sem travar | desejabilidade | média | baixa | turno 2 observado sem ajuda | perseverar; ajustar o tempo onde abandonar |
| recebedor quase igual é o sinal mais difícil | desejabilidade | alta | baixa | comparar erro por tipo de sinal no fechamento local | perseverar; criar cena nova onde mais errar |
| motor determinístico mantém turno comparável e embaralhado | viabilidade | média | média | mesma semente gerando a mesma fila em teste | perseverar com semente; corrigir geração que variar |
| ritual de abertura é aplicado na loja de verdade | factibilidade | média | baixa | perguntar o ritual com as próprias palavras após o fechamento | perseverar curto; resumir se não lembrar |
| teclado A, B e P cobre a decisão sem mouse | viabilidade | baixa | média | turno inteiro só pelo teclado | perseverar com foco visível |

### Mapa de impacto

Objetivo mensurável no centro, atores que podem ajudar ou bloquear, impacto como mudança de comportamento observável, entregável ligado a impacto nomeado e suposição testável, sem entrega órfã. Fonte: Gojko Adzic, Impact Mapping. Replanejamento registrado quando o impacto for atingido ou a entrega não mover o comportamento.

Objetivo: turnos concluídos em que a pessoa bloqueia o QR trocado e aprova o verdadeiro antes do fechamento, com o ritual de abertura lido no fim.

| Ator | Impacto (comportamento observável) | Entregável | Suposição testável |
|---|---|---|---|
| dono de bar, feira ou estacionamento | confere recebedor e lacra a placa na abertura | guia de abertura imprimível | o ritual cabe na rotina da manhã |
| funcionário do caixa | bloqueia o trocado com a fila andando | turno sem relógio para treino | o sinal é aprendido antes da pressa |
| cliente que paga | confere o recebedor na tela antes de confirmar | explicação do sinal de tela | o nome quase igual é percebido |
| mantenedor | cria cena nova quando o golpe mudar de forma | fonte datada do alerta | o alerta novo vira cena com caso |

### Teste de porta falsa

Candidata ainda sem demanda provada: entrada para turno de placa trocada inteira. Ponto de entrada real no lugar onde a necessidade aparece, sugerindo disponibilidade sem cobrar por algo inexistente. Fonte: Testing Business Ideas, seção 2.5 Fake Door.

- Hipótese declarada antes da exposição: quem fechou os três turnos quer a variante sem adesivo por cima.
- Limiar de decisão definido antes da exposição: limiar definido antes da exposição: construir só se os pedidos de aviso superarem os cliques sem pedido na janela registrada, com as contagens anotadas antes da decisão.
- Registro do resultado e retirada do artefato: registro: hipótese, limiar, expostos, cliques e pedidos anotados nesta seção ao fim da janela; sem exposição feita até 27/12/2026, nenhum número é afirmado. Clique leva a aviso honesto de que ainda não existe, sem coletar dado da loja. Retirada: a porta sai ao fim da janela, construído ou não o turno.
