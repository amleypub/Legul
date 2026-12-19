import type { QuizQuestion } from '../../types';

/**
 * Diritto commerciale — Unità 2 · Consolidamento.
 *
 * Dal tipo societario al suo funzionamento: quorum e deleghe, patti
 * parasociali, azioni proprie e obbligazioni, principi di redazione del
 * bilancio, operazioni sul capitale, gruppi e direzione e coordinamento,
 * contratti d'impresa e disciplina della concorrenza.
 */
export const commercialeL2: QuizQuestion[] = [
  {
    id: 'comm-l2-001',
    materia: 'Diritto commerciale',
    difficolta: 2,
    domanda:
      'Quale quorum costitutivo è richiesto in prima convocazione per l’assemblea ordinaria di s.p.a.?',
    opzioni: [
      'Nessun quorum: l’assemblea è sempre validamente costituita',
      'Un terzo del capitale sociale',
      'Almeno la metà del capitale sociale',
      'I due terzi del capitale sociale',
    ],
    rispostaCorretta: 2,
    spiegazione:
      'L’art. 2368 c.c. richiede in prima convocazione la presenza di tanti soci che rappresentino almeno la metà del capitale sociale; delibera a maggioranza assoluta dei presenti, salvo maggiore maggioranza statutaria. In seconda convocazione l’assemblea ordinaria delibera qualunque sia la parte di capitale rappresentata (art. 2369 c.c.).',
  },
  {
    id: 'comm-l2-002',
    materia: 'Diritto commerciale',
    difficolta: 2,
    domanda:
      'In seconda convocazione, l’assemblea straordinaria di s.p.a. delibera con il voto favorevole di:',
    opzioni: [
      'La maggioranza assoluta del capitale rappresentato in assemblea, purché sia presente almeno un quinto del capitale sociale',
      'Almeno due terzi del capitale sociale, qualunque sia la parte di capitale rappresentata in assemblea',
      'Almeno un terzo del capitale rappresentato in assemblea, con la presenza di oltre la metà del capitale',
      'Almeno due terzi del capitale rappresentato in assemblea, con la presenza di oltre un terzo del capitale sociale',
    ],
    rispostaCorretta: 3,
    spiegazione:
      'L’art. 2369 c.c. prevede che in seconda convocazione l’assemblea straordinaria sia regolarmente costituita con la partecipazione di oltre un terzo del capitale sociale e deliberi con il voto favorevole di almeno i due terzi del capitale rappresentato in assemblea. Nelle società che non fanno ricorso al mercato del capitale di rischio, per alcune materie (cambiamento dell’oggetto, trasformazione, scioglimento anticipato, proroga, revoca della liquidazione, trasferimento della sede all’estero) è comunque richiesto il voto favorevole di più di un terzo del capitale sociale.',
  },
  {
    id: 'comm-l2-003',
    materia: 'Diritto commerciale',
    difficolta: 2,
    domanda:
      'L’assemblea totalitaria di s.p.a. si ha quando:',
    opzioni: [
      'È rappresentato l’intero capitale sociale e partecipa la maggioranza dei componenti degli organi amministrativo e di controllo',
      'È rappresentato l’intero capitale sociale, anche se non partecipa alcun componente dell’organo amministrativo o di quello di controllo',
      'È rappresentato l’intero capitale sociale e sono presenti tutti gli amministratori e tutti i sindaci effettivi in carica',
      'È rappresentato almeno il novanta per cento del capitale e partecipa la maggioranza degli amministratori e dei sindaci',
    ],
    rispostaCorretta: 0,
    spiegazione:
      'L’art. 2366, comma 4, c.c. consente all’assemblea non convocata di deliberare validamente quando è rappresentato l’intero capitale sociale e partecipa la maggioranza dei componenti degli organi amministrativi e di controllo; ai componenti assenti va data tempestiva comunicazione delle deliberazioni. Ciascun partecipante può opporsi alla discussione degli argomenti sui quali non si ritenga sufficientemente informato. Nella s.r.l. la regola è diversa: occorre che tutti gli amministratori e i sindaci siano presenti o informati e nessuno si opponga (art. 2479-bis c.c.).',
  },
  {
    id: 'comm-l2-004',
    materia: 'Diritto commerciale',
    difficolta: 2,
    domanda:
      'Quali attribuzioni NON possono essere delegate dal consiglio di amministrazione di s.p.a.?',
    opzioni: [
      'La gestione ordinaria, la nomina dei procuratori e la stipulazione dei contratti con i fornitori abituali',
      'La redazione del bilancio, l’aumento delegato di capitale e gli adempimenti in caso di riduzione per perdite',
      'La redazione del bilancio e la convocazione dell’assemblea, mentre l’aumento delegato di capitale è delegabile',
      'La nomina dei direttori generali e dei dirigenti, l’apertura di sedi secondarie e la cessione di beni strumentali',
    ],
    rispostaCorretta: 1,
    spiegazione:
      'Il codice esclude dalla delega le attribuzioni indicate negli artt. 2420-ter (emissione delegata di obbligazioni convertibili), 2423 (redazione del bilancio), 2443 (aumento delegato del capitale), 2446 e 2447 (riduzione per perdite) e 2501-ter e 2506-bis (progetti di fusione e scissione): sono materie che coinvolgono l’integrità del capitale e la struttura della società. Il d.lgs. n. 47/2026, in vigore dal 29 aprile 2026, ha trasferito la disciplina delle deleghe dall’art. 2381 a un nuovo articolo (art. 2381-bis) e ha sottratto alla delega anche le decisioni sull’accesso agli strumenti di regolazione della crisi e dell’insolvenza.',
  },
  {
    id: 'comm-l2-005',
    materia: 'Diritto commerciale',
    difficolta: 2,
    domanda:
      'Rispetto agli organi delegati, il consiglio di amministrazione di s.p.a.:',
    opzioni: [
      'Risponde in ogni caso in solido per gli atti dei delegati, anche se non poteva conoscerli',
      'Perde ogni potere sulle materie delegate finché non revoca la delega con apposita delibera',
      'Conserva il potere di impartire direttive e di avocare a sé operazioni rientranti nella delega',
      'Può impartire direttive ai delegati, ma non avocare a sé le operazioni rientranti nella delega',
    ],
    rispostaCorretta: 2,
    spiegazione:
      'Il consiglio determina il contenuto, i limiti e le modalità della delega, può sempre impartire direttive agli organi delegati e avocare a sé operazioni rientranti nella delega, e valuta l’adeguatezza dell’assetto organizzativo e l’andamento della gestione sulla base delle informazioni ricevute; gli amministratori devono agire in modo informato. La regola era nell’art. 2381, comma 3, c.c.; il d.lgs. n. 47/2026 l’ha trasferita, con la disciplina dell’informazione consiliare, nei nuovi artt. 2381-bis e 2381-ter c.c.',
  },
  {
    id: 'comm-l2-006',
    materia: 'Diritto commerciale',
    difficolta: 2,
    domanda:
      'Nelle società che non fanno ricorso al mercato del capitale di rischio, i patti parasociali:',
    opzioni: [
      'Durano al massimo tre anni e sono rinnovabili alla scadenza; se stipulati a tempo indeterminato sono nulli',
      'Devono essere depositati nel registro delle imprese e sono nulli se la durata pattuita supera i cinque anni',
      'Hanno efficacia reale verso la società e vincolano anche gli acquirenti delle azioni dei paciscenti',
      'Durano al massimo cinque anni; se a tempo indeterminato, ciascun contraente può recedere con preavviso di centottanta giorni',
    ],
    rispostaCorretta: 3,
    spiegazione:
      'L’art. 2341-bis c.c. sottopone a un limite quinquennale i patti che stabilizzano gli assetti proprietari o il governo della società; se la durata pattuita è maggiore, il patto si intende stipulato per cinque anni. I patti a tempo indeterminato sono validi, con recesso e preavviso di centottanta giorni. La pubblicità (art. 2341-ter c.c.) è prevista solo per le società che fanno ricorso al mercato del capitale di rischio; nelle quotate il limite di durata è di tre anni (art. 123 TUF).',
  },
  {
    id: 'comm-l2-007',
    materia: 'Diritto commerciale',
    difficolta: 2,
    domanda:
      'L’efficacia dei patti parasociali è:',
    opzioni: [
      'Meramente obbligatoria fra i paciscenti: la violazione comporta responsabilità contrattuale, non l’invalidità del voto espresso',
      'Reale: vincolano la società, che deve rifiutare l’iscrizione nel libro dei soci dell’acquirente che ha agito in violazione del patto',
      'Obbligatoria, ma il voto espresso in violazione del patto è nullo e rende annullabile la delibera adottata',
      'Subordinata all’approvazione dell’assemblea, che li rende vincolanti anche per i soci che non li hanno sottoscritti',
    ],
    rispostaCorretta: 0,
    spiegazione:
      'I patti parasociali operano sul piano dei rapporti fra i soci che li sottoscrivono e non sono opponibili alla società: il voto espresso in violazione del patto è valido e la delibera non è per ciò impugnabile, residuando il risarcimento del danno ed eventuali penali. È la differenza strutturale rispetto alle clausole statutarie, che hanno efficacia reale.',
  },
  {
    id: 'comm-l2-008',
    materia: 'Diritto commerciale',
    difficolta: 2,
    domanda:
      'L’acquisto di azioni proprie da parte della s.p.a.:',
    opzioni: [
      'È consentito solo agli amministratori, nei limiti del capitale versato e senza alcuna deliberazione dell’assemblea dei soci',
      'È consentito nei limiti degli utili distribuibili e delle riserve disponibili dell’ultimo bilancio approvato, previa autorizzazione assembleare',
      'È consentito nei limiti degli utili distribuibili, previa autorizzazione assembleare, anche per azioni non interamente liberate',
      'È vietato in modo assoluto, salvo che l’acquisto sia autorizzato dal tribunale su istanza degli amministratori, sentito il collegio sindacale',
    ],
    rispostaCorretta: 1,
    spiegazione:
      'L’art. 2357 c.c. consente l’acquisto nei limiti degli utili distribuibili e delle riserve disponibili risultanti dall’ultimo bilancio regolarmente approvato, previa autorizzazione assembleare che ne fissi modalità, numero massimo, durata (non superiore a diciotto mesi) e corrispettivo. Possono essere acquistate solo azioni interamente liberate.',
  },
  {
    id: 'comm-l2-009',
    materia: 'Diritto commerciale',
    difficolta: 2,
    domanda:
      'Il diritto di voto relativo alle azioni proprie possedute dalla società:',
    opzioni: [
      'È esercitato dagli amministratori secondo le istruzioni del consiglio, nell’interesse della società',
      'È sospeso, e le azioni non si computano nel capitale né per la costituzione né per le deliberazioni',
      'È sospeso, ma le azioni sono computate nel capitale ai fini del calcolo dei quorum',
      'È attribuito proporzionalmente agli altri soci, come avviene per il diritto agli utili e di opzione',
    ],
    rispostaCorretta: 2,
    spiegazione:
      'L’art. 2357-ter c.c. sospende il diritto di voto delle azioni proprie, che tuttavia sono computate nel capitale ai fini del calcolo delle quote richieste per la costituzione e per le deliberazioni dell’assemblea. Il diritto agli utili e quello di opzione sono attribuiti proporzionalmente alle altre azioni; va inoltre costituita una riserva indisponibile.',
  },
  {
    id: 'comm-l2-010',
    materia: 'Diritto commerciale',
    difficolta: 2,
    domanda:
      'Quale limite quantitativo incontra l’emissione di obbligazioni da parte della s.p.a.?',
    opzioni: [
      'Il capitale sociale versato ed esistente, risultante dall’ultimo bilancio regolarmente approvato',
      'Il patrimonio netto contabile risultante dall’ultimo bilancio, senza deroghe per le obbligazioni quotate',
      'Il doppio del capitale sociale nominale, anche se non interamente versato, senza alcuna eccezione',
      'Il doppio della somma di capitale sociale, riserva legale e riserve disponibili risultanti dall’ultimo bilancio approvato',
    ],
    rispostaCorretta: 3,
    spiegazione:
      'L’art. 2412 c.c. fissa il limite nel doppio del capitale sociale, della riserva legale e delle riserve disponibili risultanti dall’ultimo bilancio approvato. Il limite non opera, fra l’altro, per le obbligazioni destinate a essere quotate in mercati regolamentati o convertibili in azioni, e può essere superato se le obbligazioni eccedenti sono sottoscritte da investitori professionali soggetti a vigilanza prudenziale. Il riferimento al capitale «versato ed esistente» era quello del testo anteriore alla riforma del 2003.',
  },
  {
    id: 'comm-l2-011',
    materia: 'Diritto commerciale',
    difficolta: 2,
    domanda:
      'Le clausole di prelazione contenute nello statuto di s.p.a.:',
    opzioni: [
      'Sono valide e hanno efficacia reale, essendo opponibili alla società e ai terzi acquirenti',
      'Hanno efficacia solo obbligatoria fra i soci, come i patti parasociali, e non vincolano la società',
      'Sono nulle, perché nella s.p.a. le azioni devono restare liberamente trasferibili',
      'Sono valide, ma il trasferimento fatto in violazione resta opponibile alla società',
    ],
    rispostaCorretta: 0,
    spiegazione:
      'L’art. 2355-bis c.c. consente allo statuto di sottoporre a particolari condizioni il trasferimento delle azioni. Trattandosi di clausole statutarie hanno efficacia reale: il trasferimento in violazione non è opponibile alla società, che può rifiutare l’iscrizione dell’acquirente nel libro soci. Il divieto assoluto di trasferimento è ammesso per un periodo non superiore a cinque anni.',
  },
  {
    id: 'comm-l2-012',
    materia: 'Diritto commerciale',
    difficolta: 2,
    domanda:
      'La clausola di gradimento «mero» (rimessa al puro arbitrio dell’organo sociale):',
    opzioni: [
      'È sempre nulla, perché rimette il trasferimento delle azioni al puro arbitrio dell’organo sociale',
      'È inefficace se non prevede, a carico della società o degli altri soci, un obbligo di acquisto o il diritto di recesso dell’alienante',
      'È valida, purché il diniego sia motivato e comunicato all’alienante entro sessanta giorni, anche se non è previsto alcun obbligo di acquisto',
      'È valida senza condizioni, perché lo statuto può limitare liberamente la circolazione delle azioni',
    ],
    rispostaCorretta: 1,
    spiegazione:
      'L’art. 2355-bis, comma 2, c.c. dispone che le clausole che subordinano il trasferimento al mero gradimento di organi sociali o altri soci sono inefficaci se non prevedono, a carico della società o degli altri soci, un obbligo di acquisto oppure il diritto di recesso dell’alienante. La regola bilancia l’interesse alla stabilità della compagine con il diritto di disinvestire.',
  },
  {
    id: 'comm-l2-013',
    materia: 'Diritto commerciale',
    difficolta: 2,
    domanda:
      'Quale principio di redazione del bilancio impone di tener conto dei rischi e delle perdite di competenza anche se conosciuti dopo la chiusura dell’esercizio?',
    opzioni: [
      'Il principio di prevalenza della forma sulla sostanza',
      'Il principio di continuità',
      'Il principio di prudenza',
      'Il principio di rilevanza',
    ],
    rispostaCorretta: 2,
    spiegazione:
      'L’art. 2423-bis c.c. impone la prudenza, che si traduce nell’iscrizione dei soli utili realizzati alla data di chiusura e nel computo dei rischi e delle perdite di competenza anche se conosciuti dopo la chiusura dell’esercizio. Il n. 1-bis della stessa norma sancisce invece la rilevazione delle voci secondo la sostanza dell’operazione o del contratto.',
  },
  {
    id: 'comm-l2-014',
    materia: 'Diritto commerciale',
    difficolta: 2,
    domanda:
      'La clausola generale di redazione del bilancio (art. 2423 c.c.) impone che esso rappresenti:',
    opzioni: [
      'Il risultato economico secondo le regole fiscali, così da far coincidere utile civilistico e reddito imponibile',
      'La situazione finanziaria di breve periodo, cioè la liquidità disponibile alla chiusura dell’esercizio',
      'Il maggior utile distribuibile ai soci, nel rispetto dei soli limiti posti a tutela del capitale sociale',
      'In modo veritiero e corretto la situazione patrimoniale e finanziaria e il risultato economico dell’esercizio',
    ],
    rispostaCorretta: 3,
    spiegazione:
      'L’art. 2423 c.c. impone chiarezza e rappresentazione veritiera e corretta. Se le informazioni richieste dalle disposizioni di legge non sono sufficienti, occorre fornirne di complementari; se, in casi eccezionali, l’applicazione di una disposizione è incompatibile con la rappresentazione veritiera e corretta, la disposizione va disapplicata, motivando nella nota integrativa e vincolando a riserva non distribuibile l’eventuale utile che ne derivi.',
  },
  {
    id: 'comm-l2-015',
    materia: 'Diritto commerciale',
    difficolta: 2,
    domanda:
      'La riduzione volontaria (reale) del capitale sociale di s.p.a.:',
    opzioni: [
      'Può essere eseguita solo dopo novanta giorni dall’iscrizione della delibera, salvo opposizione dei creditori',
      'Ha effetto immediato con l’iscrizione della delibera, salvo il diritto dei creditori anteriori di chiedere idonee garanzie',
      'Può essere eseguita dopo sessanta giorni dall’iscrizione della delibera, salvo opposizione dei creditori',
      'Richiede la preventiva autorizzazione del tribunale, che verifica la tutela dei creditori anteriori',
    ],
    rispostaCorretta: 0,
    spiegazione:
      'L’art. 2445 c.c. subordina l’esecuzione della riduzione mediante liberazione dei soci dall’obbligo dei versamenti o rimborso del capitale al decorso di novanta giorni dall’iscrizione della deliberazione, termine entro cui i creditori anteriori possono fare opposizione. Il tribunale può comunque disporre l’esecuzione previa idonea garanzia.',
  },
  {
    id: 'comm-l2-016',
    materia: 'Diritto commerciale',
    difficolta: 2,
    domanda:
      'Se per perdite il capitale della s.p.a. scende al di sotto del minimo legale, gli amministratori devono:',
    opzioni: [
      'Attendere l’assemblea di approvazione del bilancio successivo e ridurre il capitale solo se entro allora la perdita non si è ridotta a meno di un terzo',
      'Convocare senza indugio l’assemblea per ridurre il capitale e aumentarlo contestualmente almeno al minimo legale, o per trasformare la società',
      'Ridurre il capitale con decisione dell’organo amministrativo e chiedere ai soci i versamenti fino al minimo legale',
      'Chiedere senza indugio l’apertura della liquidazione giudiziale, perché la perdita prova lo stato di insolvenza',
    ],
    rispostaCorretta: 1,
    spiegazione:
      'L’art. 2447 c.c. impone di convocare senza indugio l’assemblea per deliberare la riduzione del capitale e il contemporaneo aumento a una cifra non inferiore al minimo legale, oppure la trasformazione della società. In mancanza, opera la causa di scioglimento dell’art. 2484, n. 4, c.c. e gli amministratori devono gestire ai soli fini della conservazione dell’integrità e del valore del patrimonio sociale. L’attesa del bilancio successivo è il regime della perdita di oltre un terzo che lascia il capitale sopra il minimo (art. 2446 c.c.). Gli obblighi sono sospesi dal deposito della domanda di accesso agli strumenti di regolazione della crisi indicati dalla legge (per il concordato preventivo, art. 89 CCII).',
  },
  {
    id: 'comm-l2-017',
    materia: 'Diritto commerciale',
    difficolta: 2,
    domanda:
      'La scissione societaria consiste:',
    opzioni: [
      'Nella cessione di un ramo d’azienda a una società terza, verso un corrispettivo in denaro pagato alla società cedente e distribuito ai soci',
      'Nell’assegnazione di tutto o parte del patrimonio a una o più società, le cui partecipazioni spettano di regola ai soci della scissa',
      'Nella suddivisione delle azioni della società in più categorie, dotate di diritti patrimoniali diversi tra loro',
      'Nella liquidazione parziale del patrimonio, con rimborso ai soci della quota corrispondente ai beni venduti',
    ],
    rispostaCorretta: 1,
    spiegazione:
      'L’art. 2506 c.c. distingue la scissione totale, con assegnazione dell’intero patrimonio a più società e conseguente estinzione della scissa, da quella parziale, in cui la scissa sopravvive assegnando parte del patrimonio. Le partecipazioni delle beneficiarie sono di regola assegnate ai soci della scissa, e per questo l’operazione non produce un corrispettivo a favore della società. Fa eccezione la scissione mediante scorporo (art. 2506.1 c.c., introdotto dal d.lgs. n. 19/2023), in cui le partecipazioni delle beneficiarie di nuova costituzione sono assegnate alla stessa società scissa.',
  },
  {
    id: 'comm-l2-018',
    materia: 'Diritto commerciale',
    difficolta: 2,
    domanda:
      'Quando si presume l’esercizio di attività di direzione e coordinamento di società?',
    opzioni: [
      'In capo alla società legata all’altra da un contratto di fornitura in esclusiva o di concessione di vendita',
      'Quando due società hanno in comune la maggioranza degli amministratori, anche senza partecipazioni',
      'In capo a chi dispone di almeno un quinto dei voti nell’assemblea ordinaria, ai sensi dell’art. 2359 c.c.',
      'In capo a chi è tenuto al consolidamento dei loro bilanci o le controlla ai sensi dell’art. 2359 c.c.',
    ],
    rispostaCorretta: 3,
    spiegazione:
      'L’art. 2497-sexies c.c. pone una presunzione relativa a carico di chi è tenuto al consolidamento dei bilanci o esercita il controllo ai sensi dell’art. 2359 c.c. L’art. 2497-septies estende la disciplina a chi eserciti direzione e coordinamento sulla base di un contratto o di clausole statutarie. La presunzione è superabile con prova contraria.',
  },
  {
    id: 'comm-l2-019',
    materia: 'Diritto commerciale',
    difficolta: 2,
    domanda:
      'La responsabilità della società che esercita direzione e coordinamento (art. 2497 c.c.) è esclusa:',
    opzioni: [
      'Quando il danno manca alla luce del risultato complessivo della direzione e coordinamento o è integralmente eliminato con operazioni a ciò dirette',
      'Quando la controllata ha approvato il bilancio senza rilievi, perché l’approvazione libera la capogruppo da ogni responsabilità',
      'Quando la capogruppo detiene meno della metà del capitale della controllata, perché in tal caso manca il controllo di diritto',
      'Quando il danno è compensato da vantaggi che la controllata potrebbe conseguire in futuro, anche se soltanto ipotetici',
    ],
    rispostaCorretta: 0,
    spiegazione:
      'L’art. 2497, comma 1, c.c. codifica la teoria dei «vantaggi compensativi»: non vi è responsabilità quando il danno risulta mancante alla luce del risultato complessivo dell’attività di direzione e coordinamento, oppure è integralmente eliminato anche a seguito di operazioni a ciò dirette. Il socio e il creditore possono agire solo se non sono stati soddisfatti dalla società soggetta alla direzione.',
  },
  {
    id: 'comm-l2-020',
    materia: 'Diritto commerciale',
    difficolta: 2,
    domanda:
      'Ai sensi dell’art. 2359 c.c., si presume l’influenza dominante quando una società dispone, nell’assemblea ordinaria di un’altra:',
    opzioni: [
      'Di almeno un quinto dei voti esercitabili, ovvero di un decimo se l’altra società ha azioni quotate',
      'Della maggioranza dei voti esercitabili, ovvero di voti sufficienti a esercitare un’influenza dominante',
      'Di almeno il novanta per cento dei voti, soglia che fa sorgere l’obbligo di acquisto delle azioni residue',
      'Della maggioranza del capitale sociale, anche se le azioni possedute sono prive del diritto di voto',
    ],
    rispostaCorretta: 1,
    spiegazione:
      'L’art. 2359 c.c. individua tre figure di controllo: di diritto, quando si dispone della maggioranza dei voti esercitabili nell’assemblea ordinaria; di fatto interno, quando si dispone di voti sufficienti a esercitare un’influenza dominante; contrattuale, quando l’influenza dominante deriva da particolari vincoli contrattuali. Distinto è il collegamento, presunto con un quinto dei voti (un decimo per le quotate).',
  },
  {
    id: 'comm-l2-021',
    materia: 'Diritto commerciale',
    difficolta: 2,
    domanda:
      'I finanziamenti dei soci a favore della s.r.l. concessi in situazione di eccessivo squilibrio dell’indebitamento:',
    opzioni: [
      'Si convertono di diritto in capitale sociale all’apertura del concorso, e il socio finanziatore ne riceve azioni o quote di pari valore',
      'Sono postergati agli altri creditori, e i rimborsi eseguiti nell’anno anteriore alla domanda poi seguita dal concorso sono privi di effetto',
      'Sono nulli, e il socio può solo chiedere la restituzione delle somme versate come indebito oggettivo',
      'Godono di privilegio generale sui beni mobili della società, ma sono soddisfatti dopo i crediti di lavoro e quelli dei professionisti',
    ],
    rispostaCorretta: 1,
    spiegazione:
      'L’art. 2467 c.c. posterga il rimborso dei finanziamenti dei soci concessi in presenza di un eccessivo squilibrio dell’indebitamento rispetto al patrimonio netto, o in una situazione finanziaria in cui sarebbe stato ragionevole un conferimento. La regola sulla restituzione dei rimborsi, prima contenuta nello stesso art. 2467, è ora nell’art. 164, comma 2, CCII: sono privi di effetto rispetto ai creditori i rimborsi eseguiti dopo il deposito della domanda cui è seguita l’apertura della procedura concorsuale o nell’anno anteriore. L’art. 2497-quinquies estende la postergazione ai finanziamenti infragruppo.',
  },
  {
    id: 'comm-l2-022',
    materia: 'Diritto commerciale',
    difficolta: 2,
    domanda:
      'I diritti particolari attribuibili al singolo socio di s.r.l. (art. 2468 c.c.) possono riguardare:',
    opzioni: [
      'Il diritto di veto su ogni delibera assembleare, in via generale',
      'L’esenzione dalle perdite',
      'Soltanto la distribuzione degli utili',
      'L’amministrazione della società o la distribuzione degli utili',
    ],
    rispostaCorretta: 3,
    spiegazione:
      'L’art. 2468, comma 3, c.c. consente all’atto costitutivo di attribuire a singoli soci particolari diritti riguardanti l’amministrazione della società o la distribuzione degli utili. Sono diritti soggettivi legati alla persona del socio e, salvo diversa disposizione, modificabili solo con il consenso di tutti i soci. È il tratto personalistico più marcato della s.r.l.',
  },
  {
    id: 'comm-l2-023',
    materia: 'Diritto commerciale',
    difficolta: 2,
    domanda:
      'Il socio di s.r.l. non amministratore ha diritto:',
    opzioni: [
      'Di avere notizie dagli amministratori sullo svolgimento degli affari sociali e di consultare i libri sociali e i documenti relativi all’amministrazione',
      'Di revocare da solo gli amministratori, anche senza giusta causa, con effetto dalla comunicazione della revoca alla società',
      'Di opporsi alle singole operazioni gestorie prima che siano compiute, come il socio della società semplice',
      'Di avere notizie dagli amministratori, ma solo se possiede almeno un decimo del capitale sociale e la società non ha nominato un organo di controllo',
    ],
    rispostaCorretta: 0,
    spiegazione:
      'L’art. 2476, comma 2, c.c. attribuisce ai soci che non partecipano all’amministrazione il diritto di avere dagli amministratori notizie sullo svolgimento degli affari sociali e di consultare, anche tramite professionisti di fiducia, i libri sociali e i documenti relativi all’amministrazione. È un potere di controllo individuale, senza soglie di partecipazione e indipendente dalla nomina dell’organo di controllo. La revoca degli amministratori può essere chiesta da ciascun socio solo in via cautelare al giudice, in caso di gravi irregolarità (art. 2476, comma 3).',
  },
  {
    id: 'comm-l2-024',
    materia: 'Diritto commerciale',
    difficolta: 2,
    domanda:
      'Nella società semplice, salvo patto contrario, l’amministrazione spetta:',
    opzioni: [
      'Congiuntamente a tutti i soci, con necessità del consenso unanime per ogni atto di gestione',
      'Disgiuntamente a ciascun socio, con diritto di opposizione degli altri prima che l’operazione sia compiuta',
      'Disgiuntamente a ciascun socio, senza che gli altri possano opporsi alle operazioni che il socio intende compiere',
      'Al socio che ha conferito di più, con l’obbligo di rendere il conto agli altri soci ogni anno',
    ],
    rispostaCorretta: 1,
    spiegazione:
      'L’art. 2257 c.c. pone come regola l’amministrazione disgiuntiva: ciascun socio amministratore può compiere gli atti di gestione, ma gli altri hanno diritto di opporsi prima che l’operazione sia compiuta, e sull’opposizione decide la maggioranza dei soci calcolata per quote di interesse. L’art. 2258 disciplina in alternativa l’amministrazione congiuntiva.',
  },
  {
    id: 'comm-l2-025',
    materia: 'Diritto commerciale',
    difficolta: 2,
    domanda:
      'L’esclusione del socio da una società di persone è deliberata:',
    opzioni: [
      'Dall’assemblea dei soci a maggioranza calcolata per quote di capitale, con effetto dal giorno della deliberazione',
      'Dal tribunale su domanda di ciascun socio, anche quando la società è composta da più di due soci',
      'Dalla maggioranza dei soci, non computandosi nel numero quello da escludere, e ha effetto decorsi trenta giorni dalla comunicazione',
      'All’unanimità dei soci, compreso quello da escludere, con effetto decorsi sessanta giorni dalla comunicazione',
    ],
    rispostaCorretta: 2,
    spiegazione:
      'L’art. 2287 c.c. attribuisce la decisione alla maggioranza dei soci, computata per teste e senza contare il socio da escludere; la delibera ha effetto trascorsi trenta giorni dalla comunicazione, entro i quali il socio può proporre opposizione al tribunale. Se la società è composta da due soci, l’esclusione è pronunciata dal tribunale su domanda dell’altro.',
  },
  {
    id: 'comm-l2-026',
    materia: 'Diritto commerciale',
    difficolta: 2,
    domanda:
      'Il socio uscente da una società di persone ha diritto:',
    opzioni: [
      'Alla restituzione del conferimento nel suo valore nominale, senza tener conto degli utili e delle perdite maturati',
      'Alla restituzione in natura dei beni conferiti in proprietà, maggiorati della quota degli utili non distribuiti',
      'A una somma pari al valore della quota, calcolato in base all’ultimo bilancio approvato prima della sua uscita dalla società',
      'A una somma di denaro pari al valore della quota, in base alla situazione patrimoniale al giorno in cui si scioglie il rapporto',
    ],
    rispostaCorretta: 3,
    spiegazione:
      'L’art. 2289 c.c. attribuisce al socio uscente o ai suoi eredi il diritto a una somma di denaro corrispondente al valore della quota, calcolato sulla base della situazione patrimoniale della società al giorno dello scioglimento del rapporto, tenendo conto anche dell’esito delle operazioni in corso. La liquidazione va effettuata entro sei mesi.',
  },
  {
    id: 'comm-l2-027',
    materia: 'Diritto commerciale',
    difficolta: 2,
    domanda:
      'Il socio che recede o è escluso da una società di persone risponde:',
    opzioni: [
      'Delle obbligazioni sociali sorte fino al giorno in cui si verifica lo scioglimento del rapporto',
      'Delle sole obbligazioni sociali già scadute al giorno dello scioglimento del rapporto',
      'Di tutte le obbligazioni sociali, anche successive, finché la società non è sciolta e liquidata',
      'Di nessuna obbligazione dal giorno in cui comunica il recesso agli altri soci, anche se sorta prima',
    ],
    rispostaCorretta: 0,
    spiegazione:
      'L’art. 2290 c.c. mantiene la responsabilità del socio uscente per le obbligazioni sorte fino al giorno dello scioglimento del rapporto. Lo scioglimento deve essere portato a conoscenza dei terzi con mezzi idonei; in mancanza, non è opponibile a chi lo ha senza colpa ignorato, e la responsabilità si estende anche alle obbligazioni successive.',
  },
  {
    id: 'comm-l2-028',
    materia: 'Diritto commerciale',
    difficolta: 2,
    domanda:
      'Nella società in accomandita semplice, il venir meno di tutti gli accomandatari:',
    opzioni: [
      'Comporta lo scioglimento immediato della società, senza possibilità di sostituire gli accomandatari',
      'Comporta lo scioglimento della società se entro sei mesi non si provvede alla loro sostituzione',
      'Trasforma automaticamente la società in s.n.c., con responsabilità illimitata degli accomandanti',
      'Comporta lo scioglimento della società se entro un anno non si provvede alla loro sostituzione',
    ],
    rispostaCorretta: 1,
    spiegazione:
      'L’art. 2323 c.c. prevede lo scioglimento se rimangono soltanto soci accomandanti o soltanto accomandatari e non si provvede alla sostituzione entro sei mesi. Nel frattempo gli accomandanti nominano un amministratore provvisorio per il compimento degli atti di ordinaria amministrazione, senza per questo assumere la qualità di accomandatario.',
  },
  {
    id: 'comm-l2-029',
    materia: 'Diritto commerciale',
    difficolta: 2,
    domanda:
      'Il contratto di leasing finanziario, dopo la l. n. 124/2017, è:',
    opzioni: [
      'Un contratto atipico, ancora privo di disciplina legale e regolato soltanto dai principi elaborati dalla giurisprudenza di legittimità',
      'Una vendita con riserva della proprietà, alla cui risoluzione si applica in ogni caso l’art. 1526 c.c.',
      'Un contratto tipizzato, con una definizione legale e una disciplina della risoluzione per inadempimento dell’utilizzatore',
      'Un mutuo di scopo garantito dalla proprietà del bene, regolato dalle norme del testo unico bancario',
    ],
    rispostaCorretta: 2,
    spiegazione:
      'L’art. 1, commi 136 ss., della l. n. 124/2017 ha dato una definizione legale alla locazione finanziaria e ne ha disciplinato la risoluzione per grave inadempimento dell’utilizzatore, individuando la soglia rilevante di mancato pagamento e regolando il conguaglio fra ricavato della vendita del bene e credito residuo del concedente. La disciplina non è retroattiva: per i contratti risolti prima della sua entrata in vigore resta applicabile, al leasing traslativo, l’art. 1526 c.c. (Cass. SU 28 gennaio 2021, n. 2061).',
  },
  {
    id: 'comm-l2-030',
    materia: 'Diritto commerciale',
    difficolta: 2,
    domanda:
      'Nel contratto di affiliazione commerciale (franchising), la l. n. 129/2004 impone:',
    opzioni: [
      'La forma scritta ad probationem e una durata minima di cinque anni, salvo il recesso per giusta causa',
      'La forma dell’atto pubblico e la partecipazione dell’affiliante al capitale sociale dell’affiliato',
      'La forma scritta a pena di nullità e l’esclusiva territoriale a favore dell’affiliato in ogni caso',
      'La forma scritta a pena di nullità e una durata minima idonea all’ammortamento dell’investimento',
    ],
    rispostaCorretta: 3,
    spiegazione:
      'La l. n. 129/2004 richiede la forma scritta a pena di nullità e, per i contratti a tempo determinato, una durata comunque sufficiente all’ammortamento dell’investimento e in ogni caso non inferiore a tre anni. L’esclusiva territoriale non è obbligatoria: il contratto deve indicarla solo se prevista. La legge impone inoltre obblighi informativi precontrattuali: copia del contratto almeno trenta giorni prima e comunicazione di dati sull’affiliante e sulla rete.',
  },
  {
    id: 'comm-l2-031',
    materia: 'Diritto commerciale',
    difficolta: 2,
    domanda:
      'L’abuso di dipendenza economica (art. 9 l. n. 192/1998):',
    opzioni: [
      'È vietato nei rapporti fra imprese e comporta la nullità del patto attraverso cui si realizza',
      'È vietato solo se l’impresa che abusa detiene una posizione dominante nel mercato rilevante',
      'Riguarda solo i contratti con i consumatori e comporta l’inefficacia della clausola abusiva',
      'È lecito se la clausola squilibrata è stata approvata specificamente per iscritto dall’impresa debole',
    ],
    rispostaCorretta: 0,
    spiegazione:
      'L’art. 9 della l. n. 192/1998 vieta l’abuso dello stato di dipendenza economica di un’impresa cliente o fornitrice, cioè della situazione in cui un’impresa sia in grado di determinare un eccessivo squilibrio di diritti e obblighi. Il patto attraverso cui si realizza l’abuso è nullo e il giudice ordinario conosce delle azioni inibitorie e risarcitorie. La dipendenza economica prescinde dalla posizione dominante rilevante ai fini antitrust; la l. n. 118/2022 l’ha presunta, salvo prova contraria, per le imprese che usano i servizi di una piattaforma digitale determinante per raggiungere utenti o fornitori.',
  },
  {
    id: 'comm-l2-032',
    materia: 'Diritto commerciale',
    difficolta: 2,
    domanda:
      'Le intese restrittive della concorrenza, ai sensi della l. n. 287/1990:',
    opzioni: [
      'Sono valide se comunicate preventivamente all’Autorità garante, che ne verifica la compatibilità con il mercato',
      'Sono vietate e nulle a ogni effetto se hanno per oggetto o per effetto di restringere o falsare in modo consistente la concorrenza',
      'Sono vietate solo se concluse fra imprese di grandi dimensioni, e la sanzione è esclusivamente amministrativa',
      'Sono vietate, ma restano valide fra le parti: la violazione comporta soltanto le sanzioni pecuniarie irrogate dall’Autorità garante',
    ],
    rispostaCorretta: 1,
    spiegazione:
      'L’art. 2 della l. n. 287/1990 vieta le intese fra imprese che abbiano per oggetto o per effetto di impedire, restringere o falsare in maniera consistente il gioco della concorrenza nel mercato nazionale o in una sua parte rilevante, e ne sancisce la nullità a ogni effetto. È l’omologo interno dell’art. 101 TFUE, che opera quando l’intesa pregiudica il commercio fra Stati membri.',
  },
  {
    id: 'comm-l2-033',
    materia: 'Diritto commerciale',
    difficolta: 2,
    domanda:
      'L’abuso di posizione dominante:',
    opzioni: [
      'Consiste nel semplice fatto di detenere una posizione dominante, vietata anche se non ne viene fatto alcun abuso',
      'È sanzionato solo se produce un danno ai consumatori finali, accertato dal giudice ordinario con sentenza definitiva',
      'Presuppone la posizione dominante e un suo sfruttamento abusivo, ad esempio con prezzi ingiustificatamente gravosi o condizioni discriminatorie',
      'Presuppone un monopolio legale e riguarda solo le imprese pubbliche o concessionarie di servizi pubblici',
    ],
    rispostaCorretta: 2,
    spiegazione:
      'L’art. 3 della l. n. 287/1990, come l’art. 102 TFUE, non vieta la posizione dominante ma il suo sfruttamento abusivo: imporre prezzi o condizioni ingiustificatamente gravose, impedire o limitare la produzione, applicare condizioni dissimili per prestazioni equivalenti, subordinare la conclusione dei contratti a prestazioni supplementari estranee.',
  },
  {
    id: 'comm-l2-034',
    materia: 'Diritto commerciale',
    difficolta: 2,
    domanda:
      'Chi ha subito un danno da una violazione del diritto della concorrenza:',
    opzioni: [
      'Può agire solo davanti all’Autorità garante, che liquida il risarcimento nel provvedimento sanzionatorio',
      'Può agire davanti al giudice di pace o al tribunale secondo il valore, senza alcuna presunzione di danno',
      'Deve attendere che la decisione dell’Autorità sia confermata dal giudice amministrativo, a pena di improcedibilità della domanda',
      'Può agire per il risarcimento davanti alle sezioni specializzate in materia di impresa, secondo il d.lgs. n. 3/2017',
    ],
    rispostaCorretta: 3,
    spiegazione:
      'Il d.lgs. n. 3/2017, attuativo della direttiva 2014/104/UE, disciplina le azioni risarcitorie per violazione del diritto della concorrenza: competenza delle sezioni specializzate in materia di impresa, presunzione relativa di danno per i cartelli, effetto vincolante della decisione definitiva dell’Autorità quanto all’accertamento della violazione, regole su prescrizione e accesso alle prove.',
  },
  {
    id: 'comm-l2-035',
    materia: 'Diritto commerciale',
    difficolta: 2,
    domanda:
      'Il marchio è nullo per difetto di capacità distintiva quando:',
    opzioni: [
      'È costituito esclusivamente da denominazioni generiche del prodotto o indicazioni descrittive',
      'È costituito da un termine di fantasia privo di qualsiasi collegamento con il prodotto',
      'È composto da più parole o da una combinazione di parole, numeri ed elementi figurativi',
      'È costituito da un nome geografico usato in senso evocativo e non descrittivo della provenienza',
    ],
    rispostaCorretta: 0,
    spiegazione:
      'L’art. 13 c.p.i. esclude la registrazione dei segni privi di carattere distintivo, in particolare di quelli costituiti esclusivamente da denominazioni generiche di prodotti o servizi o da indicazioni descrittive. Il difetto può però essere superato dal secondary meaning, cioè dall’acquisto di capacità distintiva a seguito dell’uso; simmetricamente, il marchio decade se divenuto denominazione generica.',
  },
  {
    id: 'comm-l2-036',
    materia: 'Diritto commerciale',
    difficolta: 2,
    domanda:
      'Il marchio che gode di rinomanza è tutelato:',
    opzioni: [
      'Solo per prodotti identici o affini a quelli registrati, secondo il principio di specialità che vale per ogni marchio',
      'Anche per prodotti non affini, quando l’uso del segno consenta di trarre indebito vantaggio dal carattere distintivo o rechi pregiudizio allo stesso',
      'Anche per prodotti non affini, ma solo se il marchio è registrato come marchio dell’Unione europea presso l’EUIPO',
      'Per un periodo illimitato, senza obbligo di rinnovo, finché la rinomanza persiste presso il pubblico di riferimento',
    ],
    rispostaCorretta: 1,
    spiegazione:
      'L’art. 20, comma 1, lett. c), c.p.i. estende la tutela del marchio rinomato oltre il principio di specialità: il titolare può vietare l’uso di un segno identico o simile anche per prodotti o servizi non affini, se ciò consente di trarre indebito vantaggio dal carattere distintivo o dalla rinomanza del marchio, o reca pregiudizio agli stessi.',
  },
  {
    id: 'comm-l2-037',
    materia: 'Diritto commerciale',
    difficolta: 2,
    domanda:
      'La cessione del marchio, nel diritto vigente:',
    opzioni: [
      'È ammessa solo insieme all’azienda o a un suo ramo, come prevede il codice della proprietà industriale',
      'Richiede l’autorizzazione dell’Ufficio italiano brevetti e marchi, che ne verifica la non decettività',
      'È ammessa anche separatamente dall’azienda, purché non ne derivi inganno per il pubblico',
      'È ammessa anche senza l’azienda, ma solo per la totalità dei prodotti per cui il marchio è registrato',
    ],
    rispostaCorretta: 2,
    spiegazione:
      'L’art. 23 c.p.i. consente il trasferimento e la licenza del marchio per la totalità o per parte dei prodotti o servizi, anche indipendentemente dal trasferimento dell’azienda. Il limite è il divieto di inganno: dal trasferimento o dalla licenza non deve derivare inganno per il pubblico nei caratteri dei prodotti o servizi essenziali nell’apprezzamento dei consumatori. Il vincolo della cessione insieme all’azienda, previsto dal testo originario dell’art. 2573 c.c., è caduto con la riforma del d.lgs. n. 480/1992.',
  },
  {
    id: 'comm-l2-038',
    materia: 'Diritto commerciale',
    difficolta: 2,
    domanda:
      'Il brevetto per invenzione industriale ha una durata:',
    opzioni: [
      'Di dieci anni dalla domanda, rinnovabile per periodi decennali senza limiti',
      'Di venti anni dalla concessione del brevetto, rinnovabile una sola volta',
      'Di dieci anni dalla domanda, non rinnovabile, come il modello di utilità',
      'Di venti anni dalla data di deposito della domanda, non rinnovabile',
    ],
    rispostaCorretta: 3,
    spiegazione:
      'L’art. 60 c.p.i. fissa la durata in venti anni dalla data di deposito della domanda, senza possibilità di rinnovo. Il modello di utilità dura invece dieci anni (art. 85 c.p.i.) e il marchio dieci anni rinnovabili. Requisiti di brevettabilità sono novità, attività inventiva, industrialità e liceità (artt. 45 ss. c.p.i.). Per i medicinali e i prodotti fitosanitari è previsto il certificato complementare di protezione, che estende la copertura entro i limiti fissati dalla normativa europea.',
  },
  {
    id: 'comm-l2-039',
    materia: 'Diritto commerciale',
    difficolta: 2,
    domanda:
      'Quale organo ha competenza per le controversie in materia di proprietà industriale e di concorrenza?',
    opzioni: [
      'Le sezioni specializzate in materia di impresa',
      'Il tribunale amministrativo regionale del Lazio',
      'La Corte d’appello, in unico grado di merito',
      'Il giudice di pace, se il valore è modesto',
    ],
    rispostaCorretta: 0,
    spiegazione:
      'Il d.lgs. n. 168/2003, come modificato dal d.l. n. 1/2012, attribuisce alle sezioni specializzate in materia di impresa le controversie in materia di proprietà industriale e intellettuale, di concorrenza sleale interferente con la proprietà industriale, di antitrust, oltre a quelle societarie relative alle società di capitali e ai contratti pubblici sopra soglia europea.',
  },
  {
    id: 'comm-l2-040',
    materia: 'Diritto commerciale',
    difficolta: 2,
    domanda:
      'Il patto di non concorrenza fra imprenditori (art. 2596 c.c.):',
    opzioni: [
      'È valido solo se circoscritto insieme a una zona e a un’attività, e per non più di tre anni',
      'È valido se circoscritto a una determinata zona o attività e comunque per un periodo non superiore a cinque anni',
      'È valido senza limiti di durata, purché sia pattuito un corrispettivo a favore dell’obbligato',
      'È nullo se non stipulato per atto pubblico, e la nullità travolge anche l’intero contratto di cui il patto fa parte',
    ],
    rispostaCorretta: 1,
    spiegazione:
      'L’art. 2596 c.c. richiede la prova per iscritto e impone che il patto sia circoscritto a una determinata zona o a una determinata attività; la durata non può eccedere i cinque anni e, se il termine pattuito è maggiore o indeterminato, il patto vale per cinque anni. La disciplina è distinta da quella del patto di non concorrenza nel lavoro subordinato (art. 2125 c.c.).',
  },
  {
    id: 'comm-l2-041',
    materia: 'Diritto commerciale',
    difficolta: 2,
    domanda:
      'Le start-up innovative, ai sensi del d.l. n. 179/2012:',
    opzioni: [
      'Sono esonerate da ogni obbligo contabile e dalla redazione del bilancio d’esercizio per i primi cinque anni dalla loro iscrizione nella sezione speciale',
      'Devono costituirsi necessariamente in forma di s.p.a., con capitale interamente versato in denaro',
      'Godono di deroghe alla disciplina societaria ordinaria, fra cui la possibilità per le s.r.l. di creare categorie di quote con diritti diversi',
      'Non possono avere lavoratori dipendenti, e i soci devono svolgere personalmente l’attività di ricerca',
    ],
    rispostaCorretta: 2,
    spiegazione:
      'Il d.l. n. 179/2012 prevede per le start-up innovative iscritte nella sezione speciale del registro delle imprese una serie di deroghe: possibilità per le s.r.l. di creare categorie di quote con diritti diversi e anche prive del diritto di voto, offerta al pubblico delle quote tramite portali di equity crowdfunding, disciplina agevolata in caso di perdite e strumenti di incentivazione del personale. Alcune deroghe (categorie di quote, offerta al pubblico) sono state poi estese a tutte le s.r.l. PMI (d.l. n. 50/2017).',
  },
  {
    id: 'comm-l2-042',
    materia: 'Diritto commerciale',
    difficolta: 2,
    domanda:
      'La società benefit, introdotta dalla l. n. 208/2015:',
    opzioni: [
      'È un nuovo tipo societario autonomo, disciplinato da norme proprie e alternativo alla s.p.a. e alla s.r.l.',
      'È un ente senza scopo di lucro, iscritto nel Registro unico nazionale del Terzo settore come impresa sociale',
      'È una qualifica riservata alle s.p.a., che le esenta integralmente dalle imposte sugli utili reinvestiti',
      'È una qualifica che società di qualunque tipo possono assumere, perseguendo, oltre allo scopo di lucro, finalità di beneficio comune',
    ],
    rispostaCorretta: 3,
    spiegazione:
      'La società benefit (l. n. 208/2015, commi 376-384) non è un tipo autonomo: qualunque società può assumerne la qualifica indicando nell’oggetto sociale le finalità di beneficio comune. Gli amministratori devono bilanciare l’interesse dei soci con quello degli altri portatori di interesse, va individuato un responsabile dell’impatto e redatta una relazione annuale sul perseguimento del beneficio comune, allegata al bilancio. Non va confusa con l’impresa sociale (d.lgs. n. 112/2017), che non persegue lo scopo di lucro.',
  },
  {
    id: 'comm-l2-043',
    materia: 'Diritto commerciale',
    difficolta: 2,
    domanda:
      'Il contratto di rete d’imprese:',
    opzioni: [
      'Può acquistare soggettività giuridica, se ha fondo patrimoniale e organo comune e si iscrive nella sezione ordinaria del registro',
      'È riservato alle imprese agricole e artigiane, che vi mettono in comune la produzione per accedere ai contributi pubblici regionali',
      'Sostituisce il consorzio con attività esterna, abrogato dal d.l. n. 5/2009 che ha introdotto la rete d’imprese',
      'Determina sempre la nascita di un nuovo soggetto giuridico, da iscrivere nella sezione ordinaria del registro delle imprese',
    ],
    rispostaCorretta: 0,
    spiegazione:
      'Il contratto di rete, disciplinato dal d.l. n. 5/2009, consente a più imprenditori di collaborare, scambiarsi informazioni o prestazioni ed esercitare in comune attività rientranti nel proprio oggetto. Può restare un contratto plurilaterale privo di soggettività (rete-contratto) o acquistarla (rete-soggetto), quando sia dotata di fondo patrimoniale comune e organo comune e sia iscritta nella sezione ordinaria del registro delle imprese.',
  },
  {
    id: 'comm-l2-044',
    materia: 'Diritto commerciale',
    difficolta: 2,
    domanda:
      'Nell’associazione in partecipazione, dopo il d.lgs. n. 81/2015:',
    opzioni: [
      'L’apporto dell’associato persona fisica può consistere anche in una prestazione di lavoro, purché non esclusiva',
      'L’apporto dell’associato persona fisica non può consistere, nemmeno in parte, in una prestazione di lavoro',
      'L’associato risponde delle perdite anche oltre il valore dell’apporto, salvo patto contrario fatto per iscritto',
      'L’associato ha diritto di amministrare l’impresa insieme all’associante, se il suo apporto è prevalente',
    ],
    rispostaCorretta: 1,
    spiegazione:
      'L’art. 53 del d.lgs. n. 81/2015 ha modificato l’art. 2549 c.c. vietando che, quando l’associato è una persona fisica, l’apporto consista anche solo in parte in una prestazione di lavoro; sono fatti salvi, fino alla loro cessazione, soltanto i contratti in essere all’entrata in vigore della norma. Il limite di tre associati e l’eccezione per i familiari, introdotti dalla l. n. 92/2012, non esistono più. Resta ferma la regola per cui l’associato partecipa alle perdite nei limiti dell’apporto (art. 2553 c.c.), mentre la gestione spetta all’associante (art. 2552 c.c.).',
  },
  {
    id: 'comm-l2-045',
    materia: 'Diritto commerciale',
    difficolta: 2,
    domanda:
      'Nel contratto di agenzia, l’indennità di fine rapporto:',
    opzioni: [
      'È determinata liberamente dalle parti, anche in misura inferiore a quella legale e a svantaggio dell’agente',
      'Spetta sempre alla cessazione del rapporto, anche se il contratto è sciolto per un inadempimento imputabile all’agente, nella misura fissata dagli accordi collettivi',
      'Spetta se l’agente ha procurato nuovi clienti o sviluppato sensibilmente gli affari esistenti e il preponente ne trae ancora sostanziali vantaggi',
      'È esclusa in ogni caso di recesso del preponente, salvo che il contratto preveda espressamente il contrario',
    ],
    rispostaCorretta: 2,
    spiegazione:
      'L’art. 1751 c.c. subordina l’indennità a un duplice presupposto: l’apporto di nuovi clienti o il sensibile sviluppo degli affari con quelli esistenti, e la permanenza di sostanziali vantaggi per il preponente, con verifica di equità. L’indennità non è dovuta se il preponente risolve per fatto imputabile all’agente o se questi recede senza giusta causa; la disposizione è inderogabile a svantaggio dell’agente.',
  },
  {
    id: 'comm-l2-046',
    materia: 'Diritto commerciale',
    difficolta: 2,
    domanda:
      'La clausola compromissoria contenuta nello statuto di una società che non fa ricorso al mercato del capitale di rischio (art. 838-bis c.p.c.):',
    opzioni: [
      'Vincola solo i soci che l’hanno approvata, e non anche quelli entrati successivamente nella società',
      'Può prevedere la nomina degli arbitri da parte dei soci di maggioranza, purché il presidente del collegio sia scelto dal tribunale',
      'È ammessa solo nelle società di persone, mentre è vietata in ogni società di capitali',
      'Deve prevedere che la nomina di tutti gli arbitri sia effettuata da un soggetto estraneo alla società, a pena di nullità',
    ],
    rispostaCorretta: 3,
    spiegazione:
      'L’arbitrato societario, già disciplinato dagli artt. 34 ss. del d.lgs. n. 5/2003, è stato trasferito dal d.lgs. n. 149/2022 negli artt. 838-bis ss. c.p.c. con contenuto sostanzialmente invariato. La clausola compromissoria statutaria deve conferire, a pena di nullità, il potere di nomina di tutti gli arbitri a un soggetto estraneo alla società, a presidio dell’imparzialità del collegio; è vincolante per la società e per tutti i soci, compresi quelli la cui qualità è oggetto della controversia. È esclusa per le società che fanno ricorso al mercato del capitale di rischio e per le controversie non disponibili.',
  },
  {
    id: 'comm-l2-047',
    materia: 'Diritto commerciale',
    difficolta: 2,
    domanda:
      'La denuncia al tribunale per gravi irregolarità degli amministratori di s.p.a. (già art. 2409 c.c.):',
    opzioni: [
      'Può essere proposta dai soci titolari del decimo del capitale e dall’organo di controllo, per fondato sospetto di gravi irregolarità che possono arrecare danno',
      'Può essere proposta da ciascun socio, qualunque sia la sua partecipazione al capitale, anche per irregolarità che non possono arrecare alcun danno',
      'Può essere proposta solo dal pubblico ministero, su segnalazione dei soci che rappresentino il decimo del capitale sociale',
      'Può essere proposta solo dall’organo di controllo, dopo aver ricevuto la denuncia dei soci titolari del ventesimo del capitale',
    ],
    rispostaCorretta: 0,
    spiegazione:
      'La legittimazione spetta ai soci che rappresentino almeno il decimo del capitale sociale (un ventesimo nelle società che fanno ricorso al mercato del capitale di rischio, o la minor quota prevista dallo statuto), all’organo di controllo e, nelle società aperte, al pubblico ministero. Il tribunale può disporre l’ispezione, adottare provvedimenti provvisori, revocare amministratori e sindaci e nominare un amministratore giudiziario. Il Codice della crisi ne ha esteso l’applicabilità alle s.r.l., anche prive di organo di controllo (art. 2477 c.c.). L’art. 2409 c.c. è stato abrogato dal d.lgs. n. 47/2026, in vigore dal 29 aprile 2026, che ne ha trasferito il contenuto, sostanzialmente invariato, fra le norme comuni sugli organi di controllo (art. 2396-quater c.c.).',
  },
  {
    id: 'comm-l2-048',
    materia: 'Diritto commerciale',
    difficolta: 2,
    domanda:
      'Verificatasi una causa di scioglimento, gli amministratori conservano il potere di gestire la società:',
    opzioni: [
      'Con pieni poteri di gestione fino alla nomina dei liquidatori, senza alcuna responsabilità aggiuntiva',
      'Ai soli fini della conservazione dell’integrità e del valore del patrimonio sociale',
      'Con il solo divieto di intraprendere nuove operazioni, secondo la regola anteriore al 2003',
      'In nessun caso: i poteri passano subito al collegio sindacale fino alla nomina dei liquidatori',
    ],
    rispostaCorretta: 1,
    spiegazione:
      'L’art. 2486 c.c. limita i poteri degli amministratori, dal verificarsi della causa di scioglimento, alla sola conservazione dell’integrità e del valore del patrimonio sociale; la violazione fonda responsabilità verso società, soci, creditori e terzi. Il comma 3, introdotto dal Codice della crisi, presume che il danno corrisponda alla differenza fra i patrimoni netti alle due date rilevanti, salva prova contraria.',
  },
  {
    id: 'comm-l2-049',
    materia: 'Diritto commerciale',
    difficolta: 2,
    domanda:
      'Dopo la cancellazione della società dal registro delle imprese, i creditori insoddisfatti:',
    opzioni: [
      'Possono agire contro i soci senza limiti, perché la cancellazione li rende illimitatamente responsabili dei debiti sociali',
      'Non hanno più alcuna azione, perché la cancellazione estingue la società e con essa i debiti rimasti insoddisfatti',
      'Possono agire contro i soci fino alle somme riscosse in base al bilancio finale di liquidazione, e contro i liquidatori se il mancato pagamento dipende da loro colpa',
      'Possono agire solo contro gli amministratori, e solo se provano che la cancellazione è stata chiesta in mala fede',
    ],
    rispostaCorretta: 2,
    spiegazione:
      'L’art. 2495 c.c. consente ai creditori sociali non soddisfatti di far valere i loro crediti nei confronti dei soci, fino alla concorrenza delle somme riscosse in base al bilancio finale di liquidazione, e nei confronti dei liquidatori se il mancato pagamento è dipeso da loro colpa. Le Sezioni Unite (nn. 6070-6072/2013) hanno inquadrato il fenomeno come successione dei soci nei rapporti pendenti. Sul versante dei crediti, Cass. SU 16 luglio 2025, n. 19750 ha chiarito che la cancellazione non comporta rinuncia ai crediti, anche incerti o illiquidi, che passano ai soci.',
  },
  {
    id: 'comm-l2-050',
    materia: 'Diritto commerciale',
    difficolta: 2,
    domanda:
      'La liquidazione giudiziale può essere aperta nei confronti di una società cancellata dal registro delle imprese:',
    opzioni: [
      'Entro cinque anni dalla cancellazione, purché l’insolvenza sia accertata dal tribunale nello stesso termine',
      'Senza limiti di tempo, finché esistono creditori sociali non soddisfatti in base al bilancio finale di liquidazione',
      'Entro due anni dalla cancellazione, se l’insolvenza si è manifestata anteriormente o entro l’anno successivo',
      'Entro un anno dalla cancellazione, se l’insolvenza si è manifestata anteriormente o entro l’anno successivo',
    ],
    rispostaCorretta: 3,
    spiegazione:
      'L’art. 33 CCII, riprendendo l’art. 10 della legge fallimentare, consente l’apertura della liquidazione giudiziale entro un anno dalla cancellazione, se l’insolvenza si è manifestata anteriormente alla medesima o entro l’anno successivo. La regola vale anche per l’imprenditore individuale che abbia cessato l’attività.',
  },
  {
    id: 'comm-l2-051',
    materia: 'Diritto commerciale',
    difficolta: 2,
    domanda:
      'Nel concordato preventivo liquidatorio, il Codice della crisi richiede:',
    opzioni: [
      'Un apporto esterno che accresca di almeno il dieci per cento il soddisfacimento dei creditori e assicuri ai chirografari almeno il venti per cento',
      'Il pagamento integrale dei creditori privilegiati e almeno il cinquanta per cento dei chirografari, con le sole risorse dell’impresa',
      'L’approvazione unanime dei creditori, perché la liquidazione del patrimonio è ammessa solo se nessun creditore si oppone',
      'Nessuna soglia minima di soddisfacimento, purché ai creditori sia assicurato più di quanto otterrebbero nella liquidazione giudiziale del patrimonio',
    ],
    rispostaCorretta: 0,
    spiegazione:
      'L’art. 84, comma 4, CCII ammette il concordato con liquidazione del patrimonio solo con un apporto di risorse esterne che incrementi di almeno il dieci per cento il soddisfacimento dei creditori chirografari e dei privilegiati degradati per incapienza (nel testo del d.lgs. n. 83/2022, rispetto all’alternativa della liquidazione giudiziale; il testo originario parlava di incremento dell’attivo disponibile) e che assicuri a questi creditori almeno il venti per cento del loro ammontare complessivo; le risorse esterne possono essere distribuite in deroga agli artt. 2740 e 2741 c.c. La soglia non si applica al concordato in continuità aziendale né al concordato semplificato.',
  },
  {
    id: 'comm-l2-052',
    materia: 'Diritto commerciale',
    difficolta: 2,
    domanda:
      'Gli accordi di ristrutturazione dei debiti «ordinari» richiedono l’adesione di creditori che rappresentino:',
    opzioni: [
      'Il trenta per cento dei crediti',
      'Il sessanta per cento dei crediti',
      'La totalità dei crediti',
      'Il cinquanta per cento più uno dei crediti',
    ],
    rispostaCorretta: 1,
    spiegazione:
      'L’art. 57 CCII richiede l’adesione di creditori rappresentanti almeno il sessanta per cento dei crediti, con integrale pagamento dei creditori estranei nei termini di legge. L’art. 60 prevede gli accordi agevolati, con soglia ridotta al trenta per cento a condizione che il debitore non chieda misure protettive né la moratoria per gli estranei; l’art. 61 disciplina gli accordi a efficacia estesa.',
  },
  {
    id: 'comm-l2-053',
    materia: 'Diritto commerciale',
    difficolta: 2,
    domanda:
      'Il piano di ristrutturazione soggetto a omologazione (PRO), introdotto dal d.lgs. n. 83/2022:',
    opzioni: [
      'È riservato alle imprese minori e agricole, che possono così ristrutturare i debiti senza il voto dei creditori',
      'Consente di derogare all’ordine delle cause di prelazione, purché il piano sia approvato dalla maggioranza delle classi',
      'Consente di derogare all’ordine delle cause legittime di prelazione, purché tutte le classi votino favorevolmente',
      'Comporta lo spossessamento del debitore, la cui impresa è gestita da un commissario nominato dal tribunale',
    ],
    rispostaCorretta: 2,
    spiegazione:
      'Gli artt. 64-bis ss. CCII disciplinano il PRO, strumento che consente di distribuire il valore prescindendo dall’ordine delle cause legittime di prelazione e dalla regola della par condicio, ma che per questo richiede l’approvazione unanime di tutte le classi di creditori, obbligatoriamente formate. In caso di mancata approvazione il debitore può chiedere la conversione in concordato preventivo.',
  },
  {
    id: 'comm-l2-054',
    materia: 'Diritto commerciale',
    difficolta: 2,
    domanda:
      'Le misure protettive richieste nella composizione negoziata:',
    opzioni: [
      'Sono disposte dall’esperto indipendente, che ne fissa la durata senza alcun controllo del tribunale',
      'Operano automaticamente con la presentazione dell’istanza e senza limiti di durata fino alla chiusura delle trattative',
      'Comportano la sospensione di tutti i contratti in corso e il divieto di pagare i debiti anteriori',
      'Sono confermate o revocate dal tribunale e hanno una durata limitata, prorogabile entro i limiti di legge',
    ],
    rispostaCorretta: 3,
    spiegazione:
      'L’imprenditore può chiedere, con l’istanza di nomina dell’esperto o successivamente, l’applicazione di misure protettive del patrimonio; la pubblicazione dell’istanza nel registro delle imprese ne determina la provvisoria operatività, ma il tribunale deve pronunciarsi sulla conferma o revoca. La durata è limitata nel tempo e prorogabile entro il tetto complessivo fissato dall’art. 19 CCII.',
  },
  {
    id: 'comm-l2-055',
    materia: 'Diritto commerciale',
    difficolta: 2,
    domanda:
      'Nella composizione negoziata, i contratti in corso di esecuzione:',
    opzioni: [
      'Non possono essere risolti, sospesi o modificati per il solo fatto dell’accesso allo strumento: le clausole che lo prevedono sono inefficaci',
      'Possono essere risolti dalla controparte, se il contratto contiene una clausola risolutiva espressa per il caso di accesso a uno strumento di regolazione della crisi',
      'Sono sospesi di diritto per l’intera durata delle trattative, salvo che l’esperto ne autorizzi la prosecuzione',
      'Si risolvono automaticamente se l’imprenditore chiede misure protettive, salvo diverso accordo con la controparte',
    ],
    rispostaCorretta: 0,
    spiegazione:
      'L’art. 18, comma 5, CCII rende inefficaci i patti che autorizzano la risoluzione, la modifica o la sospensione dei contratti in corso per il solo fatto dell’accesso alla composizione negoziata o della richiesta di misure protettive. Sono le cosiddette clausole ipso facto, la cui neutralizzazione è imposta dalla direttiva europea sulla ristrutturazione preventiva.',
  },
  {
    id: 'comm-l2-056',
    materia: 'Diritto commerciale',
    difficolta: 2,
    domanda:
      'Chi sono i «creditori pubblici qualificati» tenuti alle segnalazioni di cui all’art. 25-novies CCII?',
    opzioni: [
      'Le banche e gli intermediari finanziari che hanno concesso credito all’impresa',
      'L’INPS, l’INAIL, l’Agenzia delle entrate e l’Agenzia delle entrate-Riscossione',
      'L’INPS, l’INAIL e le camere di commercio, ma non l’amministrazione finanziaria',
      'I fornitori strategici e i lavoratori con retribuzioni non pagate da oltre sessanta giorni',
    ],
    rispostaCorretta: 1,
    spiegazione:
      'L’INPS, l’INAIL, l’Agenzia delle entrate e l’Agenzia delle entrate-Riscossione devono segnalare all’imprenditore e, ove esistente, all’organo di controllo il superamento di determinate soglie di esposizione debitoria, invitandolo a valutare l’accesso alla composizione negoziata (art. 25-novies CCII). Banche e intermediari hanno un obbligo diverso: comunicare all’organo di controllo le variazioni, revisioni o revoche degli affidamenti (art. 25-decies CCII). Il sistema ha sostituito le procedure di allerta davanti agli OCRI previste dal testo originario del Codice.',
  },
  {
    id: 'comm-l2-057',
    materia: 'Diritto commerciale',
    difficolta: 2,
    domanda:
      'La revocatoria concorsuale (un tempo «fallimentare»), oggi disciplinata dall’art. 166 CCII, colpisce:',
    opzioni: [
      'Gli atti compiuti dal curatore dopo l’apertura della procedura, se pregiudizievoli per la massa dei creditori',
      'I soli atti a titolo gratuito compiuti nei due anni anteriori, che sono inefficaci di diritto senza bisogno di prova',
      'Determinati atti, pagamenti e garanzie compiuti dal debitore nei periodi sospetti anteriori al deposito della domanda poi seguita dall’apertura della liquidazione giudiziale',
      'Tutti gli atti compiuti dal debitore negli ultimi cinque anni, purché il terzo conoscesse lo stato di insolvenza',
    ],
    rispostaCorretta: 2,
    spiegazione:
      'L’art. 166 CCII individua gli atti revocabili distinguendo fra atti anormali, per i quali l’onere della prova sulla mancata conoscenza dello stato di insolvenza grava sul convenuto, e atti normali (pagamenti di debiti liquidi ed esigibili, atti a titolo oneroso, garanzie contestuali), per i quali è il curatore a dover provare la conoscenza. I periodi sospetti (un anno o sei mesi) si computano a ritroso dal deposito della domanda cui è seguita l’apertura della liquidazione giudiziale. Il comma 3 elenca le esenzioni, fra cui i pagamenti nei termini d’uso. Gli atti a titolo gratuito dei due anni anteriori sono invece inefficaci di diritto (art. 163 CCII).',
  },
  {
    id: 'comm-l2-058',
    materia: 'Diritto commerciale',
    difficolta: 2,
    domanda:
      'L’esdebitazione, nel Codice della crisi:',
    opzioni: [
      'È preclusa a chi non ha soddisfatto almeno il cinquanta per cento dei creditori chirografari concorsuali',
      'È concessa solo su istanza dei creditori concorsuali, che devono attestare davanti al tribunale la meritevolezza del debitore persona fisica',
      'Riguarda solo i debiti tributari e contributivi, ed è dichiarata dal tribunale con il decreto di chiusura',
      'Consegue di diritto alla chiusura della liquidazione giudiziale della persona fisica meritevole, salvo i casi di esclusione',
    ],
    rispostaCorretta: 3,
    spiegazione:
      'L’art. 282 CCII prevede che il debitore persona fisica sia esdebitato di diritto alla chiusura della liquidazione giudiziale, o comunque decorsi tre anni dalla sua apertura, salvo che ricorrano le ipotesi di esclusione dell’art. 280. L’art. 283 disciplina inoltre l’esdebitazione del debitore incapiente, che consente il beneficio anche in assenza di qualsiasi utilità per i creditori, una sola volta.',
  },
  {
    id: 'comm-l2-059',
    materia: 'Diritto commerciale',
    difficolta: 2,
    domanda:
      'Il consumatore sovraindebitato può accedere:',
    opzioni: [
      'Al piano di ristrutturazione dei debiti del consumatore, che non prevede il voto dei creditori',
      'Alla liquidazione giudiziale, come ogni debitore insolvente, su istanza dei propri creditori',
      'Agli accordi di ristrutturazione ex art. 57 CCII, con l’adesione del sessanta per cento dei crediti',
      'Al concordato minore, approvato dai creditori che rappresentano la maggioranza dei crediti',
    ],
    rispostaCorretta: 0,
    spiegazione:
      'Gli artt. 67 ss. CCII disciplinano il piano di ristrutturazione dei debiti del consumatore: non è prevista votazione, e il tribunale omologa valutando la fattibilità del piano e la meritevolezza del debitore, escludendola se questi ha determinato la situazione con colpa grave, malafede o frode. Il concordato minore è invece riservato ai debitori non consumatori.',
  },
  {
    id: 'comm-l2-060',
    materia: 'Diritto commerciale',
    difficolta: 2,
    domanda:
      'Il curatore della liquidazione giudiziale, rispetto ai contratti pendenti:',
    opzioni: [
      'Deve sempre proseguirli, perché l’apertura della liquidazione giudiziale non incide sui rapporti pendenti',
      'Può, previa autorizzazione del comitato dei creditori, subentrare assumendo i relativi obblighi o sciogliersi dal contratto',
      'Può sciogliersi dai contratti pendenti solo con il consenso del contraente in bonis o previa autorizzazione del giudice delegato',
      'Può subentrare o sciogliersi senza autorizzazioni, ma la scelta va fatta entro trenta giorni dall’apertura',
    ],
    rispostaCorretta: 1,
    spiegazione:
      'L’art. 172 CCII sospende l’esecuzione dei contratti pendenti fino a quando il curatore, previa autorizzazione del comitato dei creditori, dichiara di subentrare assumendo tutti i relativi obblighi ovvero di sciogliersi dal contratto. Il contraente in bonis può mettere in mora il curatore facendogli assegnare dal giudice delegato un termine per la scelta.',
  },
  {
    id: 'comm-l2-061',
    materia: 'Diritto commerciale',
    difficolta: 2,
    domanda:
      'La domanda di concordato «con riserva» (o in bianco) consente al debitore:',
    opzioni: [
      'Di evitare la nomina di un commissario giudiziale fino al deposito della proposta e del piano definitivi',
      'Di ottenere l’omologazione del concordato senza piano, se i creditori aderiscono entro il termine fissato',
      'Di depositare la domanda riservandosi di presentare proposta, piano e documentazione entro il termine assegnato dal tribunale',
      'Di sospendere a tempo indeterminato le azioni esecutive, finché il debitore non decide quale strumento usare',
    ],
    rispostaCorretta: 2,
    spiegazione:
      'L’art. 44 CCII consente al debitore di presentare la domanda di accesso riservandosi di depositare proposta, piano e documentazione entro un termine compreso fra trenta e sessanta giorni, prorogabile per giustificati motivi. Dalla pubblicazione decorrono gli effetti protettivi, che hanno comunque durata limitata; con il decreto il tribunale nomina di regola un commissario giudiziale e impone al debitore obblighi informativi periodici sulla gestione.',
  },
  {
    id: 'comm-l2-062',
    materia: 'Diritto commerciale',
    difficolta: 2,
    domanda:
      'Nel concordato preventivo, la suddivisione dei creditori in classi:',
    opzioni: [
      'È sempre obbligatoria, anche nel concordato liquidatorio, e le classi sono formate dal commissario giudiziale',
      'È vietata, perché tutti i creditori chirografari devono ricevere lo stesso trattamento percentuale',
      'È di regola facoltativa e non diventa mai obbligatoria, neppure nel concordato in continuità aziendale',
      'È di regola facoltativa, ma diventa obbligatoria in casi determinati dalla legge, fra cui i creditori titolari di garanzie prestate da terzi',
    ],
    rispostaCorretta: 3,
    spiegazione:
      'L’art. 85 CCII lascia di regola alla proposta la scelta di suddividere i creditori in classi secondo posizione giuridica e interessi economici omogenei, ma impone la formazione di classi in ipotesi determinate: creditori con crediti tributari o previdenziali non integralmente soddisfatti, titolari di garanzie prestate da terzi, creditori soddisfatti anche in parte con utilità diverse dal denaro, creditori proponenti e parti a essi correlate. Nel concordato in continuità aziendale la suddivisione in classi è sempre obbligatoria.',
  },
];
