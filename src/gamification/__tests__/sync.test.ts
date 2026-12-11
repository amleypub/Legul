import {
  daCaricare,
  sincronizzaProgressi,
  unisciProgressi,
  type ProgressiRemoti,
} from '../sync';

/*
  Un client Supabase finto, con le sole chiamate che usa `sync.ts`: la
  riga remota sta in `mockRigaRemota`, e ogni scrittura la sostituisce.
*/
let mockRigaRemota: ProgressiRemoti | null = null;
const mockScritture: ProgressiRemoti[] = [];
jest.mock('../../auth/supabase', () => ({
  supabase: {
    from: () => ({
      select: () => ({
        eq: () => ({
          maybeSingle: async () => ({
            data: mockRigaRemota ? { dati: mockRigaRemota } : null,
            error: null,
          }),
        }),
      }),
      upsert: async (riga: { dati: ProgressiRemoti }) => {
        mockScritture.push(riga.dati);
        mockRigaRemota = riga.dati;
        return { error: null };
      },
    }),
  },
}));

const vuoto: ProgressiRemoti = {
  punti: 0,
  risposteCorrette: 0,
  risposteErrate: 0,
  quizCompletati: 0,
  lezioni: {},
  premium: false,
  tracceLette: [],
  badges: [],
  streak: 0,
  ultimoGiornoAttivita: null,
};

const con = (p: Partial<ProgressiRemoti>): ProgressiRemoti => ({ ...vuoto, ...p });

describe('unisciProgressi', () => {
  it('tiene il valore più alto di ogni contatore', () => {
    const esito = unisciProgressi(
      con({ punti: 120, risposteCorrette: 30, quizCompletati: 2 }),
      con({ punti: 80, risposteCorrette: 45, quizCompletati: 5 })
    );
    expect(esito.punti).toBe(120);
    expect(esito.risposteCorrette).toBe(45);
    expect(esito.quizCompletati).toBe(5);
  });

  it('tiene il miglior numero di stelle per ogni lezione', () => {
    const esito = unisciProgressi(
      con({ lezioni: { a: 3, b: 1 } }),
      con({ lezioni: { a: 2, c: 2 } })
    );
    expect(esito.lezioni).toEqual({ a: 3, b: 1, c: 2 });
  });

  it('unisce badge e tracce senza creare duplicati', () => {
    const esito = unisciProgressi(
      con({ badges: ['primo-quiz', 'streak-3'], tracceLette: ['t1'] }),
      con({ badges: ['streak-3', 'mille-punti'], tracceLette: ['t1', 't2'] })
    );
    expect(esito.badges.sort()).toEqual(['mille-punti', 'primo-quiz', 'streak-3']);
    expect(esito.tracceLette.sort()).toEqual(['t1', 't2']);
  });

  it('mantiene Premium se è attivo anche da una sola parte', () => {
    expect(unisciProgressi(con({ premium: true }), con({ premium: false })).premium).toBe(true);
    expect(unisciProgressi(con({ premium: false }), con({ premium: true })).premium).toBe(true);
  });

  it('tiene la data di attività più recente', () => {
    const esito = unisciProgressi(
      con({ ultimoGiornoAttivita: '2026-03-01' }),
      con({ ultimoGiornoAttivita: '2026-08-14' })
    );
    expect(esito.ultimoGiornoAttivita).toBe('2026-08-14');
  });

  /**
   * Prima la streak era il massimo delle due e la data la più recente,
   * prese da parti diverse: dodici giorni fermi a marzo e uno di ieri
   * diventavano dodici giorni di fila fino a ieri.
   */
  it('prende streak e data dalla stessa parte', () => {
    for (const [a, b] of [
      [
        con({ streak: 12, ultimoGiornoAttivita: '2026-03-01' }),
        con({ streak: 1, ultimoGiornoAttivita: '2026-08-14' }),
      ],
      [
        con({ streak: 1, ultimoGiornoAttivita: '2026-08-14' }),
        con({ streak: 12, ultimoGiornoAttivita: '2026-03-01' }),
      ],
    ]) {
      const esito = unisciProgressi(a, b);
      expect(esito.ultimoGiornoAttivita).toBe('2026-08-14');
      expect(esito.streak).toBe(1);
    }
  });

  it('a parità di giorno tiene la streak più lunga', () => {
    const esito = unisciProgressi(
      con({ streak: 3, ultimoGiornoAttivita: '2026-08-14' }),
      con({ streak: 5, ultimoGiornoAttivita: '2026-08-14' })
    );
    expect(esito.streak).toBe(5);
  });

  /**
   * I punti di oggi sono i punti di un giorno preciso: fusi con una data
   * più recente presa dall'altra parte, i punti di ieri diventavano
   * quelli di oggi.
   */
  it('azzera i punti del giorno quando la data viene dall’altra parte', () => {
    const esito = unisciProgressi(
      con({ puntiOggi: 80, ultimoGiornoAttivita: '2026-08-13' }),
      con({ ultimoGiornoAttivita: '2026-08-14' })
    );
    expect(esito.puntiOggi).toBe(0);
  });

  it('tiene i punti del giorno della parte più recente', () => {
    expect(
      unisciProgressi(
        con({ puntiOggi: 80, ultimoGiornoAttivita: '2026-08-14' }),
        con({ puntiOggi: 20, ultimoGiornoAttivita: '2026-08-13' })
      ).puntiOggi
    ).toBe(80);
    expect(
      unisciProgressi(
        con({ puntiOggi: 40, ultimoGiornoAttivita: '2026-08-14' }),
        con({ puntiOggi: 60, ultimoGiornoAttivita: '2026-08-14' })
      ).puntiOggi
    ).toBe(60);
  });

  it('accetta una data anche se manca dall’altra parte', () => {
    expect(
      unisciProgressi(con({ ultimoGiornoAttivita: null }), con({ ultimoGiornoAttivita: '2026-01-05' }))
        .ultimoGiornoAttivita
    ).toBe('2026-01-05');
  });

  /**
   * È la garanzia che regge tutta la sincronizzazione: un dispositivo
   * rimasto indietro non deve poter cancellare il lavoro fatto altrove.
   */
  it('non perde mai i progressi del dispositivo più avanti', () => {
    const indietro = con({ punti: 0, lezioni: {}, badges: [] });
    const avanti = con({
      punti: 940,
      lezioni: { 'civile|1|0': 3, 'civile|1|1': 2 },
      badges: ['primo-quiz'],
      streak: 12,
    });

    for (const esito of [
      unisciProgressi(indietro, avanti),
      unisciProgressi(avanti, indietro),
    ]) {
      expect(esito.punti).toBe(940);
      expect(esito.lezioni).toEqual({ 'civile|1|0': 3, 'civile|1|1': 2 });
      expect(esito.badges).toEqual(['primo-quiz']);
      expect(esito.streak).toBe(12);
    }
  });

  it('non modifica gli oggetti ricevuti', () => {
    const locale = con({ lezioni: { a: 1 }, badges: ['x'] });
    const remoto = con({ lezioni: { a: 3 }, badges: ['y'] });
    unisciProgressi(locale, remoto);
    expect(locale.lezioni).toEqual({ a: 1 });
    expect(remoto.lezioni).toEqual({ a: 3 });
    expect(remoto.badges).toEqual(['y']);
  });
});

