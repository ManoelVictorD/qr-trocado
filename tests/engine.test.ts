import { describe, expect, it } from 'vitest';
import {
  FONTE_ALERTA, LOJA, NIVEIS, RITUAL, SINAIS, avaliar, buscarNivel,
  criarRng, formatarReais, gerarCenas, qrMatriz, resumir, type Cena,
} from '../src/lib/engine';

function cenaBase(parcial: Partial<Cena>): Cena {
  return {
    id: 'teste', rodada: 1, cliente: 'Dona Cida', produto: 'pastel',
    valorCentavos: 1800, falso: false, sinais: [],
    recebedorTela: LOJA.recebedorOficial, valorTelaCentavos: 1800,
    qrSeed: 7, distracao: 'Placa antiga, lacre inteiro.', ...parcial,
  };
}

describe('fonte e loja', () => {
  it('cita o alerta da Febraban de outubro de 2026', () => {
    expect(FONTE_ALERTA).toContain('Febraban');
    expect(FONTE_ALERTA).toContain('outubro de 2026');
  });
  it('tem três níveis com dificuldade crescente', () => {
    expect(NIVEIS).toHaveLength(3);
    expect(NIVEIS[0].segundos).toBeGreaterThan(NIVEIS[1].segundos);
    expect(NIVEIS[1].segundos).toBeGreaterThan(NIVEIS[2].segundos);
    expect(NIVEIS[2].cenas).toBeGreaterThan(NIVEIS[0].cenas);
  });
  it('buscarNivel cai no nível 1 para id desconhecido', () => {
    expect(buscarNivel(99).id).toBe(1);
    expect(buscarNivel(3).nome).toContain('Sexta');
  });
  it('ritual tem os três passos na ordem', () => {
    expect(RITUAL.map((p) => p.passo)).toEqual([
      'Conferir o recebedor', 'Testar um pagamento', 'Lacrar a placa',
    ]);
  });
  it('todo sinal tem nome e explicação em linguagem simples', () => {
    for (const sinal of Object.values(SINAIS)) {
      expect(sinal.nome.length).toBeGreaterThan(3);
      expect(sinal.comoVer.length).toBeGreaterThan(30);
    }
  });
});

describe('geração de cenas determinística', () => {
  it('mesma seed gera exatamente as mesmas cenas', () => {
    expect(gerarCenas(2, 1234)).toEqual(gerarCenas(2, 1234));
    expect(gerarCenas(2, 1234)).not.toEqual(gerarCenas(2, 4321));
  });
  it('metade das cenas é QR trocado em todos os níveis', () => {
    for (const nivel of NIVEIS) {
      const cenas = gerarCenas(nivel.id, 42);
      expect(cenas).toHaveLength(nivel.cenas);
      expect(cenas.filter((c) => c.falso)).toHaveLength(Math.floor(nivel.cenas / 2));
    }
  });
  it('cena verdadeira sempre mostra recebedor e valor da loja', () => {
    for (const nivel of NIVEIS) {
      for (let seed = 0; seed < 40; seed++) {
        for (const cena of gerarCenas(nivel.id, seed)) {
          if (!cena.falso) {
            expect(cena.recebedorTela).toBe(LOJA.recebedorOficial);
            expect(cena.valorTelaCentavos).toBe(cena.valorCentavos);
            expect(cena.sinais).toEqual([]);
            expect(cena.distracao).toBeTruthy();
          } else {
            expect(cena.sinais.length).toBeGreaterThan(0);
            expect(cena.distracao).toBeNull();
          }
        }
      }
    }
  });
  it('nível 1: falso tem dois sinais físicos e recebedor errado', () => {
    for (let seed = 0; seed < 30; seed++) {
      for (const cena of gerarCenas(1, seed).filter((c) => c.falso)) {
        expect(cena.sinais).toHaveLength(3);
        expect(cena.sinais).toContain('recebedor-errado');
        expect(cena.recebedorTela).not.toBe(LOJA.recebedorOficial);
      }
    }
  });
  it('nível 3: falso tem um sinal só e recebedor quase igual quando é de tela', () => {
    let viuRecebedor = false;
    let viuValor = false;
    let viuFisico = false;
    for (let seed = 0; seed < 60; seed++) {
      for (const cena of gerarCenas(3, seed).filter((c) => c.falso)) {
        expect(cena.sinais).toHaveLength(1);
        if (cena.sinais[0] === 'recebedor-errado') {
          viuRecebedor = true;
          expect(cena.recebedorTela).toBe('BAR DO ZE ME');
        }
        if (cena.sinais[0] === 'valor-divergente') {
          viuValor = true;
          expect(cena.valorTelaCentavos).toBe(cena.valorCentavos + 100);
        }
        if (cena.sinais[0] === 'lacre-rompido' || cena.sinais[0] === 'sombra-dupla') viuFisico = true;
      }
    }
    expect(viuRecebedor && viuValor && viuFisico).toBe(true);
  });
  it('nível 2 mistura recebedor errado e valor divergente', () => {
    const sinais = new Set<string>();
    for (let seed = 0; seed < 60; seed++) {
      for (const cena of gerarCenas(2, seed).filter((c) => c.falso)) {
        expect(cena.sinais).toHaveLength(2);
        cena.sinais.forEach((s) => sinais.add(s));
        if (cena.sinais.includes('valor-divergente')) {
          expect(cena.valorTelaCentavos).not.toBe(cena.valorCentavos);
        }
      }
    }
    expect(sinais.has('recebedor-errado')).toBe(true);
    expect(sinais.has('valor-divergente')).toBe(true);
  });
  it('rng é determinístico e fica em [0,1)', () => {
    const a = criarRng(9);
    const b = criarRng(9);
    for (let i = 0; i < 100; i++) {
      const v = a();
      expect(v).toBe(b());
      expect(v).toBeGreaterThanOrEqual(0);
      expect(v).toBeLessThan(1);
    }
  });
});

