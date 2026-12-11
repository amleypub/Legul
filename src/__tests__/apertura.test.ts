// Qui si verifica la logica, non la grafica: i componenti animati non servono.
jest.mock('../components/Bottone', () => ({}));
jest.mock('../components/Entrata', () => ({}));
jest.mock('../components/Monolite', () => ({}));
jest.mock('../components/Sfondo', () => ({}));
jest.mock('../components/Superficie', () => ({}));
jest.mock('../gamification/GamificationContext', () => ({}));

import { DATA_PRIMO_SCRITTO } from '../data/esame';
import { SCELTE_MATERIA } from '../data/scelte';
import { opzioniData } from '../screens/AperturaScreen';

/*
  Le domande d'apertura dicevano cose non più vere: una materia «su
  sei» quando la rosa è tornata a sette, e una data d'esame «non ancora
  uscita» quando gli scritti erano fissati a pochi giorni di distanza.
*/

describe('data degli scritti nelle domande d’apertura', () => {
  it('propone per prima la data della sessione finché non è passata', () => {
    const opzioni = opzioniData('2026-12-11');
    expect(opzioni[0].data).toBe(DATA_PRIMO_SCRITTO);
    expect(opzioni[0].etichetta).toBe('15 dicembre 2026');
    expect(opzioni[0].nota).toMatch(/^Sessione 2026/);
    expect(opzioni[0].nota).toMatch(/4 giorni/);
    // Gli orizzonti indicativi restano, per chi punta alla sessione dopo.
    expect(opzioni).toHaveLength(4);
  });

  it('la propone anche il giorno stesso', () => {
    expect(opzioniData(DATA_PRIMO_SCRITTO)[0].data).toBe(DATA_PRIMO_SCRITTO);
  });

  it('la toglie quando è passata', () => {
    const opzioni = opzioniData('2026-12-16');
    expect(opzioni.map((o) => o.data)).not.toContain(DATA_PRIMO_SCRITTO);
    expect(opzioni).toHaveLength(3);
  });

  it('calcola gli orizzonti a partire da oggi', () => {
    const [tre] = opzioniData('2027-01-01');
    expect(tre.data).toBe('2027-04-01');
  });
});

describe('rosa della materia a scelta', () => {
  it('ha sette materie, come dice il testo', () => {
    expect(SCELTE_MATERIA).toHaveLength(7);
  });
});
