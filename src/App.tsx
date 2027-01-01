import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  FONTE_ALERTA, LOJA, NIVEIS, RITUAL, SINAIS, avaliar, buscarNivel,
  formatarReais, gerarCenas, qrMatriz, resumir,
  type Acao, type Cena, type Resultado,
} from './lib/engine';
import { carregarRecordes, limparRecordes, salvarRecorde, type Recorde } from './lib/storage';

type Aba = 'jogar' | 'ritual' | 'recordes' | 'regras';
type Fase = 'inicio' | 'jogando' | 'retorno' | 'pausa' | 'fim';

const ABAS: Array<{ id: Aba; rotulo: string }> = [
  { id: 'jogar', rotulo: 'Jogar' },
  { id: 'ritual', rotulo: 'Ritual de abertura' },
  { id: 'recordes', rotulo: 'Recordes' },
  { id: 'regras', rotulo: 'Regras e fontes' },
];

// Deep link por hash (ESP-07/A125): o atalho do app instalado abre
// direto na aba certa; hash desconhecido cai em Jogar.
function abaDoHash(): Aba {
  const id = window.location.hash.replace('#', '');
  return ABAS.some((item) => item.id === id) ? (id as Aba) : 'jogar';
}

const DESCRICAO_FISICA: Record<string, string> = {
  'borda-descolando': 'a borda inferior do adesivo está levantando',
  'brilho-adesivo': 'o código brilha como adesivo novo sobre a placa fosca',
  torto: 'o código está girado em relação à placa',
  'sombra-dupla': 'há a sombra de outro código por baixo deste',
  'lacre-rompido': 'o lacre transparente da placa está rompido',
};

function descricaoPlaca(cena: Cena): string {
  const fisicos = cena.sinais
    .map((s) => DESCRICAO_FISICA[s])
    .filter(Boolean);
  const base = `Placa de pagamento da loja ${LOJA.nome}, recebedor impresso ${LOJA.recebedorOficial}.`;
  if (fisicos.length) return `${base} Olhando de perto: ${fisicos.join('; ')}.`;
  return `${base} ${cena.distracao ?? 'Placa sem sinais de troca.'} O lacre está inteiro.`;
}

function QrDesenhado({ cena }: { cena: Cena }) {
  const matriz = useMemo(() => qrMatriz(cena.qrSeed), [cena.qrSeed]);
  const classes = [
    'qr-moldura',
    cena.sinais.includes('torto') ? 'qr-torto' : '',
    cena.sinais.includes('brilho-adesivo') ? 'qr-brilho' : '',
    cena.sinais.includes('sombra-dupla') ? 'qr-sombra' : '',
  ].join(' ');
  return (
    <div className={classes} role="img" aria-label={descricaoPlaca(cena)}>
      <svg viewBox="0 0 21 21" aria-hidden="true" focusable="false">
        <rect width="21" height="21" fill="#ffffff" />
        {matriz.flatMap((linha, y) =>
          linha.map((celula, x) =>
            celula ? <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill="#2a1a0e" /> : null,
          ),
        )}
      </svg>
      {cena.sinais.includes('borda-descolando') && <span className="borda-levantada" aria-hidden="true" />}
    </div>
  );
}

