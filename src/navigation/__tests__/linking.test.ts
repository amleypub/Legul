import { Linking } from 'react-native';
import { getStateFromPath } from '@react-navigation/native';
import {
  dimenticaUrlIniziale,
  documentoValido,
  esitoCompleto,
  indietroOppureHome,
  linking,
} from '../linking';

/*
  Un deep link è un indirizzo che chiunque può scrivere a mano. Tre
  indirizzi portavano dritti alla scheda d'errore — un documento legale
  inesistente, un esito senza parametri — e il terzo difetto era che
  «Riprova» rileggeva lo stesso indirizzo e ci tornava.
*/

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const stato = (path: string) => getStateFromPath(path, linking.config as any);

describe('schermata aperta da un link', () => {
  it('ha sempre la Home sotto di sé', () => {
    /*
      Senza, la traccia aperta da un link era l'unica schermata dello
      stack: la freccia indietro non faceva nulla e il tasto indietro di
      Android chiudeva l'app.
    */
    const s = stato('traccia/2023-atto-civile');
    expect(s?.routes.map((r) => r.name)).toEqual(['Tabs', 'TracciaDetail']);
  });

  it('apre la Home senza nulla sopra quando il link punta lì', () => {
    expect(stato('quiz')?.routes.map((r) => r.name)).toEqual(['Tabs']);
  });
});

describe('documento legale', () => {
  it('accetta solo i due documenti che esistono', () => {
    expect(documentoValido('privacy')).toBe('privacy');
    expect(documentoValido('termini')).toBe('termini');
    for (const v of ['xyz', '', 'Termini', '../privacy', undefined]) {
      expect(documentoValido(v)).toBe('privacy');
    }
  });

  it('corregge il nome già quando legge l’indirizzo', () => {
    const s = stato('legale/xyz');
    const legale = s?.routes.find((r) => r.name === 'DocumentoLegale');
    expect(legale?.params).toEqual({ documento: 'privacy' });
  });
});

describe('esito arrivato da un link', () => {
  it('regge un indirizzo senza parametri', () => {
    const e = esitoCompleto({ materia: 'Diritto civile', lezioneId: 'x' });
    expect(e.nuoviBadge).toEqual([]);
    expect(e).toMatchObject({ corrette: 0, totale: 0, stelle: 0, punti: 0, messaggio: '' });
    expect(e.fallito).toBe(false);
    expect(esitoCompleto(undefined).materia).toBe('Ripasso');
  });

  it('lascia intatto un esito completo', () => {
    const completo = {
      materia: 'Diritto penale' as const,
      lezioneId: 'Diritto penale|1|0',
      fallito: true,
      corrette: 3,
      totale: 5,
      stelle: 0,
      punti: 40,
      messaggio: 'Riprova',
      nuoviBadge: ['primo-quiz'],
    };
    expect(esitoCompleto(completo)).toEqual(completo);
  });

  it('non mostra mai più risposte giuste che date, né più di tre stelle', () => {
    const e = esitoCompleto({ corrette: 7, totale: 3, stelle: 9 });
    expect(e.totale).toBe(7);
    expect(e.stelle).toBe(3);
  });

  it('arriva alla schermata con i soli parametri del percorso', () => {
    const s = stato('esito/Diritto%20civile/abc');
    const esito = s?.routes.find((r) => r.name === 'EsitoLezione');
    // Il percorso non porta badge: è `esitoCompleto` a doverli aggiungere.
    expect(esito?.params).toEqual({ materia: 'Diritto civile', lezioneId: 'abc' });
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    expect(esitoCompleto(esito?.params as any).nuoviBadge).toEqual([]);
  });
});

describe('indirizzo iniziale', () => {
  beforeEach(() => dimenticaUrlIniziale());
  afterEach(() => jest.restoreAllMocks());

  it('vale una volta sola, così «Riprova» non riapre la schermata rotta', async () => {
    jest.spyOn(Linking, 'getInitialURL').mockResolvedValue('legul://legale/xyz');
    expect(await linking.getInitialURL!()).toBe('legul://legale/xyz');
    expect(await linking.getInitialURL!()).toBeNull();
  });

  it('ignora il ritorno dal link di accesso dell’email', async () => {
    jest
      .spyOn(Linking, 'getInitialURL')
      .mockResolvedValue('legul://accedi#access_token=abc&refresh_token=def');
    expect(await linking.getInitialURL!()).toBeNull();
  });
});

describe('indietro', () => {
  it('torna indietro quando dietro c’è qualcosa', () => {
    const nav = { canGoBack: () => true, goBack: jest.fn(), navigate: jest.fn() };
    indietroOppureHome(nav);
    expect(nav.goBack).toHaveBeenCalled();
    expect(nav.navigate).not.toHaveBeenCalled();
  });

  it('porta alla Home quando la schermata è sola nello stack', () => {
    const nav = { canGoBack: () => false, goBack: jest.fn(), navigate: jest.fn() };
    indietroOppureHome(nav);
    expect(nav.goBack).not.toHaveBeenCalled();
    expect(nav.navigate).toHaveBeenCalledWith('Tabs');
  });
});
