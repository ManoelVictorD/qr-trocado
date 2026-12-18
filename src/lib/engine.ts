/**
 * QR Trocado — motor do jogo de inspeção do balcão.
 *
 * Dor real: a Febraban alertou em outubro de 2026 para criminosos
 * colando um QR Pix falso por cima do QR verdadeiro de bares,
 * restaurantes, feiras e estacionamentos (quishing físico). O cliente
 * paga o golpista achando que pagou a loja, e o buraco só aparece no
 * fechamento do caixa — justamente no mês de maior venda.
 *
 * Segurança do treino: todos os QRs da tela são desenhados por código
 * (matriz procedural com seed), sem nenhum dado de pagamento. Nenhum
 * código aqui é um QR Pix real nem pode ser pago. Nomes e valores são
 * fictícios e rotulados como simulação.
 */

export const FONTE_ALERTA =
  'Febraban (Federação Brasileira de Bancos), alerta de outubro de 2026: QR Pix falso colado sobre o código verdadeiro em bares, restaurantes, feiras e estacionamentos.';

export const LOJA = {
  nome: 'Bar do Zé',
  recebedorOficial: 'BAR DO ZE LTDA',
  cidade: 'Belo Horizonte · MG',
} as const;

export type SinalId =
  | 'borda-descolando'
  | 'brilho-adesivo'
  | 'torto'
  | 'sombra-dupla'
  | 'lacre-rompido'
  | 'recebedor-errado'
  | 'valor-divergente';

export interface SinalInfo {
  nome: string;
  comoVer: string;
}

export const SINAIS: Record<SinalId, SinalInfo> = {
  'borda-descolando': {
    nome: 'Borda descolando',
    comoVer: 'A pontinha do adesivo está levantando. QR da loja, colado há meses, não levanta assim: alguém colou outro por cima.',
  },
  'brilho-adesivo': {
    nome: 'Brilho de adesivo novo',
    comoVer: 'A placa da loja é fosca e gasta; esse QR brilha como papel novo. Brilho diferente do resto da placa é sinal de troca.',
  },
  torto: {
    nome: 'QR torto na placa',
    comoVer: 'O código está girado em relação à placa. Quem cola correndo, no meio do movimento, raramente acerta o alinhamento.',
  },
  'sombra-dupla': {
    nome: 'Sombra de outro QR embaixo',
    comoVer: 'Dá para ver a borda de um segundo código por baixo do primeiro. Dois QRs empilhados = um foi colado sobre o outro.',
  },
  'lacre-rompido': {
    nome: 'Lacre rompido',
    comoVer: 'O lacre transparente que a loja colocou sobre a placa está cortado. Lacre rompido significa que mexeram na placa.',
  },
  'recebedor-errado': {
    nome: 'Recebedor errado na tela',
    comoVer: 'Na tela do banco do cliente, quem recebe não é a loja. Conferir o nome do recebedor é a prova que não falha.',
  },
  'valor-divergente': {
    nome: 'Valor divergente na tela',
    comoVer: 'O valor que apareceu para o cliente não é o valor da compra. QR trocado costuma vir com valor fechado de outra conta.',
  },
};

export interface Nivel {
  id: number;
  nome: string;
  cenas: number;
  segundos: number;
  descricao: string;
}

export const NIVEIS: Nivel[] = [
  {
    id: 1,
    nome: 'Feira da manhã',
    cenas: 8,
    segundos: 20,
    descricao: 'Movimento calmo e sinais bem visíveis: borda levantando, brilho novo, QR torto. Para aprender o olhar.',
  },
  {
    id: 2,
    nome: 'Almoço no bar',
    cenas: 10,
    segundos: 15,
    descricao: 'Fila andando e sinais misturados: às vezes só a tela do cliente entrega a troca.',
  },
  {
    id: 3,
    nome: 'Sexta à noite, fila cheia',
    cenas: 12,
    segundos: 10,
    descricao: 'Pressa de verdade: um sinal só por cena, recebedor quase igual ao da loja. É o teste do fechamento.',
  },
];

