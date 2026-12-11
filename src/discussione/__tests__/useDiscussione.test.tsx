import React from 'react';
import * as api from '../api';
import type { Messaggio } from '../modello';
import { useDiscussione } from '../useDiscussione';

// react-test-renderer arriva con jest-expo ma senza tipi: bastano le due
// funzioni che servono qui.
const { act, create } = require('react-test-renderer') as {
  act: (fn: () => void | Promise<void>) => Promise<void>;
  create: (elemento: React.ReactElement) => { unmount: () => void };
};

jest.mock('../api', () => ({
  discussioneDisponibile: true,
  leggiDiscussione: jest.fn(),
  vota: jest.fn(),
  messaggioErrore: (e: unknown) => (e instanceof Error ? e.message : String(e)),
}));

const leggiDiscussione = api.leggiDiscussione as jest.MockedFunction<typeof api.leggiDiscussione>;
const vota = api.vota as jest.MockedFunction<typeof api.vota>;

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const MESSAGGIO: Messaggio = {
  id: 'a',
  padreId: null,
  genere: 'commento',
  testo: 'testo',
  pseudonimo: 'Andrea M.',
  autoreId: 'u1',
  creatoIl: '2026-08-01T10:00:00.000Z',
  punteggio: 4,
  mioVoto: 0,
  eliminato: false,
  mio: false,
};

let stato: ReturnType<typeof useDiscussione>;
let radice: { unmount: () => void } | undefined;
function Sonda() {
  stato = useDiscussione('traccia:prova');
  return null;
}

/** Monta il filo e aspetta che il caricamento iniziale sia finito. */
async function montaCaricato() {
  await act(async () => {
    radice = create(<Sonda />);
  });
  expect(stato.caricamento).toBe(false);
  expect(stato.messaggi).toHaveLength(1);
}

beforeEach(() => {
  leggiDiscussione.mockReset().mockResolvedValue([MESSAGGIO]);
  vota.mockReset().mockResolvedValue(undefined);
});

afterEach(async () => {
  await act(() => radice?.unmount());
  radice = undefined;
});

describe('useDiscussione: voto', () => {
  /**
   * Il difetto di partenza: il voto si calcolava dentro l'updater di
   * `setMessaggi`, che dopo il primo render React non esegue subito. Il
   * numero sullo schermo cambiava, ma al server non partiva niente.
   */
  it('manda il voto al server, non solo allo schermo', async () => {
    await montaCaricato();
    await act(async () => {
      stato.vota('a', 1);
    });
    expect(vota).toHaveBeenCalledTimes(1);
    expect(vota).toHaveBeenCalledWith('a', 1);
    expect(stato.messaggi[0]).toMatchObject({ mioVoto: 1, punteggio: 5 });
  });

  it('due tocchi di fila sulla stessa freccia: il secondo ritira il voto', async () => {
    await montaCaricato();
    await act(async () => {
      stato.vota('a', 1);
      stato.vota('a', 1);
    });
    expect(vota.mock.calls).toEqual([
      ['a', 1],
      ['a', 0],
    ]);
    expect(stato.messaggi[0]).toMatchObject({ mioVoto: 0, punteggio: 4 });
  });

  it('se il server rifiuta, torna al voto di prima e lo dice', async () => {
    vota.mockRejectedValueOnce(new Error('Serve l’accesso per votare.'));
    await montaCaricato();
    await act(async () => {
      stato.vota('a', -1);
    });
    expect(vota).toHaveBeenCalledWith('a', -1);
    expect(stato.messaggi[0]).toMatchObject({ mioVoto: 0, punteggio: 4 });
    expect(stato.errore).toBe('Serve l’accesso per votare.');
  });

  it('non chiama il server per un messaggio che non c’è', async () => {
    await montaCaricato();
    await act(async () => {
      stato.vota('sparito', 1);
    });
    expect(vota).not.toHaveBeenCalled();
  });
});
