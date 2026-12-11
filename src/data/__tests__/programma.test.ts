import { coperturaProgramma, lezioniInOrdine, materieDelProgramma, totaleLezioni } from '../percorso';
import { MATERIE_A_SCELTA, materie, materieObbligatorie } from '../quizzes';

describe('materieDelProgramma', () => {
  it('conta le obbligatorie più la materia a scelta portata', () => {
    const programma = materieDelProgramma('Diritto commerciale');
    expect(programma).toEqual([...materieObbligatorie, 'Diritto commerciale']);
    for (const m of MATERIE_A_SCELTA) {
      if (m !== 'Diritto commerciale') expect(programma).not.toContain(m);
    }
  });

  it('finché la scelta non è fatta conta tutte le materie', () => {
    expect(materieDelProgramma(null)).toEqual(materie);
  });

  it('ignora una scelta che non è fra le materie a scelta', () => {
    expect(materieDelProgramma('Diritto ecclesiastico')).toEqual(materie);
  });

  /**
   * Il difetto di partenza: il programma svolto si contava su tutte e
   * dodici le materie, e chi aveva finito tutto ciò che porta all'esame
   * leggeva di essere a metà strada.
   */
  it('dà il programma per finito a chi ha svolto tutto ciò che porta', () => {
    const programma = materieDelProgramma('Diritto del lavoro');
    const stelle: Record<string, number> = {};
    for (const m of programma) {
      for (const l of lezioniInOrdine(m)) stelle[l.id] = 1;
    }
    expect(coperturaProgramma(programma, stelle)).toBe(1);
    expect(coperturaProgramma(materie, stelle)).toBeLessThan(1);
    expect(totaleLezioni(programma)).toBeLessThan(totaleLezioni(materie));
  });
});
