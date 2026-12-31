import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { avaliar, type Cena } from '../src/lib/engine';

// MC/DC da decisao de acerto: QR falso E acao bloquear.
// Pares: (falso,bloquear) acerta; (verdadeiro,bloquear) erra, logo
// a condicao do QR decide sozinha; (falso,aprovar) erra, logo a
// acao decide sozinha. Cobertura da decisao: 2 de 2 condicoes.
const cena = (falso: boolean): Cena => ({
  id: 'cena-mcdc', falso, valorCentavos: 2500, sinais: [],
} as unknown as Cena);
describe('A200 MC/DC e codificacao segura', () => {
  it('cada condicao afeta o acerto de forma independente', () => {
    expect(avaliar(cena(true), 'bloquear').acerto).toBe(true);
    expect(avaliar(cena(false), 'bloquear').acerto).toBe(false);
    expect(avaliar(cena(true), 'aprovar').acerto).toBe(false);
    expect(avaliar(cena(false), 'aprovar').acerto).toBe(true);
  });
  it('padrao de codificacao e analisador presentes', () => {
    expect(readFileSync('docs/CODIFICACAO-SEGURA.md', 'utf8')).toContain('PW.5.1');
    expect(readFileSync('eslint.config.js', 'utf8').length).toBeGreaterThan(0);
    expect(readFileSync('docs/SLO.md', 'utf8')).toContain('Caixa-preta');
  });
});
