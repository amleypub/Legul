import type { QuizQuestion } from '../../types';

/**
 * Diritto commerciale — Unità 1 · Fondamenti.
 *
 * Materia a scelta dell'orale (d.l. 100/2026, conv. l. 145/2026).
 * Il livello copre l'ossatura: statuto dell'imprenditore, azienda e segni
 * distintivi, concorrenza, tipi societari e loro tratti essenziali.
 *
 * Le domande sul dissesto usano il lessico del Codice della crisi
 * (d.lgs. 14/2019, in vigore dal 15 luglio 2022 e da ultimo modificato
 * dal d.lgs. 136/2024): «liquidazione giudiziale», non «fallimento».
 */
export const commercialeL1: QuizQuestion[] = [
  {
    id: 'comm-l1-001',
    materia: 'Diritto commerciale',
    difficolta: 1,
    domanda:
      'Secondo l’art. 2082 c.c., è imprenditore chi esercita:',
    opzioni: [
      'Abitualmente un’attività di lavoro autonomo prevalentemente personale, anche se priva di organizzazione',
      'Professionalmente un’attività economica organizzata al fine della produzione o dello scambio di beni o servizi',
      'Un’attività commerciale iscritta nel registro delle imprese, a prescindere dall’organizzazione e dall’abitualità',
      'Professionalmente un’attività organizzata, purché a scopo di lucro soggettivo e iscritta nel registro delle imprese',
    ],
    rispostaCorretta: 1,
    spiegazione:
      'L’art. 2082 c.c. richiede quattro requisiti: professionalità (esercizio abituale e non occasionale), economicità (metodo tendenzialmente idoneo a coprire i costi con i ricavi), organizzazione (di capitali e/o lavoro altrui) e destinazione al mercato. L’iscrizione nel registro delle imprese non è elemento costitutivo della qualità di imprenditore.',
  },
  {
    id: 'comm-l1-002',
    materia: 'Diritto commerciale',
    difficolta: 1,
    domanda:
      'Chi è il piccolo imprenditore ai sensi dell’art. 2083 c.c.?',
    opzioni: [
      'Chi nei tre esercizi precedenti ha avuto un attivo non superiore a 300.000 euro e ricavi fino a 200.000 euro',
      'Chi esercita un’attività organizzata prevalentemente con capitale proprio, senza ricorso al credito di terzi',
      'Chi esercita un’attività professionale organizzata prevalentemente con il lavoro proprio e dei componenti della famiglia',
      'Chi esercita un’attività professionale non iscritta nel registro delle imprese e priva di lavoratori dipendenti',
    ],
    rispostaCorretta: 2,
    spiegazione:
      'L’art. 2083 c.c. indica coltivatori diretti, artigiani, piccoli commercianti e chiunque eserciti un’attività professionale organizzata prevalentemente con il lavoro proprio e dei componenti della famiglia. Il criterio è qualitativo: la prevalenza del lavoro personale sul capitale investito e sul lavoro altrui. I limiti quantitativi (attivo, ricavi, debiti) definiscono un’altra figura, l’«impresa minore» dell’art. 2, comma 1, lett. d), del Codice della crisi, e rilevano per l’accesso alla liquidazione giudiziale.',
  },
  {
    id: 'comm-l1-003',
    materia: 'Diritto commerciale',
    difficolta: 1,
    domanda:
      'L’imprenditore agricolo, dopo la riforma del d.lgs. n. 228/2001, è definito dall’art. 2135 c.c. come chi esercita:',
    opzioni: [
      'Coltivazione del fondo e allevamento, purché svolti su un fondo rustico di proprietà dell’imprenditore',
      'Coltivazione, allevamento e trasformazione di prodotti agricoli acquistati in prevalenza da terzi',
      'Coltivazione del fondo e selvicoltura, escluso l’allevamento',
      'Coltivazione del fondo, selvicoltura, allevamento di animali e attività connesse',
    ],
    rispostaCorretta: 3,
    spiegazione:
      'L’art. 2135 c.c. individua le attività agricole essenziali — coltivazione del fondo, selvicoltura, allevamento di animali — e le attività connesse (manipolazione, conservazione, trasformazione, commercializzazione e valorizzazione), purché abbiano ad oggetto prodotti ottenuti prevalentemente dall’esercizio dell’attività principale. La riforma ha eliminato il riferimento allo sfruttamento del fondo, valorizzando il ciclo biologico.',
  },
  {
    id: 'comm-l1-004',
    materia: 'Diritto commerciale',
    difficolta: 1,
    domanda:
      'Che efficacia ha l’iscrizione nella sezione ordinaria del registro delle imprese?',
    opzioni: [
      'Dichiarativa: i fatti iscritti sono opponibili ai terzi, quelli non iscritti no, salvo prova della conoscenza effettiva',
      'Di pubblicità notizia: i fatti iscritti diventano conoscibili, ma l’opponibilità ai terzi non dipende dall’iscrizione',
      'Sanante in via generale: dopo l’iscrizione i vizi dell’atto iscritto non possono più essere fatti valere da nessuno',
      'Costitutiva per ogni impresa: chi esercita un’attività commerciale acquista la qualità di imprenditore con l’iscrizione',
    ],
    rispostaCorretta: 0,
    spiegazione:
      'L’art. 2193 c.c. stabilisce che i fatti dei quali la legge prescrive l’iscrizione, se non iscritti, non possono essere opposti ai terzi, salvo che l’imprenditore provi che questi ne avevano conoscenza; una volta iscritti, l’opponibilità è automatica. L’iscrizione non sana i vizi dell’atto e non ha, di regola, efficacia costitutiva, che ricorre invece per le società di capitali.',
  },
  {
    id: 'comm-l1-005',
    materia: 'Diritto commerciale',
    difficolta: 1,
    domanda:
      'Per quali soggetti l’iscrizione nel registro delle imprese ha efficacia costitutiva?',
    opzioni: [
      'Per tutti gli imprenditori commerciali, che ne acquistano la qualità',
      'Per le società di capitali, che acquistano la personalità giuridica con l’iscrizione',
      'Per le società di persone regolari, che con l’iscrizione ottengono l’autonomia patrimoniale perfetta',
      'Per le società semplici, che con l’iscrizione nella sezione speciale diventano persone giuridiche',
    ],
    rispostaCorretta: 1,
    spiegazione:
      'L’art. 2331 c.c. dispone che con l’iscrizione nel registro delle imprese la società per azioni acquista la personalità giuridica; la regola vale anche per s.r.l. e s.a.p.a. Prima dell’iscrizione, per le operazioni compiute rispondono illimitatamente e solidalmente coloro che hanno agito. Efficacia costitutiva ha anche l’iscrizione della società cooperativa.',
  },
  {
    id: 'comm-l1-006',
    materia: 'Diritto commerciale',
    difficolta: 1,
    domanda:
      'Quali sono le scritture contabili obbligatorie per ogni imprenditore commerciale non piccolo?',
    opzioni: [
      'Il registro dei beni ammortizzabili e il libro cassa',
      'Il solo libro giornale',
      'Il libro giornale e il libro degli inventari',
      'Il libro soci e il libro delle adunanze assembleari',
    ],
    rispostaCorretta: 2,
    spiegazione:
      'L’art. 2214 c.c. impone il libro giornale e il libro degli inventari, oltre alle altre scritture richieste dalla natura e dalle dimensioni dell’impresa, e la conservazione ordinata della corrispondenza. Le scritture vanno conservate per dieci anni dalla data dell’ultima registrazione (art. 2220 c.c.).',
  },
  {
    id: 'comm-l1-007',
    materia: 'Diritto commerciale',
    difficolta: 1,
    domanda:
      'L’institore è:',
    opzioni: [
      'Colui che, senza essere preposto all’impresa, ha il potere continuativo di compiere atti a essa pertinenti',
      'Il commesso cui l’imprenditore affida singole operazioni, con i soli poteri che esse ordinariamente comportano',
      'Il socio accomandante autorizzato a compiere singoli affari per la società in forza di una procura speciale',
      'Colui che è preposto dal titolare all’esercizio dell’impresa, di una sede secondaria o di un ramo particolare',
    ],
    rispostaCorretta: 3,
    spiegazione:
      'L’art. 2203 c.c. definisce institore chi è preposto dal titolare all’esercizio dell’impresa, di una sede secondaria o di un ramo particolare. Può compiere tutti gli atti pertinenti all’esercizio dell’impresa, salvo alienare o ipotecare beni immobili del preponente, se non espressamente autorizzato (art. 2204 c.c.). Va distinto dal procuratore, che ha un potere continuativo di rappresentanza senza essere preposto all’impresa (art. 2209 c.c.), e dal commesso (art. 2210 c.c.).',
  },
  {
    id: 'comm-l1-008',
    materia: 'Diritto commerciale',
    difficolta: 1,
    domanda:
      'Le limitazioni ai poteri dell’institore sono opponibili ai terzi:',
    opzioni: [
      'Solo se iscritte nel registro delle imprese o se si prova che i terzi ne erano a conoscenza',
      'Solo se comunicate per iscritto a ciascun terzo prima della conclusione del singolo affare',
      'Mai, perché i poteri dell’institore sono fissati dalla legge e il preponente non può ridurli',
      'Sempre, se risultano dalla procura firmata dal preponente, anche se non è stata depositata',
    ],
    rispostaCorretta: 0,
    spiegazione:
      'L’art. 2206 c.c. richiede che la procura, con sottoscrizione autenticata, sia depositata per l’iscrizione presso il registro delle imprese; in mancanza, la rappresentanza si reputa generale e le limitazioni non sono opponibili ai terzi se non si prova che questi ne avevano effettiva conoscenza. La stessa regola vale per la revoca (art. 2207 c.c.).',
  },
  {
    id: 'comm-l1-009',
    materia: 'Diritto commerciale',
    difficolta: 1,
    domanda:
      'Che cos’è l’azienda secondo l’art. 2555 c.c.?',
    opzioni: [
      'L’attività economica organizzata che l’imprenditore esercita professionalmente sul mercato',
      'Il complesso dei beni organizzati dall’imprenditore per l’esercizio dell’impresa',
      'L’insieme dei rapporti di lavoro e dei contratti stipulati dall’imprenditore per l’impresa',
      'Il patrimonio dell’imprenditore, compresi i beni personali non destinati all’impresa',
    ],
    rispostaCorretta: 1,
    spiegazione:
      'L’azienda è il complesso dei beni organizzati dall’imprenditore per l’esercizio dell’impresa: un insieme di beni, non un soggetto. L’impresa è l’attività, l’imprenditore il soggetto che la esercita, l’azienda lo strumento. La distinzione è il presupposto della disciplina del trasferimento degli artt. 2556 ss. c.c.',
  },
  {
    id: 'comm-l1-010',
    materia: 'Diritto commerciale',
    difficolta: 1,
    domanda:
      'Per quanto tempo l’alienante di un’azienda commerciale deve astenersi dalla concorrenza?',
    opzioni: [
      'Diciotto mesi dal trasferimento',
      'Tre anni dal trasferimento',
      'Cinque anni dal trasferimento',
      'Dieci anni dal trasferimento',
    ],
    rispostaCorretta: 2,
    spiegazione:
      'L’art. 2557 c.c. vieta all’alienante, per cinque anni dal trasferimento, di iniziare una nuova impresa idonea a sviare la clientela dell’azienda ceduta. Un patto che ampli il divieto è valido purché non impedisca ogni attività professionale dell’alienante e non ecceda comunque i cinque anni.',
  },
  {
    id: 'comm-l1-011',
    materia: 'Diritto commerciale',
    difficolta: 1,
    domanda:
      'Nel trasferimento d’azienda, nei contratti stipulati per l’esercizio dell’azienda che non hanno carattere personale, il terzo contraente:',
    opzioni: [
      'Vede il contratto risolto di diritto, salvo che alienante e acquirente pattuiscano il subentro',
      'Subentra e può recedere entro trenta giorni senza motivo',
      'Resta vincolato verso l’acquirente solo se presta il consenso alla cessione del contratto',
      'Subentra automaticamente e può recedere entro tre mesi per giusta causa',
    ],
    rispostaCorretta: 3,
    spiegazione:
      'L’art. 2558 c.c. prevede, se non è pattuito diversamente, la successione automatica dell’acquirente nei contratti stipulati per l’esercizio dell’azienda che non abbiano carattere personale, senza bisogno del consenso del terzo (che è invece richiesto per la cessione del contratto, art. 1406 c.c.). Il terzo può però recedere entro tre mesi dalla notizia del trasferimento, se sussiste una giusta causa, salvo in tal caso la responsabilità dell’alienante.',
  },
  {
    id: 'comm-l1-012',
    materia: 'Diritto commerciale',
    difficolta: 1,
    domanda:
      'Di quali debiti anteriori risponde l’acquirente dell’azienda commerciale?',
    opzioni: [
      'Dei debiti risultanti dai libri contabili obbligatori',
      'Di tutti i debiti inerenti all’azienda, anche se non risultano dai libri',
      'Dei debiti risultanti dai libri, ma solo se l’alienante è insolvente',
      'Di nessun debito, salvo espresso accollo',
    ],
    rispostaCorretta: 0,
    spiegazione:
      'L’art. 2560 c.c. stabilisce che l’alienante non è liberato dai debiti anteriori se non risulta il consenso dei creditori; nel trasferimento di un’azienda commerciale, l’acquirente risponde in solido dei debiti che risultano dai libri contabili obbligatori, senza beneficio di preventiva escussione dell’alienante. L’iscrizione contabile è quindi condizione della responsabilità dell’acquirente. Per i debiti da lavoro opera la regola speciale dell’art. 2112 c.c.',
  },
  {
    id: 'comm-l1-013',
    materia: 'Diritto commerciale',
    difficolta: 1,
    domanda:
      'La ditta, ai sensi dell’art. 2563 c.c., deve contenere:',
    opzioni: [
      'Il numero di iscrizione al registro delle imprese',
      'Almeno il cognome o la sigla dell’imprenditore',
      'L’indicazione del capitale sociale',
      'La denominazione del comune in cui ha sede l’impresa',
    ],
    rispostaCorretta: 1,
    spiegazione:
      'La ditta è il nome commerciale sotto cui l’imprenditore esercita l’attività e, comunque sia formata, deve contenere almeno il cognome o la sigla dell’imprenditore (principio di verità). Vale inoltre il principio di novità: chi adotta una ditta uguale o simile a quella altrui deve integrarla o modificarla (art. 2564 c.c.).',
  },
  {
    id: 'comm-l1-014',
    materia: 'Diritto commerciale',
    difficolta: 1,
    domanda:
      'Quanto dura la registrazione di un marchio d’impresa e come si conserva?',
    opzioni: [
      'Cinque anni dalla registrazione, rinnovabile una sola volta per un ulteriore quinquennio',
      'Venti anni dal deposito della domanda, non rinnovabili',
      'Dieci anni dalla domanda, rinnovabile indefinitamente per periodi di dieci anni',
      'Fino alla cessazione dell’impresa titolare, purché il marchio sia usato in modo effettivo',
    ],
    rispostaCorretta: 2,
    spiegazione:
      'L’art. 15 del codice della proprietà industriale (d.lgs. n. 30/2005) fissa la durata in dieci anni dalla data di deposito della domanda, e l’art. 16 consente il rinnovo per periodi decennali senza limiti. Il marchio decade però per non uso quinquennale (art. 24 c.p.i.) e per volgarizzazione o decettività sopravvenuta (artt. 13 e 14 c.p.i.). La durata ventennale non rinnovabile è quella del brevetto per invenzione (art. 60 c.p.i.).',
  },
  {
    id: 'comm-l1-015',
    materia: 'Diritto commerciale',
    difficolta: 1,
    domanda:
      'Quale fra questi NON è un atto di concorrenza sleale tipizzato dall’art. 2598 c.c.?',
    opzioni: [
      'L’imitazione servile dei prodotti di un concorrente',
      'L’uso di nomi o segni distintivi idonei a produrre confusione',
      'La diffusione di notizie idonee a determinare il discredito dei prodotti altrui',
      'La pratica di prezzi inferiori a quelli dei concorrenti',
    ],
    rispostaCorretta: 3,
    spiegazione:
      'L’art. 2598 c.c. tipizza tre gruppi: atti di confusione (n. 1), denigrazione e appropriazione di pregi (n. 2), ogni altro mezzo non conforme ai principi della correttezza professionale e idoneo a danneggiare l’altrui azienda (n. 3). La concorrenza sui prezzi è, di per sé, lecita e fisiologica: può diventare illecita solo come vendita sottocosto predatoria, riconducibile alla clausola generale del n. 3.',
  },
  {
    id: 'comm-l1-016',
    materia: 'Diritto commerciale',
    difficolta: 1,
    domanda:
      'Nell’azione per concorrenza sleale, quanto all’elemento soggettivo:',
    opzioni: [
      'La colpa si presume, una volta accertato l’atto di concorrenza sleale',
      'La colpa va provata dall’attore secondo le regole generali dell’art. 2043 c.c.',
      'Occorre la prova del dolo, perché l’illecito presuppone l’intento di nuocere',
      'L’elemento soggettivo è irrilevante, anche ai fini del risarcimento del danno',
    ],
    rispostaCorretta: 0,
    spiegazione:
      'L’art. 2600 c.c. dispone che, accertati gli atti di concorrenza sleale, la colpa si presume. Ne consegue che l’inibitoria e la rimozione degli effetti (art. 2599 c.c.) prescindono dall’elemento soggettivo, mentre per il risarcimento del danno la presunzione agevola l’attore, restando a carico del convenuto la prova contraria.',
  },
  {
    id: 'comm-l1-017',
    materia: 'Diritto commerciale',
    difficolta: 1,
    domanda:
      'La società semplice:',
    opzioni: [
      'Può esercitare qualsiasi attività, commerciale compresa',
      'Non può avere per oggetto l’esercizio di un’attività commerciale',
      'È una società di capitali con capitale minimo ridotto',
      'Acquista personalità giuridica con l’iscrizione nel registro delle imprese',
    ],
    rispostaCorretta: 1,
    spiegazione:
      'L’art. 2249 c.c. riserva la società semplice alle attività non commerciali: tipicamente l’attività agricola e la gestione di patrimoni immobiliari. È il tipo residuale per le attività non commerciali, mentre per quelle commerciali il tipo residuale è la società in nome collettivo.',
  },
  {
    id: 'comm-l1-018',
    materia: 'Diritto commerciale',
    difficolta: 1,
    domanda:
      'Nella società in nome collettivo, il patto che limita la responsabilità di alcuni soci:',
    opzioni: [
      'È opponibile ai terzi che ne abbiano avuto conoscenza, come avviene nella società semplice',
      'È opponibile ai terzi se risulta dall’atto costitutivo iscritto nel registro delle imprese',
      'È nullo e travolge l’intero contratto sociale',
      'Vale solo nei rapporti interni fra i soci e non ha mai effetto nei confronti dei terzi',
    ],
    rispostaCorretta: 3,
    spiegazione:
      'L’art. 2291 c.c. sancisce la responsabilità illimitata e solidale di tutti i soci per le obbligazioni sociali e precisa che il patto contrario non ha effetto nei confronti dei terzi: l’inopponibilità è assoluta e non viene meno né con l’iscrizione né con la conoscenza dei terzi. Diversa è la regola della società semplice, dove il patto che limita la responsabilità dei soci non amministratori è opponibile ai terzi a cui sia stato portato a conoscenza con mezzi idonei (art. 2267 c.c.). Il patto conserva validità nei rapporti interni, regolando la ripartizione finale del peso del debito.',
  },
  {
    id: 'comm-l1-019',
    materia: 'Diritto commerciale',
    difficolta: 1,
    domanda:
      'Nella s.n.c. registrata, il creditore sociale che agisce verso il socio:',
    opzioni: [
      'Può agire solo dopo lo scioglimento della società e la chiusura della liquidazione',
      'Può agire subito, ma il socio può indicare beni sociali su cui soddisfarsi agevolmente',
      'Può aggredirne subito il patrimonio personale, senza alcun limite',
      'Non può pretendere il pagamento se non dopo l’escussione del patrimonio sociale',
    ],
    rispostaCorretta: 3,
    spiegazione:
      'L’art. 2304 c.c. prevede il beneficio di preventiva escussione: nella s.n.c. iscritta i creditori sociali, anche se la società è in liquidazione, non possono pretendere il pagamento dai singoli soci se non dopo l’escussione del patrimonio sociale. Nella società semplice il beneficio opera diversamente, perché è il socio a dover indicare i beni sociali su cui soddisfarsi (art. 2268 c.c.).',
  },
  {
    id: 'comm-l1-020',
    materia: 'Diritto commerciale',
    difficolta: 1,
    domanda:
      'Il socio accomandante di una s.a.s. che compie atti di amministrazione:',
    opzioni: [
      'Assume responsabilità illimitata e solidale verso i terzi e può essere escluso',
      'Diventa accomandatario a tutti gli effetti e acquista di diritto i poteri di gestione',
      'Risponde illimitatamente solo delle obbligazioni nate dagli atti di gestione compiuti',
      'Perde il diritto agli utili dell’esercizio, ma conserva la responsabilità limitata',
    ],
    rispostaCorretta: 0,
    spiegazione:
      'L’art. 2320 c.c. pone il divieto di immistione: l’accomandante non può compiere atti di amministrazione né trattare o concludere affari in nome della società, se non in forza di procura speciale per singoli affari. La violazione comporta responsabilità illimitata e solidale verso i terzi per tutte le obbligazioni sociali, non solo per quelle nate dagli atti compiuti, e la possibilità di esclusione (art. 2286 c.c.). Non lo trasforma però in accomandatario.',
  },
  {
    id: 'comm-l1-021',
    materia: 'Diritto commerciale',
    difficolta: 1,
    domanda:
      'Qual è il capitale sociale minimo di una società per azioni?',
    opzioni: [
      '10.000 euro',
      '50.000 euro',
      '120.000 euro',
      '1 euro',
    ],
    rispostaCorretta: 1,
    spiegazione:
      'L’art. 2327 c.c. fissa in cinquantamila euro il capitale minimo della s.p.a., soglia abbassata dall’originario importo dal d.l. n. 91/2014. All’atto della costituzione va versato almeno il venticinque per cento dei conferimenti in denaro, per intero in caso di società unipersonale (art. 2342 c.c.).',
  },
  {
    id: 'comm-l1-022',
    materia: 'Diritto commerciale',
    difficolta: 1,
    domanda:
      'Il capitale minimo della società a responsabilità limitata:',
    opzioni: [
      'È di 10.000 euro inderogabili, da versare almeno per il venticinque per cento alla costituzione',
      'È di 50.000 euro come nella s.p.a., ma basta versarne un quarto alla sottoscrizione',
      'È di 10.000 euro, ma può essere determinato in misura inferiore, pari almeno a un euro',
      'È di 10.000 euro, e può scendere fino a un euro solo nella s.r.l. semplificata',
    ],
    rispostaCorretta: 2,
    spiegazione:
      'L’art. 2463 c.c. indica in diecimila euro l’ammontare ordinario, ma consente di determinare il capitale in misura inferiore, pari almeno a un euro. In tal caso i conferimenti devono farsi in denaro e versarsi per intero, e va accantonato a riserva legale un quinto degli utili netti finché riserva e capitale non raggiungano diecimila euro.',
  },
  {
    id: 'comm-l1-023',
    materia: 'Diritto commerciale',
    difficolta: 1,
    domanda:
      'La s.r.l. semplificata (art. 2463-bis c.c.) si caratterizza perché:',
    opzioni: [
      'I soci possono essere anche società di capitali, purché il capitale resti inferiore a diecimila euro',
      'L’atto costitutivo può essere redatto per scrittura privata e le sue clausole sono liberamente modificabili',
      'Gli amministratori devono essere scelti fra i soci e il capitale si versa per un quarto presso una banca',
      'I soci devono essere persone fisiche e l’atto costitutivo è redatto secondo un modello standard tipizzato',
    ],
    rispostaCorretta: 3,
    spiegazione:
      'La s.r.l.s. ha capitale da un euro a meno di diecimila, interamente versato in denaro all’organo amministrativo, soci esclusivamente persone fisiche e atto costitutivo redatto per atto pubblico conforme al modello standard tipizzato (d.m. n. 138/2012), le cui clausole sono inderogabili. Dal d.l. n. 76/2013 gli amministratori possono essere anche non soci. L’atto costitutivo e l’iscrizione sono esenti da bollo e diritti di segreteria, e non sono dovuti onorari notarili.',
  },
  {
    id: 'comm-l1-024',
    materia: 'Diritto commerciale',
    difficolta: 1,
    domanda:
      'Nella s.r.l. la partecipazione sociale è rappresentata da:',
    opzioni: [
      'Quote, che non possono costituire oggetto di offerta al pubblico di prodotti finanziari',
      'Azioni nominative, il cui trasferimento si annota nel libro dei soci tenuto dagli amministratori',
      'Azioni di categoria, quando lo statuto attribuisce a singoli soci particolari diritti amministrativi',
      'Quote, che ogni s.r.l. può offrire liberamente al pubblico come prodotti finanziari',
    ],
    rispostaCorretta: 0,
    spiegazione:
      'L’art. 2468 c.c. stabilisce che le partecipazioni dei soci di s.r.l. non possono essere rappresentate da azioni né costituire oggetto di offerta al pubblico di prodotti finanziari. La quota è divisibile e può avere ammontare diverso da socio a socio; una deroga alla regola dell’offerta al pubblico opera per le s.r.l. che siano PMI, ai sensi della disciplina speciale sulle start up e PMI innovative.',
  },
  {
    id: 'comm-l1-025',
    materia: 'Diritto commerciale',
    difficolta: 1,
    domanda:
      'Che cosa NON può essere conferito in una società per azioni?',
    opzioni: [
      'Beni immobili, previa relazione giurata di stima dell’esperto',
      'Prestazioni d’opera o di servizi, anche se assistite da fideiussione',
      'Crediti verso terzi, previa relazione giurata di stima',
      'Beni immateriali come marchi, brevetti e know-how, purché suscettibili di stima',
    ],
    rispostaCorretta: 1,
    spiegazione:
      'L’art. 2342, ultimo comma, c.c. vieta espressamente che formino oggetto di conferimento in s.p.a. le prestazioni di opera o di servizi. Nella s.r.l., invece, l’art. 2464 c.c. le ammette, a condizione che siano garantite da polizza assicurativa o fideiussione bancaria per l’intero valore assegnato.',
  },
  {
    id: 'comm-l1-026',
    materia: 'Diritto commerciale',
    difficolta: 1,
    domanda:
      'I conferimenti di beni in natura in s.p.a. richiedono, di regola:',
    opzioni: [
      'La relazione giurata di un revisore legale scelto dalla società, come per la s.r.l.',
      'L’approvazione del collegio sindacale, che ne attesta il valore nella relazione al bilancio',
      'Una relazione giurata di stima di un esperto designato dal tribunale',
      'Il consenso unanime dei soci',
    ],
    rispostaCorretta: 2,
    spiegazione:
      'L’art. 2343 c.c. impone la relazione giurata di un esperto designato dal tribunale, contenente descrizione dei beni, criteri di valutazione e attestazione che il valore non è inferiore a quello attribuito. Gli amministratori devono poi revisionare le stime entro centottanta giorni. L’art. 2343-ter prevede ipotesi di esonero, ad esempio per valori mobiliari con prezzo medio ponderato di negoziazione.',
  },
  {
    id: 'comm-l1-027',
    materia: 'Diritto commerciale',
    difficolta: 1,
    domanda:
      'Quale materia rientra nella competenza dell’assemblea straordinaria di s.p.a.?',
    opzioni: [
      'La determinazione del compenso dei sindaci',
      'L’approvazione del bilancio',
      'La nomina degli amministratori',
      'Le modificazioni dello statuto',
    ],
    rispostaCorretta: 3,
    spiegazione:
      'L’art. 2365 c.c. riserva all’assemblea straordinaria le modificazioni dello statuto, la nomina, sostituzione e determinazione dei poteri dei liquidatori e le altre materie espressamente attribuite dalla legge. Approvazione del bilancio, nomina e revoca delle cariche e determinazione dei compensi spettano invece all’assemblea ordinaria (art. 2364 c.c.).',
  },
  {
    id: 'comm-l1-028',
    materia: 'Diritto commerciale',
    difficolta: 1,
    domanda:
      'Quanto può durare al massimo l’incarico degli amministratori di s.p.a.?',
    opzioni: [
      'Tre esercizi',
      'Cinque esercizi',
      'A tempo indeterminato',
      'Un esercizio',
    ],
    rispostaCorretta: 0,
    spiegazione:
      'L’art. 2383 c.c. stabilisce che gli amministratori non possono essere nominati per un periodo superiore a tre esercizi e scadono alla data dell’assemblea convocata per l’approvazione del bilancio relativo all’ultimo esercizio della carica. Sono rieleggibili, salvo diversa disposizione statutaria, e revocabili in ogni tempo, salvo il risarcimento se manca la giusta causa.',
  },
  {
    id: 'comm-l1-029',
    materia: 'Diritto commerciale',
    difficolta: 1,
    domanda:
      'Da quanti membri effettivi è composto il collegio sindacale di s.p.a.?',
    opzioni: [
      'Da un sindaco unico o, se lo statuto lo prevede, da tre membri effettivi',
      'Da tre o cinque sindaci effettivi, oltre a due supplenti',
      'Da tre a sette sindaci effettivi, nel numero fissato dallo statuto',
      'Da due sindaci effettivi e due supplenti, tutti revisori legali',
    ],
    rispostaCorretta: 1,
    spiegazione:
      'L’art. 2397 c.c. prevede tre o cinque sindaci effettivi, soci o non soci, e due sindaci supplenti; il contenuto della norma non è stato toccato dal d.lgs. n. 47/2026. Almeno un membro effettivo e uno supplente devono essere revisori legali iscritti nell’apposito registro; gli altri devono essere scelti fra iscritti agli albi professionali individuati dal decreto ministeriale o professori universitari di ruolo in materie economiche o giuridiche. Il sindaco unico è ammesso nella s.r.l. (art. 2477 c.c.), non nella s.p.a.',
  },
  {
    id: 'comm-l1-030',
    materia: 'Diritto commerciale',
    difficolta: 1,
    domanda:
      'Il collegio sindacale di s.p.a. ha il compito di vigilare, fra l’altro, su:',
    opzioni: [
      'La convenienza economica e l’opportunità delle scelte gestionali compiute dagli amministratori delegati',
      'L’osservanza della legge e dello statuto e sull’adeguatezza dell’assetto organizzativo, amministrativo e contabile',
      'La correttezza delle dichiarazioni fiscali dei soci e la solvibilità dei principali clienti della società',
      'La congruità del prezzo di emissione delle nuove azioni, che il collegio fissa in caso di aumento di capitale',
    ],
    rispostaCorretta: 1,
    spiegazione:
      'Dal 29 aprile 2026 i doveri di vigilanza dell’organo di controllo sono disciplinati, per tutti i sistemi di amministrazione e controllo, dall’art. 2396-quinquies c.c., introdotto dal d.lgs. n. 47/2026 (prima erano nell’art. 2403, che ora riguarda il controllo contabile): vigilanza sull’osservanza della legge e dello statuto, sul rispetto dei principi di corretta amministrazione e sull’adeguatezza dell’assetto organizzativo, amministrativo e contabile e sul suo concreto funzionamento, compreso il sistema di controllo interno e di gestione dei rischi. Il controllo non si estende al merito e all’opportunità delle scelte gestionali, coperte dalla business judgment rule.',
  },
  {
    id: 'comm-l1-031',
    materia: 'Diritto commerciale',
    difficolta: 1,
    domanda:
      'La revisione legale dei conti, nelle s.p.a. che non fanno ricorso al mercato del capitale di rischio:',
    opzioni: [
      'È esercitata dal collegio sindacale, salvo che lo statuto la affidi a un revisore esterno',
      'È sempre affidata a una società di revisione iscritta nel registro, designata dal tribunale',
      'Non è obbligatoria se la società non supera per due esercizi consecutivi i limiti per redigere il bilancio abbreviato',
      'Può essere affidata dallo statuto al collegio sindacale, se la società non è tenuta al bilancio consolidato',
    ],
    rispostaCorretta: 3,
    spiegazione:
      'L’art. 2409-bis c.c. attribuisce la revisione legale a un revisore o a una società di revisione, ma consente che lo statuto delle società non tenute alla redazione del bilancio consolidato la affidi al collegio sindacale, purché interamente composto da revisori legali iscritti nel registro. Nelle società con azioni quotate la revisione è sempre esterna.',
  },
  {
    id: 'comm-l1-032',
    materia: 'Diritto commerciale',
    difficolta: 1,
    domanda:
      'Quando è obbligatoria la nomina dell’organo di controllo o del revisore nella s.r.l.?',
    opzioni: [
      'Se è tenuta al bilancio consolidato, controlla una società soggetta a revisione legale o supera per due esercizi uno dei limiti di legge',
      'Solo se lo statuto lo prevede o se lo chiedono tanti soci che rappresentino almeno un terzo del capitale sociale',
      'Se il capitale sociale non è inferiore a quello minimo della s.p.a., pari a cinquantamila euro',
      'Se supera per tre esercizi consecutivi due dei limiti previsti per redigere il bilancio in forma abbreviata',
    ],
    rispostaCorretta: 0,
    spiegazione:
      'L’art. 2477 c.c. impone la nomina quando la società è tenuta alla redazione del bilancio consolidato, controlla una società obbligata alla revisione legale, oppure ha superato per due esercizi consecutivi almeno uno dei limiti di quattro milioni di euro di attivo, quattro milioni di ricavi o venti dipendenti occupati in media. L’obbligo cessa quando per tre esercizi consecutivi nessun limite è superato.',
  },
  {
    id: 'comm-l1-033',
    materia: 'Diritto commerciale',
    difficolta: 1,
    domanda:
      'Dopo l’approvazione del bilancio, quale quota degli utili netti va accantonata a riserva legale?',
    opzioni: [
      'Nessuna: l’accantonamento è sempre facoltativo',
      'Un ventesimo, fino al quinto del capitale sociale',
      'Un decimo, finché la riserva non eguaglia il capitale',
      'Un quinto, fino a metà del capitale sociale',
    ],
    rispostaCorretta: 1,
    spiegazione:
      'L’art. 2430 c.c. impone di dedurre dagli utili netti annuali una somma corrispondente almeno alla ventesima parte, destinata a riserva legale, finché questa non abbia raggiunto il quinto del capitale sociale. Se la riserva diminuisce, l’accantonamento deve riprendere.',
  },
  {
    id: 'comm-l1-034',
    materia: 'Diritto commerciale',
    difficolta: 1,
    domanda:
      'Di quali documenti si compone il bilancio d’esercizio?',
    opzioni: [
      'Di stato patrimoniale, conto economico, nota integrativa e relazione sulla gestione',
      'Di stato patrimoniale, conto economico e relazione del collegio sindacale',
      'Di stato patrimoniale, conto economico, rendiconto finanziario e nota integrativa',
      'Di stato patrimoniale, libro giornale, libro degli inventari e nota integrativa',
    ],
    rispostaCorretta: 2,
    spiegazione:
      'L’art. 2423 c.c. individua stato patrimoniale, conto economico, rendiconto finanziario e nota integrativa. Il rendiconto è stato aggiunto dal d.lgs. n. 139/2015 e non è dovuto dalle società che redigono il bilancio in forma abbreviata (art. 2435-bis c.c.) né dalle micro-imprese (art. 2435-ter c.c.). La relazione sulla gestione è documento distinto e accompagna il bilancio (art. 2428 c.c.).',
  },
  {
    id: 'comm-l1-035',
    materia: 'Diritto commerciale',
    difficolta: 1,
    domanda:
      'La clausola statutaria che attribuisce a un socio tutti gli utili escludendone altri dalle perdite:',
    opzioni: [
      'È valida solo nelle società di persone',
      'È valida se limitata nel tempo',
      'È valida se approvata all’unanimità',
      'È nulla, in quanto patto leonino',
    ],
    rispostaCorretta: 3,
    spiegazione:
      'L’art. 2265 c.c. dichiara nullo il patto con il quale uno o più soci sono esclusi da ogni partecipazione agli utili o alle perdite. La norma, dettata per la società semplice, esprime un principio generale applicabile a tutti i tipi. È invece lecita, secondo la giurisprudenza, la clausola che deroga alla proporzionalità fra conferimento e partecipazione, purché non azzeri il rischio d’impresa.',
  },
  {
    id: 'comm-l1-036',
    materia: 'Diritto commerciale',
    difficolta: 1,
    domanda:
      'Che cosa distingue le azioni di risparmio dalle azioni ordinarie?',
    opzioni: [
      'Sono prive del diritto di voto e dotate di privilegi patrimoniali',
      'Attribuiscono il voto plurimo, fino a dieci voti per azione, nelle sole società non quotate',
      'Sono assegnate gratuitamente ai dipendenti',
      'Danno diritto di voto solo su particolari argomenti, senza alcun privilegio sugli utili',
    ],
    rispostaCorretta: 0,
    spiegazione:
      'Le azioni di risparmio, previste dagli artt. 145 ss. TUF per le sole società con azioni ordinarie quotate, sono prive del diritto di voto e dotate di privilegi di natura patrimoniale. Rientrano nella categoria più ampia delle azioni speciali, che l’art. 2348 c.c. consente di creare con lo statuto, purché tutte le azioni della medesima categoria abbiano uguali diritti.',
  },
  {
    id: 'comm-l1-037',
    materia: 'Diritto commerciale',
    difficolta: 1,
    domanda:
      'Il diritto di opzione in caso di aumento di capitale a pagamento spetta:',
    opzioni: [
      'Ai soli soci, in proporzione alle azioni possedute, esclusi i possessori di obbligazioni convertibili',
      'Ai soci e ai possessori di obbligazioni convertibili, in proporzione alle azioni possedute',
      'Ai soci in parti uguali, indipendentemente dal numero di azioni possedute da ciascuno',
      'Ai soci e ai titolari di strumenti finanziari partecipativi, in proporzione all’apporto',
    ],
    rispostaCorretta: 1,
    spiegazione:
      'L’art. 2441 c.c. attribuisce il diritto di sottoscrivere le azioni di nuova emissione ai soci e ai possessori di obbligazioni convertibili, in proporzione al numero delle azioni possedute. Il diritto può essere escluso o limitato quando l’interesse della società lo esige, con deliberazione approvata da oltre la metà del capitale sociale e sulla base di una relazione degli amministratori sulle ragioni dell’esclusione e sui criteri di determinazione del prezzo.',
  },
  {
    id: 'comm-l1-038',
    materia: 'Diritto commerciale',
    difficolta: 1,
    domanda:
      'Quale evento NON costituisce causa di scioglimento della società di capitali?',
    opzioni: [
      'Il conseguimento dell’oggetto sociale o la sopravvenuta impossibilità di conseguirlo',
      'La riduzione del capitale al di sotto del minimo legale, se non reintegrato o trasformata la società',
      'Il trasferimento della sede legale in altro comune',
      'Il decorso del termine',
    ],
    rispostaCorretta: 2,
    spiegazione:
      'L’art. 2484 c.c. elenca le cause di scioglimento: decorso del termine, conseguimento dell’oggetto o sopravvenuta impossibilità di conseguirlo, impossibilità di funzionamento o continuata inattività dell’assemblea, riduzione del capitale sotto il minimo legale, ipotesi degli artt. 2437-quater e 2473, deliberazione dell’assemblea, altre cause statutarie. Il trasferimento della sede è una semplice modificazione statutaria.',
  },
  {
    id: 'comm-l1-039',
    materia: 'Diritto commerciale',
    difficolta: 1,
    domanda:
      'Se il capitale della s.p.a. si riduce di oltre un terzo per perdite ma resta sopra il minimo legale, gli amministratori devono:',
    opzioni: [
      'Chiedere immediatamente l’apertura della liquidazione giudiziale',
      'Ridurre di propria iniziativa il capitale in proporzione alle perdite accertate',
      'Non fare nulla fino all’approvazione del bilancio successivo',
      'Convocare senza indugio l’assemblea per gli opportuni provvedimenti',
    ],
    rispostaCorretta: 3,
    spiegazione:
      'L’art. 2446 c.c. impone agli amministratori (o al consiglio di gestione) di convocare senza indugio l’assemblea, sottoponendole una relazione sulla situazione patrimoniale. Se entro l’esercizio successivo la perdita non risulta diminuita a meno di un terzo, l’assemblea che approva il bilancio deve ridurre il capitale in proporzione alle perdite accertate.',
  },
  {
    id: 'comm-l1-040',
    materia: 'Diritto commerciale',
    difficolta: 1,
    domanda:
      'Nella società cooperativa vige il principio:',
    opzioni: [
      '«Una testa, un voto»: ogni socio cooperatore ha un voto, qualunque sia la quota',
      'Del voto proporzionale alla quota, temperato da un tetto massimo per ciascun socio',
      'Del voto plurimo per i soci fondatori, fino a dieci voti come nelle s.p.a. non quotate',
      '«Una testa, un voto» per tutti i soci, compresi i finanziatori, senza alcuna eccezione',
    ],
    rispostaCorretta: 0,
    spiegazione:
      'L’art. 2538 c.c. attribuisce a ciascun socio cooperatore un solo voto, qualunque sia il valore della quota o il numero delle azioni possedute. È l’espressione del principio democratico e dello scopo mutualistico, che distingue la cooperativa dalle società lucrative. Le deroghe sono limitate: ai soci cooperatori persone giuridiche l’atto costitutivo può attribuire più voti, ma non oltre cinque (art. 2538 c.c.), e ai soci finanziatori possono spettare più voti, che non possono superare un terzo di quelli spettanti ai soci presenti o rappresentati in assemblea (art. 2526 c.c.).',
  },
  {
    id: 'comm-l1-041',
    materia: 'Diritto commerciale',
    difficolta: 1,
    domanda:
      'Il consorzio, ai sensi dell’art. 2602 c.c., è il contratto con cui più imprenditori:',
    opzioni: [
      'Costituiscono una società di capitali comune, alla quale conferiscono le rispettive aziende per gestirle',
      'Si obbligano a non farsi concorrenza in una zona determinata, senza però istituire alcuna organizzazione comune fra loro',
      'Esercitano in comune un’attività economica allo scopo di dividerne gli utili, rispondendo illimitatamente',
      'Istituiscono un’organizzazione comune per la disciplina o lo svolgimento di determinate fasi delle rispettive imprese',
    ],
    rispostaCorretta: 3,
    spiegazione:
      'L’art. 2602 c.c. definisce il consorzio come il contratto con cui più imprenditori istituiscono un’organizzazione comune per la disciplina o per lo svolgimento di determinate fasi delle rispettive imprese. Si distinguono i consorzi con sola attività interna da quelli con attività esterna, per i quali l’art. 2612 c.c. impone l’iscrizione nel registro delle imprese e la costituzione di un fondo consortile.',
  },
  {
    id: 'comm-l1-042',
    materia: 'Diritto commerciale',
    difficolta: 1,
    domanda:
      'I titoli di credito sono caratterizzati da:',
    opzioni: [
      'Necessaria forma di atto pubblico',
      'Intrasferibilità',
      'Incorporazione, letteralità e autonomia',
      'Accessorietà rispetto al rapporto fondamentale',
    ],
    rispostaCorretta: 2,
    spiegazione:
      'L’incorporazione lega il diritto al documento, sicché la circolazione del titolo trasferisce il diritto; la letteralità limita il contenuto del diritto a quanto risulta dal tenore del titolo; l’autonomia rende la posizione del terzo possessore in buona fede indipendente dai rapporti fra i precedenti portatori. L’art. 1993 c.c. limita le eccezioni opponibili proprio in applicazione di questi principi.',
  },
  {
    id: 'comm-l1-043',
    materia: 'Diritto commerciale',
    difficolta: 1,
    domanda:
      'Quali eccezioni può opporre il debitore al portatore del titolo di credito?',
    opzioni: [
      'Tutte le eccezioni fondate sui rapporti personali con i precedenti portatori, anche verso il portatore in buona fede',
      'Le eccezioni reali e quelle personali al portatore; le altre solo se il portatore conosceva il rapporto sottostante',
      'Solo le eccezioni di forma e di falsità della firma, escluse quelle personali verso lo stesso portatore',
      'Le eccezioni reali e quelle personali al portatore; le altre solo se questi ha agito intenzionalmente a danno del debitore',
    ],
    rispostaCorretta: 3,
    spiegazione:
      'L’art. 1993 c.c. consente le eccezioni di forma, quelle fondate sul contesto letterale del titolo, quelle di falsità della firma, di difetto di capacità o di rappresentanza e di mancanza delle condizioni necessarie per l’esercizio dell’azione (eccezioni reali), oltre a quelle personali al portatore. Le eccezioni fondate su rapporti con i precedenti portatori sono opponibili solo se il possessore, acquistando il titolo, ha agito intenzionalmente a danno del debitore (exceptio doli): la semplice conoscenza del rapporto sottostante non basta.',
  },
  {
    id: 'comm-l1-044',
    materia: 'Diritto commerciale',
    difficolta: 1,
    domanda:
      'La cambiale tratta si distingue dal vaglia cambiario perché:',
    opzioni: [
      'Contiene un ordine di pagamento rivolto a un terzo, e non una promessa di pagamento',
      'Contiene una promessa di pagamento dell’emittente, e non un ordine rivolto a un terzo',
      'Circola solo mediante cessione del credito, mentre il vaglia circola per girata',
      'Non è titolo esecutivo, a differenza del vaglia cambiario regolarmente bollato',
    ],
    rispostaCorretta: 0,
    spiegazione:
      'Nella tratta il traente ordina al trattario di pagare una somma al prenditore; nel vaglia cambiario (pagherò) l’emittente promette di pagare. Entrambe sono titoli di credito all’ordine e, se regolarmente bollate fin dall’origine, titoli esecutivi ai sensi dell’art. 63 del r.d. n. 1669/1933.',
  },
  {
    id: 'comm-l1-045',
    materia: 'Diritto commerciale',
    difficolta: 1,
    domanda:
      'L’assegno bancario:',
    opzioni: [
      'È uno strumento di credito con scadenza differita',
      'È uno strumento di pagamento, sempre pagabile a vista',
      'Può essere emesso senza provvista, purché con il consenso della banca',
      'Non è trasferibile in alcun caso',
    ],
    rispostaCorretta: 1,
    spiegazione:
      'L’art. 31 del r.d. n. 1736/1933 stabilisce che l’assegno bancario è pagabile a vista e che ogni contraria disposizione si ha per non scritta: la postdatazione non incide sulla pagabilità immediata. Presuppone la provvista presso il trattario e una convenzione di assegno; l’emissione senza provvista è illecito amministrativo ai sensi del d.lgs. n. 507/1999.',
  },
  {
    id: 'comm-l1-046',
    materia: 'Diritto commerciale',
    difficolta: 1,
    domanda:
      'Quale soggetto NON può essere assoggettato a liquidazione giudiziale?',
    opzioni: [
      'L’imprenditore individuale commerciale che superi anche una sola delle soglie dimensionali',
      'La società per azioni insolvente, anche se cancellata dal registro da meno di un anno',
      'L’imprenditore commerciale che non superi congiuntamente le soglie dimensionali di legge',
      'La società in nome collettivo insolvente che eserciti un’attività commerciale',
    ],
    rispostaCorretta: 2,
    spiegazione:
      'L’art. 121 CCII riserva la liquidazione giudiziale agli imprenditori commerciali che non dimostrino il possesso congiunto dei requisiti di cui all’art. 2, comma 1, lett. d): attivo patrimoniale non superiore a trecentomila euro, ricavi lordi non superiori a duecentomila euro e debiti anche non scaduti non superiori a cinquecentomila euro. Basta quindi superare una sola soglia per esservi soggetti. La liquidazione giudiziale può essere aperta anche entro un anno dalla cancellazione dal registro delle imprese (art. 33 CCII). Gli imprenditori minori e quelli agricoli accedono alle procedure di composizione delle crisi da sovraindebitamento.',
  },
  {
    id: 'comm-l1-047',
    materia: 'Diritto commerciale',
    difficolta: 1,
    domanda:
      'Come definisce l’insolvenza l’art. 2 del Codice della crisi?',
    opzioni: [
      'Come lo stato che rende probabile l’insolvenza, per l’inadeguatezza dei flussi di cassa prospettici dei dodici mesi successivi',
      'Come la perdita integrale del capitale sociale, non seguita dalla sua ricostituzione o dalla trasformazione',
      'Come l’esistenza di debiti scaduti e non pagati per un ammontare complessivo superiore a trentamila euro',
      'Come lo stato che si manifesta con inadempimenti o altri fatti esteriori dimostrativi dell’incapacità di adempiere regolarmente',
    ],
    rispostaCorretta: 3,
    spiegazione:
      'L’art. 2, comma 1, lett. b), CCII definisce l’insolvenza come lo stato del debitore che si manifesta con inadempimenti od altri fatti esteriori, i quali dimostrino che non è più in grado di soddisfare regolarmente le proprie obbligazioni. È uno stato di impotenza strutturale e non transitoria, distinto dalla crisi, che la lett. a) definisce come lo stato che rende probabile l’insolvenza e si manifesta con l’inadeguatezza dei flussi di cassa prospettici a far fronte alle obbligazioni dei dodici mesi successivi. La soglia dei trentamila euro di debiti scaduti è invece una condizione di procedibilità della liquidazione giudiziale (art. 49, comma 5, CCII).',
  },
  {
    id: 'comm-l1-048',
    materia: 'Diritto commerciale',
    difficolta: 1,
    domanda:
      'La composizione negoziata della crisi (artt. 12 ss. CCII):',
    opzioni: [
      'È un percorso volontario e riservato, in cui l’imprenditore conserva la gestione e si avvale di un esperto indipendente',
      'È una procedura concorsuale giudiziale, che spossessa l’imprenditore e affida l’impresa a un commissario giudiziale',
      'Può essere attivata anche dai creditori, che chiedono al tribunale la nomina di un esperto indipendente',
      'È un percorso volontario, ma l’esperto nominato assume la gestione dell’impresa fino alla chiusura delle trattative',
    ],
    rispostaCorretta: 0,
    spiegazione:
      'La composizione negoziata è uno strumento volontario e stragiudiziale: l’imprenditore in condizioni di squilibrio patrimoniale o economico-finanziario che rendano probabile la crisi o l’insolvenza chiede la nomina di un esperto indipendente tramite la piattaforma telematica nazionale. Conserva la gestione ordinaria e straordinaria dell’impresa e può chiedere al tribunale misure protettive del patrimonio.',
  },
  {
    id: 'comm-l1-049',
    materia: 'Diritto commerciale',
    difficolta: 1,
    domanda:
      'L’art. 2086, comma 2, c.c. impone all’imprenditore che operi in forma societaria o collettiva:',
    opzioni: [
      'Di nominare in ogni caso un collegio sindacale o un revisore legale, indipendentemente dalle dimensioni dell’impresa',
      'Di dotarsi di un assetto organizzativo, amministrativo e contabile adeguato, anche in funzione della rilevazione tempestiva della crisi',
      'Di segnalare all’OCRI ogni indizio di crisi entro sessanta giorni dalla sua rilevazione, a pena di responsabilità',
      'Di aderire a un consorzio di garanzia collettiva dei fidi, per assicurarsi l’accesso al credito in caso di crisi',
    ],
    rispostaCorretta: 1,
    spiegazione:
      'Il comma 2 dell’art. 2086 c.c., introdotto dall’art. 375 del Codice della crisi, impone il dovere di istituire un assetto adeguato alla natura e alle dimensioni dell’impresa, anche in funzione della rilevazione tempestiva della crisi e della perdita della continuità aziendale, e di attivarsi senza indugio per l’adozione di uno degli strumenti previsti dall’ordinamento. È la norma cardine della rilevazione tempestiva della crisi (art. 3 CCII). Le procedure di allerta davanti all’OCRI, previste dal testo originario del Codice, sono state soppresse dal d.lgs. n. 83/2022 e sostituite dalla composizione negoziata.',
  },
  {
    id: 'comm-l1-050',
    materia: 'Diritto commerciale',
    difficolta: 1,
    domanda:
      'La business judgment rule comporta che il giudice:',
    opzioni: [
      'Possa sindacare liberamente la convenienza economica delle scelte, valutandone ex post i risultati conseguiti',
      'Debba esonerare gli amministratori da responsabilità per ogni scelta, anche se assunta senza alcuna istruttoria',
      'Non possa sindacare il merito delle scelte gestionali, salvo che siano irrazionali o assunte senza le cautele e le informazioni necessarie',
      'Non possa sindacare le scelte autorizzate dall’assemblea, che esonerano gli amministratori da ogni responsabilità',
    ],
    rispostaCorretta: 2,
    spiegazione:
      'La regola, di elaborazione giurisprudenziale e coerente con l’art. 2392 c.c., esclude il sindacato sul merito e sull’opportunità delle decisioni imprenditoriali, che restano rischiose per definizione. Resta invece sindacabile il processo decisionale: la scelta manifestamente irrazionale o adottata senza le verifiche e le informazioni che la diligenza richiedeva fonda responsabilità. L’autorizzazione dell’assemblea, quando prevista dallo statuto, non esonera gli amministratori dalla loro responsabilità (art. 2364, comma 1, n. 5, c.c.).',
  },
  {
    id: 'comm-l1-051',
    materia: 'Diritto commerciale',
    difficolta: 1,
    domanda:
      'A quale diligenza sono tenuti gli amministratori di s.p.a. ai sensi dell’art. 2392 c.c.?',
    opzioni: [
      'Alla diligenza del mandatario, cioè del buon padre di famiglia, come prevedeva il testo originario',
      'Alla diligenza minima, perché l’incarico è fiduciario e la responsabilità richiede la colpa grave',
      'All’assenza di dolo o colpa grave, come il prestatore d’opera nei problemi di speciale difficoltà',
      'Alla diligenza richiesta dalla natura dell’incarico e dalle loro specifiche competenze',
    ],
    rispostaCorretta: 3,
    spiegazione:
      'La riforma del 2003 ha sostituito il parametro del mandatario con quello della diligenza richiesta dalla natura dell’incarico e dalle specifiche competenze dell’amministratore, professionalizzando lo standard. La limitazione di responsabilità dell’art. 2236 c.c. non si applica agli amministratori. Il d.lgs. n. 47/2026 ha riscritto l’art. 2392, coordinando la responsabilità solidale degli amministratori con la nuova disciplina delle deleghe e dell’informazione consiliare (artt. 2381-bis e 2381-ter c.c.).',
  },
  {
    id: 'comm-l1-052',
    materia: 'Diritto commerciale',
    difficolta: 1,
    domanda:
      'L’azione sociale di responsabilità contro gli amministratori di s.p.a. è deliberata:',
    opzioni: [
      'Dall’assemblea, anche in occasione dell’approvazione del bilancio, o dal collegio sindacale con la maggioranza dei due terzi',
      'Dal singolo socio, senza bisogno di alcuna deliberazione, come avviene nella società a responsabilità limitata',
      'Dal collegio sindacale in via esclusiva, con deliberazione unanime e previa autorizzazione del tribunale',
      'Dall’assemblea, purché la materia sia indicata nell’ordine del giorno, con la maggioranza dei due terzi del capitale',
    ],
    rispostaCorretta: 0,
    spiegazione:
      'L’art. 2393 c.c. attribuisce la legittimazione all’assemblea, anche se la società è in liquidazione, e consente che l’azione sia promossa entro cinque anni dalla cessazione dalla carica; il comma 3 la attribuisce anche al collegio sindacale con deliberazione assunta a maggioranza dei due terzi dei componenti. L’art. 2393-bis riconosce l’azione alla minoranza qualificata.',
  },
  {
    id: 'comm-l1-053',
    materia: 'Diritto commerciale',
    difficolta: 1,
    domanda:
      'Nella s.r.l., l’azione di responsabilità contro gli amministratori può essere promossa:',
    opzioni: [
      'Solo dall’assemblea dei soci',
      'Da ciascun socio, individualmente',
      'Solo dal collegio sindacale, se nominato',
      'Solo dopo l’apertura della liquidazione giudiziale',
    ],
    rispostaCorretta: 1,
    spiegazione:
      'L’art. 2476, comma 3, c.c. attribuisce a ciascun socio la legittimazione a promuovere l’azione sociale di responsabilità, senza soglie di partecipazione, e a chiedere in via cautelare la revoca degli amministratori in caso di gravi irregolarità. Il comma 6, come modificato dal Codice della crisi, prevede espressamente la responsabilità verso i creditori sociali per l’inosservanza degli obblighi di conservazione del patrimonio.',
  },
  {
    id: 'comm-l1-054',
    materia: 'Diritto commerciale',
    difficolta: 1,
    domanda:
      'Quale fra questi è un sistema alternativo di amministrazione e controllo della s.p.a.?',
    opzioni: [
      'Il sistema assembleare puro, in cui l’assemblea gestisce direttamente l’impresa sociale',
      'Il sistema consortile, con un comitato di gestione nominato dalle imprese consorziate',
      'Il sistema dualistico, con consiglio di sorveglianza e consiglio di gestione',
      'Il sistema monocratico, con amministratore unico e sindaco unico nominati dall’assemblea',
    ],
    rispostaCorretta: 2,
    spiegazione:
      'Accanto al sistema tradizionale (consiglio di amministrazione e collegio sindacale), la riforma del 2003 ha introdotto il sistema dualistico, con consiglio di gestione e consiglio di sorveglianza nominato dall’assemblea, e quello monistico, con consiglio di amministrazione al cui interno opera il comitato per il controllo sulla gestione (art. 2380 c.c.). Il d.lgs. n. 47/2026, in vigore dal 29 aprile 2026, ha tolto dal codice le etichette «dualistico» e «monistico» e le norme di rinvio (artt. 2409-octies e 2409-sexiesdecies), dettando regole comuni agli organi di controllo dei tre sistemi (fra cui gli artt. 2396-quinquies e 2396-sexies c.c.); i due modelli alternativi restano, e le espressioni restano d’uso corrente. Il sindaco unico è ammesso solo nella s.r.l.',
  },
  {
    id: 'comm-l1-055',
    materia: 'Diritto commerciale',
    difficolta: 1,
    domanda:
      'La trasformazione è l’operazione con cui:',
    opzioni: [
      'Il patrimonio di una società è assegnato in tutto o in parte a una o più società beneficiarie',
      'Due società si fondono in un nuovo soggetto, che assume i diritti e gli obblighi di entrambe',
      'Una società cede l’azienda a un’altra, che subentra nei contratti ai sensi dell’art. 2558 c.c.',
      'Una società muta il proprio tipo o la propria causa, conservando i diritti e gli obblighi anteriori',
    ],
    rispostaCorretta: 3,
    spiegazione:
      'L’art. 2498 c.c. sancisce la continuità dei rapporti giuridici: l’ente trasformato conserva i diritti e gli obblighi e prosegue in tutti i rapporti anche processuali anteriori. Accanto alla trasformazione omogenea, la riforma ha disciplinato quella eterogenea da e in società di capitali (artt. 2500-septies e 2500-octies c.c.).',
  },
  {
    id: 'comm-l1-056',
    materia: 'Diritto commerciale',
    difficolta: 1,
    domanda:
      'Entro quanto tempo dall’iscrizione della delibera di fusione i creditori possono fare opposizione?',
    opzioni: [
      'Sessanta giorni',
      'Novanta giorni',
      'Centoventi giorni',
      'Trenta giorni',
    ],
    rispostaCorretta: 0,
    spiegazione:
      'L’art. 2503 c.c. subordina l’attuazione della fusione al decorso di sessanta giorni dall’ultima iscrizione delle delibere, termine entro il quale i creditori anteriori possono proporre opposizione. Il termine non opera se consta il consenso dei creditori, il pagamento dei dissenzienti o il deposito delle somme presso una banca, ovvero se una società di revisione asseveri che la situazione patrimoniale rende non necessarie garanzie.',
  },
  {
    id: 'comm-l1-057',
    materia: 'Diritto commerciale',
    difficolta: 1,
    domanda:
      'Una volta eseguite le iscrizioni dell’atto di fusione, l’invalidità della fusione:',
    opzioni: [
      'Può sempre essere pronunciata, con effetto retroattivo e ricostituzione delle società originarie',
      'Non può più essere pronunciata, salvo il diritto al risarcimento del danno',
      'Può essere pronunciata entro tre anni, ma senza pregiudizio dei diritti acquistati dai terzi',
      'Può essere fatta valere solo dai soci di minoranza che non hanno approvato il progetto',
    ],
    rispostaCorretta: 1,
    spiegazione:
      'L’art. 2504-quater c.c. preclude la declaratoria di invalidità dopo le iscrizioni dell’atto di fusione, salvo il diritto al risarcimento del danno spettante ai soci o ai terzi danneggiati. La norma sacrifica la tutela reale a quella obbligatoria, per garantire la stabilità dell’operazione e la certezza dei rapporti con i terzi.',
  },
  {
    id: 'comm-l1-058',
    materia: 'Diritto commerciale',
    difficolta: 1,
    domanda:
      'Il socio di s.r.l. che non ha consentito al cambiamento dell’oggetto sociale:',
    opzioni: [
      'Non ha alcun rimedio',
      'Può soltanto impugnare la delibera',
      'Ha diritto di recedere dalla società',
      'Deve cedere la propria quota agli altri soci',
    ],
    rispostaCorretta: 2,
    spiegazione:
      'L’art. 2473 c.c. riconosce il diritto di recesso ai soci che non hanno consentito, fra l’altro, al cambiamento dell’oggetto sociale o del tipo, alla fusione o scissione, al trasferimento della sede all’estero, alla revoca dello stato di liquidazione e al compimento di operazioni che comportano una sostanziale modificazione dell’oggetto o dei diritti dei soci. Nella s.p.a. la disciplina corrispondente è quella dell’art. 2437 c.c.',
  },
  {
    id: 'comm-l1-059',
    materia: 'Diritto commerciale',
    difficolta: 1,
    domanda:
      'La società unipersonale a responsabilità limitata:',
    opzioni: [
      'È ammessa, ma l’unico socio risponde sempre illimitatamente delle obbligazioni sociali, come nella s.n.c.',
      'È ammessa solo se l’unico socio è una persona fisica che non sia già socio unico di un’altra società',
      'È ammessa, ma richiede un capitale minimo di cinquantamila euro, interamente versato alla costituzione',
      'È ammessa, ma l’unico socio risponde illimitatamente se non sono rispettati gli obblighi di conferimento e di pubblicità',
    ],
    rispostaCorretta: 3,
    spiegazione:
      'L’art. 2462, comma 2, c.c. prevede che in caso di insolvenza della società l’unico socio risponda illimitatamente quando i conferimenti non siano stati integralmente eseguiti o non sia stata attuata la pubblicità prescritta dall’art. 2470 c.c. Fuori da queste ipotesi opera la regola generale della responsabilità limitata al patrimonio sociale. Le limitazioni del regime anteriore al 2003 (socio unico persona giuridica o già socio unico di altra società) non esistono più.',
  },
  {
    id: 'comm-l1-060',
    materia: 'Diritto commerciale',
    difficolta: 1,
    domanda:
      'Le deliberazioni assembleari contrarie alla legge o allo statuto sono, di regola:',
    opzioni: [
      'Annullabili su impugnazione dei soci assenti, dissenzienti o astenuti, degli amministratori e dei sindaci',
      'Nulle, con impugnazione proponibile da chiunque vi abbia interesse entro tre anni dall’iscrizione',
      'Inefficaci nei confronti dei soli soci assenti o dissenzienti, che non restano vincolati dalla delibera',
      'Annullabili su impugnazione di qualunque socio, anche favorevole, entro un anno dalla deliberazione',
    ],
    rispostaCorretta: 0,
    spiegazione:
      'L’art. 2377 c.c. prevede l’annullabilità come regime ordinario, con impugnazione entro novanta giorni dalla deliberazione da parte dei soci assenti, dissenzienti o astenuti che rappresentino la percentuale di capitale richiesta, oltre che degli amministratori e dell’organo di controllo. La nullità dell’art. 2379 c.c. è riservata ai casi di mancata convocazione, mancanza del verbale e impossibilità o illiceità dell’oggetto.',
  },
  {
    id: 'comm-l1-061',
    materia: 'Diritto commerciale',
    difficolta: 1,
    domanda:
      'Il socio in conflitto di interessi in un’assemblea di s.p.a.:',
    opzioni: [
      'Deve astenersi dal voto, a pena di nullità della deliberazione approvata con il suo voto determinante',
      'Può votare, ma la delibera è impugnabile se il suo voto è stato determinante e la società può subirne danno',
      'Può votare, e la delibera è impugnabile solo se il suo voto ha già cagionato un danno effettivo alla società',
      'Non può in alcun caso votare, né le sue azioni sono computate ai fini della regolare costituzione',
    ],
    rispostaCorretta: 1,
    spiegazione:
      'L’art. 2373 c.c. non impone un obbligo di astensione al socio in conflitto: la deliberazione approvata con il suo voto determinante è impugnabile se può recare danno alla società (prova di resistenza). Un divieto di voto è invece previsto per gli amministratori nelle deliberazioni riguardanti la loro responsabilità e, nel sistema dualistico, per i componenti del consiglio di gestione.',
  },
  {
    id: 'comm-l1-062',
    materia: 'Diritto commerciale',
    difficolta: 1,
    domanda:
      'L’amministratore di s.p.a. portatore di un interesse in una determinata operazione deve:',
    opzioni: [
      'Astenersi in ogni caso dalla deliberazione e dalla riunione, anche se non è amministratore delegato',
      'Chiedere la preventiva autorizzazione dell’assemblea, che delibera sulla convenienza dell’operazione',
      'Dare notizia agli altri amministratori e al collegio sindacale, precisandone natura, termini, origine e portata',
      'Dare notizia agli altri amministratori solo se il suo interesse è in conflitto con quello della società',
    ],
    rispostaCorretta: 2,
    spiegazione:
      'L’art. 2391 c.c. impone all’amministratore di dare notizia di ogni interesse, proprio o di terzi, in una determinata operazione, precisandone natura, termini, origine e portata; se delegato deve astenersi e investire l’organo collegiale. La deliberazione deve motivare le ragioni e la convenienza dell’operazione per la società, e in mancanza è impugnabile se può arrecarle danno.',
  },
];
