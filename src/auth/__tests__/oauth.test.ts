import AsyncStorage from '@react-native-async-storage/async-storage';
import { accettaLinkDiAccesso, inviaLinkEmail, VALIDITA_ACCESSO_MS } from '../oauth';
import { supabase } from '../supabase';

jest.mock('expo-web-browser', () => ({
  maybeCompleteAuthSession: jest.fn(),
  openAuthSessionAsync: jest.fn(),
}));

jest.mock('expo-linking', () => ({
  createURL: (percorso: string) => `legul://${percorso}`,
}));

jest.mock('../supabase', () => ({
  supabase: {
    auth: {
      setSession: jest.fn(async () => ({ error: null })),
      signInWithOtp: jest.fn(async () => ({ error: null })),
    },
  },
}));

const setSession = supabase!.auth.setSession as jest.Mock;

// Ogni prova usa token diversi: l'ultimo accettato resta in memoria nel
// modulo, e uno ripetuto verrebbe ignorato per quella ragione.
let progressivo = 0;
function ritorno(prefisso = 'legul://accedi'): string {
  progressivo += 1;
  return `${prefisso}#access_token=a${progressivo}&refresh_token=r${progressivo}`;
}

beforeEach(async () => {
  await AsyncStorage.clear();
  setSession.mockClear();
  jest.restoreAllMocks();
});

describe('accettaLinkDiAccesso', () => {
  it('accetta il ritorno dell’accesso avviato dall’app', async () => {
    await inviaLinkEmail('a@b.it');
    expect(await accettaLinkDiAccesso(ritorno())).toBe('ok');
    expect(setSession).toHaveBeenCalledTimes(1);
  });

  /**
   * Il difetto di partenza: chiunque poteva costruire un link con i token
   * del proprio account e farlo aprire a qualcun altro, che si ritrovava
   * dentro quell'account senza accorgersene.
   */
  it('ignora token che nessuno ha chiesto da qui', async () => {
    expect(await accettaLinkDiAccesso(ritorno())).toBeNull();
    expect(setSession).not.toHaveBeenCalled();
  });

  it('un accesso avviato vale una volta sola', async () => {
    await inviaLinkEmail('a@b.it');
    expect(await accettaLinkDiAccesso(ritorno())).toBe('ok');
    expect(await accettaLinkDiAccesso(ritorno())).toBeNull();
    expect(setSession).toHaveBeenCalledTimes(1);
  });

  it('scade dopo ventiquattro ore', async () => {
    const adesso = Date.now();
    await inviaLinkEmail('a@b.it');
    jest.spyOn(Date, 'now').mockReturnValue(adesso + VALIDITA_ACCESSO_MS + 60_000);
    expect(await accettaLinkDiAccesso(ritorno())).toBeNull();
    expect(setSession).not.toHaveBeenCalled();
  });

  it('accetta solo l’indirizzo di ritorno esatto, non uno che contenga la parola', async () => {
    await inviaLinkEmail('a@b.it');
    expect(await accettaLinkDiAccesso(ritorno('altro://x/accedi'))).toBeNull();
    expect(await accettaLinkDiAccesso(ritorno('legul://accedi-falso'))).toBeNull();
    expect(await accettaLinkDiAccesso(ritorno('https://esempio.it/accedi'))).toBeNull();
    expect(setSession).not.toHaveBeenCalled();
    // L'indirizzo giusto, dopo i tentativi sbagliati, passa ancora.
    expect(await accettaLinkDiAccesso(ritorno())).toBe('ok');
  });

  it('riporta l’errore di un link non più valido', async () => {
    expect(
      await accettaLinkDiAccesso('legul://accedi#error=access_denied&error_description=Scaduto')
    ).toBe('Scaduto');
  });

  it('ignora gli indirizzi che non sono ritorni di accesso', async () => {
    expect(await accettaLinkDiAccesso('legul://traccia/2023-atto-civile')).toBeNull();
  });
});
