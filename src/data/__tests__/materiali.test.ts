import { materiali } from '../materiali';

/*
  Il catalogo prometteva codici «ammessi in sede d'esame» e segnapagine
  «consentiti in sede d'esame», e parlava dell'orale rafforzato, che la
  riforma del 2026 ha superato. Agli scritti sono ammessi solo i codici
  annotati con la giurisprudenza, e il resto lo decide ciascuna Corte
  d'appello: nessun testo qui può garantire che cosa passerà all'ingresso.
*/
describe('testi del materiale per l’esame', () => {
  const testi = materiali.map((m) => `${m.titolo} ${m.descrizione}`);

  it('non garantisce che un prodotto sia ammesso in aula', () => {
    for (const t of testi) {
      expect(t).not.toMatch(/(ammess|consentit)[ia] in sede d.esame/i);
      expect(t).not.toMatch(/non commentati/i);
    }
  });

  it('non parla più dell’orale rafforzato', () => {
    for (const t of testi) expect(t).not.toMatch(/rafforzat/i);
  });

  it('dice quali codici sono ammessi agli scritti', () => {
    const codici = materiali.filter((m) => m.id === 'codice-civile' || m.id === 'codice-penale');
    for (const c of codici) expect(c.descrizione).toMatch(/annotati con la giurisprudenza/);
  });
});