describe('unisciProgressi: ripasso e materie', () => {
  /**
   * Il Profilo promette i progressi «su ogni dispositivo»: il mazzo del
   * ripasso e i conteggi per materia restavano invece sul telefono.
   */
  it('fonde il mazzo del ripasso carta per carta', () => {
    const esito = unisciProgressi(
      con({
        mazzoRipasso: [
          { id: 'a', successi: 1, dovutaIl: '2026-08-15' },
          { id: 'b', successi: 0, dovutaIl: '2026-08-14' },
        ],
      }),
      con({
        mazzoRipasso: [
          { id: 'a', successi: 3, dovutaIl: '2026-08-30' },
          { id: 'c', successi: 0, dovutaIl: '2026-08-14' },
        ],
      })
    );
    expect(esito.mazzoRipasso).toHaveLength(3);
    expect(esito.mazzoRipasso?.find((c) => c.id === 'a')).toEqual({
      id: 'a',
      successi: 3,
      dovutaIl: '2026-08-30',
    });
  });

  it('tiene il valore più alto di ogni contatore per materia', () => {
    const esito = unisciProgressi(
      con({ perMateria: { civile: { corrette: 10, errate: 1 } } }),
      con({
        perMateria: {
          civile: { corrette: 6, errate: 4 },
          penale: { corrette: 2, errate: 2 },
        },
      })
    );
    expect(esito.perMateria).toEqual({
      civile: { corrette: 10, errate: 4 },
      penale: { corrette: 2, errate: 2 },
    });
  });

  it('regge i dati salvati prima che ripasso e materie si sincronizzassero', () => {
    const esito = unisciProgressi(
      con({ mazzoRipasso: [{ id: 'a', successi: 0, dovutaIl: '2026-08-14' }] }),
      con({})
    );
    expect(esito.mazzoRipasso).toEqual([{ id: 'a', successi: 0, dovutaIl: '2026-08-14' }]);
    expect(esito.perMateria).toEqual({});
  });
});