export function buscarNivel(id: number): Nivel {
  return NIVEIS.find((n) => n.id === id) ?? NIVEIS[0];
}

export interface Cena {
  id: string;
  rodada: number;
  cliente: string;
  produto: string;
  valorCentavos: number;
  falso: boolean;
  sinais: SinalId[];
  recebedorTela: string;
  valorTelaCentavos: number;
  qrSeed: number;
  distracao: string | null;
}

const CLIENTES = [
  'Dona Cida', 'Seu Raimundo', 'Marina', 'Carlos', 'Júlia', 'Seu Otávio',
  'Beatriz', 'Rafael', 'Dona Lourdes', 'Felipe', 'Ana Paula', 'Seu Jorge',
  'Camila', 'Bruno', 'Dona Marta', 'Thiago',
];

const PRODUTOS: Array<[string, number]> = [
  ['pastel de queijo + caldo de cana', 1800],
  ['prato feito do dia', 3200],
  ['porção de torresmo', 4500],
  ['suco de laranja 500 ml', 1400],
  ['marmita grande', 2800],
  ['cafezinho + pão de queijo', 1200],
  ['espetinho + refrigerante', 2600],
  ['açaí 400 ml', 2400],
  ['sanduíche de pernil', 2200],
  ['água mineral + salgado', 1500],
  ['feijoada de sábado', 4800],
  ['bolo de cenoura (fatia)', 900],
];

const RECEBEDORES_FALSOS = [
  'MERCADO PAGO*JOSE S',
  'BAR DO ZE ME',
  'PAGAMENTOS ONLINE LTDA',
  'JOSE DA SILVA 123456',
  'ZE LANCHES EIRELI',
  'RECEBIMENTO PIX RAPIDO',
];

const DISTRACOES = [
  'Placa antiga e amarelada, mas o lacre está inteiro.',
  'Um risco de chave na placa, longe do código.',
  'Poeira acumulada nas bordas da placa.',
  'A placa está um pouco desbotada do sol.',
];

const SINAIS_FISICOS: SinalId[] = [
  'borda-descolando', 'brilho-adesivo', 'torto', 'sombra-dupla', 'lacre-rompido',
];

