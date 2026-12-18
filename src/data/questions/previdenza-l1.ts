import type { QuizQuestion } from '../../types';

/**
 * Previdenza forense — Fondamenti.
 *
 * La previdenza è parte dell'ordinamento professionale e all'orale viene
 * chiesta insieme alla deontologia, ma è la porzione che quasi nessuno
 * ripassa: si arriva davanti alla commissione sapendo tutto sul conflitto
 * di interessi e nulla su chi sia tenuto a iscriversi alla Cassa.
 *
 * Le domande evitano di proposito gli importi in euro dei contributi
 * minimi, che il Comitato dei delegati ridetermina ogni anno: una
 * domanda costruita su una cifra è una domanda che diventa sbagliata da
 * sola. Restano le regole, che cambiano di rado e sono quelle che la
 * commissione chiede.
 */
export const previdenzaL1: QuizQuestion[] = [
  {
    id: 'prev-l1-001',
    materia: 'Deontologia forense',
    difficolta: 1,
    domanda: 'Qual è la natura giuridica della Cassa Nazionale di Previdenza e Assistenza Forense dopo il d.lgs. 30 giugno 1994, n. 509?',
    opzioni: [
      'Persona giuridica di diritto privato senza scopo di lucro, che continua a svolgere una funzione previdenziale obbligatoria',
      'Ente pubblico non economico, vigilato dal Ministero della giustizia, che riscuote i contributi in regime di diritto pubblico',
      'Società per azioni a partecipazione pubblica maggioritaria, con il capitale detenuto dal Ministero dell’economia e delle finanze',
      'Fondazione di diritto privato a contribuzione facoltativa, alla quale l’avvocato aderisce come a un fondo pensione complementare',
    ],
    rispostaCorretta: 0,
    spiegazione: 'Il d.lgs. 509/1994 ha trasformato gli enti gestori di forme obbligatorie di previdenza per i liberi professionisti in persone giuridiche di diritto privato senza scopo di lucro, dotate di autonomia gestionale, organizzativa e contabile. La privatizzazione ha riguardato la veste giuridica, non la funzione: la contribuzione resta obbligatoria e l’ente continua a gestire una previdenza di categoria, il che spiega perché l’autonomia normativa della Cassa sia comunque sottoposta a controlli ministeriali. Per questo è sbagliato anche parlare di adesione facoltativa, come per un fondo pensione complementare.',
  },
  {
    id: 'prev-l1-002',
    materia: 'Deontologia forense',
    difficolta: 1,
    domanda: 'Dopo la legge professionale (l. 31 dicembre 2012, n. 247), chi è tenuto a iscriversi alla Cassa Forense?',
    opzioni: [
      'Soltanto gli avvocati che superino le soglie annue di reddito professionale e di volume d’affari fissate dalla Cassa',
      'Tutti gli iscritti agli albi forensi, d’ufficio e a prescindere da qualsiasi soglia di reddito o di volume d’affari',
      'Soltanto gli avvocati che esercitino la professione con carattere di continuità, accertata dalla Cassa ogni cinque anni',
      'Soltanto gli avvocati iscritti all’albo da almeno cinque anni, con facoltà di iscrizione anticipata per i più giovani',
    ],
    rispostaCorretta: 1,
    spiegazione: 'L’art. 21, comma 8, l. 247/2012 ha reso l’iscrizione alla Cassa obbligatoria e automatica per tutti gli iscritti agli albi forensi, superando il sistema precedente in cui chi non raggiungeva le soglie di reddito e di volume d’affari, o non esercitava con continuità, confluiva nella gestione separata INPS. L’iscrizione è disposta d’ufficio dalla Giunta esecutiva non appena la Cassa riceve la comunicazione dell’iscrizione all’albo.',
  },
  {
    id: 'prev-l1-003',
    materia: 'Deontologia forense',
    difficolta: 1,
    domanda: 'Quali sono i contributi obbligatori che l’avvocato iscritto deve alla Cassa Forense?',
    opzioni: [
      'Il contributo soggettivo e il contributo integrativo, mentre l’indennità di maternità è finanziata dalla fiscalità generale',
      'Il contributo soggettivo, il contributo integrativo e il contributo modulare, tutti e tre dovuti in misura percentuale',
      'Il contributo soggettivo sul reddito, il contributo integrativo sul volume d’affari e il contributo di maternità',
      'Il contributo integrativo e il contributo di maternità, mentre il soggettivo è dovuto solo sul reddito oltre il tetto',
    ],
    rispostaCorretta: 2,
    spiegazione: 'La contribuzione obbligatoria si articola in tre voci: il contributo soggettivo, commisurato al reddito professionale netto dichiarato ai fini IRPEF; il contributo integrativo, calcolato sul volume d’affari IVA e ripetibile nei confronti del cliente; il contributo di maternità, di importo fisso determinato ogni anno, che finanzia l’indennità spettante alle libere professioniste. Il contributo modulare, invece, è volontario. Soggettivo e integrativo risalgono alla l. 576/1980 (artt. 10 e 11); il contributo di maternità è previsto dall’art. 83 d.lgs. 151/2001, che ha ripreso la l. 379/1990. Oggi tutti e tre sono disciplinati dal Regolamento unico della previdenza forense.',
  },
  {
    id: 'prev-l1-004',
    materia: 'Deontologia forense',
    difficolta: 1,
    domanda: 'Su quale base è calcolato il contributo soggettivo dovuto alla Cassa Forense?',
    opzioni: [
      'Sul volume d’affari dichiarato ai fini IVA',
      'Sul reddito complessivo dichiarato ai fini IRPEF, di qualunque fonte',
      'Sui compensi incassati, al lordo delle spese di studio',
      'Sul reddito professionale netto dichiarato ai fini IRPEF',
    ],
    rispostaCorretta: 3,
    spiegazione: 'Il contributo soggettivo si calcola applicando l’aliquota vigente al reddito professionale netto prodotto nell’anno e dichiarato ai fini IRPEF, entro un tetto reddituale rivalutato annualmente; sulla parte eccedente il tetto si applica un’aliquota ridotta. Contano solo i redditi da attività professionale, non quelli di altra fonte, e al netto delle spese. È il contributo che alimenta il montante individuale e quindi incide direttamente sull’importo della futura pensione; il volume d’affari IVA è invece la base dell’integrativo. Lo prevede il Regolamento unico della previdenza forense.',
  },
  {
    id: 'prev-l1-005',
    materia: 'Deontologia forense',
    difficolta: 1,
    domanda: 'Il contributo integrativo dovuto alla Cassa Forense grava economicamente su chi?',
    opzioni: [
      'Sull’avvocato, che lo versa come costo proprio e non può addebitarlo al cliente',
      'Sul cliente, perché la maggiorazione è ripetibile e va esposta in fattura',
      'Sul Consiglio dell’Ordine, che lo anticipa e lo recupera con la quota annuale',
      'Sulla parte soccombente nel giudizio, per legge',
    ],
    rispostaCorretta: 1,
    spiegazione: 'Il contributo integrativo è una maggiorazione percentuale applicata a tutti i corrispettivi che rientrano nel volume d’affari IVA: è ripetibile nei confronti del cliente e per questo va esposta in fattura. Proprio perché non è un costo dell’avvocato, non concorre a formare il suo reddito professionale e non è soggetta a IRPEF. Ciò non toglie che, verso la Cassa, il soggetto obbligato al versamento resti l’iscritto, anche se il cliente non paga. La disciplina, originariamente dettata dall’art. 11 l. 576/1980, è oggi contenuta nel Regolamento unico della previdenza forense.',
  },
  {
    id: 'prev-l1-006',
    materia: 'Deontologia forense',
    difficolta: 1,
    domanda: 'Qual è l’aliquota del contributo integrativo dovuto alla Cassa Forense?',
    opzioni: [
      'Il 2 per cento',
      'Un’aliquota progressiva che varia con il volume d’affari',
      'Il 4 per cento',
      'Il 10 per cento',
    ],
    rispostaCorretta: 2,
    spiegazione: 'L’aliquota del contributo integrativo è del 4 per cento del volume d’affari IVA, misura raddoppiata rispetto al 2 per cento originariamente previsto dall’art. 11 l. 576/1980 e oggi confermata dal Regolamento unico della previdenza forense. È un’aliquota fissa: non cresce al crescere del volume d’affari, a differenza dell’aliquota del contributo soggettivo.',
  },
  {
    id: 'prev-l1-007',
    materia: 'Deontologia forense',
    difficolta: 1,
    domanda: 'Che cos’è il modello 5 che l’avvocato invia alla Cassa Forense?',
    opzioni: [
      'La domanda di iscrizione alla Cassa, che il neoiscritto all’albo trasmette entro sei mesi dall’impegno solenne',
      'Il modulo con cui si chiede la rateizzazione dei contributi arretrati',
      'La certificazione annuale di regolarità contributiva, da allegare alle istanze di liquidazione dei compensi',
      'La dichiarazione annuale del reddito professionale e del volume d’affari prodotti nell’anno precedente',
    ],
    rispostaCorretta: 3,
    spiegazione: 'Il modello 5 è la comunicazione obbligatoria con cui ogni iscritto dichiara alla Cassa il reddito professionale netto e il volume d’affari IVA dell’anno precedente: è il dato su cui la Cassa liquida il conguaglio del contributo soggettivo e di quello integrativo. L’invio è telematico e l’obbligo riguarda anche chi è stato iscritto per una sola frazione d’anno, secondo il Regolamento unico della previdenza forense. Non è una domanda di iscrizione: l’iscrizione alla Cassa è disposta d’ufficio, in conseguenza di quella all’albo.',
  },
  {
    id: 'prev-l1-008',
    materia: 'Deontologia forense',
    difficolta: 1,
    domanda: 'L’avvocato che nell’anno non ha prodotto alcun reddito professionale è comunque tenuto a inviare il modello 5?',
    opzioni: [
      'Sì, l’obbligo dichiarativo riguarda tutti gli iscritti, anche in caso di dichiarazione a zero',
      'No, l’obbligo sorge solo in presenza di un reddito imponibile o di un volume d’affari positivo',
      'No, basta comunicare al Consiglio dell’Ordine di non avere svolto attività nell’anno',
      'Sì, ma soltanto se nell’anno ha emesso almeno una fattura o percepito un compenso',
    ],
    rispostaCorretta: 0,
    spiegazione: 'L’obbligo di trasmissione del modello 5 è autonomo rispetto all’esistenza di un reddito: sono tenuti all’invio tutti coloro che nell’anno di riferimento siano stati iscritti a un albo forense, anche per una frazione d’anno, e i praticanti iscritti alla Cassa. La dichiarazione «a zero» va comunque inviata, perché è l’adempimento che consente alla Cassa di verificare la posizione. L’obbligo e le sanzioni per l’omissione sono disciplinati dal Regolamento unico della previdenza forense.',
  },
  {
    id: 'prev-l1-009',
    materia: 'Deontologia forense',
    difficolta: 1,
    domanda: 'Il codice deontologico forense si occupa degli obblighi previdenziali dell’avvocato?',
    opzioni: [
      'No, la materia previdenziale è estranea alla responsabilità disciplinare e resta affidata alla sola Cassa',
      'Sì, ma soltanto con riguardo all’assicurazione obbligatoria per la responsabilità civile professionale',
      'Sì, l’art. 16 impone il dovere di adempimento fiscale, previdenziale, assicurativo e contributivo',
      'No, salvo che il mancato versamento dei contributi integri un reato di omissione contributiva',
    ],
    rispostaCorretta: 2,
    spiegazione: 'L’art. 16 cdf, rubricato «Dovere di adempimento fiscale, previdenziale, assicurativo e contributivo», impone all’avvocato di provvedere agli adempimenti fiscali e previdenziali previsti dalle norme in materia e di corrispondere regolarmente e tempestivamente i contributi dovuti alle istituzioni forensi. La disposizione dà rilievo disciplinare espresso, senza bisogno di un reato, a un inadempimento che altrimenti resterebbe confinato sul piano contributivo.',
  },
  {
    id: 'prev-l1-010',
    materia: 'Deontologia forense',
    difficolta: 1,
    domanda: 'Che cos’è il contributo modulare della previdenza forense?',
    opzioni: [
      'Un contributo obbligatorio aggiuntivo, dovuto dagli iscritti il cui reddito supera il tetto, con aliquota crescente per scaglioni',
      'La quota del contributo integrativo che resta a carico dell’avvocato quando il cliente non la rimborsa',
      'Il contributo dovuto dalle società tra avvocati in luogo dei singoli soci, commisurato al loro volume d’affari',
      'Un contributo volontario che l’iscritto può versare in aggiunta al soggettivo, entro una percentuale del proprio reddito',
    ],
    rispostaCorretta: 3,
    spiegazione: 'Il contributo modulare è facoltativo: l’iscritto non pensionato di vecchiaia può scegliere, in sede di invio del modello 5, di versare un’ulteriore quota compresa entro una percentuale del proprio reddito professionale netto, entro il tetto reddituale. Alimenta una quota di pensione calcolata con metodo contributivo e serve a chi vuole innalzare volontariamente la propria prestazione futura; la facoltà è prevista dal Regolamento unico della previdenza forense. Sul reddito oltre il tetto è invece dovuto il soggettivo con aliquota ridotta, non un contributo aggiuntivo.',
  },
  {
    id: 'prev-l1-011',
    materia: 'Deontologia forense',
    difficolta: 1,
    domanda: 'Il contributo integrativo concorre a determinare il reddito professionale dell’avvocato ai fini IRPEF?',
    opzioni: [
      'No, proprio perché è una maggiorazione ripetibile nei confronti del cliente',
      'Sì, come qualsiasi altro corrispettivo incassato nell’esercizio della professione',
      'Sì, ma solo per la metà dell’importo, mentre l’altra metà resta deducibile',
      'No, ma concorre a formare la base di calcolo del contributo soggettivo',
    ],
    rispostaCorretta: 0,
    spiegazione: 'Il contributo integrativo non è un compenso dell’avvocato ma una maggiorazione che egli riscuote dal cliente e riversa alla Cassa: per questo non concorre alla formazione del reddito professionale e non è soggetto a IRPEF. Ne discende anche che non entra nella base imponibile del contributo soggettivo, che si calcola sul reddito netto professionale. È la conseguenza della natura di maggiorazione che l’art. 11 l. 576/1980 attribuisce al contributo.',
  },
  {
    id: 'prev-l1-012',
    materia: 'Deontologia forense',
    difficolta: 1,
    domanda: 'Da quale data è in vigore il Regolamento unico della previdenza forense?',
    opzioni: [
      'Dal 2 febbraio 2013, contestualmente alla legge professionale',
      'Dal 1° gennaio 2025',
      'Dal 1° gennaio 2020',
      'Non è ancora entrato in vigore, essendo in attesa di approvazione ministeriale',
    ],
    rispostaCorretta: 1,
    spiegazione: 'Il Regolamento unico della previdenza forense, deliberato dal Comitato dei delegati nel 2024 e approvato dai Ministeri vigilanti (lavoro, economia e giustizia), è in vigore dal 1° gennaio 2025. Ha riunito in un solo testo la disciplina prima frammentata in più regolamenti e ha introdotto il passaggio al calcolo contributivo pro rata, l’innalzamento progressivo dell’aliquota soggettiva e la riduzione dei contributi minimi.',
  },
  {
    id: 'prev-l1-013',
    materia: 'Deontologia forense',
    difficolta: 1,
    domanda: 'A quale età si consegue, a regime, la pensione di vecchiaia della Cassa Forense?',
    opzioni: [
      'A 65 anni',
      'A 67 anni, come nel regime generale INPS',
      'A 70 anni',
      'A 75 anni',
    ],
    rispostaCorretta: 2,
    spiegazione: 'La pensione di vecchiaia della Cassa Forense si consegue, a regime, al compimento dei 70 anni di età, con almeno 35 anni di effettiva iscrizione e contribuzione. Il requisito anagrafico è il risultato di un innalzamento graduale avviato dalla riforma previdenziale del 2012 e oggi recepito nel Regolamento unico della previdenza forense: tiene conto della durata media della carriera forense, che comincia più tardi di quella del lavoro dipendente.',
  },
  {
    id: 'prev-l1-014',
    materia: 'Deontologia forense',
    difficolta: 1,
    domanda: 'Che cosa può riscattare l’avvocato ai fini della previdenza forense?',
    opzioni: [
      'Gli anni del corso legale di laurea, il periodo di praticantato e il servizio militare obbligatorio, nei limiti stabiliti dal regolamento',
      'Soltanto il servizio militare di leva o il servizio civile sostitutivo, perché laurea e praticantato precedono l’iscrizione',
      'Qualsiasi periodo anteriore all’iscrizione all’albo, compresi gli anni fuori corso e il lavoro dipendente, senza limiti',
      'Nessun periodo: la previdenza forense ammette soltanto la ricongiunzione dei contributi versati ad altre gestioni',
    ],
    rispostaCorretta: 0,
    spiegazione: 'Il riscatto consente di trasformare in anzianità utile periodi in cui non vi era contribuzione: gli anni del corso legale di laurea, il periodo di praticantato (con o senza abilitazione) e il servizio militare obbligatorio o il servizio civile sostitutivo, ciascuno nei limiti massimi fissati dal regolamento. È oneroso, i limiti massimi sono fissati dal Regolamento unico della previdenza forense e la domanda si presenta in via telematica. Non va confuso con la ricongiunzione, che riunisce presso un solo ente contributi effettivamente versati ad altre gestioni.',
  },
  {
    id: 'prev-l1-015',
    materia: 'Deontologia forense',
    difficolta: 1,
    domanda: 'Il contributo di maternità dovuto alla Cassa Forense è:',
    opzioni: [
      'Una percentuale del reddito dovuta dalle sole avvocate',
      'Un importo fisso, determinato ogni anno, dovuto da tutti gli iscritti',
      'Un importo fisso dovuto soltanto dagli iscritti di età inferiore a quarantacinque anni',
      'Una prestazione a carico dello Stato, non un contributo a carico degli iscritti',
    ],
    rispostaCorretta: 1,
    spiegazione: 'Il contributo di maternità è dovuto da tutti gli iscritti in misura fissa, determinata annualmente dalla Cassa: finanzia in regime di solidarietà di categoria l’indennità di maternità spettante alle libere professioniste. Non è commisurato al reddito e non è limitato per genere o per età, proprio perché il rischio coperto è ripartito sull’intera platea degli iscritti: la prestazione che finanzia è quella dell’art. 70 d.lgs. 151/2001, e il contributo è previsto dall’art. 83 dello stesso decreto.',
  },
  {
    id: 'prev-l1-016',
    materia: 'Deontologia forense',
    difficolta: 1,
    domanda: 'L’avvocato iscritto all’albo che, per un’altra attività compatibile con la professione, sia già iscritto a una diversa gestione previdenziale obbligatoria:',
    opzioni: [
      'Può chiedere l’esonero dalla Cassa e versare alla diversa gestione anche i contributi dovuti sul reddito professionale forense',
      'Versa i contributi sul reddito forense alla gestione separata INPS, come chi prima del 2013 restava sotto le soglie della Cassa',
      'Deve cancellarsi dall’albo, perché la doppia copertura previdenziale obbligatoria è di per sé causa di incompatibilità con la professione',
      'È comunque iscritto alla Cassa, perché l’iscrizione segue quella all’albo, e alla Cassa versa i contributi sul reddito forense',
    ],
    rispostaCorretta: 3,
    spiegazione: 'L’art. 21, comma 8, l. 247/2012 lega l’iscrizione alla Cassa all’iscrizione all’albo: è automatica e non lascia all’avvocato alcuna scelta sull’ente di destinazione. La copertura di un’altra gestione obbligatoria, per un’attività compatibile con la professione, non lo esonera: sul reddito professionale forense i contributi vanno alla Cassa, mentre l’altra gestione riguarda l’altra attività. La Cassazione ha ribadito che il contributo è dovuto per effetto della sola iscrizione all’albo (ord. n. 21315/2026). La gestione separata INPS riguardava, prima del 2013, gli avvocati che non erano iscritti alla Cassa (Corte cost. n. 104/2022). Il problema si pone solo per le attività compatibili: il lavoro subordinato, salve le eccezioni di legge, esclude già l’iscrizione all’albo (artt. 18 e 19 l. 247/2012).',
  },
];
