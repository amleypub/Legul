/**
 * Come funziona l'esame di abilitazione forense.
 *
 * Sorgente unica dei contenuti della schermata omonima. Ogni voce porta
 * il proprio riferimento: su una materia che cambia — e che nel 2026 è
 * cambiata due volte in due mesi — l'unica difesa contro
 * l'invecchiamento silenzioso è che ogni affermazione sia verificabile
 * alla fonte. Il dossier con le fonti di ogni dato sta in
 * `docs/audit/fonti/esame-2026.md`.
 *
 * Tre confini, rispettati in tutto il file:
 *
 * 1. Si riporta ciò che dicono il decreto e il bando. Ciò che decidono
 *    le commissioni — i minuti per preparare il caso pratico, i testi
 *    ammessi in aula — si attribuisce a loro, e se per la sessione in
 *    corso non è ancora deciso lo si dice.
 * 2. Le sole date ammesse sono quelle fissate da atti ufficiali; quelle
 *    stimate (gli esiti, gli orali) sono dichiarate come stime. Un test
 *    rifiuta qualunque data che non stia nell'elenco di quelle verificate.
 * 3. Il «prima» del confronto è il regime delle sessioni 2023-2025, quello
 *    che i candidati ricordano, non il regime ordinario fino al 2019.
 */

/** Data dell'ultima verifica dei contenuti. Va aggiornata a ogni modifica. */
export const AGGIORNATO_IL = '11 dicembre 2026';

export const RIFORMA = {
  decreto: 'decreto-legge 12 giugno 2026, n. 100',
  conversione: 'legge 7 agosto 2026, n. 145',
  gazzetta: 'Gazzetta Ufficiale n. 183 dell’8 agosto 2026',
  /** La modifica sulle materie dell'orale, arrivata dopo la conversione. */
  modifica:
  'decreto-legge 7 agosto 2026, n. 144 (art. 7), convertito con legge 5 ottobre 2026, n. 174',
  abrogati: 'artt. 46, 47 e 49 della legge 31 dicembre 2012, n. 247',
  decorrenza: 'sessione 2026',
  bando: 'decreto del Ministro della giustizia 3 settembre 2026 (Gazzetta Ufficiale, 4ª serie speciale, n. 70 dell’11 settembre 2026)',
};

/**
 * L'avviso in testa alla schermata: la cosa più urgente da sapere.
 *
 * Due versioni, scelte dalla data: prima degli scritti contano le date e
 * le regole dell'aula; dopo, contano i tempi degli esiti e dell'orale.
 */
export const DATA_PRIMO_SCRITTO = '2026-12-15';
/** Fino a questo giorno compreso vale l'avviso «prima degli scritti». */
export const DATA_ULTIMO_SCRITTO = '2026-12-16';
export const AVVISO_PRIMA_DEGLI_SCRITTI =
  'Sessione 2026: le prove scritte sono il 15 e 16 dicembre 2026, dalle 9, sette ore ciascuna, nella sede della tua Corte d’appello. Le regole sui testi ammessi le pubblica ogni Corte d’appello: controlla la tua area personale sul portale del Ministero.';
export const AVVISO_DOPO_GLI_SCRITTI =
  'Sessione 2026: gli scritti si sono svolti il 15 e 16 dicembre 2026. Li corregge una Corte d’appello diversa dalla tua, abbinata per sorteggio. Né il decreto né il bando fissano la data degli esiti: le stime parlano di febbraio 2027, con gli orali a seguire.';

export type TipoProva = 'scritto' | 'orale';

export interface Prova {
  id: string;
  /** Numero d'ordine mostrato nel pallino, es. «1». */
  ordine: string;
  tipo: TipoProva;
  titolo: string;
  /** Una riga: che cosa ti chiedono. */
  sintesi: string;
  /** Materie fra cui si sceglie, quando la scelta c'è. */
  scelta?: string;
  dettagli: string[];
}

