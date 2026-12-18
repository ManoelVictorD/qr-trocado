import { act, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import App from '../src/App';

beforeEach(() => {
  window.localStorage.clear();
});

// O app abre no estado carregando (skeleton) até as fontes ficarem
// prontas; espera o balcão aparecer antes de interagir.
async function renderPronto() {
  render(<App />);
  await screen.findByRole('button', { name: /Nível 1/ });
}

describe('QR Trocado — interface', () => {
  it('estado carregando: skeleton sem layout shift até as fontes prontas', async () => {
    render(<App />);
    const carregando = screen.getByRole('status', { name: 'Carregando o balcão' });
    expect(carregando).toHaveTextContent('Carregando o balcão…');
    expect(carregando.querySelectorAll('.skeleton').length).toBeGreaterThan(0);
    await screen.findByRole('button', { name: /Nível 1/ });
    expect(screen.queryByRole('status', { name: 'Carregando o balcão' })).not.toBeInTheDocument();
  });

  it('carregando tem teto: fonte travada não prende o jogador', async () => {
    const original = Object.getOwnPropertyDescriptor(document, 'fonts');
    Object.defineProperty(document, 'fonts', {
      configurable: true,
      value: { ready: new Promise(() => {}) },
    });
    vi.useFakeTimers();
    try {
      render(<App />);
      expect(screen.getByRole('status', { name: 'Carregando o balcão' })).toBeInTheDocument();
      act(() => { vi.advanceTimersByTime(1500); });
      expect(screen.queryByRole('status', { name: 'Carregando o balcão' })).not.toBeInTheDocument();
      expect(screen.getByRole('button', { name: /Nível 1/ })).toBeInTheDocument();
    } finally {
      vi.useRealTimers();
      if (original) Object.defineProperty(document, 'fonts', original);
      else Reflect.deleteProperty(document, 'fonts');
    }
  });

  it('carregando sem FontFaceSet resolve e desmontar no meio não quebra', async () => {
    const original = Object.getOwnPropertyDescriptor(document, 'fonts');
    Object.defineProperty(document, 'fonts', { configurable: true, value: undefined });
    try {
      const { unmount } = render(<App />);
      unmount(); // cleanup com carregando pendente: vivo=false
      await renderPronto();
      expect(screen.getByRole('button', { name: /Nível 1/ })).toBeInTheDocument();
    } finally {
      if (original) Object.defineProperty(document, 'fonts', original);
      else Reflect.deleteProperty(document, 'fonts');
    }
  });

  it('abre no letreiro com escolha de turno e selo de simulação', async () => {
    await renderPronto();
    expect(screen.getByRole('heading', { name: 'QR Trocado' })).toBeInTheDocument();
    expect(screen.getByText(/nenhum QR aqui pode ser pago/)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Nível 1/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Nível 3/ })).toBeInTheDocument();
  });

  it('joga o nível 1 inteiro até o fechamento e grava recorde', async () => {
    const user = userEvent.setup();
    await renderPronto();
    await user.click(screen.getByRole('button', { name: /Nível 1/ }));
    expect(screen.getByText(/Caixa do turno/)).toBeInTheDocument();
    expect(screen.getByText(/Você está pagando para/)).toBeInTheDocument();
    expect(screen.getByText(/não é um QR Pix real/)).toBeInTheDocument();

    for (let i = 0; i < 8; i++) {
      await user.click(screen.getByRole('button', { name: /Bloquear — QR trocado/ }));
      expect(screen.getByRole('status')).toBeInTheDocument();
      await user.click(
        screen.getByRole('button', { name: i === 7 ? 'Ver o fechamento' : 'Próximo cliente' }),
      );
    }
    const fechamento = screen.getByText(/acertou \d+ de 8 clientes/);
    const pontos = /fez (\d+) pontos/.exec(fechamento.textContent ?? '')?.[1];
    expect(pontos).toBeTruthy();
    expect(screen.getByText(/Antes de abrir amanhã, o ritual/)).toBeInTheDocument();

    await user.click(screen.getByRole('tab', { name: 'Recordes' }));
    expect(screen.getByText('Feira da manhã')).toBeInTheDocument();
    // Recorde gravado com exatamente os pontos do fechamento.
    expect(screen.getByRole('cell', { name: pontos as string })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Apagar recordes' }));
    expect(screen.getByText(/Nenhum turno fechado ainda/)).toBeInTheDocument();
  });

  it('aprovar também avança e mostra retorno', async () => {
    const user = userEvent.setup();
    await renderPronto();
    await user.click(screen.getByRole('button', { name: /Nível 2/ }));
    await user.click(screen.getByRole('button', { name: /Aprovar pagamento/ }));
    expect(screen.getByRole('status')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Próximo cliente' }));
    expect(screen.getByText(/2 de 10/)).toBeInTheDocument();
  });

  it('teclado: A aprova, B bloqueia, P pausa e retoma', async () => {
    const user = userEvent.setup();
    await renderPronto();
    await user.click(screen.getByRole('button', { name: /Nível 1/ }));
    await user.keyboard('p');
    expect(screen.getByText('Turno pausado')).toBeInTheDocument();
    await user.keyboard('p');
    expect(screen.queryByText('Turno pausado')).not.toBeInTheDocument();
    await user.keyboard('a');
    expect(screen.getByRole('status')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Próximo cliente' }));
    await user.keyboard('b');
    expect(screen.getByRole('status')).toBeInTheDocument();
  });

  it('botão de pausa e retomada', async () => {
    const user = userEvent.setup();
    await renderPronto();
    await user.click(screen.getByRole('button', { name: /Nível 3/ }));
    await user.click(screen.getByRole('button', { name: /Pausar o turno/ }));
    expect(screen.getByText('Turno pausado')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Voltar ao balcão' }));
    expect(screen.getByRole('button', { name: /Aprovar pagamento/ })).toBeInTheDocument();
  });

  it('relógio zera e a fila anda sozinha', async () => {
    vi.useFakeTimers();
    try {
      render(<App />);
      await act(async () => {}); // resolve o estado carregando
      fireEvent.click(screen.getByRole('button', { name: /Nível 3/ }));
      for (let i = 0; i < 12; i++) act(() => { vi.advanceTimersByTime(1000); });
      expect(screen.getByRole('status')).toBeInTheDocument();
    } finally {
      vi.useRealTimers();
    }
  });

  it('abas de ritual, regras e recordes vazios', async () => {
    const user = userEvent.setup();
    await renderPronto();
    await user.click(screen.getByRole('tab', { name: 'Ritual de abertura' }));
    expect(screen.getByText('Conferir o recebedor')).toBeInTheDocument();
    expect(screen.getByText(/boletim de ocorrência/)).toBeInTheDocument();
    await user.click(screen.getByRole('tab', { name: 'Regras e fontes' }));
    expect(screen.getByText(/Febraban/)).toBeInTheDocument();
    expect(screen.getByText(/Borda descolando/)).toBeInTheDocument();
    await user.click(screen.getByRole('tab', { name: 'Recordes' }));
    expect(screen.getByText(/Nenhum turno fechado ainda/)).toBeInTheDocument();
    await user.click(screen.getByRole('tab', { name: 'Jogar' }));
    expect(screen.getByText('Escolha o turno')).toBeInTheDocument();
  });

  it('fechamento permite jogar de novo e trocar de turno', async () => {
    const user = userEvent.setup();
    await renderPronto();
    await user.click(screen.getByRole('button', { name: /Nível 1/ }));
    for (let i = 0; i < 8; i++) {
      await user.click(screen.getByRole('button', { name: /Aprovar pagamento/ }));
      await user.click(
        screen.getByRole('button', { name: i === 7 ? 'Ver o fechamento' : 'Próximo cliente' }),
      );
    }
    await user.click(screen.getByRole('button', { name: 'Jogar este turno de novo' }));
    expect(screen.getByText(/1 de 8/)).toBeInTheDocument();
  });
});
