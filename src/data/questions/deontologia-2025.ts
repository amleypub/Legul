import type { QuizQuestion } from '../../types';

/**
 * Le modifiche al codice deontologico in vigore dal 1° novembre 2025.
 *
 * Delibera CNF n. 636 del 21 marzo 2025, comunicata in Gazzetta Ufficiale
 * n. 202 del 1° settembre 2025: toccano gli artt. 48, 50, 51, 56, 61 e
 * 62, introducono l'art. 62-bis sulla negoziazione assistita e
 * riscrivono la titolazione del Titolo IV.
 *
 * Sono la parte del programma su cui un manuale dell'anno scorso fa
 * sbagliare, ed è esattamente il tipo di aggiornamento per cui vale la
 * pena avere un'app invece di un libro: la commissione chiede il testo
 * vigente, non quello su cui il candidato ha studiato.
 */
export const deontologia2025: QuizQuestion[] = [
  {
    id: 'deo-25-001',
    materia: 'Deontologia forense',
    difficolta: 1,
    domanda: 'Da quale data è in vigore il testo del codice deontologico forense modificato con la delibera CNF n. 636, comunicata nella Gazzetta Ufficiale del 1° settembre 2025?',
    opzioni: [
      'Dal 1° novembre 2025',
      'Dal giorno dell’approvazione della delibera da parte del CNF',
      'Dal 1° settembre 2025, data della pubblicazione in Gazzetta Ufficiale',
      'Dal 1° gennaio 2026',
    ],
    rispostaCorretta: 0,
    spiegazione: 'La delibera del Consiglio Nazionale Forense n. 636, adottata nella seduta del 21 marzo, è stata comunicata nella Gazzetta Ufficiale n. 202 del 1° settembre 2025 e le modifiche sono entrate in vigore il 1° novembre 2025, sessanta giorni dopo. Le tre date vanno tenute distinte: l’adozione, la pubblicazione e l’efficacia, che è quella rilevante per stabilire quale testo si applica a una condotta.',
  },
  {
    id: 'deo-25-002',
    materia: 'Deontologia forense',
    difficolta: 1,
    domanda: 'Come è oggi intitolato il Titolo IV del codice deontologico forense?',
    opzioni: [
      '«Doveri dell’avvocato nel processo»',
      '«Doveri dell’avvocato nel processo e nei procedimenti di risoluzione alternativa e complementare delle controversie»',
      '«Doveri dell’avvocato nel processo, nell’arbitrato e nella mediazione civile e commerciale»',
      '«Doveri dell’avvocato nell’attività giudiziale e stragiudiziale, nei rapporti con i terzi e con le controparti processuali»',
    ],
    rispostaCorretta: 1,
    spiegazione: 'La delibera del CNF n. 636, in vigore dal 1° novembre 2025, ha riscritto la titolazione del Titolo IV, che prima era «Doveri dell’avvocato nel processo» e ora è dedicato ai «Doveri dell’avvocato nel processo e nei procedimenti di risoluzione alternativa e complementare delle controversie». Non è un ritocco lessicale: la nuova rubrica riconosce che i doveri processuali dell’avvocato valgono anche fuori dal processo, nella mediazione, nell’arbitrato e nella negoziazione assistita. I rapporti con i terzi e con le controparti restano oggetto del Titolo V.',
  },
  {
    id: 'deo-25-003',
    materia: 'Deontologia forense',
    difficolta: 1,
    domanda: 'Quale istituto disciplina l’art. 62-bis, introdotto nel codice deontologico dal 1° novembre 2025?',
    opzioni: [
      'L’arbitrato',
      'La mediazione civile e commerciale',
      'La negoziazione assistita',
      'Il procedimento disciplinare davanti al consiglio distrettuale',
    ],
    rispostaCorretta: 2,
    spiegazione: 'L’art. 62-bis è la disposizione nuova introdotta dalla delibera del CNF n. 636, in vigore dal 1° novembre 2025, e detta le regole di condotta dell’avvocato nella negoziazione assistita, accanto all’art. 61 sull’arbitrato e all’art. 62 sulla mediazione. Fino a quel momento la negoziazione assistita non aveva una norma deontologica propria, pur essendo da anni un passaggio obbligato in molte materie.',
  },
  {
    id: 'deo-25-004',
    materia: 'Deontologia forense',
    difficolta: 2,
    domanda: 'Che cosa ha cambiato la modifica del 2025 nel comma 6 dell’art. 50 cdf, che impone di indicare, nelle istanze relative allo stesso fatto, i provvedimenti già ottenuti?',
    opzioni: [
      'Ha introdotto ex novo l’obbligo di indicare i provvedimenti già ottenuti, che il testo del 2014 non prevedeva',
      'Ha esteso l’obbligo a tutti i provvedimenti emessi sullo stesso fatto, anche a quelli che l’avvocato ignorava senza colpa',
      'Ha limitato l’obbligo ai provvedimenti favorevoli, escludendo quelli di rigetto dal dovere di indicazione',
      'Ha limitato l’obbligo ai provvedimenti di cui l’avvocato sia a conoscenza, escludendo la responsabilità oggettiva',
    ],
    rispostaCorretta: 3,
    spiegazione: 'L’obbligo di indicare, nelle istanze o richieste riguardanti lo stesso fatto, i provvedimenti già ottenuti, compresi quelli di rigetto, c’era già nel testo del 2014 (art. 50, comma 6, cdf). La delibera del CNF n. 636, in vigore dal 1° novembre 2025, ha aggiunto in fondo al comma le parole «di cui sia a conoscenza»: secondo la relazione illustrativa, per evitare ogni dubbio che si possa ipotizzare un addebito deontologico a titolo di responsabilità oggettiva. La regola resta una specificazione del dovere di verità e colpisce chi ripropone la stessa istanza davanti a giudici diversi tacendo l’esito precedente.',
  },
  {
    id: 'deo-25-005',
    materia: 'Deontologia forense',
    difficolta: 2,
    domanda: 'Che cosa può fare l’avvocato, cessato il mandato, della corrispondenza riservata scambiata con il collega?',
    opzioni: [
      'Trasmetterla soltanto al collega che gli succede, il quale resta a sua volta vincolato al dovere di riservatezza',
      'Consegnarla al cliente, che dopo la cessazione del mandato ne diventa il titolare e può farne l’uso che ritiene',
      'Depositarla in giudizio, perché con la fine del mandato viene meno il vincolo di riservatezza fra i colleghi',
      'Distruggerla entro sei mesi, non potendo conservarla dopo la cessazione dell’incarico per ragioni di privacy',
    ],
    rispostaCorretta: 0,
    spiegazione: 'L’art. 48, comma 3, cdf, nel testo vigente dal 1° novembre 2025, vieta di consegnare al cliente e alla parte assistita la corrispondenza riservata tra colleghi e consente, quando viene meno il mandato, di trasmetterla al collega che succede nell’incarico, il quale è tenuto al medesimo dovere di riservatezza. Resta fermo il divieto di produrla in giudizio. La riservatezza segue quindi il documento e non la persona dell’avvocato.',
  },
  {
    id: 'deo-25-006',
    materia: 'Deontologia forense',
    difficolta: 2,
    domanda: 'Che cosa distingue, nell’art. 51 cdf vigente, il dovere di astensione dalla testimonianza sui colloqui e sulla corrispondenza riservata con i colleghi rispetto a quello sulle altre circostanze professionali?',
    opzioni: [
      'Nessuna differenza: entrambi i doveri cedono, in casi eccezionali, alla richiesta motivata del giudice che dispone la deposizione',
      'Su colloqui e corrispondenza riservati e su proposte transattive l’astensione è dovuta «comunque», senza eccezioni',
      'Il primo vale soltanto nel processo civile, mentre il secondo si applica anche nel processo penale, in arbitrato e in mediazione',
      'Il primo vale soltanto finché dura il mandato, il secondo anche dopo la sua cessazione, senza limiti di tempo',
    ],
    rispostaCorretta: 1,
    spiegazione: 'L’art. 51 conserva al primo comma la regola generale — astensione, salvo casi eccezionali, sulle circostanze apprese nell’esercizio della professione e a essa inerenti — e vi affianca un dovere formulato senza quella clausola: l’avvocato deve «comunque» astenersi dal deporre sul contenuto dei colloqui riservati con i colleghi, della corrispondenza riservata e di quella contenente proposte transattive e relative risposte. La differenza è il grado di cedevolezza: la prima regola ammette l’eccezione, la seconda no, e si coordina con il divieto di produrre in giudizio quegli stessi materiali previsto dall’art. 48. Resta fermo che chi intenda testimoniare non deve assumere il mandato o deve rinunciarvi, senza poterlo riassumere.',
  },
  {
    id: 'deo-25-007',
    materia: 'Deontologia forense',
    difficolta: 3,
    domanda: 'A quali condizioni l’avvocato può procedere all’ascolto di un minore, secondo l’art. 56 cdf nel testo vigente?',
    opzioni: [
      'Liberamente, purché ne dia atto in un verbale sottoscritto anche dal minore e lo depositi nel fascicolo del procedimento',
      'Solo su autorizzazione del giudice procedente, chiesta con istanza motivata e notificata a chi esercita la responsabilità genitoriale',
      'Con il consenso degli esercenti la responsabilità genitoriale, salvo nomina di un curatore speciale, e senza conflitto di interessi',
      'Mai: l’ascolto del minore è riservato al giudice e agli ausiliari da lui nominati, anche quando c’è un curatore speciale',
    ],
    rispostaCorretta: 2,
    spiegazione: 'L’art. 56 cdf subordinava già l’ascolto del minore al consenso degli esercenti la responsabilità genitoriale, sempre che non sussista conflitto di interessi con gli stessi. La modifica in vigore dal 1° novembre 2025 ha aggiunto la deroga per il caso in cui sia stato nominato un curatore speciale del minore, coordinando la norma con la riforma del processo di famiglia (d.lgs. 149/2022, artt. 473-bis.4 e 473-bis.8 c.p.c.). La clausola sul conflitto è il punto che rende la regola operativa: senza, il consenso potrebbe venire proprio da chi ha interesse a orientare l’ascolto.',
  },
  {
    id: 'deo-25-008',
    materia: 'Deontologia forense',
    difficolta: 3,
    domanda: 'Con quali modalità l’avvocato deve procedere all’ascolto del minore ai sensi dell’art. 56 cdf?',
    opzioni: [
      'Alla presenza obbligatoria di entrambi i genitori',
      'In forma scritta, mediante quesiti predisposti dalle parti e approvati dal giudice',
      'Con registrazione audiovisiva integrale, a pena di inutilizzabilità',
      'Con modalità che garantiscano il preminente interesse del minore',
    ],
    rispostaCorretta: 3,
    spiegazione: 'Il comma aggiunto all’art. 56 nel 2025 non tipizza le forme dell’ascolto ma indica il criterio che deve guidarle: il preminente interesse del minore. È la trasposizione deontologica del principio che governa l’intera disciplina dell’ascolto nel processo di famiglia (art. 473-bis.4 c.p.c.), e affida all’avvocato una valutazione sostanziale sulle circostanze del singolo caso invece di un elenco di adempimenti da spuntare.',
  },
  {
    id: 'deo-25-009',
    materia: 'Deontologia forense',
    difficolta: 3,
    domanda: 'Secondo l’art. 61 cdf, l’avvocato non deve accettare la nomina ad arbitro quando una delle parti del procedimento:',
    opzioni: [
      'Sia o sia stata assistita negli ultimi due anni da un suo socio o associato, da chi esercita nei suoi locali o collabora con lui non occasionalmente',
      'Sia una pubblica amministrazione o una società da essa controllata, perché in quei casi l’arbitro deve essere scelto fra gli avvocati dello Stato',
      'Abbia sede nello stesso circondario del suo studio o sia iscritta, come persona giuridica, nel registro delle imprese della medesima provincia',
      'Sia rappresentata da un avvocato iscritto al suo stesso ordine territoriale, salvo che tutte le parti vi consentano per iscritto dopo la nomina',
    ],
    rispostaCorretta: 0,
    spiegazione: 'L’art. 61 cdf estende l’impedimento dell’arbitro oltre i rapporti personali con le parti: non deve accettare la nomina se una parte è assistita, o lo è stata negli ultimi due anni, da un professionista suo socio o associato, che eserciti negli stessi locali o che collabori con lui professionalmente in maniera non occasionale. È la logica del conflitto di interessi dell’art. 24, applicata ai legami organizzativi dello studio; il riferimento agli ultimi due anni impedisce che l’ostacolo si aggiri interrompendo il rapporto poco prima della nomina. Né la natura pubblica della parte né la comune iscrizione all’ordine dei difensori sono, di per sé, cause di impedimento.',
  },
  {
    id: 'deo-25-010',
    materia: 'Deontologia forense',
    difficolta: 4,
    domanda: 'Quale regime prevede l’art. 62-bis cdf per le informazioni acquisite dall’avvocato nel corso della negoziazione assistita?',
    opzioni: [
      'Sono liberamente utilizzabili una volta che la negoziazione sia fallita',
      'Sono coperte da riservatezza e non possono essere utilizzate in giudizio',
      'Sono utilizzabili in giudizio soltanto previo consenso del giudice',
      'Sono utilizzabili nei confronti dei terzi, ma non nei rapporti fra le parti',
    ],
    rispostaCorretta: 1,
    spiegazione: 'L’art. 62-bis impone la riservatezza sulle informazioni acquisite nel corso della negoziazione assistita e ne esclude l’utilizzabilità in giudizio. È la regola che rende praticabile la procedura: senza la garanzia che quanto detto al tavolo non tornerà in aula, nessuna parte metterebbe sul tavolo le proprie carte, e la negoziazione si ridurrebbe a un adempimento da esaurire.',
  },
  {
    id: 'deo-25-011',
    materia: 'Deontologia forense',
    difficolta: 4,
    domanda: 'Nella negoziazione assistita, l’art. 62-bis cdf vieta all’avvocato di:',
    opzioni: [
      'Partecipare agli incontri senza la presenza fisica della parte assistita',
      'Redigere personalmente il testo dell’accordo, che spetta alle parti',
      'Esercitare pressioni o suggestioni sulle persone informate sui fatti',
      'Concordare il compenso in misura percentuale sul valore dell’accordo',
    ],
    rispostaCorretta: 2,
    spiegazione: 'Fra i doveri introdotti dall’art. 62-bis vi è il divieto di esercitare pressioni o suggestioni nei confronti delle persone informate sui fatti sentite nel corso della procedura. È la trasposizione, nel contesto della negoziazione assistita, della regola che già presidia i rapporti con i testimoni nel processo: la procedura stragiudiziale non è un luogo in cui le garanzie si allentano. Redigere l’accordo, invece, è proprio il compito degli avvocati che assistono le parti.',
  },
  {
    id: 'deo-25-012',
    materia: 'Deontologia forense',
    difficolta: 4,
    domanda: 'L’avvocato che ha partecipato alla redazione di un accordo di negoziazione assistita può impugnarlo?',
    opzioni: [
      'Sì, senza limiti, quando lo richieda l’interesse della parte assistita',
      'Sì, purché ne dia comunicazione preventiva e scritta al collega di controparte e al consiglio dell’ordine',
      'No, in nessun caso, neppure per fatti sopravvenuti o non conosciuti',
      'No, salvo che ricorrano sopravvenienze o fatti non conosciuti al momento della redazione',
    ],
    rispostaCorretta: 3,
    spiegazione: 'L’art. 62-bis vieta all’avvocato di impugnare l’accordo alla cui redazione ha partecipato, con l’eccezione delle sopravvenienze e dei fatti non conosciuti al momento della stipula. Il divieto riprende la regola di legge per cui impugnare quell’accordo costituisce illecito deontologico (art. 5, comma 4, d.l. 132/2014) e tutela l’affidamento della controparte e la serietà della procedura; l’eccezione, simile a quella dell’art. 44 cdf per la transazione raggiunta con il collega, evita che il divieto si trasformi in una rinuncia preventiva alla tutela per vizi che nessuno poteva conoscere.',
  },
  {
    id: 'deo-25-013',
    materia: 'Deontologia forense',
    difficolta: 1,
    domanda: 'L’art. 62 cdf pone un limite all’assunzione della funzione di mediatore legato alla preparazione dell’avvocato?',
    opzioni: [
      'No, l’iscrizione all’albo è di per sé sufficiente a qualunque incarico di mediatore',
      'Sì, ma solo per le controversie di valore superiore a una soglia fissata dal regolamento dell’organismo',
      'No, il requisito di formazione riguarda l’organismo di mediazione e non il singolo mediatore',
      'Sì: l’avvocato non deve assumere la funzione di mediatore in difetto di adeguata competenza',
    ],
    rispostaCorretta: 3,
    spiegazione: 'L’art. 62 cdf vincola l’avvocato mediatore agli obblighi di legge e al regolamento dell’organismo, in quanto non contrastino con il codice deontologico, e gli vieta di assumere la funzione in difetto di adeguata competenza. È un limite di autovalutazione: non esiste una soglia di valore né un elenco di materie, e il metro è l’idoneità concreta a condurre quella mediazione.',
  },
  {
    id: 'deo-25-014',
    materia: 'Deontologia forense',
    difficolta: 3,
    domanda: 'Secondo l’art. 62 cdf nel testo vigente, l’avvocato non deve assumere la funzione di mediatore quando una delle parti:',
    opzioni: [
      'Sia o sia stata assistita negli ultimi due anni da un suo socio o associato o da chi esercita negli stessi locali',
      'Sia una società con sede in un altro circondario, salvo che l’organismo abbia sedi secondarie in quel circondario',
      'Abbia già partecipato a una mediazione davanti allo stesso organismo nello stesso anno solare, con qualunque esito',
      'Sia assistita da un avvocato iscritto a un ordine diverso dal suo, salvo consenso scritto di tutte le parti',
    ],
    rispostaCorretta: 0,
    spiegazione: 'Il testo vigente affianca all’impedimento personale — rapporti professionali in corso o intrattenuti nei due anni precedenti con una delle parti — quello che deriva dai legami organizzativi dell’avvocato: soci, associati, professionisti che esercitino negli stessi locali e, dopo la modifica del 2025, anche chi collabora con lui professionalmente in maniera non occasionale. È la stessa logica dell’art. 61 per l’arbitro: lo schermo dello studio non può servire ad aggirare l’imparzialità.',
  },
  {
    id: 'deo-25-015',
    materia: 'Deontologia forense',
    difficolta: 3,
    domanda: 'Le cause di ricusazione degli arbitri previste dal codice di procedura civile rilevano per l’assunzione dell’incarico di mediatore?',
    opzioni: [
      'No, riguardano il solo arbitrato e non possono essere estese per analogia al procedimento di mediazione',
      'Sì: la loro ricorrenza costituisce in ogni caso condizione ostativa all’assunzione dell’incarico',
      'Sì, ma soltanto se eccepite da una delle parti prima del primo incontro di mediazione',
      'No, salvo che il regolamento dell’organismo di mediazione lo preveda espressamente',
    ],
    rispostaCorretta: 1,
    spiegazione: 'L’art. 62 cdf chiude l’elenco degli impedimenti con una clausola di rinvio: la ricorrenza di una delle cause di ricusazione degli arbitri previste dal codice di rito costituisce in ogni caso condizione ostativa all’assunzione dell’incarico di mediatore. La formula «in ogni caso» esclude che l’impedimento dipenda da un’eccezione di parte o dal regolamento dell’organismo: opera da sé, e l’avvocato deve verificarlo prima di accettare.',
  },
  {
    id: 'deo-25-016',
    materia: 'Deontologia forense',
    difficolta: 4,
    domanda: 'Quale sanzione disciplinare prevede l’art. 62-bis cdf per la violazione dell’obbligo di riservatezza nella negoziazione assistita?',
    opzioni: [
      'L’avvertimento, perché la riservatezza è un dovere strumentale alla procedura',
      'La censura, come per le altre violazioni della stessa norma',
      'La sospensione dall’esercizio professionale da due a sei mesi',
      'La radiazione, se l’informazione è stata usata contro la parte assistita',
    ],
    rispostaCorretta: 2,
    spiegazione: 'L’art. 62-bis gradua le sanzioni al proprio interno: la violazione degli altri doveri della norma comporta la censura, mentre la violazione dell’obbligo di riservatezza comporta la sospensione dall’esercizio della professione da due a sei mesi. La differenza di trattamento dice quale sia il bene che regge l’istituto: senza la garanzia che quanto detto al tavolo non torni in aula, la negoziazione assistita non funziona.',
  },
];