export const PROVE: Prova[] = [
  {
    id: 'scritto-parere',
    ordine: '1',
    tipo: 'scritto',
    titolo: 'Parere motivato',
    sintesi: 'Un parere su una questione pratica, nella materia che scegli fra quelle dettate.',
    scelta: 'diritto privato (civile), diritto penale o diritto amministrativo',
    dettagli: [
      'In presenza, su tracce formulate dal Ministero della giustizia: la commissione ne detta una per materia e il candidato sceglie quale svolgere.',
      'Sette ore di tempo, calcolate dalla fine della dettatura. Sono ammessi i soli codici annotati con la giurisprudenza.',
      'Ogni commissario dispone di 10 punti: il massimo è 30, e per l’ammissione all’orale ne servono almeno 18.',
    ],
  },
  {
    id: 'scritto-atto',
    ordine: '2',
    tipo: 'scritto',
    titolo: 'Atto giudiziario',
    sintesi:
      'La redazione dell’atto più idoneo a tutelare la parte assistita, su un caso che richiede diritto sostanziale e processuale.',
    scelta: 'diritto privato (civile), diritto penale o diritto amministrativo',
    dettagli: [
      'Stesse regole del parere: sette ore, codici annotati con la giurisprudenza, 30 punti al massimo.',
      'La materia si sceglie prova per prova: secondo il bando si svolge «uno dei pareri ed uno degli atti» dettati, quindi parere e atto possono riguardare materie diverse.',
      'Servono almeno 18 punti anche qui, e i punteggi non si compensano: un ottimo parere non salva un atto insufficiente.',
    ],
  },
  {
    id: 'orale-caso',
    ordine: '3',
    tipo: 'orale',
    titolo: 'Caso pratico',
    sintesi:
      'Un caso da risolvere davanti alla commissione, che richiede insieme diritto sostanziale e processuale.',
    scelta: 'diritto privato, diritto penale o diritto amministrativo (indicata nella domanda)',
    dettagli: [
      'La materia si indica in anticipo, nella domanda di partecipazione.',
      'C’è un tempo per esaminare il caso prima di esporlo. La legge non lo fissa: nella sessione 2025 la Commissione centrale lo aveva stabilito in 30 minuti, per il 2026 deciderà la nuova Commissione.',
      'Non è una novità assoluta: il caso pratico era già la prima fase dell’orale nelle sessioni 2023-2025.',
    ],
  },
  {
    id: 'orale-processuale',
    ordine: '4',
    tipo: 'orale',
    titolo: 'Quesito di diritto processuale',
    sintesi: 'Una domanda sulla procedura, in quella che hai scelto.',
    scelta: 'procedura civile o procedura penale',
    dettagli: [
      'La scelta è fra le due sole procedure: il processo amministrativo non è fra le opzioni.',
    ],
  },
  {
    id: 'orale-sostanziale',
    ordine: '5',
    tipo: 'orale',
    titolo: 'Quesito di diritto sostanziale',
    sintesi: 'Una domanda su una delle tre materie sostanziali.',
    scelta: 'diritto civile, diritto penale o diritto amministrativo',
    dettagli: ['Anche qui la materia è scelta dal candidato all’interno della terna.'],
  },
  {
    id: 'orale-terza',
    ordine: '6',
    tipo: 'orale',
    titolo: 'Terza materia a scelta',
    sintesi: 'Una sola materia, scelta in una rosa di sette.',
    scelta:
      'costituzionale, commerciale, del lavoro, ecclesiastico, internazionale privato e processuale, dell’Unione europea o tributario',
    dettagli: [
      'Se ne porta una su sette. Il decreto di giugno aveva tolto il diritto ecclesiastico; il d.l. 144/2026 l’ha rimesso nell’elenco, e il bando lo comprende.',
      'Lo stesso decreto ha precisato che il diritto internazionale è quello privato e processuale: il diritto internazionale pubblico non è materia d’esame.',
      'Vale un quinto dell’orale e non si compensa: su questa materia serve comunque la sufficienza.',
    ],
  },
  {
    id: 'orale-deontologia',
    ordine: '7',
    tipo: 'orale',
    titolo: 'Ordinamento, deontologia e previdenza forense',
    sintesi: 'Il blocco obbligatorio per tutti, senza alcuna possibilità di scelta.',
    dettagli: [
      'La previdenza forense è nominata espressamente, accanto a ordinamento e deontologia.',
    ],
  },
];

export interface VoceConfronto {
  aspetto: string;
  prima: string;
  adesso: string;
}

/** Che cosa cambia rispetto alle sessioni 2023-2025. */
export const CONFRONTO: VoceConfronto[] = [
  {
    aspetto: 'Prove scritte',
    prima: 'Una sola: l’atto giudiziario',
    adesso: 'Due: il parere motivato e l’atto giudiziario',
  },
  {
    aspetto: 'Materia degli scritti',
    prima: 'L’atto, in civile, penale o amministrativo',
    adesso: 'Per ciascuna prova, fra privato, penale e amministrativo',
  },
  {
    aspetto: 'Struttura dell’orale',
    prima: 'Un colloquio in tre fasi',
    adesso: 'Cinque parti, ciascuna con il proprio voto e la propria soglia',
  },
  {
    aspetto: 'Previdenza forense',
    prima: 'Non nominata',
    adesso: 'Esplicita, con ordinamento e deontologia',
  },
];

export interface SezioneEsame {
  id: string;
  titolo: string;
  icona: string;
  paragrafi: string[];
}