export default function App() {
  const [aba, setAba] = useState<Aba>(() => abaDoHash());
  useEffect(() => {
    const rotulo = ABAS.find((item) => item.id === aba)?.rotulo ?? 'Jogar';
    document.title = `${rotulo} | QR Trocado: reconheça o QR Pix falso`;
  }, [aba]);
  useEffect(() => {
    const aoMudarHash = () => setAba(abaDoHash());
    window.addEventListener('hashchange', aoMudarHash);
    return () => window.removeEventListener('hashchange', aoMudarHash);
  }, []);
  const [fase, setFase] = useState<Fase>('inicio');
  const [nivelId, setNivelId] = useState(1);
  const [cenas, setCenas] = useState<Cena[]>([]);
  const [indice, setIndice] = useState(0);
  const [resultados, setResultados] = useState<Resultado[]>([]);
  const [ultimo, setUltimo] = useState<Resultado | null>(null);
  const [segundos, setSegundos] = useState(0);
  const [recordes, setRecordes] = useState<Recorde[]>(() => carregarRecordes());
  const [turnos, setTurnos] = useState(0);
  // Estado carregando real: o balcão só aparece com as fontes
  // auto-hospedadas prontas (sem troca de fonte deslocando o layout);
  // teto de 1,5s para nunca prender o jogador no skeleton.
  const [carregando, setCarregando] = useState(true);
  const gravado = useRef(false);

  const nivel = buscarNivel(nivelId);
  const cena = cenas[indice];
  const resumo = useMemo(() => resumir(resultados), [resultados]);
  const sequencia = useMemo(() => {
    let total = 0;
    for (let i = resultados.length - 1; i >= 0 && resultados[i].acerto; i--) total++;
    return total;
  }, [resultados]);

  const decidir = useCallback(
    (acao: Acao) => {
      if (fase !== 'jogando' || !cena) return;
      const resultado = avaliar(cena, acao, segundos);
      setUltimo(resultado);
      setResultados((antes) => [...antes, resultado]);
      setFase('retorno');
    },
    [cena, fase, segundos],
  );

  useEffect(() => {
    let vivo = true;
    const fontes = document.fonts?.ready ?? Promise.resolve();
    void fontes.then(() => { if (vivo) setCarregando(false); });
    const teto = window.setTimeout(() => setCarregando(false), 1500);
    return () => { vivo = false; window.clearTimeout(teto); };
  }, []);

  useEffect(() => {
    if (fase !== 'jogando') return;
    const id = window.setTimeout(() => {
      if (segundos <= 1) decidir('tempo');
      else setSegundos(segundos - 1);
    }, 1000);
    return () => window.clearTimeout(id);
  }, [fase, segundos, decidir]);

  useEffect(() => {
    const aoTeclar = (evento: KeyboardEvent) => {
      if (aba !== 'jogar') return;
      const tecla = evento.key.toLowerCase();
      if (fase === 'jogando' && tecla === 'a') decidir('aprovar');
      if (fase === 'jogando' && tecla === 'b') decidir('bloquear');
      if (fase === 'jogando' && tecla === 'p') setFase('pausa');
      if (fase === 'pausa' && tecla === 'p') setFase('jogando');
    };
    window.addEventListener('keydown', aoTeclar);
    return () => window.removeEventListener('keydown', aoTeclar);
  }, [aba, fase, decidir]);

  function comecar(id: number) {
    const escolhido = buscarNivel(id);
    // Primeiro turno de cada nível é determinístico (seed fixa);
    // os seguintes embaralham de novo para não decorar a fila.
    const seed = 4200 + id * 17 + turnos * 7919;
    setNivelId(id);
    setCenas(gerarCenas(id, seed));
    setIndice(0);
    setResultados([]);
    setUltimo(null);
    setSegundos(escolhido.segundos);
    setTurnos((t) => t + 1);
    gravado.current = false;
    setFase('jogando');
  }

  function avancar() {
    if (indice + 1 >= cenas.length) {
      if (!gravado.current) {
        gravado.current = true;
        setRecordes(
          salvarRecorde({
            pontos: resumo.pontos,
            acertos: resumo.acertos,
            total: resumo.total,
            nivel: nivelId,
            turno: nivel.nome,
            data: new Date().toLocaleDateString('pt-BR'),
          }),
        );
      }
      setFase('fim');
      return;
    }
    setIndice(indice + 1);
    setSegundos(nivel.segundos);
    setFase('jogando');
  }

  return (
    <div className="pagina">
      <header className="letreiro">
        <p className="loja">{LOJA.nome} · {LOJA.cidade}</p>
        <h1>QR Trocado</h1>
        <p>
          O golpista colou um QR Pix falso por cima do QR da loja. Você é quem confere o balcão:
          aprove o pagamento verdadeiro e bloqueie o trocado antes de a fila andar.
        </p>
        <span className="selo-simulacao">Simulação de treino, nenhum QR aqui pode ser pago</span>
      </header>

      <main aria-busy={carregando}>
      <nav className="abas" role="tablist" aria-label="Seções do jogo">
        {ABAS.map(({ id, rotulo }) => (
          <button
            key={id}
            role="tab"
            aria-selected={aba === id}
            onClick={() => setAba(id)}
          >
            {rotulo}
          </button>
        ))}
      </nav>

      {carregando && (
        <section className="cartao carregando" role="status" aria-label="Carregando o balcão">
          <p className="carregando-texto">Carregando o balcão…</p>
          <div className="skeleton skeleton-titulo" aria-hidden="true" />
          <div className="skeleton skeleton-linha" aria-hidden="true" />
          <div className="skeleton-niveis" aria-hidden="true">
            <div className="skeleton skeleton-nivel" />
            <div className="skeleton skeleton-nivel" />
            <div className="skeleton skeleton-nivel" />
          </div>
        </section>
      )}

      {!carregando && (
        <>
      {aba === 'jogar' && fase === 'inicio' && (
        <section className="cartao" aria-labelledby="escolha-turno">
          <h2 id="escolha-turno">Escolha o turno</h2>
          <p>
            Em cada cena, olhe a placa no balcão e a tela do celular do cliente. Se o recebedor ou o
            valor não baterem, ou a placa mostrar sinal de troca, bloqueie. Teclas: <strong>A</strong>{' '}
            aprova, <strong>B</strong> bloqueia, <strong>P</strong> pausa.
          </p>
          <div className="niveis">
            {NIVEIS.map((n) => (
              <button key={n.id} className="nivel" onClick={() => comecar(n.id)}>
                <span className="meta">Nível {n.id} · {n.cenas} clientes · {n.segundos}s por cliente</span>
                <span className="nome">{n.nome}</span>
                <span>{n.descricao}</span>
              </button>
            ))}
          </div>
        </section>
      )}

      {aba === 'jogar' && fase !== 'inicio' && fase !== 'fim' && cena && (
        <div className="palco">
          <section className="balcao" aria-label="Cena do balcão">
            <div className="cena-topo">
              <p className="pedido">
                <strong>{cena.cliente}</strong> pediu {cena.produto}, {' '}
                <strong>{formatarReais(cena.valorCentavos)}</strong>
              </p>
              <span className={segundos <= 5 && fase === 'jogando' ? 'relogio urgente' : 'relogio'} aria-label={`${segundos} segundos restantes`}>
                {segundos}s
              </span>
            </div>
            <div className="barra-fila" aria-hidden="true">
              <div style={{ width: `${Math.max(0, (segundos / nivel.segundos) * 100)}%` }} />
            </div>

            <div className="cena-meio">
              <div>
                <div className="placa">
                  <p className="pague">Pague com Pix</p>
                  <p className="recebedor-placa">{LOJA.recebedorOficial}</p>
                  <QrDesenhado cena={cena} />
                  <span
                    className={cena.sinais.includes('lacre-rompido') ? 'lacre lacre-rompido' : 'lacre'}
                    aria-hidden="true"
                  />
                  <p className="aviso-qr">Código desenhado para treino, não é um QR Pix real.</p>
                </div>
                {cena.distracao && <p className="distracao">{cena.distracao}</p>}
              </div>

              <div className="celular" aria-label={`Celular de ${cena.cliente}`}>
                <div className="tela">
                  <p className="banco">Banco do cliente · Pix</p>
                  <p className="quem">Você está pagando para</p>
                  <p className="recebedor-tela">{cena.recebedorTela}</p>
                  <p className="valor-tela">{formatarReais(cena.valorTelaCentavos)}</p>
                  <p className="legenda">Confira nome e valor antes de confirmar.</p>
                </div>
              </div>
            </div>

            {fase === 'pausa' ? (
              <div className="pausa-camada" role="status">
                <h2>Turno pausado</h2>
                <p>A fila espera. Respire, olhe a placa e a tela de novo.</p>
                <button className="botao-secundario" onClick={() => setFase('jogando')}>
                  Voltar ao balcão
                </button>
              </div>
            ) : fase === 'retorno' && ultimo ? (
              <div className={`retorno ${ultimo.acerto ? 'retorno-acerto' : 'retorno-erro'}`} role="status">
                <h3>{ultimo.titulo}</h3>
                <p>{ultimo.explicacao}</p>
                <button className="botao-secundario" onClick={avancar}>
                  {indice + 1 >= cenas.length ? 'Ver o fechamento' : 'Próximo cliente'}
                </button>
              </div>
            ) : (
              <>
                <div className="acoes">
                  <button className="botao botao-aprovar" onClick={() => decidir('aprovar')}>
                    Aprovar pagamento
                    <small>É o QR da loja (tecla A)</small>
                  </button>
                  <button className="botao botao-bloquear" onClick={() => decidir('bloquear')}>
                    Bloquear, QR trocado
                    <small>Não deixa pagar (tecla B)</small>
                  </button>
                </div>
                <p>
                  <button className="botao-fantasma" onClick={() => setFase('pausa')}>
                    Pausar o turno (tecla P)
                  </button>
                </p>
              </>
            )}
          </section>

          <aside className="cartao placar" aria-label="Placar do turno">
            <h2>Caixa do turno</h2>
            <div className="linha"><span className="rotulo">Cliente</span><span>{indice + 1} de {cenas.length}</span></div>
            <div className="linha"><span className="rotulo">Pontos</span><span>{resumo.pontos}</span></div>
            <div className="linha"><span className="rotulo">Acertos</span><span>{resumo.acertos} de {resultados.length}</span></div>
            <div className="linha"><span className="rotulo">Sequência</span><span>{sequencia}</span></div>
            <div className="linha">
              <span className="rotulo">Caixa</span>
              <span className={resumo.caixaCentavos < 0 ? 'negativo' : 'positivo'}>
                {formatarReais(resumo.caixaCentavos)}
              </span>
            </div>
            <div className="linha">
              <span className="rotulo">Para o golpista</span>
              <span className={resumo.prejuizoCentavos > 0 ? 'negativo' : undefined}>
                {formatarReais(resumo.prejuizoCentavos)}
              </span>
            </div>
            <p>Recebedor oficial da loja: <strong>{LOJA.recebedorOficial}</strong>. Nome parecido não é o mesmo nome.</p>
          </aside>
        </div>
      )}

      {aba === 'jogar' && fase === 'fim' && (
        <section className="cartao fechamento" aria-labelledby="fechamento">
          <p className="nota" aria-label={`Nota ${resumo.nota}`}>{resumo.nota}</p>
          <h2 id="fechamento">{resumo.titulo}</h2>
          <p>
            Você acertou {resumo.acertos} de {resumo.total} clientes no turno “{nivel.nome}”, fez{' '}
            {resumo.pontos} pontos e fechou o caixa em{' '}
            <strong className={resumo.caixaCentavos < 0 ? 'negativo' : 'positivo'}>
              {formatarReais(resumo.caixaCentavos)}
            </strong>
            {resumo.prejuizoCentavos > 0
              ? `, ${formatarReais(resumo.prejuizoCentavos)} foram para a conta do golpista.`
              : ', nada foi para a conta do golpista.'}
          </p>
          <h3>Antes de abrir amanhã, o ritual</h3>
          <div className="ritual">
            {RITUAL.map((passo, i) => (
              <article key={passo.passo}>
                <span className="numero" aria-hidden="true">{i + 1}</span>
                <h3>{passo.passo}</h3>
                <p>{passo.detalhe}</p>
              </article>
            ))}
          </div>
          <p>
            <button className="botao-secundario" onClick={() => comecar(nivelId)}>
              Jogar este turno de novo
            </button>{' '}
            <button className="botao-fantasma" onClick={() => setFase('inicio')}>
              Trocar de turno
            </button>
          </p>
        </section>
      )}

      {aba === 'ritual' && (
        <section className="cartao" aria-labelledby="ritual-titulo">
          <h2 id="ritual-titulo">Ritual de abertura da loja</h2>
          <p>
            Três minutos antes de abrir evitam o mês inteiro de prejuízo. Faça nesta ordem, todos os
            dias, e de novo depois de qualquer movimento estranho no balcão.
          </p>
          <div className="ritual">
            {RITUAL.map((passo, i) => (
              <article key={passo.passo}>
                <span className="numero" aria-hidden="true">{i + 1}</span>
                <h3>{passo.passo}</h3>
                <p>{passo.detalhe}</p>
              </article>
            ))}
          </div>
          <h3>Se você descobrir a troca</h3>
          <p>
            Tire a placa do balcão na hora, guarde o adesivo falso como prova, avise os clientes que
            pagaram naquele dia e registre boletim de ocorrência. Quem pagou deve falar com o próprio
            banco o quanto antes para tentar o bloqueio do valor (mecanismo MED do Pix).
          </p>
        </section>
      )}

      {aba === 'recordes' && (
        <section className="cartao" aria-labelledby="recordes-titulo">
          <h2 id="recordes-titulo">Recordes neste aparelho</h2>
          {recordes.length === 0 ? (
            <p className="vazio">Nenhum turno fechado ainda. Jogue um turno até o fechamento para registrar.</p>
          ) : (
            <>
              <table className="recordes">
                <thead>
                  <tr><th>Pontos</th><th>Acertos</th><th>Turno</th><th>Data</th></tr>
                </thead>
                <tbody>
                  {recordes.map((r, i) => (
                    <tr key={`${r.data}-${i}`}>
                      <td>{r.pontos}</td>
                      <td>{r.acertos} de {r.total}</td>
                      <td>{r.turno}</td>
                      <td>{r.data}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p>
                <button
                  className="botao-fantasma"
                  onClick={() => { limparRecordes(); setRecordes([]); }}
                >
                  Apagar recordes
                </button>
              </p>
            </>
          )}
        </section>
      )}

      {aba === 'regras' && (
        <section className="cartao" aria-labelledby="regras-titulo">
          <h2 id="regras-titulo">Regras e fontes</h2>
          <p><strong>Fonte do alerta:</strong> {FONTE_ALERTA}</p>
          <h3>Os sinais que o jogo treina</h3>
          <ul>
            {Object.values(SINAIS).map((sinal) => (
              <li key={sinal.nome}><strong>{sinal.nome}:</strong> {sinal.comoVer}</li>
            ))}
          </ul>
          <h3>Como pontua</h3>
          <p>
            Bloquear QR trocado vale 100 pontos mais bônus de rapidez e protege o valor da compra.
            Aprovar o QR verdadeiro vale 80 mais bônus. Aprovar o trocado manda o valor para o
            golpista; bloquear o verdadeiro espanta o cliente; deixar o relógio zerar tem o mesmo
            efeito de não conferir.
          </p>
          <h3>Segurança do treino</h3>
          <p>
            Todos os códigos da tela são desenhos gerados por código, sem dado de pagamento: nenhum
            é um QR Pix real e nenhum pode ser pago. Loja, clientes e valores são fictícios. O jogo
            roda 100% no seu aparelho, sem conta e sem enviar nada para servidor.
          </p>
        </section>
      )}

        </>
      )}
      </main>
      <footer className="rodape">
        QR Trocado, treino gratuito de inspeção do balcão. Confira o recebedor, teste o pagamento,
        lacre a placa.
      </footer>
    </div>
  );
}