describe('daCaricare e sincronizzaProgressi', () => {
  beforeEach(() => {
    mockRigaRemota = null;
    mockScritture.length = 0;
  });

  /**
   * Il difetto di partenza: dopo la prima fusione ogni salvataggio
   * sovrascriveva la riga intera con lo stato locale, e il telefono
   * rimasto indietro cancellava le lezioni fatte sul tablet.
   */
  it('non toglie dal cloud ciò che il dispositivo non ha', async () => {
    mockRigaRemota = con({ punti: 500, lezioni: { tablet: 3 }, badges: ['primo-quiz'] });
    await sincronizzaProgressi('u1', con({ punti: 120, lezioni: { telefono: 2 } }));
    expect(mockScritture).toHaveLength(1);
    expect(mockRigaRemota?.punti).toBe(500);
    expect(mockRigaRemota?.lezioni).toEqual({ tablet: 3, telefono: 2 });
    expect(mockRigaRemota?.badges).toEqual(['primo-quiz']);
  });

  it('scrive lo stato locale quando il cloud è vuoto', async () => {
    const locale = con({ punti: 120 });
    await sincronizzaProgressi('u1', locale);
    expect(mockRigaRemota).toEqual(locale);
  });

  /**
   * Fuse come al primo accesso, una scelta tolta dal Profilo tornerebbe
   * dal cloud: per le scelte d'esame vale il dispositivo in mano.
   */
  it('fa valere le scelte d’esame locali, anche quelle tolte', () => {
    const esito = daCaricare(
      con({ esame: { dataEsame: null, scritti: null, procedura: null, materiaScelta: null } }),
      con({
        esame: {
          dataEsame: '2027-05-10',
          scritti: 'Diritto civile',
          procedura: null,
          materiaScelta: null,
        },
      })
    );
    expect(esito.esame?.dataEsame).toBeNull();
    expect(esito.esame?.scritti).toBeNull();
  });
});

describe('unisciProgressi: le scelte d’esame', () => {
  /**
   * Il telefono nuovo appena installato non ha nulla in locale: deve
   * ricevere dal cloud che cosa il candidato porta, altrimenti si
   * ritrova a rifare le domande d'apertura e, peggio, un percorso
   * tarato su scelte che non ha mai espresso.
   */
  it('porta sul dispositivo nuovo le scelte già fatte altrove', () => {
    const esito = unisciProgressi(
      con({}),
      con({
        esame: {
          dataEsame: '2027-05-10',
          scritti: 'Diritto penale',
          procedura: 'Procedura penale',
          materiaScelta: 'Diritto commerciale',
        },
        aperturaFatta: true,
      })
    );
    expect(esito.esame?.scritti).toBe('Diritto penale');
    expect(esito.esame?.materiaScelta).toBe('Diritto commerciale');
    expect(esito.aperturaFatta).toBe(true);
  });

  /**
   * Il contrario invece no: chi ha appena cambiato idea sul dispositivo
   * che ha in mano non deve vedersi riscrivere la scelta da una copia
   * remota più vecchia.
   */
  it('fa prevalere la scelta locale su quella remota', () => {
    const esito = unisciProgressi(
      con({
        esame: {
          dataEsame: null,
          scritti: 'Diritto amministrativo',
          procedura: null,
          materiaScelta: null,
        },
      }),
      con({
        esame: {
          dataEsame: '2027-05-10',
          scritti: 'Diritto civile',
          procedura: 'Procedura civile',
          materiaScelta: null,
        },
      })
    );
    expect(esito.esame?.scritti).toBe('Diritto amministrativo');
    // Dove in locale non c'è nulla, il valore remoto subentra.
    expect(esito.esame?.procedura).toBe('Procedura civile');
    expect(esito.esame?.dataEsame).toBe('2027-05-10');
  });

  it('regge i dati salvati prima che le scelte esistessero', () => {
    const esito = unisciProgressi(con({}), con({}));
    expect(esito.esame).toEqual({
      dataEsame: null,
      scritti: null,
      procedura: null,
      materiaScelta: null,
    });
    expect(esito.aperturaFatta).toBe(false);
  });
});
