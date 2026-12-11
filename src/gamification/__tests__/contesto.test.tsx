import React from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { GamificationProvider, useGamification } from '../GamificationContext';
import * as sync from '../sync';
import type { ProgressiRemoti } from '../sync';

// react-test-renderer arriva con jest-expo ma senza tipi: bastano le due
// funzioni che servono qui.
const { act, create } = require('react-test-renderer') as {
  act: (fn: () => void | Promise<void>) => Promise<void>;
  create: (elemento: React.ReactElement) => { unmount: () => void };
};

let mockUtente: { id: string } | null = null;
jest.mock('../../auth/AuthContext', () => ({
  useAuth: () => ({ utente: mockUtente }),
}));

jest.mock('../sync', () => ({
  ...jest.requireActual('../sync'),
  scaricaProgressi: jest.fn(),
  caricaProgressi: jest.fn(),
  sincronizzaProgressi: jest.fn(),
}));

const scaricaProgressi = sync.scaricaProgressi as jest.MockedFunction<typeof sync.scaricaProgressi>;
const caricaProgressi = sync.caricaProgressi as jest.MockedFunction<typeof sync.caricaProgressi>;
const sincronizzaProgressi = sync.sincronizzaProgressi as jest.MockedFunction<
  typeof sync.sincronizzaProgressi
>;
const getItem = AsyncStorage.getItem as jest.Mock;
const setItem = AsyncStorage.setItem as jest.Mock;

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const STORAGE_KEY = '@legul/gamification/v1';

const REMOTO: ProgressiRemoti = {
  punti: 100,
  risposteCorrette: 5,
  risposteErrate: 1,
  quizCompletati: 1,
  lezioni: { 'Diritto penale|1|0': 2 },
  premium: false,
  tracceLette: [],
  badges: [],
  streak: 0,
  ultimoGiornoAttivita: null,
};

let stato: ReturnType<typeof useGamification>;
let radice: { unmount: () => void } | undefined;
function Sonda() {
  stato = useGamification();
  return null;
}

async function monta() {
  await act(async () => {
    radice = create(
      <GamificationProvider>
        <Sonda />
      </GamificationProvider>
    );
  });
}

/** Lascia scorrere il tempo vero: il salvataggio sul cloud aspetta un secondo. */
async function aspetta(ms: number) {
  await act(() => new Promise<void>((fatto) => setTimeout(fatto, ms)));
}

beforeEach(async () => {
  mockUtente = null;
  await AsyncStorage.clear();
  getItem.mockClear();
  setItem.mockClear();
  scaricaProgressi.mockReset().mockResolvedValue(null);
  caricaProgressi.mockReset().mockResolvedValue(undefined);
  sincronizzaProgressi.mockReset().mockResolvedValue(undefined);
});

afterEach(async () => {
  await act(() => radice?.unmount());
  radice = undefined;
});

describe('GamificationProvider: badge nuovi', () => {
  /**
   * Il difetto di partenza: i badge nuovi si leggevano da dentro
   * l'aggiornamento di `setState`, che React esegue più tardi. L'evento
   * tornava sempre con un elenco vuoto, e la schermata d'esito non
   * mostrava mai un badge appena sbloccato.
   */
  it('riporta i badge sbloccati dalla lezione appena finita', async () => {
    await monta();
    let ids: string[] = [];
    await act(async () => {
      ids = stato.registraLezioneCompletata('Diritto civile|1|0', 10, 10).nuoviBadge.map((b) => b.id);
    });
    expect(ids).toEqual(expect.arrayContaining(['primo-quiz', 'quiz-perfetto']));
    expect(stato.state.badges).toEqual(expect.arrayContaining(['primo-quiz', 'quiz-perfetto']));
  });

  it('riporta il badge alla risposta che lo sblocca, e una volta sola', async () => {
    await monta();
    const perRisposta: string[][] = [];
    await act(async () => {
      for (let i = 0; i < 11; i++) {
        perRisposta.push(stato.registraRisposta(true).nuoviBadge.map((b) => b.id));
      }
    });
    expect(perRisposta[9]).toEqual(['dieci-corrette']);
    expect(perRisposta.flat().filter((id) => id === 'dieci-corrette')).toHaveLength(1);
    expect(stato.state.risposteCorrette).toBe(11);
  });
});

describe('GamificationProvider: avvio', () => {
  /**
   * Se il cloud rispondeva prima della lettura dal dispositivo, la
   * fusione finiva sullo stato iniziale e subito dopo la lettura locale
   * ci passava sopra.
   */
  it('fonde il cloud solo dopo aver letto il dispositivo', async () => {
    mockUtente = { id: 'u1' };
    scaricaProgressi.mockResolvedValue(REMOTO);
    let rilascia: (valore: string) => void = () => {};
    getItem.mockImplementationOnce(
      () => new Promise<string>((fatto) => (rilascia = fatto))
    );
    await monta();
    expect(scaricaProgressi).not.toHaveBeenCalled();

    await act(async () => {
      rilascia(JSON.stringify({ punti: 500, lezioni: { 'Diritto civile|1|0': 3 } }));
    });
    expect(scaricaProgressi).toHaveBeenCalledWith('u1');
    expect(stato.state.punti).toBe(500);
    expect(stato.state.lezioni).toEqual({ 'Diritto civile|1|0': 3, 'Diritto penale|1|0': 2 });
    expect(stato.state.proprietarioId).toBe('u1');
  });

  /**
   * Se la lettura stessa falliva, il primo salvataggio riscriveva lo
   * stato iniziale sopra i progressi rimasti nel deposito.
   */
  it('non scrive sul deposito se non è riuscita a leggerlo', async () => {
    getItem.mockImplementationOnce(() => Promise.reject(new Error('illeggibile')));
    await monta();
    expect(stato.caricato).toBe(true);
    await act(async () => {
      stato.registraRisposta(true);
    });
    expect(setItem.mock.calls.filter(([chiave]) => chiave === STORAGE_KEY)).toHaveLength(0);
  });
});

describe('GamificationProvider: salvataggio sul cloud', () => {
  it('fonde con il cloud invece di sovrascriverlo', async () => {
    mockUtente = { id: 'u1' };
    await monta();
    await act(async () => {
      stato.registraRisposta(true);
    });
    await aspetta(1100);
    expect(sincronizzaProgressi).toHaveBeenCalled();
    expect(caricaProgressi).not.toHaveBeenCalled();
  });

  /**
   * L'azzeramento dal Profilo deve arrivare anche sull'account: fuso con
   * il cloud, che tiene sempre il valore più alto, verrebbe annullato. E
   * Premium resta.
   */
  it('dopo l’azzeramento sovrascrive il cloud e conserva Premium', async () => {
    mockUtente = { id: 'u1' };
    await monta();
    await act(async () => {
      stato.attivaPremium();
      stato.registraRisposta(true);
    });
    await act(async () => {
      stato.azzeraProgressi();
    });
    await aspetta(1100);
    expect(caricaProgressi).toHaveBeenCalledTimes(1);
    expect(caricaProgressi.mock.calls[0][1]).toMatchObject({ punti: 0, premium: true });
    expect(stato.state.premium).toBe(true);
  });

  it('dopo l’eliminazione dell’account revoca Premium', async () => {
    await monta();
    await act(async () => {
      stato.attivaPremium();
    });
    await act(async () => {
      stato.dimenticaAccount();
    });
    expect(stato.state.premium).toBe(false);
  });
});
