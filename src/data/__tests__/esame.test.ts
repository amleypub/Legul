import {
  AGGIORNATO_IL,
  AVVISO_DOPO_GLI_SCRITTI,
  AVVISO_PRIMA_DEGLI_SCRITTI,
  CONFRONTO,
  DATA_PRIMO_SCRITTO,
  CONSIGLI,
  PROVE,
  RIFORMA,
  SEZIONI,
} from '../esame';

/**
 * Su una materia appena riformata, il rischio non è l'errore vistoso ma
 * l'invecchiamento silenzioso: una riscrittura futura che toglie un
 * riferimento normativo, promette date che non ci sono ancora o
 * trasforma in norma quello che oggi è solo una stima dei corsi.
 */
describe('come funziona l’esame', () => {
  const tuttoIlTesto = [
    ...PROVE.flatMap((p) => [p.titolo, p.sintesi, p.scelta ?? '', ...p.dettagli]),
    ...SEZIONI.flatMap((s) => [s.titolo, ...s.paragrafi]),
    ...CONFRONTO.flatMap((c) => [c.aspetto, c.prima, c.adesso]),
    ...CONSIGLI.flatMap((c) => [c.titolo, c.testo]),
  ].join(' ');

  it('descrive due prove scritte e cinque parti dell’orale', () => {
    expect(PROVE.filter((p) => p.tipo === 'scritto')).toHaveLength(2);
    expect(PROVE.filter((p) => p.tipo === 'orale')).toHaveLength(5);
  });

  it('non ha identificatori duplicati', () => {
    const id = PROVE.map((p) => p.id);
    expect(new Set(id).size).toBe(id.length);
  });

  it('descrive ogni prova con una sintesi e almeno un dettaglio', () => {
    for (const p of PROVE) {
      expect(p.sintesi.trim().length).toBeGreaterThan(20);
      expect(p.dettagli.length).toBeGreaterThan(0);
      for (const d of p.dettagli) expect(d.trim().length).toBeGreaterThan(20);
    }
  });

  it('cita il decreto, la legge di conversione, la modifica successiva e il bando', () => {
    expect(RIFORMA.decreto).toMatch(/decreto-legge .* 2026, n\. 100/);
    expect(RIFORMA.conversione).toMatch(/legge .* 2026, n\. 145/);
    expect(RIFORMA.modifica).toMatch(/n\. 144/);
    expect(RIFORMA.abrogati).toMatch(/247/);
    expect(RIFORMA.bando).toMatch(/3 settembre 2026/);
  });

  it('indica la data di aggiornamento dei contenuti', () => {
    expect(AGGIORNATO_IL).toMatch(/\d{1,2}\s+\w+\s+\d{4}/);
  });

  /**
   * I tempi del caso pratico circolano ovunque ma non stanno nel
   * decreto. Se un domani entrassero nel testo come dato normativo,
   * l'app affermerebbe una cosa che la norma non dice: il controllo
   * pretende che restino accompagnati dalla precisazione.
   */
  it('non spaccia per norma i tempi del caso pratico', () => {
    const cautele = SEZIONI.find((s) => s.id === 'cautele');
    expect(cautele).toBeDefined();
    const corpo = cautele!.paragrafi.join(' ');
    expect(corpo).toMatch(/non è indicato nel decreto/i);
    // I 30 minuti del 2025 li aveva fissati la Commissione, non la legge.
    expect(corpo).toMatch(/Commissione/);
  });

  /**
   * Le date si scrivono solo se fissate da un atto ufficiale verificato.
   * Una data nuova va aggiunta qui insieme alla sua fonte: senza, il
   * controllo la tratta come inventata.
   */
  it('annuncia solo date fissate da atti ufficiali', () => {
    const VERIFICATE = new Set([
      '12 giugno 2026', // d.l. 100/2026
      '7 agosto 2026', // l. 145/2026 e d.l. 144/2026
      '8 agosto 2026', // GU della conversione
      '5 ottobre 2026', // l. 174/2026
      '28 luglio 2026', // l. 137/2026, delega
      '16 febbraio 2027', // termine della delega
      '25 novembre 2026', // d.lgs. 216/2026, riforma dell'ordinamento forense (GU n. 275)
      '26 novembre 2026', // sua entrata in vigore (art. 95)
      '3 settembre 2026', // bando
      '11 settembre 2026', // GU del bando
      '1° ottobre', // apertura delle domande
      '11 novembre 2026', // chiusura delle domande
      '10 novembre 2026', // termine per la pratica
      '15 e 16 dicembre 2026', // prove scritte
      '19 novembre 2026', // sorteggio delle Corti per la correzione
      '4 dicembre 2026', // verbale dei criteri di correzione
      '31 dicembre 2012', // l. 247/2012
    ]);
    const tutte = [AVVISO_PRIMA_DEGLI_SCRITTI, AVVISO_DOPO_GLI_SCRITTI, tuttoIlTesto].join(' ');
    const date = [
      ...tutte.matchAll(
        /\b\d{1,2}°?(?: e \d{1,2})?\s+(?:gennaio|febbraio|marzo|aprile|maggio|giugno|luglio|agosto|settembre|ottobre|novembre|dicembre)(?:\s+\d{4})?/gi
      ),
    ].map((m) => m[0]);
    const inventate = date.filter((d) => ![...VERIFICATE].some((v) => d === v || v.startsWith(d) || d.startsWith(v)));
    expect(inventate).toEqual([]);
  });

  it('dice quando sono gli scritti della sessione 2026', () => {
    expect(AVVISO_PRIMA_DEGLI_SCRITTI).toMatch(/15 e 16 dicembre 2026/);
    expect(DATA_PRIMO_SCRITTO).toBe('2026-12-15');
  });

  it('spiega che non c’è compensazione fra i punteggi', () => {
    expect(tuttoIlTesto).toMatch(/compensazion|non si compensano/i);
  });

  it('registra le differenze rispetto al regime precedente', () => {
    expect(CONFRONTO.length).toBeGreaterThanOrEqual(4);
    for (const voce of CONFRONTO) {
      expect(voce.aspetto.trim().length).toBeGreaterThan(0);
      expect(voce.prima.trim().length).toBeGreaterThan(0);
      expect(voce.adesso.trim().length).toBeGreaterThan(0);
      expect(voce.prima).not.toBe(voce.adesso);
    }
  });

  it('dà conto della previdenza forense', () => {
    expect(tuttoIlTesto).toMatch(/previdenza forense/i);
  });

  /**
   * Il decreto di giugno aveva tolto l'ecclesiastico; quello di agosto
   * l'ha rimesso. Controllare solo che la parola compaia non bastava: la
   * versione superata la nominava per dire che era uscita.
   */
  it('mette l’ecclesiastico fra le sette materie a scelta, e precisa l’internazionale', () => {
    const terza = PROVE.find((p) => p.id === 'orale-terza');
    expect(terza).toBeDefined();
    expect(terza!.scelta).toMatch(/ecclesiastico/);
    expect(terza!.scelta).toMatch(/internazionale privato e processuale/);
    expect(terza!.sintesi + terza!.dettagli.join(' ')).toMatch(/sette/);
    expect(tuttoIlTesto).not.toMatch(/una su sei|uscito dall’elenco|non più previsto/i);
  });
});
