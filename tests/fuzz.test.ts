import { describe, expect, it } from 'vitest';
import { avaliar, formatarReais, gerarCenas, qrMatriz, resumir } from '../src/lib/engine';
import { sanitizarRecordes } from '../src/lib/storage';

/** Fuzz determinístico: entradas extremas nunca quebram o motor. */
describe('fuzz do motor', () => {
  it('seeds extremas geram turnos jogáveis', () => {
    for (const seed of [0, -1, 2 ** 31, Number.MAX_SAFE_INTEGER, 1.5]) {
      for (const nivel of [1, 2, 3, 0, -3, 999]) {
        const cenas = gerarCenas(nivel, seed);
        expect(cenas.length).toBeGreaterThan(0);
        for (const cena of cenas) {
          expect(cena.valorCentavos).toBeGreaterThan(0);
          expect(cena.valorTelaCentavos).toBeGreaterThan(0);
          for (const acao of ['aprovar', 'bloquear', 'tempo'] as const) {
            const r = avaliar(cena, acao, seed);
            expect(Number.isFinite(r.pontos)).toBe(true);
            expect(r.explicacao.length).toBeGreaterThan(10);
          }
        }
        expect(resumir(cenas.map((c) => avaliar(c, 'bloquear'))).total).toBe(cenas.length);
      }
    }
  });
  it('formatarReais aguenta extremos', () => {
    for (const v of [0, -1, 1, 999999999, -999999999, 1.4, -1.6]) {
      expect(formatarReais(v)).toMatch(/^-?R\$ \d+,\d{2}$/);
    }
  });
  it('matriz em tamanhos variados', () => {
    expect(qrMatriz(1, 21)).toHaveLength(21);
    expect(qrMatriz(1, 25)[0]).toHaveLength(25);
  });
  it('sanitizar recordes com lixo arbitrário', () => {
    const lixo: unknown[] = [undefined, null, 0, '', {}, [], [[]], [{ pontos: {} }], [{ pontos: Infinity }]];
    for (const item of lixo) {
      expect(Array.isArray(sanitizarRecordes(item))).toBe(true);
    }
    expect(sanitizarRecordes([{ pontos: Infinity }])[0].pontos).toBe(0);
  });
});
