// Qui si verifica il testo, non la grafica: i componenti animati non servono.
jest.mock('react-native-reanimated', () => ({ useReducedMotion: () => false }));
jest.mock('../components/Monolite', () => ({}));
jest.mock('../components/Bottone', () => ({}));
jest.mock('../gamification/GamificationContext', () => ({}));

import { lezioniInOrdine } from '../data/percorso';
import { testoBlocco } from '../screens/PercorsoScreen';

/*
  La numerazione delle lezioni riparte da uno a ogni unità. Sulla prima
  lezione di un'unità chiusa l'avviso diceva «completa la lezione 1»,
  cioè sé stessa, mentre quella da completare era l'ultima dell'unità
  prima.
*/
describe('avviso di lezione chiusa', () => {
  const ordine = lezioniInOrdine('Diritto civile');
  const primaDellaSeconda = ordine.findIndex((l) => l.difficolta === 2);

  it('dentro un’unità nomina la lezione precedente', () => {
    expect(testoBlocco(ordine[1], ordine[0])).toBe(
      'Completa la lezione 1 con almeno una stella per sbloccare questa.'
    );
  });

  it('a cavallo fra due unità nomina l’ultima lezione dell’unità prima', () => {
    expect(primaDellaSeconda).toBeGreaterThan(1);
    const lezione = ordine[primaDellaSeconda];
    const precedente = ordine[primaDellaSeconda - 1];
    const testo = testoBlocco(lezione, precedente);
    expect(lezione.indice).toBe(0);
    expect(testo).toContain(`lezione ${precedente.indice + 1} dell’unità Fondamenti`);
    expect(testo).not.toMatch(/Completa la lezione 1 con/);
  });
});
