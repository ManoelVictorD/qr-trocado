import { describe, expect, it } from 'vitest';
import {
  carregarRecordes, limparRecordes, salvarRecorde, sanitizarRecordes,
} from '../src/lib/storage';

function memoria(inicial: Record<string, string> = {}): Storage {
  const dados = new Map(Object.entries(inicial));
  return {
    getItem: (k: string) => dados.get(k) ?? null,
    setItem: (k: string, v: string) => { dados.set(k, v); },
    removeItem: (k: string) => { dados.delete(k); },
    clear: () => dados.clear(),
    key: () => null,
    length: dados.size,
  } as Storage;
}

const recorde = {
  pontos: 900, acertos: 8, total: 8, nivel: 1,
  turno: 'Feira da manhã', data: '18/12/2026',
};

describe('recordes locais', () => {
  it('salva, carrega ordenado e limita a 5', () => {
    const storage = memoria();
    for (let i = 0; i < 7; i++) {
      salvarRecorde({ ...recorde, pontos: 100 * (i + 1) }, storage);
    }
    const lista = carregarRecordes(storage);
    expect(lista).toHaveLength(5);
    expect(lista[0].pontos).toBe(700);
    expect(lista[4].pontos).toBe(300);
  });
  it('limpa os recordes', () => {
    const storage = memoria();
    salvarRecorde(recorde, storage);
    limparRecordes(storage);
    expect(carregarRecordes(storage)).toEqual([]);
  });
  it('dado corrompido nunca quebra', () => {
    expect(carregarRecordes(memoria({ 'qr-trocado:recordes:v1': '{quebrado' }))).toEqual([]);
    expect(carregarRecordes(memoria({ 'qr-trocado:recordes:v1': '"texto"' }))).toEqual([]);
    expect(carregarRecordes(memoria({ 'qr-trocado:recordes:v1': 'x'.repeat(70000) }))).toEqual([]);
    expect(carregarRecordes(undefined)).toEqual([]);
  });
  it('sanitiza valores adulterados', () => {
    const lista = sanitizarRecordes([
      { pontos: -50, acertos: 'x', total: 9999, nivel: 99, turno: 42, data: 'x'.repeat(100) },
      null, 'lixo', { pontos: 10.6, acertos: 1, total: 8, nivel: 0, turno: 'a'.repeat(80), data: 'hoje' },
    ]);
    expect(lista[0].pontos).toBe(10);
    expect(lista[0].nivel).toBe(1);
    expect(lista[0].turno).toHaveLength(60);
    expect(lista[1].pontos).toBe(0);
    expect(lista[1].nivel).toBe(3);
    expect(lista[1].data).toBe('');
    expect(sanitizarRecordes('não é lista')).toEqual([]);
  });
  it('armazenamento que lança erro não quebra o jogo', () => {
    const quebrado = {
      getItem: () => { throw new Error('bloqueado'); },
      setItem: () => { throw new Error('cheio'); },
      removeItem: () => { throw new Error('bloqueado'); },
    } as unknown as Storage;
    expect(carregarRecordes(quebrado)).toEqual([]);
    expect(salvarRecorde(recorde, quebrado)).toHaveLength(1);
    expect(() => limparRecordes(quebrado)).not.toThrow();
  });
});