export const SEZIONI: SezioneEsame[] = [
  {
    id: 'calendario',
    titolo: 'La sessione 2026',
    icona: 'calendar-outline',
    paragrafi: [
      'Il bando è il decreto del Ministro della giustizia 3 settembre 2026. Le domande si sono presentate online dal 1° ottobre all’11 novembre 2026; poteva partecipare chi aveva completato la pratica entro il 10 novembre 2026.',
      'Prove scritte: 15 e 16 dicembre 2026, dalle 9, sette ore ciascuna, presso la Corte d’appello di riferimento.',
      'Gli elaborati sono corretti, in forma anonima, da una sottocommissione di un’altra Corte d’appello, abbinata per sorteggio il 19 novembre 2026. L’orale si sostiene nella propria sede.',
      'La data degli esiti non è fissata da nessun atto ufficiale: le stime indicano febbraio 2027, e gli orali fra febbraio e aprile 2027 a seconda del distretto.',
    ],
  },
  {
    id: 'punteggi',
    titolo: 'Come si viene valutati',
    icona: 'calculator-outline',
    paragrafi: [
      'Agli scritti ogni commissario dispone di 10 punti per prova: 30 al massimo. All’orale si accede con almeno 18 punti in ciascuna delle due prove. Non c’è compensazione: un punteggio alto in una prova non copre l’insufficienza nell’altra.',
      'Il decreto fissa i criteri: chiarezza, logicità e rigore metodologico dell’esposizione; capacità di risolvere specifici problemi giuridici; conoscenza dei fondamenti teorici degli istituti. I criteri di dettaglio sono nel verbale della Commissione centrale del 4 dicembre 2026.',
      'All’orale le parti valutate sono cinque: caso pratico, quesito processuale, quesito sostanziale, terza materia, e ordinamento, deontologia e previdenza forense. Ogni commissario ha 10 punti per parte: si supera con almeno 18 punti in ciascuna, e 90 su 150 in tutto.',
      'È la differenza più pesante rispetto al passato: la sufficienza serve su ogni singola parte, e non resta margine per la materia in cui si è più deboli.',
    ],
  },
  {
    id: 'aula',
    titolo: 'Che cosa puoi portare in aula',
    icona: 'library-outline',
    paragrafi: [
      'Agli scritti sono ammessi i soli codici annotati con la giurisprudenza: quelli con i richiami alle massime, non i commentari con note dottrinali. Non è una stretta: già nelle sessioni precedenti si usavano codici con la sola giurisprudenza.',
      'Sono vietati testi, appunti e scritti di qualunque genere, anche su supporto informatico, e ogni strumento elettronico o di telecomunicazione. Chi viola il divieto è escluso subito.',
      'Le regole di dettaglio — leggi complementari, indici, segnapagine, dizionari — non sono fissate a livello nazionale: le pubblica ciascuna Corte d’appello. Prima di comprare o preparare i codici, leggi la comunicazione della tua Corte nell’area personale del portale.',
    ],
  },
  {
    id: 'tutele',
    titolo: 'Disabilità e DSA',
    icona: 'information-circle',
    paragrafi: [
      'I candidati con disabilità hanno diritto agli ausili e ai tempi aggiuntivi previsti dall’art. 20 della legge 104/1992, da chiedere nella domanda con la certificazione.',
      'Per i candidati con disturbi specifici dell’apprendimento il bando prevede tempi aggiuntivi: le fonti concordano su fino al 30% in più per l’esame preliminare del caso pratico all’orale, mentre per gli scritti la misura va verificata sul bando.',
    ],
  },
  {
    id: 'cautele',
    titolo: 'Che cosa non si sa ancora',
    icona: 'help-circle-outline',
    paragrafi: [
      'Il tempo per preparare il caso pratico non è indicato nel decreto né nel bando. Nella sessione 2025 la Commissione centrale lo aveva fissato in 30 minuti, con un colloquio di circa un’ora; per il 2026 i criteri dell’orale li stabilirà la nuova Commissione, e non sono ancora usciti.',
      'Non risulta alcun limite al numero di tentativi, né che superare gli scritti valga per una sessione successiva: chi non supera una prova si iscrive di nuovo.',
      'Il d.lgs. 25 novembre 2026, n. 216, in vigore dal 26 novembre 2026, ha riformato l’ordinamento forense in attuazione della delega della legge 28 luglio 2026, n. 137, e prende il posto della legge 247/2012. Secondo le prime analisi le sue regole sull’esame valgono dalla sessione 2027: la sessione 2026 resta quella del d.l. 100/2026 e del bando del 3 settembre. Per l’orale, che si terrà nel 2027, conviene studiare l’ordinamento forense nella versione nuova.',
    ],
  },
];

/** Come le sezioni dell'app si mappano sulle prove. */
export interface Consiglio {
  id: string;
  titolo: string;
  testo: string;
  icona: string;
}

export const CONSIGLI: Consiglio[] = [
  {
    id: 'quiz',
    titolo: 'Percorso quiz',
    testo:
      'Copre le materie del nucleo comune e, nel blocco separato, le materie a scelta dell’orale. Ricorda che di queste ultime ne porti una sola. Il diritto ecclesiastico, appena tornato nell’elenco, non ha ancora un percorso.',
    icona: 'help-circle',
  },
  {
    id: 'tracce',
    titolo: 'Tracce d’esame',
    testo:
      'L’archivio riassume le prove assegnate nel 2017-2019, con due pareri e un atto, e nel 2023-2025, quando la prova era il solo atto. I pareri del 2017-2019 sono gli unici modelli reali della prova di parere, che torna nel 2026. Accanto alle prove trovi esercizi scritti da noi, con lo svolgimento.',
    icona: 'document-text',
  },
  {
    id: 'deontologia',
    titolo: 'Deontologia',
    testo:
      'È l’unico blocco dell’orale che non puoi evitare, e comprende anche la previdenza forense.',
    icona: 'people',
  },
];
