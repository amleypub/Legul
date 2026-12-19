import type { QuizQuestion } from '../../types';

/**
 * Diritto del lavoro — Unità 1 · Fondamenti.
 *
 * Materia a scelta dell'orale (d.l. 100/2026, conv. l. 145/2026).
 * Il livello copre l'ossatura: subordinazione e sue alternative, obblighi
 * delle parti, mansioni e retribuzione, orario e sospensioni, estinzione
 * del rapporto, diritto sindacale.
 *
 * Punto su cui i testi non aggiornati sbagliano: il d.lgs. 23/2015 sul
 * contratto a tutele crescenti è tuttora in vigore — il referendum
 * abrogativo dell'8-9 giugno 2025 non ha raggiunto il quorum — ma è
 * stato più volte inciso dalla Corte costituzionale.
 */
export const lavoroL1: QuizQuestion[] = [
  {
    id: 'lav-l1-001',
    materia: 'Diritto del lavoro',
    difficolta: 1,
    domanda:
      'Secondo l’art. 2094 c.c., è prestatore di lavoro subordinato chi:',
    opzioni: [
      'Si obbliga a compiere, verso corrispettivo, un’opera o un servizio con lavoro prevalentemente proprio e senza vincolo di subordinazione',
      'Si obbliga a collaborare nell’impresa prestando il proprio lavoro alle dipendenze e sotto la direzione dell’imprenditore',
      'Presta un’attività continuativa e coordinata con il committente, organizzando in autonomia tempi e modalità della prestazione',
      'Lavora nei locali aziendali con orario predeterminato e compenso fisso mensile, anche se non è soggetto alle direttive del committente',
    ],
    rispostaCorretta: 1,
    spiegazione:
      'Il tratto qualificante è l’assoggettamento al potere direttivo, organizzativo e disciplinare del datore. Gli indici sussidiari elaborati dalla giurisprudenza — orario predeterminato, continuità, assenza di rischio economico, retribuzione fissa, inserimento nell’organizzazione — rilevano quando la subordinazione non emerge nettamente, ma restano appunto sussidiari rispetto all’etero-direzione.',
  },
  {
    id: 'lav-l1-002',
    materia: 'Diritto del lavoro',
    difficolta: 1,
    domanda:
      'Il contratto d’opera dell’art. 2222 c.c. si distingue dal lavoro subordinato perché:',
    opzioni: [
      'Ha per oggetto soltanto la realizzazione di un’opera materiale e non può riguardare la prestazione di un servizio',
      'Il prestatore si avvale necessariamente di un’organizzazione d’impresa, con mezzi e personale propri',
      'Il prestatore compie l’opera con lavoro prevalentemente proprio e senza vincolo di subordinazione',
      'Richiede la forma scritta ad substantiam e la determinazione del compenso già al momento della conclusione',
    ],
    rispostaCorretta: 2,
    spiegazione:
      'L’art. 2222 c.c. definisce il lavoro autonomo come impegno a compiere un’opera o un servizio, verso corrispettivo, con lavoro prevalentemente proprio e senza vincolo di subordinazione nei confronti del committente. Il rischio dell’organizzazione grava sul prestatore, che risponde del risultato e non della mera messa a disposizione delle energie lavorative.',
  },
  {
    id: 'lav-l1-003',
    materia: 'Diritto del lavoro',
    difficolta: 1,
    domanda:
      'Alle collaborazioni «etero-organizzate» dell’art. 2 del d.lgs. n. 81/2015 si applica:',
    opzioni: [
      'La sola disciplina previdenziale, con iscrizione alla gestione separata dell’INPS',
      'La disciplina del lavoro autonomo, integrata dalle tutele del cosiddetto Jobs Act degli autonomi',
      'Le sole tutele minime previste per i rider autonomi dal capo V-bis del decreto',
      'La disciplina del rapporto di lavoro subordinato, salve le eccezioni previste dalla legge',
    ],
    rispostaCorretta: 3,
    spiegazione:
      'La norma estende la disciplina del lavoro subordinato ai rapporti di collaborazione che si concretano in prestazioni di lavoro prevalentemente personali e continuative, le cui modalità di esecuzione sono organizzate dal committente. Dopo il d.l. n. 101/2019 non è più richiesto che l’organizzazione riguardi anche tempi e luogo di lavoro; la Cassazione (n. 1663/2020, riders) ha qualificato la norma come «di disciplina» e non di fattispecie.',
  },
  {
    id: 'lav-l1-004',
    materia: 'Diritto del lavoro',
    difficolta: 1,
    domanda:
      'Quanto può durare al massimo il periodo di prova nel rapporto di lavoro a tempo indeterminato?',
    opzioni: [
      'Sei mesi, salva la durata inferiore prevista dalle disposizioni dei contratti collettivi',
      'Tre mesi, elevabili a sei dai contratti collettivi solo per i dirigenti',
      'Dodici mesi, se il contratto collettivo lo prevede per mansioni di elevata professionalità',
      'Non c’è un limite legale: la durata è rimessa interamente ai contratti collettivi',
    ],
    rispostaCorretta: 0,
    spiegazione:
      'L’art. 7, comma 1, del d.lgs. n. 104/2022 (decreto trasparenza) fissa in sei mesi la durata massima del periodo di prova, salva la durata inferiore prevista dai contratti collettivi; lo stesso limite si ricavava già dall’art. 10 della l. n. 604/1966, che applica le tutele contro il licenziamento quando sono decorsi sei mesi dall’inizio del rapporto. Nel contratto a termine la prova è proporzionata alla durata del rapporto (art. 7, comma 2, come modificato dalla l. n. 203/2024). Il patto di prova deve risultare da atto scritto (art. 2096 c.c.) e indicare in modo specifico le mansioni.',
  },
  {
    id: 'lav-l1-005',
    materia: 'Diritto del lavoro',
    difficolta: 1,
    domanda:
      'Durante il periodo di prova il recesso:',
    opzioni: [
      'Richiede un giustificato motivo, perché il patto di prova non esclude le tutele della l. n. 604/1966',
      'È libero per entrambe le parti, salvo che sia motivato da ragioni illecite o discriminatorie',
      'È libero per il lavoratore, mentre il datore deve motivare per iscritto l’esito negativo della prova',
      'È libero per entrambe le parti, ma richiede il preavviso previsto dal contratto collettivo',
    ],
    rispostaCorretta: 1,
    spiegazione:
      'L’art. 2096, comma 3, c.c. consente a ciascuna parte di recedere senza obbligo di preavviso o d’indennità, salvo che la prova sia stabilita per un tempo minimo necessario; il recesso non va motivato. È però nullo se determinato da un motivo illecito o discriminatorio. Se invece la prova non è stata effettivamente consentita, per durata o modalità, il lavoratore può chiedere di proseguirla per il periodo residuo o il risarcimento del danno.',
  },
  {
    id: 'lav-l1-006',
    materia: 'Diritto del lavoro',
    difficolta: 1,
    domanda:
      'Il potere di variare le mansioni del lavoratore (art. 2103 c.c.) consente al datore:',
    opzioni: [
      'Di assegnare mansioni equivalenti alle ultime svolte, secondo il criterio giurisprudenziale della professionalità acquisita',
      'Di assegnare a sua discrezione mansioni del livello immediatamente inferiore, senza bisogno di modifiche organizzative',
      'Di assegnare mansioni riconducibili allo stesso livello e categoria legale di inquadramento delle ultime effettivamente svolte',
      'Di modificare le mansioni soltanto con un accordo individuale stipulato in una delle sedi protette dell’art. 2113 c.c.',
    ],
    rispostaCorretta: 2,
    spiegazione:
      'L’art. 2103 c.c., riscritto dal d.lgs. n. 81/2015, ha sostituito il criterio dell’equivalenza professionale con quello formale del medesimo livello e categoria legale. Il comma 2 consente l’assegnazione a mansioni inferiori, appartenenti al livello immediatamente inferiore e nella stessa categoria legale, in caso di modifica degli assetti organizzativi incidente sulla posizione del lavoratore.',
  },
  {
    id: 'lav-l1-007',
    materia: 'Diritto del lavoro',
    difficolta: 1,
    domanda:
      'In caso di assegnazione a mansioni superiori, il lavoratore ha diritto:',
    opzioni: [
      'Alla sola differenza retributiva per il periodo svolto, perché l’assegnazione definitiva richiede sempre un atto formale di promozione del datore',
      'Al trattamento corrispondente e all’assegnazione definitiva dopo tre mesi continuativi, anche quando l’assegnazione è avvenuta per sostituire un collega assente con diritto alla conservazione del posto',
      'Al trattamento corrispondente e all’assegnazione definitiva dopo sei mesi, anche non continuativi, termine che i contratti collettivi possono solo ridurre',
      'Al trattamento corrispondente e, salvo sua diversa volontà, all’assegnazione definitiva dopo il periodo fissato dal CCNL o, in mancanza, dopo sei mesi continuativi',
    ],
    rispostaCorretta: 3,
    spiegazione:
      'L’art. 2103, comma 7, c.c., nel testo del d.lgs. n. 81/2015, riconosce il diritto al trattamento corrispondente all’attività svolta; l’assegnazione diviene definitiva, salvo diversa volontà del lavoratore, dopo il periodo fissato dai contratti collettivi o, in mancanza, dopo sei mesi continuativi, a meno che non sia avvenuta per ragioni sostitutive di altro lavoratore in servizio. Il testo anteriore al 2015 fissava un limite massimo di tre mesi.',
  },
  {
    id: 'lav-l1-008',
    materia: 'Diritto del lavoro',
    difficolta: 1,
    domanda:
      'Le rinunce e transazioni del lavoratore su diritti derivanti da norme inderogabili:',
    opzioni: [
      'Non sono valide, e sono impugnabili entro sei mesi dalla cessazione del rapporto o dalla rinuncia se successiva',
      'Sono nulle per contrarietà a norme imperative e la nullità può essere fatta valere in ogni tempo da chiunque vi abbia interesse',
      'Sono annullabili entro un anno dalla sottoscrizione, anche se concluse in una sede protetta',
      'Sono valide se redatte per iscritto, salva l’azione di annullamento per errore, violenza o dolo',
    ],
    rispostaCorretta: 0,
    spiegazione:
      'L’art. 2113 c.c. prevede l’invalidità delle rinunce e transazioni su diritti derivanti da disposizioni inderogabili di legge o di contratti collettivi, impugnabili con qualsiasi atto scritto entro sei mesi, a pena di decadenza. L’ultimo comma esclude l’impugnazione per le conciliazioni intervenute nelle sedi protette (artt. 185, 410, 411, 412-ter e 412-quater c.p.c.); dopo la riforma Cartabia lo stesso regime vale per l’accordo raggiunto con la negoziazione assistita nelle controversie di lavoro (art. 2-ter del d.l. n. 132/2014).',
  },
  {
    id: 'lav-l1-009',
    materia: 'Diritto del lavoro',
    difficolta: 1,
    domanda:
      'La retribuzione «sufficiente» di cui all’art. 36 Cost., in assenza di contratto collettivo applicabile:',
    opzioni: [
      'Non è azionabile in giudizio, perché l’art. 36 Cost. è norma programmatica rivolta al solo legislatore',
      'È determinata dal giudice, che di regola assume come parametro i minimi tabellari della contrattazione collettiva del settore',
      'Coincide con il salario minimo orario fissato dalla legge in attuazione della direttiva (UE) 2022/2041 sui salari minimi adeguati',
      'È quella pattuita dalle parti, che il giudice può correggere solo se inferiore all’assegno sociale INPS',
    ],
    rispostaCorretta: 1,
    spiegazione:
      'L’art. 36 Cost. è ritenuto immediatamente precettivo: il giudice può dichiarare nulla la clausola sul trattamento economico ex art. 1419 c.c. e determinare la retribuzione, assumendo come parametro i minimi della contrattazione collettiva di categoria. La Cassazione (fra le altre n. 27711/2023) ha precisato che il parametro non è vincolante e può essere disatteso, motivatamente, se il contratto collettivo non assicura una retribuzione proporzionata e sufficiente. In Italia non esiste un salario minimo legale; il d.l. n. 62/2026, conv. dalla l. n. 112/2026, ha definito «salario giusto» il trattamento economico complessivo dei contratti collettivi stipulati dalle organizzazioni comparativamente più rappresentative, come condizione per gli incentivi.',
  },
  {
    id: 'lav-l1-010',
    materia: 'Diritto del lavoro',
    difficolta: 1,
    domanda:
      'Il trattamento di fine rapporto si calcola:',
    opzioni: [
      'Accantonando per ciascun anno una mensilità dell’ultima retribuzione, rivalutata secondo l’indice ISTAT dei prezzi al consumo',
      'Moltiplicando l’ultima retribuzione mensile per gli anni di servizio, senza rivalutazione delle quote già maturate',
      'Accantonando ogni anno la retribuzione annua divisa per 13,5, con rivalutazione annuale del fondo accantonato',
      'Sommando per ciascun anno una quota pari alla retribuzione annua divisa per 12, rivalutata al tasso fisso dell’1,5 per cento',
    ],
    rispostaCorretta: 2,
    spiegazione:
      'L’art. 2120 c.c. prevede l’accantonamento annuo di una quota pari alla retribuzione dovuta per l’anno divisa per 13,5, con rivalutazione del fondo accantonato al 31 dicembre dell’anno precedente secondo un tasso composto dell’1,5 per cento in misura fissa e del 75 per cento dell’aumento dell’indice ISTAT dei prezzi al consumo.',
  },
  {
    id: 'lav-l1-011',
    materia: 'Diritto del lavoro',
    difficolta: 1,
    domanda:
      'L’anticipazione del TFR può essere richiesta:',
    opzioni: [
      'Una sola volta nel corso del rapporto, con almeno cinque anni di servizio, fino al cinquanta per cento del maturato e per qualsiasi causale',
      'Più volte nel corso del rapporto, purché con almeno otto anni di servizio, fino al settanta per cento del maturato e per le sole spese sanitarie straordinarie',
      'In qualunque momento e per qualunque motivo, se il TFR è rimasto in azienda e non è stato destinato alla previdenza complementare',
      'Una sola volta nel corso del rapporto, con almeno otto anni di servizio, nella misura massima del settanta per cento e per le causali previste dalla legge',
    ],
    rispostaCorretta: 3,
    spiegazione:
      'L’art. 2120, commi 6 ss., c.c. subordina l’anticipazione ad almeno otto anni di servizio presso lo stesso datore, la limita al settanta per cento del maturato e a una sola richiesta nel corso del rapporto, e la riserva alle causali indicate: spese sanitarie per terapie e interventi straordinari, acquisto della prima casa per sé o per i figli, congedi parentali e formativi. Le richieste sono soddisfatte entro limiti percentuali annui.',
  },
  {
    id: 'lav-l1-012',
    materia: 'Diritto del lavoro',
    difficolta: 1,
    domanda:
      'La durata media settimanale dell’orario di lavoro, comprese le ore di straordinario:',
    opzioni: [
      'Non può superare le quarantotto ore, calcolate su un periodo di riferimento non superiore a quattro mesi',
      'Non può superare le quaranta ore in ogni singola settimana, perché lo straordinario va recuperato entro il mese',
      'Non può superare le quarantotto ore in ogni singola settimana, senza possibilità di calcolo su base media',
      'Non può superare le cinquanta ore, calcolate su un periodo di riferimento non superiore a dodici mesi',
    ],
    rispostaCorretta: 0,
    spiegazione:
      'Il d.lgs. n. 66/2003 fissa la durata normale in quaranta ore settimanali (art. 3) e stabilisce che la durata media, comprensiva degli straordinari, non superi le quarantotto ore per ogni periodo di sette giorni, calcolata su un periodo non superiore a quattro mesi, elevabile dalla contrattazione collettiva fino a sei o dodici mesi in presenza di ragioni obiettive, tecniche o organizzative.',
  },
  {
    id: 'lav-l1-013',
    materia: 'Diritto del lavoro',
    difficolta: 1,
    domanda:
      'Il riposo giornaliero minimo previsto dal d.lgs. n. 66/2003 è di:',
    opzioni: [
      'Otto ore consecutive ogni ventiquattro ore',
      'Undici ore consecutive ogni ventiquattro ore',
      'Ventiquattro ore consecutive ogni sette giorni',
      'Dodici ore, anche frazionate, ogni ventiquattro ore',
    ],
    rispostaCorretta: 1,
    spiegazione:
      'L’art. 7 del d.lgs. n. 66/2003 riconosce al lavoratore undici ore di riposo consecutivo ogni ventiquattro ore. L’art. 9 prevede inoltre un riposo settimanale di almeno ventiquattro ore consecutive, di regola coincidente con la domenica, da cumulare con il riposo giornaliero e calcolato come media in un periodo non superiore a quattordici giorni.',
  },
  {
    id: 'lav-l1-014',
    materia: 'Diritto del lavoro',
    difficolta: 1,
    domanda:
      'Il periodo minimo di ferie annuali retribuite:',
    opzioni: [
      'Quattro settimane, tutte da godere entro l’anno di maturazione e monetizzabili se non fruite',
      'Due settimane per legge, elevabili dai contratti collettivi e monetizzabili anche nel corso del rapporto di lavoro',
      'Quattro settimane: due nell’anno di maturazione, le altre entro i diciotto mesi successivi al suo termine',
      'Sei settimane: tre nell’anno di maturazione, le altre entro i dodici mesi successivi al suo termine',
    ],
    rispostaCorretta: 2,
    spiegazione:
      'L’art. 10 del d.lgs. n. 66/2003 riconosce almeno quattro settimane, di cui due consecutive su richiesta del lavoratore da godere nell’anno di maturazione e le restanti nei diciotto mesi successivi al termine dell’anno di maturazione. Il periodo minimo non è monetizzabile, salvo il caso di cessazione del rapporto.',
  },
  {
    id: 'lav-l1-015',
    materia: 'Diritto del lavoro',
    difficolta: 1,
    domanda:
      'L’obbligo di sicurezza dell’art. 2087 c.c. impone al datore di lavoro di adottare:',
    opzioni: [
      'Le sole misure tipizzate dal d.lgs. n. 81/2008 e dalle altre norme antinfortunistiche, che esauriscono l’obbligo di prevenzione del datore',
      'Ogni misura astrattamente idonea a evitare qualsiasi danno al lavoratore, con la conseguenza che il datore risponde di ogni infortunio a titolo di responsabilità oggettiva',
      'Le misure indicate nel documento di valutazione dei rischi e prescritte dal medico competente, a tutela della sola integrità fisica dei lavoratori',
      'Le misure che, secondo la particolarità del lavoro, l’esperienza e la tecnica, sono necessarie a tutelare l’integrità fisica e la personalità morale dei prestatori',
    ],
    rispostaCorretta: 3,
    spiegazione:
      'L’art. 2087 c.c. è norma di chiusura del sistema prevenzionistico: obbliga a un adeguamento continuo alle migliori conoscenze tecniche disponibili, andando oltre l’elenco delle misure tipizzate dal d.lgs. n. 81/2008. Non configura però una responsabilità oggettiva: occorre pur sempre la colpa, cioè la violazione di una regola cautelare specifica o generica.',
  },
  {
    id: 'lav-l1-016',
    materia: 'Diritto del lavoro',
    difficolta: 1,
    domanda:
      'Il documento di valutazione dei rischi (DVR):',
    opzioni: [
      'È obbligo indelegabile del datore di lavoro, insieme alla nomina del responsabile del servizio di prevenzione e protezione',
      'È obbligatorio solo per le imprese con più di quindici dipendenti; le altre possono autocertificare la valutazione dei rischi',
      'È redatto dal datore di lavoro, che può delegarne l’elaborazione e la firma a un dirigente con la delega scritta dell’art. 16',
      'È redatto dal medico competente, che ne risponde in via esclusiva, e va aggiornato ogni cinque anni',
    ],
    rispostaCorretta: 0,
    spiegazione:
      'L’art. 17 del d.lgs. n. 81/2008 individua due obblighi non delegabili: la valutazione di tutti i rischi con la conseguente elaborazione del documento e la designazione del responsabile del servizio di prevenzione e protezione. Tutti gli altri obblighi possono essere delegati nel rispetto dei requisiti di forma, contenuto e pubblicità dell’art. 16, che comunque non esclude l’obbligo di vigilanza del delegante.',
  },
  {
    id: 'lav-l1-017',
    materia: 'Diritto del lavoro',
    difficolta: 1,
    domanda:
      'Il licenziamento individuale deve essere:',
    opzioni: [
      'Comunicato per iscritto, mentre i motivi vanno indicati entro quindici giorni se il lavoratore li richiede',
      'Comunicato per iscritto, con contestuale indicazione dei motivi, a pena di inefficacia',
      'Comunicato per iscritto e preceduto in ogni caso dal tentativo di conciliazione presso l’Ispettorato',
      'Comunicato anche oralmente, purché i motivi siano poi confermati per iscritto entro sette giorni',
    ],
    rispostaCorretta: 1,
    spiegazione:
      'L’art. 2 della l. n. 604/1966, come modificato dalla l. n. 92/2012, impone la forma scritta e la contestuale comunicazione dei motivi: è caduta la vecchia regola per cui i motivi andavano indicati solo su richiesta. Il licenziamento orale è radicalmente inefficace e dà luogo alla tutela reintegratoria piena, in ogni regime e a prescindere dalle dimensioni del datore.',
  },
  {
    id: 'lav-l1-018',
    materia: 'Diritto del lavoro',
    difficolta: 1,
    domanda:
      'Che cosa distingue la giusta causa dal giustificato motivo soggettivo di licenziamento?',
    opzioni: [
      'La giusta causa consiste in un notevole inadempimento e richiede il preavviso; il giustificato motivo soggettivo riguarda ragioni inerenti all’attività produttiva e all’organizzazione del lavoro',
      'La giusta causa può consistere anche in fatti estranei al rapporto e non richiede mai la contestazione; il giustificato motivo soggettivo è l’unico preceduto dalla procedura dell’art. 7 dello Statuto',
      'La giusta causa non consente la prosecuzione, neppure provvisoria, del rapporto e giustifica il recesso senza preavviso; il giustificato motivo soggettivo è un notevole inadempimento e richiede il preavviso',
      'La giusta causa è riservata ai dirigenti, il cui recesso è libero; il giustificato motivo soggettivo riguarda operai, impiegati e quadri ed esclude il diritto al preavviso',
    ],
    rispostaCorretta: 2,
    spiegazione:
      'La giusta causa dell’art. 2119 c.c. consente il recesso in tronco perché lede irrimediabilmente il vincolo fiduciario; il giustificato motivo soggettivo dell’art. 3 della l. n. 604/1966 consiste in un notevole inadempimento degli obblighi contrattuali e impone il preavviso. Il giustificato motivo oggettivo attiene invece a ragioni inerenti all’attività produttiva e all’organizzazione del lavoro.',
  },
  {
    id: 'lav-l1-019',
    materia: 'Diritto del lavoro',
    difficolta: 1,
    domanda:
      'Entro quale termine il licenziamento va impugnato?',
    opzioni: [
      'Centoventi giorni dalla comunicazione, con successivo deposito del ricorso entro i sessanta giorni seguenti',
      'Sessanta giorni dalla comunicazione, con deposito del ricorso entro i successivi duecentosettanta giorni',
      'Cinque anni dalla cessazione del rapporto, termine di prescrizione dell’azione di annullamento',
      'Sessanta giorni dalla comunicazione, con successivo deposito del ricorso entro centottanta giorni',
    ],
    rispostaCorretta: 3,
    spiegazione:
      'L’art. 6 della l. n. 604/1966, come modificato dalla l. n. 183/2010, prevede una doppia decadenza: impugnazione stragiudiziale entro sessanta giorni dalla ricezione della comunicazione, e deposito del ricorso giudiziale o comunicazione della richiesta di conciliazione o arbitrato entro i successivi centottanta giorni, pena l’inefficacia dell’impugnazione.',
  },
  {
    id: 'lav-l1-020',
    materia: 'Diritto del lavoro',
    difficolta: 1,
    domanda:
      'A quali rapporti si applica il contratto a tutele crescenti (d.lgs. n. 23/2015)?',
    opzioni: [
      'Ai lavoratori assunti con contratto a tempo indeterminato a decorrere dal 7 marzo 2015, oltre ai casi di conversione e di superamento delle soglie dimensionali',
      'Ai lavoratori assunti a tempo indeterminato dal 1° gennaio 2015, compresi i dirigenti, oltre ai casi di conversione dei contratti a termine',
      'A tutti i lavoratori subordinati, qualunque sia la data di assunzione, perché il decreto ha abrogato l’art. 18 dello Statuto anche per i rapporti in corso',
      'Ai lavoratori assunti dal 7 marzo 2015, ma dopo il referendum del giugno 2025 solo nelle imprese che occupano più di quindici dipendenti',
    ],
    rispostaCorretta: 0,
    spiegazione:
      'Il decreto si applica agli operai, impiegati e quadri assunti a tempo indeterminato dalla sua entrata in vigore, ai casi di conversione di un contratto a termine o di apprendistato successivi a tale data e, per tutti i dipendenti, quando il datore superi le soglie dimensionali dell’art. 18 dello Statuto in conseguenza di assunzioni successive. Il referendum abrogativo dell’8-9 giugno 2025 non ha raggiunto il quorum: il decreto è tuttora vigente.',
  },
  {
    id: 'lav-l1-021',
    materia: 'Diritto del lavoro',
    difficolta: 1,
    domanda:
      'Il licenziamento discriminatorio:',
    opzioni: [
      'È nullo solo se il lavoratore prova che il motivo discriminatorio è stato esclusivo e determinante, come nel licenziamento per motivo illecito',
      'È nullo a prescindere dalla motivazione formalmente addotta e dal numero di dipendenti, con reintegrazione e risarcimento non inferiore a cinque mensilità',
      'È inefficace e dà diritto alla sola indennità risarcitoria fra sei e trentasei mensilità, senza reintegrazione nel posto di lavoro',
      'È nullo, ma la reintegrazione spetta solo nelle imprese con più di quindici dipendenti; nelle altre si applica la tutela obbligatoria dell’art. 8 della l. n. 604/1966',
    ],
    rispostaCorretta: 1,
    spiegazione:
      'La nullità del licenziamento discriminatorio è sancita dall’art. 3 della l. n. 108/1990 e ribadita dall’art. 2 del d.lgs. n. 23/2015: opera qualunque sia il motivo formalmente addotto e indipendentemente dal requisito dimensionale, con reintegrazione nel posto di lavoro e risarcimento commisurato all’ultima retribuzione di riferimento per il TFR, in misura non inferiore a cinque mensilità.',
  },
  {
    id: 'lav-l1-022',
    materia: 'Diritto del lavoro',
    difficolta: 1,
    domanda:
      'Le dimissioni del lavoratore, di regola:',
    opzioni: [
      'Devono essere convalidate davanti all’Ispettorato del lavoro entro trenta giorni, a pena di inefficacia',
      'Sono valide in qualunque forma, anche orale, purché sia rispettato il termine di preavviso del CCNL',
      'Devono essere effettuate con modalità telematiche secondo le procedure di legge, a pena di inefficacia',
      'Richiedono l’accettazione del datore, che può rifiutarle se il lavoratore non ha completato il preavviso',
    ],
    rispostaCorretta: 2,
    spiegazione:
      'L’art. 26 del d.lgs. n. 151/2015 impone che dimissioni e risoluzione consensuale siano effettuate con modalità telematiche su appositi moduli, pena l’inefficacia; il lavoratore può revocarle con le stesse modalità entro sette giorni. Restano fuori dalla procedura, fra l’altro, il lavoro domestico, le dimissioni rese nelle sedi protette e quelle della lavoratrice o del lavoratore nel periodo di tutela della genitorialità, soggette a convalida presso l’Ispettorato del lavoro. Il comma 7-bis, introdotto dalla l. n. 203/2024, regola le dimissioni per fatti concludenti.',
  },
  {
    id: 'lav-l1-023',
    materia: 'Diritto del lavoro',
    difficolta: 1,
    domanda:
      'Il collegato lavoro (l. n. 203/2024) ha disciplinato le dimissioni «per fatti concludenti», prevedendo che:',
    opzioni: [
      'L’assenza ingiustificata protratta oltre cinque giorni consecutivi costituisca di per sé giusta causa di licenziamento, senza la procedura disciplinare dell’art. 7 dello Statuto',
      'L’assenza ingiustificata protratta oltre quindici giorni risolva il rapporto per volontà del lavoratore, il quale conserva però il diritto alla NASpI come in caso di licenziamento',
      'Il lavoratore assente da oltre quindici giorni sia invitato dall’Ispettorato a compilare il modulo telematico, in mancanza del quale il rapporto prosegue',
      'L’assenza ingiustificata oltre il termine del CCNL o, in mancanza, oltre quindici giorni, comunicata dal datore all’Ispettorato, risolva il rapporto per volontà del lavoratore',
    ],
    rispostaCorretta: 3,
    spiegazione:
      'L’art. 19 della l. n. 203/2024 ha introdotto il comma 7-bis nell’art. 26 del d.lgs. n. 151/2015: superato il termine di assenza ingiustificata fissato dal contratto collettivo o, in mancanza, quello legale di quindici giorni, il datore ne dà comunicazione all’Ispettorato territoriale, che può verificarne la veridicità, e il rapporto si intende risolto per volontà del lavoratore, con perdita delle tutele contro il licenziamento e della NASpI. La disposizione non si applica se il lavoratore dimostra l’impossibilità di comunicare i motivi dell’assenza per forza maggiore o per fatto imputabile al datore.',
  },
  {
    id: 'lav-l1-024',
    materia: 'Diritto del lavoro',
    difficolta: 1,
    domanda:
      'Il contratto di lavoro a tempo determinato, in mancanza di causali:',
    opzioni: [
      'Non può superare i dodici mesi; oltre tale durata, fino a ventiquattro, serve una delle condizioni di legge',
      'Non può superare i ventiquattro mesi, limite entro il quale proroghe e rinnovi restano sempre liberi e senza causale',
      'Non può superare i sei mesi, elevabili a dodici dai contratti collettivi di settore',
      'Non può superare i trentasei mesi, comprese le proroghe, che non possono essere più di cinque',
    ],
    rispostaCorretta: 0,
    spiegazione:
      'L’art. 19 del d.lgs. n. 81/2015 consente il termine senza causale fino a dodici mesi. Oltre tale soglia, e comunque entro ventiquattro mesi, occorre una delle condizioni previste dalla legge: quelle indicate dai contratti collettivi; in loro mancanza, le esigenze tecniche, organizzative o produttive individuate dalle parti, possibilità prorogata fino al 31 dicembre 2026 dal d.l. n. 95/2025, conv. dalla l. n. 118/2025 (alla data della revisione non risulta un’ulteriore proroga); la sostituzione di altri lavoratori. Proroghe e rinnovi sono liberi nei primi dodici mesi (art. 21) e le proroghe non possono essere più di quattro.',
  },
  {
    id: 'lav-l1-025',
    materia: 'Diritto del lavoro',
    difficolta: 1,
    domanda:
      'Il termine apposto al contratto di lavoro deve risultare:',
    opzioni: [
      'Da atto scritto, salvo i rapporti di durata inferiore a un mese',
      'Da atto scritto, salvo i rapporti di durata non superiore a dodici giorni',
      'Da qualsiasi documento, anche successivo all’inizio del rapporto, purché anteriore alla scadenza',
      'Dalla sola comunicazione obbligatoria al centro per l’impiego, che sostituisce l’atto scritto',
    ],
    rispostaCorretta: 1,
    spiegazione:
      'L’art. 19, comma 4, del d.lgs. n. 81/2015 richiede la forma scritta per l’apposizione del termine, con eccezione dei rapporti di durata non superiore a dodici giorni. Copia dell’atto va consegnata al lavoratore entro cinque giorni lavorativi dall’inizio della prestazione; senza atto scritto l’apposizione del termine è priva di effetto e il contratto si considera a tempo indeterminato.',
  },
  {
    id: 'lav-l1-026',
    materia: 'Diritto del lavoro',
    difficolta: 1,
    domanda:
      'Nel contratto di lavoro a tempo parziale, il lavoro supplementare:',
    opzioni: [
      'È sempre vietato nel part-time orizzontale, perché comporterebbe la trasformazione di fatto del rapporto a tempo parziale in rapporto a tempo pieno',
      'È richiedibile dal datore senza limiti quantitativi, ed è retribuito come lavoro ordinario senza alcuna maggiorazione',
      'È disciplinato dai contratti collettivi; in mancanza, è richiedibile fino al 25 per cento delle ore settimanali concordate, con maggiorazione del 15 per cento',
      'È disciplinato dai contratti collettivi; in mancanza, è richiedibile fino al 50 per cento delle ore concordate e il lavoratore non può mai rifiutarlo',
    ],
    rispostaCorretta: 2,
    spiegazione:
      'L’art. 6 del d.lgs. n. 81/2015 rimette ai contratti collettivi la disciplina del lavoro supplementare; in mancanza, il datore può richiederlo entro il limite del venticinque per cento delle ore settimanali concordate, con una maggiorazione del quindici per cento della retribuzione oraria globale di fatto, comprensiva dell’incidenza sugli istituti indiretti e differiti. In questo caso il lavoratore può rifiutarlo per comprovate esigenze lavorative, di salute, familiari o di formazione professionale.',
  },
  {
    id: 'lav-l1-027',
    materia: 'Diritto del lavoro',
    difficolta: 1,
    domanda:
      'Le clausole elastiche nel part-time:',
    opzioni: [
      'Consentono al datore di ridurre unilateralmente la durata della prestazione per esigenze produttive, con un giorno di preavviso e senza alcuna compensazione',
      'Possono essere pattuite anche oralmente e il rifiuto del lavoratore di sottoscriverle costituisce giustificato motivo di licenziamento',
      'Sono vietate nel part-time, perché la collocazione oraria della prestazione deve restare invariata per tutta la durata del rapporto',
      'Consentono al datore, se pattuite per iscritto, di variare la collocazione temporale della prestazione o di aumentarne la durata, con preavviso e compensazioni',
    ],
    rispostaCorretta: 3,
    spiegazione:
      'L’art. 6 del d.lgs. n. 81/2015 consente alle parti di pattuire per iscritto clausole elastiche relative alla variazione della collocazione temporale o alla variazione in aumento della durata della prestazione, con preavviso di almeno due giorni lavorativi e con diritto a specifiche compensazioni. Il rifiuto del lavoratore di concordarle non integra giustificato motivo di licenziamento.',
  },
  {
    id: 'lav-l1-028',
    materia: 'Diritto del lavoro',
    difficolta: 1,
    domanda:
      'Nella somministrazione di lavoro, il lavoratore è dipendente:',
    opzioni: [
      'Dell’agenzia somministratrice, ma svolge l’attività sotto la direzione e il controllo dell’utilizzatore',
      'Dell’utilizzatore, che esercita il potere direttivo, mentre l’agenzia si limita a gestire le buste paga',
      'Di entrambi in solido, perché il lavoratore stipula due distinti contratti di lavoro con agenzia e utilizzatore',
      'Dell’agenzia somministratrice, che conserva anche il potere direttivo e di controllo sull’esecuzione della prestazione',
    ],
    rispostaCorretta: 0,
    spiegazione:
      'La somministrazione è un contratto trilatero: il rapporto di lavoro intercorre con l’agenzia autorizzata, mentre il potere direttivo e di controllo è esercitato dall’utilizzatore. L’art. 35 del d.lgs. n. 81/2015 impone la parità di trattamento economico e normativo rispetto ai dipendenti dell’utilizzatore di pari livello, e pone a carico di quest’ultimo la responsabilità solidale per retribuzioni e contributi.',
  },
  {
    id: 'lav-l1-029',
    materia: 'Diritto del lavoro',
    difficolta: 1,
    domanda:
      'L’apprendistato è un contratto:',
    opzioni: [
      'A tempo determinato finalizzato alla formazione dei giovani, che si estingue automaticamente al termine del periodo formativo',
      'A tempo indeterminato finalizzato alla formazione e all’occupazione dei giovani, articolato in tre tipologie',
      'A tempo indeterminato a contenuto formativo, ammesso solo nella forma professionalizzante per i giovani fino a ventinove anni',
      'Di formazione e lavoro a tempo determinato, riservato ai giovani fino a trentadue anni e non rinnovabile',
    ],
    rispostaCorretta: 1,
    spiegazione:
      'L’art. 41 del d.lgs. n. 81/2015 definisce l’apprendistato come contratto di lavoro a tempo indeterminato finalizzato alla formazione e all’occupazione dei giovani, articolato in apprendistato per la qualifica e il diploma professionale, apprendistato professionalizzante e apprendistato di alta formazione e ricerca. Al termine del periodo formativo ciascuna parte può recedere con preavviso.',
  },
  {
    id: 'lav-l1-030',
    materia: 'Diritto del lavoro',
    difficolta: 1,
    domanda:
      'In caso di trasferimento d’azienda, il rapporto di lavoro:',
    opzioni: [
      'Prosegue con il cedente, salvo che il lavoratore accetti per iscritto il passaggio alle dipendenze del cessionario',
      'Si estingue e va ricostituito con il cessionario, che non risponde dei crediti maturati presso il cedente',
      'Continua con il cessionario e il lavoratore conserva tutti i diritti che ne derivano',
      'Continua con il cessionario, ma il lavoratore perde l’anzianità maturata e i diritti del contratto aziendale',
    ],
    rispostaCorretta: 2,
    spiegazione:
      'L’art. 2112 c.c. sancisce la continuazione automatica del rapporto con il cessionario e la conservazione di tutti i diritti che ne derivano, senza necessità di consenso del lavoratore. Cedente e cessionario sono obbligati in solido per i crediti che il lavoratore aveva al tempo del trasferimento; il trasferimento non costituisce di per sé motivo di licenziamento.',
  },
  {
    id: 'lav-l1-031',
    materia: 'Diritto del lavoro',
    difficolta: 1,
    domanda:
      'Il trasferimento del lavoratore da un’unità produttiva a un’altra:',
    opzioni: [
      'Richiede sempre il consenso scritto del lavoratore, salvo diversa previsione del contratto collettivo',
      'È libero, salvo che il lavoratore abbia un’anzianità superiore a cinque anni o figli minori a carico',
      'Può avvenire solo per ragioni disciplinari, previa contestazione dell’addebito secondo la procedura dell’art. 7 dello Statuto',
      'Può avvenire solo per comprovate ragioni tecniche, organizzative e produttive, da provare in caso di contestazione',
    ],
    rispostaCorretta: 3,
    spiegazione:
      'L’art. 2103, comma 8, c.c. subordina il trasferimento a comprovate ragioni tecniche, organizzative e produttive. Il provvedimento non è soggetto a oneri di forma né, salvo diversa previsione del contratto collettivo, alla contestuale indicazione dei motivi; se il trasferimento è impugnato, il datore deve allegare e provare le ragioni. Il sindacato del giudice riguarda l’effettività delle ragioni e il nesso con il lavoratore trasferito, non la loro opportunità.',
  },
  {
    id: 'lav-l1-032',
    materia: 'Diritto del lavoro',
    difficolta: 1,
    domanda:
      'Prima di irrogare una sanzione disciplinare, il datore deve:',
    opzioni: [
      'Contestare l’addebito per iscritto e sentire il lavoratore a sua difesa, che può farsi assistere da un rappresentante sindacale',
      'Contestare l’addebito anche oralmente e comunicare la sanzione decorsi almeno due giorni, senza alcun obbligo di sentire il lavoratore',
      'Contestare l’addebito per iscritto e attendere l’esito dell’eventuale procedimento penale sugli stessi fatti',
      'Ottenere il parere vincolante del collegio di conciliazione e arbitrato costituito presso l’Ispettorato',
    ],
    rispostaCorretta: 0,
    spiegazione:
      'L’art. 7 dello Statuto dei lavoratori impone la previa affissione del codice disciplinare, la contestazione scritta e specifica dell’addebito e il diritto di difesa, con termine di almeno cinque giorni e facoltà di farsi assistere da un rappresentante dell’associazione sindacale cui il lavoratore aderisce o conferisce mandato. La procedura si applica anche al licenziamento disciplinare.',
  },
  {
    id: 'lav-l1-033',
    materia: 'Diritto del lavoro',
    difficolta: 1,
    domanda:
      'I principi che governano il procedimento disciplinare comprendono:',
    opzioni: [
      'La riservatezza della contestazione, la tipicità delle sanzioni e l’immutabilità della sanzione indicata',
      'L’immediatezza della contestazione, la specificità dell’addebito e l’immutabilità dei fatti contestati',
      'L’immediatezza della contestazione e la facoltà di fondare la sanzione anche su fatti emersi successivamente',
      'La specificità dell’addebito e l’efficacia retroattiva del codice disciplinare',
    ],
    rispostaCorretta: 1,
    spiegazione:
      'La giurisprudenza ha enucleato tre principi cardine: immediatezza, da valutare in senso relativo e in rapporto alla complessità dell’accertamento; specificità, per consentire una difesa effettiva; immutabilità, che vieta di fondare la sanzione su fatti diversi da quelli contestati. La violazione comporta l’illegittimità della sanzione o del licenziamento.',
  },
  {
    id: 'lav-l1-034',
    materia: 'Diritto del lavoro',
    difficolta: 1,
    domanda:
      'Il licenziamento per superamento del periodo di comporto:',
    opzioni: [
      'È un licenziamento disciplinare e richiede la previa contestazione delle assenze secondo l’art. 7 dello Statuto',
      'È un licenziamento per giustificato motivo oggettivo e richiede la prova dell’impossibilità di ricollocare il lavoratore',
      'Costituisce fattispecie autonoma di recesso, che presuppone il superamento del periodo di conservazione del posto in caso di malattia',
      'È valido anche se intimato prima che il comporto sia interamente decorso, purché il superamento sia certo in base al certificato medico',
    ],
    rispostaCorretta: 2,
    spiegazione:
      'L’art. 2110 c.c. riconosce il diritto alla conservazione del posto per il periodo stabilito dalla legge, dai contratti collettivi, dagli usi o secondo equità; superato tale periodo il datore può recedere a norma dell’art. 2118 c.c., cioè con preavviso. La giurisprudenza qualifica la fattispecie come autonoma, distinta dal giustificato motivo oggettivo e da quello soggettivo: non richiede la contestazione disciplinare né la verifica del repêchage. Il licenziamento intimato prima del superamento del comporto è nullo (Cass. SU n. 12568/2018).',
  },
  {
    id: 'lav-l1-035',
    materia: 'Diritto del lavoro',
    difficolta: 1,
    domanda:
      'Ai fini del computo del periodo di comporto per malattia:',
    opzioni: [
      'Si computano tutte le assenze, comprese quelle dovute a una malattia professionale causata dalla nocività dell’ambiente di lavoro',
      'Si computano solo le assenze continuative, mentre le malattie brevi e frazionate restano sempre escluse dal calcolo',
      'Il periodo è fissato discrezionalmente dal datore, che può ridurlo in presenza di assenze frequenti e ripetute',
      'Non si computano le assenze riconducibili a una responsabilità del datore per violazione degli obblighi di sicurezza',
    ],
    rispostaCorretta: 3,
    spiegazione:
      'La giurisprudenza esclude dal computo le assenze causate da una malattia riconducibile alla violazione, da parte del datore, dell’obbligo di sicurezza dell’art. 2087 c.c. o alla nocività delle mansioni: sarebbe contraddittorio che il datore traesse vantaggio dalla propria inadempienza. Grava sul lavoratore la prova del nesso causale fra l’ambiente di lavoro e la patologia.',
  },
  {
    id: 'lav-l1-036',
    materia: 'Diritto del lavoro',
    difficolta: 1,
    domanda:
      'Il congedo di maternità obbligatorio:',
    opzioni: [
      'Dura cinque mesi, con possibilità di flessibilità nella collocazione secondo le condizioni previste dalla legge',
      'Dura cinque mesi, sempre ripartiti in due mesi prima e tre mesi dopo il parto, senza alcuna possibilità di modifica',
      'Dura tre mesi dopo il parto ed è rinunciabile dalla lavoratrice con il consenso del medico competente',
      'Dura cinque mesi, ma spetta solo alle lavoratrici con contratto a tempo indeterminato e anzianità di almeno un anno',
    ],
    rispostaCorretta: 0,
    spiegazione:
      'Il d.lgs. n. 151/2001 prevede cinque mesi di astensione obbligatoria, di regola due mesi prima e tre dopo il parto, con possibilità di posticipare l’inizio o di fruire dell’intero periodo dopo il parto, previa attestazione sanitaria. Nel periodo di gravidanza e fino al compimento di un anno di età del bambino opera inoltre il divieto di licenziamento.',
  },
  {
    id: 'lav-l1-037',
    materia: 'Diritto del lavoro',
    difficolta: 1,
    domanda:
      'Il divieto di licenziamento della lavoratrice madre:',
    opzioni: [
      'Opera dall’inizio della gravidanza fino al termine del congedo di maternità, ma non si applica nelle imprese con meno di quindici dipendenti',
      'Opera dall’inizio della gravidanza fino al compimento di un anno di età del bambino, salvo le eccezioni tassative previste dalla legge',
      'Opera solo dalla comunicazione della gravidanza al datore e fino a sei mesi di età del bambino, salva la giusta causa',
      'Opera dall’inizio della gravidanza fino a un anno di età del bambino, ma la lavoratrice può rinunciarvi con atto scritto',
    ],
    rispostaCorretta: 1,
    spiegazione:
      'L’art. 54 del d.lgs. n. 151/2001 vieta il licenziamento dall’inizio della gravidanza fino al termine dei periodi di interdizione dal lavoro e fino al compimento di un anno di età del bambino; il divieto opera in connessione con lo stato oggettivo di gravidanza, anche se il datore non ne era a conoscenza. Le eccezioni sono la colpa grave della lavoratrice costituente giusta causa, la cessazione dell’attività dell’azienda, l’ultimazione della prestazione per cui la lavoratrice fu assunta o la scadenza del termine, e l’esito negativo della prova. Il licenziamento intimato in violazione è nullo.',
  },
  {
    id: 'lav-l1-038',
    materia: 'Diritto del lavoro',
    difficolta: 1,
    domanda:
      'L’art. 39 Cost., quanto all’efficacia del contratto collettivo:',
    opzioni: [
      'Attribuisce al Governo il potere di estendere con decreto l’efficacia dei contratti collettivi a tutti gli appartenenti alla categoria',
      'Ne prevede l’efficacia erga omnes, attuata dal legislatore con la registrazione dei sindacati presso il CNEL e la rappresentanza unitaria proporzionale',
      'Prevede una registrazione dei sindacati mai attuata, sicché il contratto collettivo di diritto comune vincola in linea di principio i soli iscritti',
      'Riserva la contrattazione collettiva ai sindacati confederali, i cui contratti vincolano tutti i datori della categoria',
    ],
    rispostaCorretta: 2,
    spiegazione:
      'La seconda parte dell’art. 39 Cost., che subordinava l’efficacia erga omnes alla registrazione dei sindacati e alla rappresentanza unitaria proporzionale, è rimasta inattuata. Il contratto collettivo è quindi atto di autonomia privata, vincolante per gli iscritti alle organizzazioni stipulanti; l’estensione di fatto avviene attraverso il rinvio del contratto individuale, l’adesione implicita e il parametro dell’art. 36 Cost.',
  },
  {
    id: 'lav-l1-039',
    materia: 'Diritto del lavoro',
    difficolta: 1,
    domanda:
      'Dopo il referendum del 1995 e la sent. n. 231/2013 della Corte costituzionale, le rappresentanze sindacali aziendali possono essere costituite:',
    opzioni: [
      'Solo dalle confederazioni maggiormente rappresentative sul piano nazionale, criterio che il referendum del 1995 ha lasciato intatto',
      'Solo dai sindacati firmatari di contratti collettivi applicati nell’unità produttiva, anche aziendali, come dice alla lettera l’art. 19 dello Statuto',
      'Da qualunque sindacato che dimostri di avere iscritti nell’unità produttiva, a prescindere dalla partecipazione alle trattative',
      'Anche dai sindacati che, pur non firmatari, abbiano partecipato alla negoziazione relativa agli stessi contratti applicati nell’unità produttiva',
    ],
    rispostaCorretta: 3,
    spiegazione:
      'La Corte costituzionale, con la sent. n. 231/2013, ha dichiarato illegittimo l’art. 19 dello Statuto nella parte in cui non consentiva la costituzione di r.s.a. ai sindacati che, pur non firmatari, avessero partecipato alla negoziazione. Il criterio della sottoscrizione, se applicato in modo rigido, avrebbe consentito al datore di scegliere i propri interlocutori sindacali.',
  },
  {
    id: 'lav-l1-040',
    materia: 'Diritto del lavoro',
    difficolta: 1,
    domanda:
      'La condotta antisindacale è repressa:',
    opzioni: [
      'Con il procedimento speciale dell’art. 28 dello Statuto, su ricorso degli organismi locali delle associazioni sindacali nazionali',
      'Con il procedimento dell’art. 28 dello Statuto, su ricorso dei singoli lavoratori o delle rappresentanze sindacali aziendali che vi abbiano interesse',
      'Con denuncia all’Ispettorato del lavoro, che diffida il datore e applica una sanzione amministrativa',
      'Con il rito ordinario di cognizione, promosso dal sindacato nazionale davanti al tribunale delle imprese',
    ],
    rispostaCorretta: 0,
    spiegazione:
      'L’art. 28 dello Statuto prevede un procedimento d’urgenza davanti al tribunale in funzione di giudice del lavoro, su ricorso degli organismi locali delle associazioni sindacali nazionali che vi abbiano interesse. Il giudice ordina la cessazione del comportamento e la rimozione degli effetti; l’inottemperanza è sanzionata penalmente dall’art. 650 c.p.',
  },
  {
    id: 'lav-l1-041',
    materia: 'Diritto del lavoro',
    difficolta: 1,
    domanda:
      'Nei servizi pubblici essenziali, lo sciopero:',
    opzioni: [
      'È vietato, salvo che la Commissione di garanzia lo autorizzi caso per caso, fissandone la durata massima e le modalità di svolgimento',
      'Richiede preavviso, durata predeterminata e prestazioni indispensabili, sotto la vigilanza della Commissione di garanzia',
      'È soggetto a preavviso di almeno trenta giorni e all’autorizzazione del prefetto, che individua le prestazioni da garantire',
      'È libero, ma i lavoratori che vi aderiscono devono garantire individualmente un servizio pari alla metà di quello ordinario',
    ],
    rispostaCorretta: 1,
    spiegazione:
      'La l. n. 146/1990 impone il preavviso minimo, l’indicazione della durata e delle modalità, l’esperimento delle procedure di raffreddamento e conciliazione e l’erogazione delle prestazioni indispensabili individuate dagli accordi o dalla regolamentazione provvisoria. La Commissione di garanzia valuta gli accordi e può deliberare sanzioni; il Governo può ordinare la precettazione.',
  },
  {
    id: 'lav-l1-042',
    materia: 'Diritto del lavoro',
    difficolta: 1,
    domanda:
      'Lo sciopero, nel nostro ordinamento, è configurato come:',
    opzioni: [
      'Un diritto del sindacato, che ne è titolare esclusivo e ne autorizza l’esercizio da parte dei singoli lavoratori',
      'Una libertà, penalmente lecita ma civilmente qualificabile come inadempimento del contratto di lavoro',
      'Un diritto individuale a esercizio collettivo, la cui titolarità spetta al singolo lavoratore',
      'Un diritto collettivo, che può essere esercitato solo previa proclamazione da parte di un sindacato rappresentativo',
    ],
    rispostaCorretta: 2,
    spiegazione:
      'L’art. 40 Cost. riconosce lo sciopero come diritto: la titolarità è individuale, l’esercizio necessariamente collettivo. Ne discende che la proclamazione sindacale non è requisito di legittimità e che il singolo può astenersi anche in dissenso dal sindacato. L’esercizio del diritto sospende le obbligazioni corrispettive, senza integrare inadempimento.',
  },
  {
    id: 'lav-l1-043',
    materia: 'Diritto del lavoro',
    difficolta: 1,
    domanda:
      'Il divieto di indagini sulle opinioni (art. 8 dello Statuto) vieta al datore:',
    opzioni: [
      'Di effettuare indagini su qualsiasi aspetto della vita privata, compresi i fatti rilevanti per valutare l’attitudine professionale',
      'Di effettuare indagini sulle opinioni del lavoratore solo durante il rapporto, restando libere quelle in fase di assunzione',
      'Di svolgere personalmente indagini sulle opinioni del lavoratore, restando lecite quelle affidate ad agenzie investigative',
      'Di indagare sulle opinioni politiche, religiose o sindacali e su fatti non rilevanti per valutare l’attitudine professionale',
    ],
    rispostaCorretta: 3,
    spiegazione:
      'L’art. 8 dello Statuto vieta al datore, anche a mezzo di terzi, di effettuare indagini sulle opinioni politiche, religiose o sindacali del lavoratore e su fatti non rilevanti ai fini della valutazione dell’attitudine professionale, sia ai fini dell’assunzione sia nel corso del rapporto. La violazione è sanzionata penalmente e i dati eventualmente raccolti sono inutilizzabili.',
  },
  {
    id: 'lav-l1-044',
    materia: 'Diritto del lavoro',
    difficolta: 1,
    domanda:
      'Gli impianti audiovisivi e gli strumenti da cui derivi un controllo a distanza dei lavoratori:',
    opzioni: [
      'Sono ammessi solo per esigenze organizzative e produttive, sicurezza del lavoro o tutela del patrimonio, previo accordo sindacale o autorizzazione dell’Ispettorato',
      'Sono ammessi per le stesse finalità con la sola informativa ai lavoratori, senza accordo sindacale né autorizzazione amministrativa',
      'Sono ammessi anche per verificare l’esatto adempimento della prestazione, purché ciascun lavoratore interessato vi abbia prestato il consenso scritto',
      'Sono sempre vietati, compresi gli strumenti di lavoro come pc e telefono aziendale e quelli di registrazione degli accessi',
    ],
    rispostaCorretta: 0,
    spiegazione:
      'L’art. 4 dello Statuto, riscritto dal d.lgs. n. 151/2015, subordina l’impiego alla ricorrenza di una delle finalità tipiche e all’accordo con le rappresentanze sindacali o, in mancanza, all’autorizzazione dell’Ispettorato del lavoro. Il comma 2 esclude dalla procedura gli strumenti utilizzati per rendere la prestazione e quelli di registrazione degli accessi; il comma 3 subordina comunque l’utilizzabilità dei dati a un’adeguata informativa.',
  },
  {
    id: 'lav-l1-045',
    materia: 'Diritto del lavoro',
    difficolta: 1,
    domanda:
      'I controlli difensivi occulti sono ammessi:',
    opzioni: [
      'Sempre, purché proporzionati, anche in via preventiva e generalizzata su tutti i dipendenti, se servono a tutelare il patrimonio aziendale',
      'Se mirati ad accertare illeciti del lavoratore dopo l’insorgere di un fondato sospetto, senza estendersi al controllo della prestazione',
      'Mai, perché ogni controllo a distanza richiede l’accordo sindacale o l’autorizzazione dell’Ispettorato ai sensi dell’art. 4',
      'Solo previa autorizzazione del giudice del lavoro, che ne fissa durata e modalità in contraddittorio con il sindacato',
    ],
    rispostaCorretta: 1,
    spiegazione:
      'La Cassazione ha ammesso i controlli difensivi «in senso stretto», mirati alla tutela di beni estranei al rapporto o alla verifica di condotte illecite, purché il sospetto sia insorto prima dell’attivazione del controllo e questo sia ex post, non generalizzato e proporzionato. Restano soggetti all’art. 4 dello Statuto i controlli che investono, sia pure indirettamente, l’esatto adempimento della prestazione.',
  },
  {
    id: 'lav-l1-046',
    materia: 'Diritto del lavoro',
    difficolta: 1,
    domanda:
      'Il patto di non concorrenza dell’art. 2125 c.c. è nullo se:',
    opzioni: [
      'Riguarda un lavoratore privo della qualifica di dirigente, perché solo per i dirigenti la legge ammette un vincolo successivo al rapporto',
      'Prevede una durata superiore a tre anni per i non dirigenti, perché la clausola eccedente travolge l’intero patto',
      'Non risulta da atto scritto, non prevede un corrispettivo o non è contenuto entro determinati limiti di oggetto, tempo e luogo',
      'È stipulato dopo l’assunzione, perché deve essere contestuale alla conclusione del contratto di lavoro',
    ],
    rispostaCorretta: 2,
    spiegazione:
      'L’art. 2125 c.c. richiede forma scritta, corrispettivo a favore del lavoratore e limiti determinati di oggetto, tempo e luogo. La durata non può eccedere cinque anni per i dirigenti e tre per gli altri lavoratori; se pattuita per un periodo maggiore, si riduce automaticamente. Il corrispettivo deve essere determinato o determinabile e non simbolico.',
  },
  {
    id: 'lav-l1-047',
    materia: 'Diritto del lavoro',
    difficolta: 1,
    domanda:
      'Il divieto di discriminazione nell’accesso al lavoro riguarda:',
    opzioni: [
      'Il solo sesso, unico fattore per cui la legge prevede una tutela specifica nell’accesso al lavoro',
      'Le sole convinzioni politiche e sindacali, tutelate dagli artt. 8 e 15 dello Statuto',
      'Razza, origine etnica e cittadinanza, ma non l’età, che può sempre giustificare limiti all’accesso al lavoro',
      'Sesso, razza, origine etnica, religione, convinzioni personali, disabilità, età e orientamento sessuale',
    ],
    rispostaCorretta: 3,
    spiegazione:
      'Il quadro è dato dal d.lgs. n. 216/2003 (religione, convinzioni personali, handicap, età, orientamento sessuale), dal d.lgs. n. 215/2003 (razza e origine etnica) e dal codice delle pari opportunità, d.lgs. n. 198/2006, per le discriminazioni di genere. Si distinguono discriminazione diretta e indiretta, e sono previste agevolazioni probatorie a favore di chi lamenta la discriminazione.',
  },
  {
    id: 'lav-l1-048',
    materia: 'Diritto del lavoro',
    difficolta: 1,
    domanda:
      'Nel giudizio antidiscriminatorio, l’onere della prova:',
    opzioni: [
      'È agevolato: se chi agisce deduce elementi di fatto, anche statistici, che fanno presumere la discriminazione, il convenuto deve provarne l’insussistenza',
      'È invertito: il datore deve sempre provare di non aver discriminato, anche quando il lavoratore non allega alcun elemento di fatto a sostegno',
      'È rimesso alla valutazione equitativa del giudice, che può accogliere la domanda anche senza prove, in base alla sola verosimiglianza del racconto',
      'Grava integralmente sul lavoratore, che deve provare l’intento discriminatorio del datore secondo le regole generali',
    ],
    rispostaCorretta: 0,
    spiegazione:
      'L’art. 28 del d.lgs. n. 150/2011 e l’art. 40 del d.lgs. n. 198/2006 prevedono un regime probatorio agevolato di derivazione europea: il ricorrente deve fornire elementi di fatto, desunti anche da dati statistici, precisi e concordanti, che rendano verosimile la discriminazione; grava allora sul convenuto l’onere di provare l’insussistenza della disparità di trattamento.',
  },
  {
    id: 'lav-l1-049',
    materia: 'Diritto del lavoro',
    difficolta: 1,
    domanda:
      'Il lavoro agile, disciplinato dalla l. n. 81/2017:',
    opzioni: [
      'È un tipo contrattuale autonomo, distinto dal lavoro subordinato, che richiede l’iscrizione del lavoratore alla gestione separata',
      'È una modalità di esecuzione del rapporto subordinato, stabilita mediante accordo fra le parti, senza precisi vincoli di orario o luogo',
      'È una modalità di esecuzione del rapporto subordinato che il datore può disporre unilateralmente, con obbligo di lavorare dal domicilio',
      'Coincide con il telelavoro: la prestazione si svolge sempre presso il domicilio del lavoratore, con postazione fissa fornita dal datore',
    ],
    rispostaCorretta: 1,
    spiegazione:
      'Il lavoro agile non è un tipo contrattuale ma una modalità di esecuzione del rapporto subordinato, concordata per iscritto fra le parti (art. 19 della l. n. 81/2017), anche con forme di organizzazione per fasi, cicli e obiettivi e senza precisi vincoli di orario o di luogo. Restano fermi i limiti di durata massima dell’orario, il diritto alla disconnessione e la parità di trattamento economico e normativo. Dal 12 gennaio 2025 (art. 14 della l. n. 203/2024) il datore comunica in via telematica al Ministero del lavoro l’avvio, la modifica e la cessazione del lavoro agile entro cinque giorni.',
  },
  {
    id: 'lav-l1-050',
    materia: 'Diritto del lavoro',
    difficolta: 1,
    domanda:
      'La NASpI spetta ai lavoratori che:',
    opzioni: [
      'Abbiano perduto l’occupazione per qualsiasi causa, comprese le dimissioni volontarie, purché abbiano almeno un anno di contributi',
      'Siano stati licenziati senza giusta causa, perché il licenziamento disciplinare esclude in ogni caso il diritto all’indennità',
      'Abbiano perduto involontariamente l’occupazione, con i requisiti di legge; delle dimissioni rilevano solo quelle per giusta causa o equiparate',
      'Siano disoccupati per perdita involontaria del lavoro, compresa la risoluzione per fatti concludenti dopo un’assenza ingiustificata',
    ],
    rispostaCorretta: 2,
    spiegazione:
      'Il d.lgs. n. 22/2015 riconosce la NASpI a chi ha perduto involontariamente l’occupazione, in presenza dello stato di disoccupazione e dei requisiti contributivi; anche il licenziamento disciplinare dà diritto all’indennità. Sono equiparate le dimissioni per giusta causa e quelle rese nel periodo tutelato di maternità e paternità, oltre alla risoluzione consensuale intervenuta nella procedura di conciliazione dell’art. 7 della l. n. 604/1966. La risoluzione per dimissioni per fatti concludenti (art. 26, comma 7-bis, d.lgs. n. 151/2015) è invece imputata alla volontà del lavoratore ed esclude la NASpI.',
  },
  {
    id: 'lav-l1-051',
    materia: 'Diritto del lavoro',
    difficolta: 1,
    domanda:
      'L’indennità sostitutiva del preavviso:',
    opzioni: [
      'È dovuta dal solo datore di lavoro, mentre il lavoratore dimissionario non è mai tenuto al preavviso',
      'Sostituisce il trattamento di fine rapporto, che non è dovuto quando il preavviso non è stato lavorato',
      'È dovuta dalla parte che recede senza preavviso, ma solo se il contratto collettivo la prevede espressamente',
      'È dovuta dalla parte che recede senza rispettare il termine di preavviso, salvo il recesso per giusta causa',
    ],
    rispostaCorretta: 3,
    spiegazione:
      'L’art. 2118 c.c. consente il recesso dal rapporto a tempo indeterminato dando il preavviso nei termini stabiliti dai contratti collettivi, dagli usi o secondo equità; in mancanza, la parte recedente deve corrispondere all’altra un’indennità equivalente alla retribuzione del periodo di preavviso. Il recesso per giusta causa ex art. 2119 c.c. esclude l’obbligo di preavviso; anzi, al lavoratore che si dimette per giusta causa l’indennità spetta da parte del datore.',
  },
  {
    id: 'lav-l1-052',
    materia: 'Diritto del lavoro',
    difficolta: 1,
    domanda:
      'I crediti retributivi del lavoratore si prescrivono, di regola, in:',
    opzioni: [
      'Cinque anni, ai sensi dell’art. 2948, n. 4, c.c.',
      'Dieci anni, ai sensi dell’art. 2946 c.c., trattandosi di crediti contrattuali',
      'Tre anni, ai sensi dell’art. 2956, n. 1, c.c.',
      'Un anno, ai sensi dell’art. 2955, n. 2, c.c.',
    ],
    rispostaCorretta: 0,
    spiegazione:
      'L’art. 2948, n. 4, c.c. prevede la prescrizione quinquennale per tutto ciò che deve pagarsi periodicamente ad anno o in termini più brevi, categoria in cui rientra la retribuzione. Gli artt. 2955, n. 2, e 2956, n. 1, c.c. prevedono invece prescrizioni presuntive, che si fondano su una presunzione di pagamento. Secondo Cass. n. 26246/2022, dopo la l. n. 92/2012 e il d.lgs. n. 23/2015 il rapporto non è più assistito da stabilità reale e la prescrizione dei crediti retributivi decorre dalla cessazione del rapporto. Il TFR, che matura alla cessazione, si prescrive in cinque anni da tale momento.',
  },
  {
    id: 'lav-l1-053',
    materia: 'Diritto del lavoro',
    difficolta: 1,
    domanda:
      'Le controversie individuali di lavoro sono soggette:',
    opzioni: [
      'Al rito ordinario di cognizione, con le memorie integrative dell’art. 171-ter c.p.c. introdotte dalla riforma Cartabia',
      'Al rito del lavoro degli artt. 409 ss. c.p.c., caratterizzato da oralità, concentrazione e immediatezza',
      'Al rito semplificato di cognizione degli artt. 281-decies ss. c.p.c., che ha sostituito il rito del lavoro dal 2023',
      'Al rito del lavoro, ma solo se il valore della causa supera la competenza del giudice di pace',
    ],
    rispostaCorretta: 1,
    spiegazione:
      'Gli artt. 409 ss. c.p.c. disciplinano un rito speciale ispirato a oralità, concentrazione e immediatezza, con poteri istruttori d’ufficio del giudice, provvisoria esecutività delle sentenze di condanna a favore del lavoratore e regime particolare delle preclusioni, che impone alle parti di dedurre nei primi atti tutti i mezzi di prova.',
  },
  {
    id: 'lav-l1-054',
    materia: 'Diritto del lavoro',
    difficolta: 1,
    domanda:
      'Il tentativo di conciliazione nelle controversie di lavoro privato è:',
    opzioni: [
      'Obbligatorio a pena di improcedibilità, come la mediazione nelle controversie civili e commerciali',
      'Obbligatorio a pena di improcedibilità soltanto per le domande proposte dal datore di lavoro',
      'Di regola facoltativo, salvo le ipotesi in cui la legge lo prevede come obbligatorio',
      'Riservato al pubblico impiego, dove è condizione di procedibilità davanti al collegio di conciliazione',
    ],
    rispostaCorretta: 2,
    spiegazione:
      'La l. n. 183/2010 ha reso il tentativo di conciliazione facoltativo nel lavoro privato, superando la precedente obbligatorietà. Resta obbligatorio in casi specifici, fra cui la procedura preventiva davanti all’Ispettorato del lavoro per il licenziamento per giustificato motivo oggettivo nelle imprese sopra soglia rispetto ai rapporti soggetti all’art. 18 dello Statuto.',
  },
  {
    id: 'lav-l1-055',
    materia: 'Diritto del lavoro',
    difficolta: 1,
    domanda:
      'Il datore di lavoro che occupa più di quindici dipendenti nell’unità produttiva:',
    opzioni: [
      'Deve costituire d’ufficio le rappresentanze sindacali aziendali e mettere a loro disposizione un locale idoneo per le riunioni',
      'Applica l’art. 18 dello Statuto a tutti i dipendenti, compresi quelli assunti dopo il 7 marzo 2015',
      'È esente dalla tutela reale e applica la sola tutela obbligatoria dell’art. 8 della l. n. 604/1966',
      'Rientra nel campo di applicazione dell’art. 18 dello Statuto per i rapporti costituiti prima del 7 marzo 2015',
    ],
    rispostaCorretta: 3,
    spiegazione:
      'La soglia dei quindici dipendenti nell’unità produttiva o nel comune, o dei sessanta complessivi, delimita l’applicazione dell’art. 18 dello Statuto ai rapporti anteriori al 7 marzo 2015; al di sotto opera la tutela obbligatoria dell’art. 8 della l. n. 604/1966. Per i rapporti successivi si applica invece il d.lgs. n. 23/2015, che differenzia le tutele in ragione delle stesse soglie.',
  },
  {
    id: 'lav-l1-056',
    materia: 'Diritto del lavoro',
    difficolta: 1,
    domanda:
      'Nella tutela obbligatoria dell’art. 8 della l. n. 604/1966, il datore può scegliere fra:',
    opzioni: [
      'Riassunzione del lavoratore entro tre giorni o corresponsione di un’indennità compresa fra un minimo e un massimo di mensilità',
      'Reintegrazione nel posto di lavoro o pagamento di un’indennità sostitutiva pari a quindici mensilità',
      'Riassunzione entro trenta giorni o pagamento di un’indennità fissa di due mensilità per ogni anno di servizio',
      'Riassunzione entro tre giorni o pagamento del solo TFR maturato, maggiorato dell’indennità sostitutiva del preavviso non lavorato',
    ],
    rispostaCorretta: 0,
    spiegazione:
      'L’art. 8 della l. n. 604/1966 prevede l’obbligo alternativo di riassumere il lavoratore entro tre giorni o di risarcire il danno con un’indennità compresa fra 2,5 e 6 mensilità dell’ultima retribuzione globale di fatto, elevabile fino a 10 o 14 mensilità in ragione dell’anzianità per i datori che occupano più di quindici dipendenti. È il regime tipico delle piccole imprese per i rapporti anteriori al 7 marzo 2015; il quesito referendario del giugno 2025 che ne chiedeva l’abrogazione parziale non ha raggiunto il quorum.',
  },
  {
    id: 'lav-l1-057',
    materia: 'Diritto del lavoro',
    difficolta: 1,
    domanda:
      'Il licenziamento intimato in forma orale:',
    opzioni: [
      'È valido se il lavoratore ne prende atto e cessa di presentarsi al lavoro nei giorni successivi',
      'È inefficace e comporta la tutela reintegratoria piena, indipendentemente dal numero di dipendenti',
      'È inefficace, ma nelle imprese fino a quindici dipendenti comporta la sola tutela obbligatoria dell’art. 8',
      'È sanabile con una successiva comunicazione scritta dei motivi, purché inviata entro sette giorni',
    ],
    rispostaCorretta: 1,
    spiegazione:
      'La forma scritta è richiesta ad substantiam: il licenziamento orale è radicalmente inefficace. Sia l’art. 18, comma 1, dello Statuto sia l’art. 2 del d.lgs. n. 23/2015 riconducono l’ipotesi alla tutela reintegratoria piena, che opera a prescindere dal requisito dimensionale. Grava sul lavoratore l’onere di provare l’esistenza dell’estromissione, non la sua forma.',
  },
  {
    id: 'lav-l1-058',
    materia: 'Diritto del lavoro',
    difficolta: 1,
    domanda:
      'L’obbligo di repêchage impone al datore, prima del licenziamento per giustificato motivo oggettivo:',
    opzioni: [
      'Di offrire al lavoratore un’indennità pari alle retribuzioni del periodo di preavviso, in alternativa alla ricollocazione',
      'Di consultare le organizzazioni sindacali e attendere il loro parere sulle posizioni alternative disponibili',
      'Di verificare l’impossibilità di ricollocare il lavoratore in altre posizioni disponibili nell’organizzazione aziendale',
      'Di verificare la possibilità di ricollocare il lavoratore, ma solo in mansioni equivalenti e mai in quelle inferiori',
    ],
    rispostaCorretta: 2,
    spiegazione:
      'L’obbligo, di elaborazione giurisprudenziale, impone di verificare la possibilità di adibire il lavoratore ad altre mansioni disponibili al momento del licenziamento, anche inferiori alla luce del nuovo art. 2103 c.c. La prova dell’impossibilità grava sul datore; secondo la giurisprudenza consolidata il lavoratore non ha un onere di allegazione delle posizioni disponibili.',
  },
  {
    id: 'lav-l1-059',
    materia: 'Diritto del lavoro',
    difficolta: 1,
    domanda:
      'Il licenziamento collettivo presuppone:',
    opzioni: [
      'L’intenzione di effettuare almeno dieci licenziamenti in novanta giorni, nella stessa regione, da parte di datori con più di cinquanta dipendenti',
      'La cessazione totale dell’attività dell’impresa, perché le riduzioni parziali di personale si risolvono sempre in licenziamenti individuali plurimi',
      'Il consenso delle organizzazioni sindacali, in mancanza del quale i licenziamenti per riduzione di personale non possono essere intimati',
      'L’intenzione di effettuare almeno cinque licenziamenti in centoventi giorni, nella stessa provincia, da parte di datori con più di quindici dipendenti',
    ],
    rispostaCorretta: 3,
    spiegazione:
      'L’art. 24 della l. n. 223/1991 individua la fattispecie nell’intenzione di effettuare almeno cinque licenziamenti nell’arco di centoventi giorni, in conseguenza di riduzione o trasformazione di attività o di lavoro, da parte di imprese che occupano più di quindici dipendenti. La procedura prevede comunicazione alle rappresentanze sindacali, esame congiunto ed eventuale fase amministrativa.',
  },
  {
    id: 'lav-l1-060',
    materia: 'Diritto del lavoro',
    difficolta: 1,
    domanda:
      'I criteri di scelta dei lavoratori nel licenziamento collettivo sono, in mancanza di accordo sindacale:',
    opzioni: [
      'Carichi di famiglia, anzianità ed esigenze tecnico-produttive e organizzative, in concorso fra loro',
      'La sola anzianità di servizio, con precedenza nel licenziamento per i lavoratori assunti più di recente',
      'Esigenze tecnico-produttive e organizzative, con prevalenza assoluta su carichi di famiglia e anzianità',
      'I criteri scelti dal datore, purché comunicati all’Ispettorato prima dell’avvio della procedura',
    ],
    rispostaCorretta: 0,
    spiegazione:
      'L’art. 5 della l. n. 223/1991 stabilisce che, in mancanza di diversi criteri concordati con i sindacati, l’individuazione avvenga nel rispetto dei carichi di famiglia, dell’anzianità e delle esigenze tecnico-produttive e organizzative, in concorso fra loro. I criteri vanno applicati all’intero complesso aziendale, salvo che le esigenze organizzative giustifichino la limitazione a un reparto.',
  },
  {
    id: 'lav-l1-061',
    materia: 'Diritto del lavoro',
    difficolta: 1,
    domanda:
      'La cassa integrazione guadagni ordinaria è destinata a fronteggiare:',
    opzioni: [
      'Situazioni di crisi aziendale anche irreversibile, purché sia presentato un programma di gestione degli esuberi',
      'Situazioni aziendali dovute a eventi transitori e non imputabili all’impresa o ai dipendenti, comprese le situazioni temporanee di mercato',
      'Processi di riorganizzazione aziendale, crisi aziendale e contratti di solidarietà, sempre con la prospettiva di continuazione dell’attività',
      'La cessazione definitiva dell’attività, in attesa della conclusione della procedura di licenziamento collettivo',
    ],
    rispostaCorretta: 1,
    spiegazione:
      'Il d.lgs. n. 148/2015 riserva la CIGO alle situazioni aziendali dovute a eventi transitori e non imputabili all’impresa o ai dipendenti, incluse le intemperie stagionali, e alle situazioni temporanee di mercato. La CIGS riguarda invece riorganizzazione, crisi aziendale e contratto di solidarietà, e presuppone la prospettiva di continuazione dell’attività.',
  },
  {
    id: 'lav-l1-062',
    materia: 'Diritto del lavoro',
    difficolta: 1,
    domanda:
      'Il committente che affida un appalto di opere o servizi:',
    opzioni: [
      'Risponde solo se l’appalto è illecito, perché in tal caso i lavoratori si considerano alle sue dipendenze fin dall’inizio dell’appalto',
      'È obbligato in solido senza alcun limite di tempo, anche per le sanzioni civili dovute per l’omesso versamento dei contributi previdenziali',
      'Risponde in solido con l’appaltatore, entro due anni dalla cessazione dell’appalto, per retribuzioni e contributi dovuti ai lavoratori impiegati',
      'Risponde in solido entro due anni dalla cessazione dell’appalto, ma solo per i danni da infortunio non indennizzati dall’INAIL',
    ],
    rispostaCorretta: 2,
    spiegazione:
      'L’art. 29, comma 2, del d.lgs. n. 276/2003 pone la responsabilità solidale del committente con l’appaltatore e con gli eventuali subappaltatori, entro il limite di due anni dalla cessazione dell’appalto, per i trattamenti retributivi, comprese le quote di TFR, e per i contributi previdenziali e i premi assicurativi. È esclusa la responsabilità per le sanzioni civili, di cui risponde il solo responsabile dell’inadempimento.',
  },
];
