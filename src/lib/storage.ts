/**
 * Recordes locais (localStorage) com validação defensiva: dado
 * corrompido ou adulterado nunca quebra o jogo. Nada sai do aparelho.
 */
export interface Recorde {
  pontos: number;
  acertos: number;
  total: number;
  nivel: number;
  turno: string;
  data: string;
}

const CHAVE = 'qr-trocado:recordes:v1';
const MAXIMO = 5;
const MAX_TEXTO = 65536;

function numeroSeguro(bruto: unknown, maximo: number): number {
  const n = typeof bruto === 'number' ? bruto : Number(bruto);
  if (!Number.isFinite(n) || n < 0) return 0;
  return Math.min(maximo, Math.round(n * 100) / 100);
}

export function sanitizarRecordes(bruto: unknown): Recorde[] {
  if (!Array.isArray(bruto)) return [];
  return bruto
    .filter((r): r is Record<string, unknown> => !!r && typeof r === 'object')
    .map((r) => ({
      pontos: Math.floor(numeroSeguro(r.pontos, 100000)),
      acertos: Math.floor(numeroSeguro(r.acertos, 100)),
      total: Math.floor(numeroSeguro(r.total, 100)),
      nivel: Math.min(3, Math.max(1, Math.floor(numeroSeguro(r.nivel, 3)) || 1)),
      turno: typeof r.turno === 'string' ? r.turno.slice(0, 60) : '',
      data: typeof r.data === 'string' && r.data.length <= 40 ? r.data : '',
    }))
    .sort((a, b) => b.pontos - a.pontos)
    .slice(0, MAXIMO);
}

export function carregarRecordes(storage: Storage | undefined = globalThis.localStorage): Recorde[] {
  try {
    const texto = storage?.getItem(CHAVE);
    if (!texto || texto.length > MAX_TEXTO) return [];
    return sanitizarRecordes(JSON.parse(texto));
  } catch {
    return [];
  }
}

export function salvarRecorde(
  recorde: Recorde,
  storage: Storage | undefined = globalThis.localStorage,
): Recorde[] {
  const lista = sanitizarRecordes([...carregarRecordes(storage), recorde]);
  try {
    storage?.setItem(CHAVE, JSON.stringify(lista));
  } catch {
    // Armazenamento cheio/bloqueado: o jogo continua em memória.
  }
  return lista;
}

export function limparRecordes(storage: Storage | undefined = globalThis.localStorage): void {
  try {
    storage?.removeItem(CHAVE);
  } catch {
    // Sem armazenamento: nada a limpar.
  }
}