describe('avaliação das decisões', () => {
  const falsa = cenaBase({ falso: true, sinais: ['borda-descolando'], recebedorTela: 'BAR DO ZE ME' });
  const verdadeira = cenaBase({});

  it('bloquear o trocado protege o valor e pontua com bônus', () => {
    const r = avaliar(falsa, 'bloquear', 10);
    expect(r.acerto).toBe(true);
    expect(r.pontos).toBe(120);
    expect(r.caixaCentavos).toBe(1800);
    expect(r.explicacao).toContain('borda descolando');
  });
  it('aprovar o trocado manda o valor para o golpista', () => {
    const r = avaliar(falsa, 'aprovar', 10);
    expect(r.acerto).toBe(false);
    expect(r.pontos).toBe(0);
    expect(r.caixaCentavos).toBe(-1800);
  });
  it('aprovar o verdadeiro mantém a fila e o caixa', () => {
    const r = avaliar(verdadeira, 'aprovar', 5);
    expect(r.acerto).toBe(true);
    expect(r.pontos).toBe(90);
    expect(r.caixaCentavos).toBe(1800);
  });
  it('bloquear o verdadeiro espanta o cliente sem prejuízo direto', () => {
    const r = avaliar(verdadeira, 'bloquear');
    expect(r.acerto).toBe(false);
    expect(r.caixaCentavos).toBe(0);
    expect(r.explicacao).toContain('lacre inteiro');
  });
  it('tempo esgotado com QR trocado paga o golpista', () => {
    const r = avaliar(falsa, 'tempo');
    expect(r.acerto).toBe(false);
    expect(r.caixaCentavos).toBe(-1800);
    expect(r.titulo).toContain('golpista');
  });
  it('tempo esgotado com QR verdadeiro perde a venda', () => {
    const r = avaliar(verdadeira, 'tempo');
    expect(r.acerto).toBe(false);
    expect(r.caixaCentavos).toBe(0);
    expect(r.titulo).toContain('desistiu');
  });
  it('bônus nunca é negativo', () => {
    expect(avaliar(falsa, 'bloquear', -5).pontos).toBe(100);
  });
});

describe('resumo do fechamento', () => {
  it('turno perfeito tira nota S e prejuízo zero', () => {
    const resultados = gerarCenas(1, 7).map((c) => avaliar(c, c.falso ? 'bloquear' : 'aprovar'));
    const resumo = resumir(resultados);
    expect(resumo.nota).toBe('S');
    expect(resumo.acertos).toBe(resumo.total);
    expect(resumo.prejuizoCentavos).toBe(0);
    expect(resumo.caixaCentavos).toBeGreaterThan(0);
  });
  it('aprovar tudo gera prejuízo e nota baixa', () => {
    const resultados = gerarCenas(3, 7).map((c) => avaliar(c, 'aprovar'));
    const resumo = resumir(resultados);
    expect(resumo.prejuizoCentavos).toBeGreaterThan(0);
    expect(['B', 'C']).toContain(resumo.nota);
  });
  it('resumo vazio não quebra', () => {
    const resumo = resumir([]);
    expect(resumo.total).toBe(0);
    expect(resumo.nota).toBe('C');
    expect(resumo.pontos).toBe(0);
  });
  it('faixas de nota A e B', () => {
    const mk = (acertos: number, total: number) =>
      resumir(Array.from({ length: total }, (_, i) => ({
        cenaId: String(i), acao: 'aprovar' as const, acerto: i < acertos,
        pontos: 0, caixaCentavos: 0, titulo: '', explicacao: '',
      })));
    expect(mk(9, 10).nota).toBe('A');
    expect(mk(7, 10).nota).toBe('B');
    expect(mk(9, 10).titulo).toContain('protegido');
    expect(mk(7, 10).titulo).toContain('buraco');
  });
});

describe('utilidades', () => {
  it('formata reais com sinal e centavos', () => {
    expect(formatarReais(1800)).toBe('R$ 18,00');
    expect(formatarReais(-505)).toBe('-R$ 5,05');
    expect(formatarReais(0)).toBe('R$ 0,00');
    expect(formatarReais(99)).toBe('R$ 0,99');
  });
  it('matriz do QR desenhado é determinística e tem marcadores', () => {
    const a = qrMatriz(123);
    expect(a).toEqual(qrMatriz(123));
    expect(a).toHaveLength(21);
    expect(a[0][0]).toBe(true);
    expect(a[0][20]).toBe(true);
    expect(a[20][0]).toBe(true);
    expect(a[3][3]).toBe(true);
    expect(qrMatriz(124)).not.toEqual(a);
  });
});