/** RNG determinístico (mulberry32): mesma seed, mesmas cenas. */
export function criarRng(seed: number): () => number {
  let estado = seed >>> 0;
  return () => {
    estado = (estado + 0x6d2b79f5) >>> 0;
    let t = estado;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function embaralhar<T>(itens: T[], rng: () => number): T[] {
  const copia = [...itens];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

function escolher<T>(itens: readonly T[], rng: () => number): T {
  return itens[Math.floor(rng() * itens.length)];
}

/**
 * Gera as cenas de um turno. Metade (arredondada para baixo) é QR
 * trocado, em posições embaralhadas pela seed — turno justo e
 * reproduzível: a mesma seed sempre monta o mesmo balcão.
 */
export function gerarCenas(nivelId: number, seed: number): Cena[] {
  const nivel = buscarNivel(nivelId);
  const rng = criarRng(seed);
  const totalFalsas = Math.floor(nivel.cenas / 2);
  const posicoesFalsas = new Set(
    embaralhar(Array.from({ length: nivel.cenas }, (_, i) => i), rng).slice(0, totalFalsas),
  );
  const clientes = embaralhar(CLIENTES, rng);
  const produtos = embaralhar(PRODUTOS, rng);

  return Array.from({ length: nivel.cenas }, (_, i) => {
    const falso = posicoesFalsas.has(i);
    const [produto, valorCentavos] = produtos[i % produtos.length];
    const sinais: SinalId[] = [];
    let recebedorTela: string = LOJA.recebedorOficial;
    let valorTelaCentavos = valorCentavos;

    if (falso) {
      const fisicos = embaralhar(SINAIS_FISICOS, rng);
      if (nivel.id === 1) {
        sinais.push(fisicos[0], fisicos[1], 'recebedor-errado');
        recebedorTela = escolher(RECEBEDORES_FALSOS, rng);
      } else if (nivel.id === 2) {
        sinais.push(fisicos[0]);
        if (rng() < 0.5) {
          sinais.push('recebedor-errado');
          recebedorTela = escolher(RECEBEDORES_FALSOS, rng);
        } else {
          sinais.push('valor-divergente');
          valorTelaCentavos = valorCentavos + escolher([100, 500, 1000, -200], rng);
        }
      } else {
        const sorteio = rng();
        if (sorteio < 0.4) {
          sinais.push('recebedor-errado');
          recebedorTela = 'BAR DO ZE ME';
        } else if (sorteio < 0.7) {
          sinais.push('valor-divergente');
          valorTelaCentavos = valorCentavos + 100;
        } else {
          sinais.push(escolher(['lacre-rompido', 'sombra-dupla'] as const, rng));
        }
      }
    }

    return {
      id: `cena-${nivel.id}-${seed}-${i}`,
      rodada: i + 1,
      cliente: clientes[i % clientes.length],
      produto,
      valorCentavos,
      falso,
      sinais,
      recebedorTela,
      valorTelaCentavos,
      qrSeed: Math.floor(rng() * 1_000_000_000),
      distracao: falso ? null : escolher(DISTRACOES, rng),
    };
  });
}

export type Acao = 'aprovar' | 'bloquear' | 'tempo';

export interface Resultado {
  cenaId: string;
  acao: Acao;
  acerto: boolean;
  pontos: number;
  caixaCentavos: number;
  titulo: string;
  explicacao: string;
}

export function avaliar(cena: Cena, acao: Acao, segundosRestantes = 0): Resultado {
  const bonus = Math.max(0, Math.round(segundosRestantes)) * 2;
  const sinalPrincipal = cena.sinais[0] ? SINAIS[cena.sinais[0]] : null;

  if (acao === 'tempo') {
    return cena.falso
      ? {
          cenaId: cena.id, acao, acerto: false, pontos: 0,
          caixaCentavos: -cena.valorCentavos,
          titulo: 'A fila andou e o cliente pagou o golpista',
          explicacao: `Sem conferência, o pagamento caiu na conta errada. O sinal era: ${sinalPrincipal?.nome.toLowerCase()}. ${sinalPrincipal?.comoVer}`,
        }
      : {
          cenaId: cena.id, acao, acerto: false, pontos: 0, caixaCentavos: 0,
          titulo: 'O cliente desistiu na fila',
          explicacao: 'O QR era o da loja, mas a demora fez a venda ir embora. Conferir rápido também protege o caixa.',
        };
  }

  if (cena.falso && acao === 'bloquear') {
    return {
      cenaId: cena.id, acao, acerto: true, pontos: 100 + bonus,
      caixaCentavos: cena.valorCentavos,
      titulo: 'QR trocado bloqueado a tempo',
      explicacao: `Você viu: ${sinalPrincipal?.nome.toLowerCase()}. ${sinalPrincipal?.comoVer} Troque a placa e avise quem pagou antes.`,
    };
  }
  if (cena.falso && acao === 'aprovar') {
    return {
      cenaId: cena.id, acao, acerto: false, pontos: 0,
      caixaCentavos: -cena.valorCentavos,
      titulo: 'O pagamento caiu na conta do golpista',
      explicacao: `O sinal estava lá: ${sinalPrincipal?.nome.toLowerCase()}. ${sinalPrincipal?.comoVer}`,
    };
  }
  if (!cena.falso && acao === 'aprovar') {
    return {
      cenaId: cena.id, acao, acerto: true, pontos: 80 + bonus,
      caixaCentavos: cena.valorCentavos,
      titulo: 'Pagamento da loja, fila andando',
      explicacao: `Recebedor ${LOJA.recebedorOficial} e valor certo na tela: é assim que o QR verdadeiro se apresenta.`,
    };
  }
  return {
    cenaId: cena.id, acao, acerto: false, pontos: 0, caixaCentavos: 0,
    titulo: 'Bloqueou um pagamento verdadeiro',
    explicacao: `O QR era o da loja (recebedor ${LOJA.recebedorOficial}, valor certo). ${cena.distracao ?? ''} Desgaste da placa não é troca: confira recebedor e valor antes de travar a fila.`,
  };
}

export interface Resumo {
  acertos: number;
  total: number;
  pontos: number;
  caixaCentavos: number;
  prejuizoCentavos: number;
  nota: string;
  titulo: string;
}

export function resumir(resultados: Resultado[]): Resumo {
  const acertos = resultados.filter((r) => r.acerto).length;
  const total = resultados.length;
  const pontos = resultados.reduce((soma, r) => soma + r.pontos, 0);
  const caixaCentavos = resultados.reduce((soma, r) => soma + r.caixaCentavos, 0);
  const prejuizoCentavos = resultados
    .filter((r) => r.caixaCentavos < 0)
    .reduce((soma, r) => soma - r.caixaCentavos, 0);
  const taxa = total === 0 ? 0 : acertos / total;
  const nota = taxa >= 1 ? 'S' : taxa >= 0.85 ? 'A' : taxa >= 0.65 ? 'B' : 'C';
  const titulo =
    nota === 'S'
      ? 'Fechamento perfeito: nenhum centavo para o golpista'
      : nota === 'A'
        ? 'Caixa protegido, com um ou outro susto'
        : nota === 'B'
          ? 'O buraco apareceu no fechamento'
          : 'O golpista fez a festa no seu balcão';
  return { acertos, total, pontos, caixaCentavos, prejuizoCentavos, nota, titulo };
}

/** Ritual de abertura da loja: os três passos que evitam o golpe. */
export const RITUAL = [
  {
    passo: 'Conferir o recebedor',
    detalhe:
      'Antes de abrir, escaneie o QR da placa com o seu celular e confira se o recebedor é exatamente a loja — nome e documento. Nome parecido não é o mesmo nome.',
  },
  {
    passo: 'Testar um pagamento',
    detalhe:
      'Faça um Pix de R$ 0,01 para a própria placa e confirme que caiu na conta da loja. Se caiu em outro lugar, a placa foi trocada.',
  },
  {
    passo: 'Lacrar a placa',
    detalhe:
      'Cubra a placa com lacre transparente assinado sobre a borda. Se alguém colar outro QR por cima, o lacre rompe e você vê na hora.',
  },
] as const;

export function formatarReais(centavos: number): string {
  const sinal = centavos < 0 ? '-' : '';
  const absoluto = Math.abs(Math.round(centavos));
  const reais = Math.floor(absoluto / 100);
  const cent = String(absoluto % 100).padStart(2, '0');
  return `${sinal}R$ ${reais},${cent}`;
}

/**
 * Matriz decorativa estilo QR, gerada pela seed. NÃO é um QR Code de
 * verdade: não codifica dado nenhum, não tem correção de erro e não
 * pode ser pago — é só o desenho do treino.
 */
export function qrMatriz(seed: number, tamanho = 21): boolean[][] {
  const rng = criarRng(seed);
  const matriz = Array.from({ length: tamanho }, () =>
    Array.from({ length: tamanho }, () => rng() < 0.46),
  );
  const marcador = (x0: number, y0: number) => {
    for (let y = 0; y < 7; y++) {
      for (let x = 0; x < 7; x++) {
        const borda = x === 0 || x === 6 || y === 0 || y === 6;
        const centro = x >= 2 && x <= 4 && y >= 2 && y <= 4;
        matriz[y0 + y][x0 + x] = borda || centro;
      }
    }
  };
  marcador(0, 0);
  marcador(tamanho - 7, 0);
  marcador(0, tamanho - 7);
  return matriz;
}
