import type { QuizQuestion } from '../../types';

/**
 * Diritto del lavoro — Unità 2 · Consolidamento.
 *
 * Dal contratto al suo funzionamento: regimi sanzionatori dei
 * licenziamenti, tipologie contrattuali e loro patologie, poteri del
 * datore e limiti, trasferimento d'azienda e appalti, ammortizzatori
 * sociali, contrattazione collettiva.
 */
export const lavoroL2: QuizQuestion[] = [
  {
    id: 'lav-l2-001',
    materia: 'Diritto del lavoro',
    difficolta: 2,
    domanda:
      'Nel regime dell’art. 18 dello Statuto, la reintegrazione per il licenziamento disciplinare è disposta quando:',
    opzioni: [
      'Il licenziamento è sproporzionato rispetto alla gravità del fatto, anche se il contratto collettivo non prevede per quella condotta una sanzione conservativa',
      'Il datore ha violato la procedura dell’art. 7 dello Statuto o ha omesso di motivare il recesso nella lettera di licenziamento',
      'Il fatto contestato non sussiste o rientra fra le condotte punibili con sanzione conservativa dai contratti collettivi',
      'Il lavoratore ha più di dieci anni di anzianità e il fatto contestato, pur sussistente, non integra una giusta causa',
    ],
    rispostaCorretta: 2,
    spiegazione:
      'L’art. 18, comma 4, dello Statuto, come riformato dalla l. n. 92/2012, riserva la reintegrazione attenuata alle ipotesi di insussistenza del fatto contestato o di riconducibilità del fatto alle condotte punibili con sanzione conservativa secondo i contratti collettivi o i codici disciplinari. Negli altri casi di illegittimità opera la tutela indennitaria del comma 5.',
  },
  {
    id: 'lav-l2-002',
    materia: 'Diritto del lavoro',
    difficolta: 2,
    domanda:
      'Nell’art. 18, comma 4, dello Statuto, l’«insussistenza del fatto contestato» rilevante ai fini della reintegrazione va intesa:',
    opzioni: [
      'Come comprensiva di ogni vizio della procedura disciplinare, compresa la tardività della contestazione dell’addebito',
      'Come difetto di proporzionalità fra il fatto accertato e la sanzione espulsiva, valutato alla luce della gravità dell’inadempimento',
      'In senso meramente materiale, con esclusione di ogni valutazione sulla sua illiceità o sulla sua imputabilità al lavoratore',
      'Comprendendo anche il fatto materialmente esistente ma privo del carattere di illiceità o di rilievo disciplinare',
    ],
    rispostaCorretta: 3,
    spiegazione:
      'Superando la tesi del «fatto materiale nudo», la Cassazione (nn. 20540 e 20545/2015) ha chiarito che il fatto rilevante è il fatto giuridico: la condotta materialmente accertata ma priva di antigiuridicità o di qualsiasi rilievo disciplinare equivale a fatto insussistente, con conseguente reintegrazione. Resta escluso il sindacato sulla sola proporzionalità della sanzione, che conduce alla tutela indennitaria, salvo che il contratto collettivo punisca la condotta con una sanzione conservativa. Nel regime del d.lgs. n. 23/2015, che parla di «fatto materiale», la Cassazione ha accolto una lettura analoga (n. 12174/2019), e la Corte costituzionale (sent. n. 129/2024) ha ammesso la reintegrazione anche quando il contratto collettivo prevede per quella condotta una sanzione conservativa.',
  },
  {
    id: 'lav-l2-003',
    materia: 'Diritto del lavoro',
    difficolta: 2,
    domanda:
      'La Corte costituzionale, con la sent. n. 194/2018, ha dichiarato illegittimo l’art. 3 del d.lgs. n. 23/2015:',
    opzioni: [
      'Nella parte in cui determinava rigidamente l’indennità in due mensilità per ogni anno di servizio, senza altri criteri',
      'Nella parte in cui fissava il limite massimo di ventiquattro mensilità, elevato a trentasei dal decreto dignità',
      'Nella parte in cui escludeva la reintegrazione per il giustificato motivo oggettivo con fatto materiale insussistente',
      'Nella parte in cui dimezzava gli importi e fissava un tetto di sei mensilità per i datori al di sotto delle soglie dell’art. 18',
    ],
    rispostaCorretta: 0,
    spiegazione:
      'La Corte ha censurato l’automatismo che ancorava l’indennità alla sola anzianità di servizio, in contrasto con gli artt. 3, 4 e 35 Cost. e con la Carta sociale europea: il risarcimento deve essere adeguato e dissuasivo e il giudice deve poter considerare anche numero dei dipendenti, dimensioni dell’attività, comportamento e condizioni delle parti. La sent. n. 150/2020 ha esteso il principio ai vizi formali e procedurali.',
  },
  {
    id: 'lav-l2-004',
    materia: 'Diritto del lavoro',
    difficolta: 2,
    domanda:
      'Con la sent. n. 22/2024 la Corte costituzionale è intervenuta sull’art. 2 del d.lgs. n. 23/2015:',
    opzioni: [
      'Dichiarandolo illegittimo per intero, con la conseguente reviviscenza dell’art. 18 dello Statuto anche per i lavoratori assunti dopo il 7 marzo 2015',
      'Espungendo la parola «espressamente», così da estendere la reintegrazione piena a tutte le nullità del licenziamento previste dalla legge',
      'Escludendo dalla reintegrazione piena il licenziamento discriminatorio, ricondotto alla sola tutela indennitaria dell’art. 3',
      'Espungendo la parola «espressamente» dall’art. 3, così da estendere la reintegrazione a ogni licenziamento disciplinare ingiustificato',
    ],
    rispostaCorretta: 1,
    spiegazione:
      'La Corte ha dichiarato l’illegittimità per eccesso di delega, limitatamente alla parola «espressamente»: la tutela reintegratoria piena si applica quindi a tutti i casi di nullità del licenziamento previsti dalla legge, comprese le nullità derivanti dalla violazione di norme imperative che vietano il recesso, senza che sia necessaria una qualificazione espressa.',
  },
  {
    id: 'lav-l2-005',
    materia: 'Diritto del lavoro',
    difficolta: 2,
    domanda:
      'Con la sent. n. 128/2024 la Corte costituzionale ha esteso la reintegrazione:',
    opzioni: [
      'Al licenziamento per giustificato motivo oggettivo quando il datore abbia violato l’obbligo di repêchage, verificando male le posizioni disponibili',
      'A tutti i licenziamenti disciplinari sproporzionati, anche se il fatto contestato sussiste ed è imputabile al lavoratore',
      'Al licenziamento per giustificato motivo oggettivo quando il fatto materiale posto a fondamento del recesso risulti insussistente',
      'Al licenziamento intimato senza la contestuale indicazione dei motivi, prima sanzionato con un’indennità da due a dodici mensilità',
    ],
    rispostaCorretta: 2,
    spiegazione:
      'La Corte ha dichiarato illegittimo l’art. 3, comma 2, del d.lgs. n. 23/2015 nella parte in cui non prevedeva la reintegrazione per l’ipotesi di insussistenza del fatto materiale allegato a fondamento del licenziamento per giustificato motivo oggettivo. Ha però precisato che la violazione del solo obbligo di repêchage resta sanzionata con la tutela indennitaria.',
  },
  {
    id: 'lav-l2-006',
    materia: 'Diritto del lavoro',
    difficolta: 2,
    domanda:
      'Nel regime dell’art. 18 dello Statuto, la Corte costituzionale con le sentt. nn. 59/2021 e 125/2022 ha inciso sul comma 7:',
    opzioni: [
      'Rendendo obbligatoria la reintegrazione anche per la violazione dell’obbligo di repêchage, ritenuta equivalente all’insussistenza del fatto',
      'Eliminando la reintegrazione per il giustificato motivo oggettivo, ricondotto in ogni caso alla tutela indennitaria compresa fra dodici e ventiquattro mensilità',
      'Estendendo ai licenziamenti economici nelle imprese sotto i quindici dipendenti la reintegrazione per manifesta insussistenza del fatto',
      'Rendendo doverosa la reintegrazione per insussistenza del fatto alla base del giustificato motivo oggettivo ed eliminando l’aggettivo «manifesta»',
    ],
    rispostaCorretta: 3,
    spiegazione:
      'La sent. n. 59/2021 ha censurato la facoltatività («può») della reintegrazione, rendendola doverosa una volta accertata l’insussistenza del fatto; la sent. n. 125/2022 ha espunto l’aggettivo «manifesta», ritenendolo indeterminato e fonte di disparità di trattamento. Le due pronunce hanno ricomposto il regime del giustificato motivo oggettivo attorno all’insussistenza del fatto.',
  },
  {
    id: 'lav-l2-007',
    materia: 'Diritto del lavoro',
    difficolta: 2,
    domanda:
      'L’offerta di conciliazione dell’art. 6 del d.lgs. n. 23/2015:',
    opzioni: [
      'Consente al datore di offrire in sede protetta, entro il termine di impugnazione, un importo esente da imposte e contributi, la cui accettazione estingue il rapporto e preclude l’impugnazione',
      'Consente al datore di offrire in qualsiasi momento del giudizio di primo grado un importo pari a quindici mensilità, che sostituisce la reintegrazione eventualmente disposta dal giudice',
      'Obbliga il datore a offrire, prima del licenziamento, un importo pari a una mensilità per anno di servizio, a pena di inefficacia del recesso',
      'Consente al datore di offrire in sede protetta un importo soggetto a tassazione ordinaria, la cui accettazione non preclude l’impugnazione per vizi formali',
    ],
    rispostaCorretta: 0,
    spiegazione:
      'La norma prevede che il datore possa offrire, in una delle sedi protette ed entro il termine di impugnazione stragiudiziale, un importo pari a una mensilità dell’ultima retribuzione di riferimento per il TFR per ogni anno di servizio, non inferiore a tre e non superiore a ventisette mensilità (misure elevate dal d.l. n. 87/2018), mediante consegna di assegno circolare. L’accettazione comporta l’estinzione del rapporto e la rinuncia all’impugnazione; l’importo non costituisce reddito imponibile né è assoggettato a contribuzione.',
  },
  {
    id: 'lav-l2-008',
    materia: 'Diritto del lavoro',
    difficolta: 2,
    domanda:
      'Il numero complessivo di contratti a termine stipulabili è limitato:',
    opzioni: [
      'Al trenta per cento dei lavoratori a tempo indeterminato in forza al 1° gennaio, senza possibilità di deroga da parte dei contratti collettivi',
      'Al venti per cento dei lavoratori a tempo indeterminato in forza al 1° gennaio dell’anno di assunzione, salvo diversa previsione collettiva',
      'Al dieci per cento dei dipendenti in forza alla data di ciascuna assunzione, compresi i lavoratori di età superiore a cinquant’anni',
      'A un numero fissato ogni anno dall’Ispettorato territoriale, in proporzione all’organico medio dell’anno precedente',
    ],
    rispostaCorretta: 1,
    spiegazione:
      'L’art. 23 del d.lgs. n. 81/2015 fissa il limite del venti per cento, arrotondato all’unità superiore, calcolato sui lavoratori a tempo indeterminato in forza al 1° gennaio, salva diversa disposizione dei contratti collettivi. Sono previste esenzioni, fra cui start-up innovative, sostituzione di lavoratori assenti, attività stagionali e lavoratori di età superiore a cinquant’anni.',
  },
  {
    id: 'lav-l2-009',
    materia: 'Diritto del lavoro',
    difficolta: 2,
    domanda:
      'La violazione del limite massimo di durata del contratto a termine comporta:',
    opzioni: [
      'La nullità dell’intero contratto, con diritto del lavoratore alle sole retribuzioni per il lavoro già prestato ai sensi dell’art. 2126 c.c.',
      'La trasformazione a tempo indeterminato con effetto retroattivo dalla data di stipulazione del primo contratto a termine',
      'La trasformazione del contratto a tempo indeterminato dalla data del superamento del termine',
      'Il diritto a un’indennità da 2,5 a 12 mensilità, senza trasformazione del rapporto, che cessa alla scadenza pattuita',
    ],
    rispostaCorretta: 2,
    spiegazione:
      'L’art. 19, comma 2, del d.lgs. n. 81/2015 prevede che, superata la durata massima complessiva di ventiquattro mesi per effetto di un unico contratto o di una successione di contratti, il rapporto si trasformi a tempo indeterminato dalla data del superamento. Analoga conseguenza deriva dalla prosecuzione di fatto oltre i termini di tolleranza di cui all’art. 22.',
  },
  {
    id: 'lav-l2-010',
    materia: 'Diritto del lavoro',
    difficolta: 2,
    domanda:
      'Quando il giudice converte il contratto a termine per illegittimità del termine, il lavoratore ha diritto anche:',
    opzioni: [
      'A un’indennità onnicomprensiva fra 2,5 e 12 mensilità, con limite massimo ridotto alla metà se il contratto collettivo prevede l’assunzione dei lavoratori già occupati a termine',
      'A nessuna somma per il periodo fra la scadenza del termine e la sentenza, perché la conversione assorbe ogni pregiudizio',
      'Al risarcimento integrale delle retribuzioni perdute dalla scadenza del termine fino all’effettiva riammissione in servizio',
      'A un’indennità onnicomprensiva fra 2,5 e 12 mensilità, che il giudice può liquidare in misura superiore se il lavoratore prova un maggior danno',
    ],
    rispostaCorretta: 3,
    spiegazione:
      'L’art. 28, comma 2, del d.lgs. n. 81/2015 prevede, oltre alla conversione, un’indennità onnicomprensiva compresa fra 2,5 e 12 mensilità dell’ultima retribuzione di riferimento per il TFR, per il periodo dalla scadenza del termine alla pronuncia. Il d.l. n. 131/2024 (in vigore dal 17 settembre 2024), convertito dalla l. n. 166/2024, ha aggiunto che il giudice può stabilire un’indennità superiore se il lavoratore dimostra di aver subito un maggior danno, e ha abrogato il comma 3, che riduceva alla metà il limite massimo in presenza di contratti collettivi con graduatorie per l’assunzione dei lavoratori a termine.',
  },
  {
    id: 'lav-l2-011',
    materia: 'Diritto del lavoro',
    difficolta: 2,
    domanda:
      'Fra due contratti a termine successivi deve intercorrere un intervallo di:',
    opzioni: [
      'Dieci giorni se il contratto precedente aveva durata fino a sei mesi, venti giorni se superiore',
      'Venti giorni se il contratto precedente aveva durata fino a sei mesi, trenta giorni se superiore',
      'Nessun intervallo nei primi dodici mesi, mentre dopo tale soglia occorre attendere sessanta giorni',
      'Novanta giorni in ogni caso, salvo che il secondo contratto sia stipulato per ragioni sostitutive',
    ],
    rispostaCorretta: 0,
    spiegazione:
      'L’art. 21, comma 2, del d.lgs. n. 81/2015 impone il rispetto dello «stop and go»: dieci giorni dalla scadenza di un contratto di durata fino a sei mesi, venti giorni se di durata superiore. In caso di mancato rispetto, il secondo contratto si trasforma a tempo indeterminato. Sono previste esclusioni per le attività stagionali e per le ipotesi individuate dai contratti collettivi.',
  },
  {
    id: 'lav-l2-012',
    materia: 'Diritto del lavoro',
    difficolta: 2,
    domanda:
      'La somministrazione irregolare consente al lavoratore:',
    opzioni: [
      'Di chiedere la costituzione di un rapporto alle dipendenze dell’utilizzatore con effetto dalla sentenza, previo tentativo obbligatorio di conciliazione in sede sindacale',
      'Di chiedere, con ricorso giudiziale, la costituzione di un rapporto di lavoro alle dipendenze dell’utilizzatore, con effetto dall’inizio della somministrazione',
      'Di ottenere la conversione a tempo indeterminato del rapporto con l’agenzia, che resta l’unico datore di lavoro anche dopo la sentenza',
      'Di ottenere dall’utilizzatore il solo risarcimento del danno, perché il rapporto con l’agenzia resta valido ed efficace',
    ],
    rispostaCorretta: 1,
    spiegazione:
      'L’art. 38 del d.lgs. n. 81/2015 consente al lavoratore, quando la somministrazione avvenga fuori dai limiti e dalle condizioni di legge, di chiedere la costituzione di un rapporto alle dipendenze dell’utilizzatore, con effetto dall’inizio della somministrazione. Tutti gli atti compiuti dal somministratore si intendono compiuti dall’utilizzatore, che è il datore sostanziale.',
  },
  {
    id: 'lav-l2-013',
    materia: 'Diritto del lavoro',
    difficolta: 2,
    domanda:
      'L’appalto si distingue dalla somministrazione illecita di manodopera per:',
    opzioni: [
      'La sola forma scritta del contratto e l’indicazione del corrispettivo, che fanno presumere la genuinità dell’appalto fino a prova contraria',
      'La proprietà dei macchinari e delle attrezzature in capo all’appaltatore, requisito indispensabile anche negli appalti ad alta intensità di manodopera',
      'L’organizzazione dei mezzi da parte dell’appaltatore, anche solo come potere direttivo sui lavoratori, e l’assunzione del rischio d’impresa',
      'La durata del contratto e il numero dei lavoratori impiegati, che non devono superare i limiti previsti per la somministrazione a termine',
    ],
    rispostaCorretta: 2,
    spiegazione:
      'L’art. 29 del d.lgs. n. 276/2003 individua i tratti distintivi: organizzazione dei mezzi necessari da parte dell’appaltatore, che può risultare anche dall’esercizio del potere organizzativo e direttivo nei confronti dei lavoratori, e assunzione del rischio d’impresa. In mancanza si ha interposizione illecita, con costituzione del rapporto in capo all’utilizzatore effettivo.',
  },
  {
    id: 'lav-l2-014',
    materia: 'Diritto del lavoro',
    difficolta: 2,
    domanda:
      'Il distacco è legittimo quando:',
    opzioni: [
      'Il lavoratore vi consente per iscritto, poiché il consenso sostituisce l’interesse del distaccante e rende lecito anche un distacco definitivo',
      'Il distaccatario assume il lavoratore per la durata del distacco, diventando responsabile del suo trattamento economico e normativo',
      'Il distaccante ne trae un corrispettivo economico, che costituisce l’interesse richiesto dalla legge per la sua liceità',
      'Risponde a un interesse del distaccante, è temporaneo e il distaccante resta responsabile del trattamento economico e normativo',
    ],
    rispostaCorretta: 3,
    spiegazione:
      'L’art. 30 del d.lgs. n. 276/2003 richiede l’interesse del distaccante, che deve essere specifico, rilevante e persistente e non può ridursi al mero corrispettivo, e la temporaneità, non necessariamente breve ma non definitiva. Il distacco che comporti mutamento di mansioni richiede il consenso del lavoratore; se avviene a più di cinquanta chilometri occorrono comprovate ragioni tecniche, organizzative, produttive o sostitutive. Fra imprese legate da un contratto di rete l’interesse del distaccante sorge automaticamente (comma 4-ter).',
  },
  {
    id: 'lav-l2-015',
    materia: 'Diritto del lavoro',
    difficolta: 2,
    domanda:
      'Il trasferimento di ramo d’azienda presuppone, ai sensi dell’art. 2112 c.c.:',
    opzioni: [
      'Un’articolazione funzionalmente autonoma di un’attività economica organizzata, identificata come tale da cedente e cessionario al trasferimento',
      'Un insieme di lavoratori individuato dal cedente, anche privo di un’autonoma organizzazione preesistente, purché vi sia il consenso del cessionario all’operazione',
      'Un’articolazione funzionalmente autonoma, identificata come tale dalla contrattazione collettiva e autorizzata dall’Ispettorato del lavoro',
      'La cessione di beni materiali di valore prevalente rispetto all’attività ceduta, senza la quale non si ha trasferimento di ramo',
    ],
    rispostaCorretta: 0,
    spiegazione:
      'Il comma 5 dell’art. 2112 c.c. richiede un’articolazione funzionalmente autonoma di un’attività economica organizzata, identificata come tale dalle parti al momento del trasferimento. La giurisprudenza esige che l’autonomia funzionale preesista e non sia creata ad hoc: altrimenti si tratta di cessione di un gruppo di lavoratori, che richiede il loro consenso ai sensi dell’art. 1406 c.c.',
  },
  {
    id: 'lav-l2-016',
    materia: 'Diritto del lavoro',
    difficolta: 2,
    domanda:
      'Nel trasferimento d’azienda con più di quindici dipendenti, cedente e cessionario devono:',
    opzioni: [
      'Ottenere il consenso scritto di ciascun lavoratore coinvolto, in mancanza del quale il rapporto prosegue con il cedente',
      'Dare comunicazione scritta ai sindacati almeno venticinque giorni prima dell’atto e, su loro richiesta, avviare un esame congiunto',
      'Comunicare l’operazione alle rappresentanze sindacali entro dieci giorni dal perfezionamento, senza obbligo di esame congiunto',
      'Dare comunicazione scritta ai sindacati almeno quarantacinque giorni prima e ottenerne l’assenso, a pena di nullità del trasferimento',
    ],
    rispostaCorretta: 1,
    spiegazione:
      'L’art. 47 della l. n. 428/1990 impone la comunicazione preventiva, almeno venticinque giorni prima del perfezionamento dell’atto o del raggiungimento di un’intesa vincolante, con indicazione di data, motivi, conseguenze e misure previste. Su richiesta sindacale si apre l’esame congiunto; il mancato rispetto della procedura costituisce condotta antisindacale ai sensi dell’art. 28 dello Statuto.',
  },
  {
    id: 'lav-l2-017',
    materia: 'Diritto del lavoro',
    difficolta: 2,
    domanda:
      'Il lavoratore può liberare il cedente dalle obbligazioni derivanti dal rapporto:',
    opzioni: [
      'Con una dichiarazione unilaterale scritta, purché comunicata al cedente entro sei mesi dal trasferimento',
      'Con il silenzio protratto per tre mesi dal trasferimento, che vale come consenso tacito alla liberazione',
      'Solo attraverso le procedure conciliative in sede protetta previste dagli artt. 410 e 411 c.p.c.',
      'Mai, perché la solidarietà fra cedente e cessionario è inderogabile e non può essere oggetto di rinuncia',
    ],
    rispostaCorretta: 2,
    spiegazione:
      'L’art. 2112, comma 2, c.c. mantiene la solidarietà fra cedente e cessionario per i crediti esistenti al momento del trasferimento, e consente la liberazione del cedente solo mediante le procedure conciliative degli artt. 410 e 411 c.p.c. La regola impedisce che il lavoratore rinunci alla garanzia patrimoniale con atti unilaterali non assistiti.',
  },
  {
    id: 'lav-l2-018',
    materia: 'Diritto del lavoro',
    difficolta: 2,
    domanda:
      'Il lavoratore le cui condizioni di lavoro subiscano una sostanziale modifica nei tre mesi successivi al trasferimento:',
    opzioni: [
      'Può chiedere al giudice di essere reintegrato alle dipendenze del cedente, con il quale il rapporto si considera mai cessato',
      'Può dimettersi con un preavviso ridotto alla metà, ma perde l’indennità sostitutiva e l’accesso alla NASpI',
      'Può impugnare il trasferimento d’azienda entro sessanta giorni, chiedendone la dichiarazione di nullità per frode alla legge',
      'Può rassegnare le dimissioni con gli effetti dell’art. 2119 c.c., conservando il diritto all’indennità sostitutiva del preavviso',
    ],
    rispostaCorretta: 3,
    spiegazione:
      'L’art. 2112, comma 4, c.c. equipara la sostanziale modifica delle condizioni di lavoro nei tre mesi successivi al trasferimento a una giusta causa di dimissioni: il lavoratore conserva quindi il diritto all’indennità sostitutiva del preavviso e, sul piano previdenziale, l’accesso alla NASpI, poiché la cessazione non è considerata volontaria.',
  },
  {
    id: 'lav-l2-019',
    materia: 'Diritto del lavoro',
    difficolta: 2,
    domanda:
      'Il diritto di precedenza del lavoratore a termine:',
    opzioni: [
      'Spetta a chi ha lavorato per oltre sei mesi, per le assunzioni a tempo indeterminato nei dodici mesi successivi e per le stesse mansioni, se manifestato per iscritto',
      'Spetta a chi ha lavorato per oltre tre mesi, per tutte le assunzioni a tempo indeterminato nei ventiquattro mesi successivi, e opera automaticamente senza bisogno di richiesta',
      'Spetta solo ai lavoratori stagionali, per le nuove assunzioni a termine nella stessa stagione, e va esercitato entro un mese dalla cessazione',
      'Spetta a chi ha lavorato per oltre sei mesi, per le assunzioni a tempo indeterminato in qualsiasi mansione, e si esercita entro tre anni',
    ],
    rispostaCorretta: 0,
    spiegazione:
      'L’art. 24 del d.lgs. n. 81/2015 riconosce il diritto di precedenza al lavoratore che abbia prestato attività per più di sei mesi, rispetto alle assunzioni a tempo indeterminato per le medesime mansioni effettuate nei dodici mesi successivi. Il diritto va espressamente manifestato entro sei mesi dalla cessazione e si estingue decorso un anno; il periodo di maternità concorre a determinare l’anzianità utile.',
  },
  {
    id: 'lav-l2-020',
    materia: 'Diritto del lavoro',
    difficolta: 2,
    domanda:
      'Il lavoro intermittente (a chiamata) può essere concluso:',
    opzioni: [
      'Con qualunque lavoratore e per qualunque attività, purché il contratto sia stipulato per iscritto e preveda sempre l’indennità di disponibilità mensile',
      'Per prestazioni discontinue individuate dai CCNL o dal decreto ministeriale, o con persone sotto i ventiquattro o sopra i cinquantacinque anni, entro un limite di giornate',
      'Solo nei settori del turismo e dei pubblici esercizi, con lavoratori di età inferiore a trent’anni, senza limiti di giornate',
      'Per prestazioni discontinue individuate dai CCNL, o con persone sotto i trenta o sopra i sessant’anni, entro il limite di centottanta giornate per anno solare',
    ],
    rispostaCorretta: 1,
    spiegazione:
      'Gli artt. 13 ss. del d.lgs. n. 81/2015 ammettono il contratto per lo svolgimento di prestazioni di carattere discontinuo o intermittente secondo le esigenze individuate dai contratti collettivi o, in mancanza, dal decreto ministeriale, ovvero con soggetti di età inferiore a ventiquattro anni o superiore a cinquantacinque. Il limite è di quattrocento giornate di effettivo lavoro nell’arco di tre anni solari, con eccezioni settoriali.',
  },
  {
    id: 'lav-l2-021',
    materia: 'Diritto del lavoro',
    difficolta: 2,
    domanda:
      'L’indennità di disponibilità nel lavoro intermittente:',
    opzioni: [
      'Spetta a ogni lavoratore intermittente, anche se non obbligato a rispondere alla chiamata, ed è computata ai fini del TFR e delle mensilità aggiuntive',
      'Spetta solo dopo un anno di rapporto, nella misura dell’intera retribuzione prevista per le giornate di effettivo lavoro',
      'Spetta solo se il lavoratore si è obbligato a rispondere alla chiamata, nella misura fissata dai CCNL e non inferiore a quella del decreto ministeriale',
      'Spetta al lavoratore obbligato a rispondere, ma non è soggetta a contribuzione e il rifiuto della chiamata non ha alcuna conseguenza',
    ],
    rispostaCorretta: 2,
    spiegazione:
      'L’indennità presuppone l’assunzione dell’obbligo di rispondere alla chiamata: solo in questo caso il lavoratore subisce una compressione della propria libertà. È divisibile in quote orarie, non è computata ai fini di alcun istituto legale o contrattuale ed è assoggettata a contribuzione per il suo effettivo ammontare. Il rifiuto ingiustificato della chiamata può giustificare la risoluzione.',
  },
  {
    id: 'lav-l2-022',
    materia: 'Diritto del lavoro',
    difficolta: 2,
    domanda:
      'Il contratto di somministrazione a tempo indeterminato (staff leasing):',
    opzioni: [
      'È ammesso solo per le attività individuate tassativamente dalla legge, senza limiti quantitativi e anche in forma orale',
      'È vietato dal d.lgs. n. 81/2015, che ammette la somministrazione soltanto a tempo determinato e per ragioni temporanee',
      'È ammesso entro il trenta per cento dei lavoratori a tempo indeterminato dell’utilizzatore, limite che i contratti collettivi non possono modificare',
      'È ammesso entro il venti per cento dei lavoratori a tempo indeterminato dell’utilizzatore al 1° gennaio, salvo diversa previsione collettiva',
    ],
    rispostaCorretta: 3,
    spiegazione:
      'L’art. 31 del d.lgs. n. 81/2015 ammette lo staff leasing nel limite del venti per cento del numero dei lavoratori a tempo indeterminato in forza presso l’utilizzatore al 1° gennaio dell’anno di stipula, salvo diversa previsione dei contratti collettivi. Il contratto richiede la forma scritta con l’indicazione degli elementi essenziali, a pena delle conseguenze previste dall’art. 38.',
  },
  {
    id: 'lav-l2-023',
    materia: 'Diritto del lavoro',
    difficolta: 2,
    domanda:
      'Il divieto di ricorso alla somministrazione opera, fra l’altro:',
    opzioni: [
      'Per sostituire lavoratori che esercitano il diritto di sciopero',
      'Presso unità produttive che abbiano effettuato licenziamenti collettivi nei due anni precedenti, per qualsiasi mansione',
      'Per le mansioni operaie nelle imprese industriali con più di cento dipendenti',
      'Per assumere lavoratori a tempo pieno, essendo ammessa solo la somministrazione a tempo parziale',
    ],
    rispostaCorretta: 0,
    spiegazione:
      'L’art. 32 del d.lgs. n. 81/2015 vieta la somministrazione per sostituire lavoratori in sciopero, presso unità produttive che nei sei mesi precedenti abbiano proceduto a licenziamenti collettivi o abbiano in corso sospensioni con ammortizzatori per lavoratori adibiti alle stesse mansioni, e presso datori che non abbiano effettuato la valutazione dei rischi.',
  },
  {
    id: 'lav-l2-024',
    materia: 'Diritto del lavoro',
    difficolta: 2,
    domanda:
      'Il contratto collettivo aziendale, rispetto a quello nazionale:',
    opzioni: [
      'Non può mai derogarvi in senso peggiorativo, perché fra contratti collettivi opera il criterio gerarchico a favore di quello nazionale',
      'Può derogarvi anche in peggio, secondo la giurisprudenza, salvi i diritti già acquisiti dal lavoratore e i limiti inderogabili di legge',
      'Prevale sempre su quello nazionale, anche sui diritti già maturati dal lavoratore, in virtù del principio di specialità',
      'Vincola solo il datore e i lavoratori iscritti alla r.s.u. firmataria, senza possibilità di estensione agli altri dipendenti',
    ],
    rispostaCorretta: 1,
    spiegazione:
      'Fra contratti collettivi non opera il criterio gerarchico ma quello della successione nel tempo fra fonti di pari natura, temperato dalla verifica dell’effettiva volontà derogatoria e dal rispetto dei diritti quesiti, cioè già definitivamente acquisiti al patrimonio del singolo. L’art. 8 del d.l. n. 138/2011 consente inoltre, a determinate condizioni, intese aziendali derogatorie anche di norme di legge.',
  },
  {
    id: 'lav-l2-025',
    materia: 'Diritto del lavoro',
    difficolta: 2,
    domanda:
      'Il lavoratore che non sia iscritto ad alcun sindacato:',
    opzioni: [
      'È soggetto al contratto collettivo per legge, perché l’art. 39 Cost. ne prevede l’efficacia generale per tutti gli appartenenti alla categoria',
      'Non può in alcun modo vedersi applicato il contratto collettivo, che non vale per lui neppure come parametro della retribuzione sufficiente dell’art. 36 Cost.',
      'Può vedersi applicato il contratto collettivo per rinvio del contratto individuale o per adesione implicita desumibile dal comportamento delle parti',
      'Può vedersi applicato il contratto collettivo solo se aderisce per iscritto all’associazione stipulante entro trenta giorni dall’assunzione',
    ],
    rispostaCorretta: 2,
    spiegazione:
      'In assenza di attuazione dell’art. 39 Cost., l’applicazione al non iscritto passa per l’autonomia individuale: il rinvio espresso nel contratto di assunzione, l’adesione implicita ricavabile dalla costante applicazione delle condizioni collettive, o la richiesta del lavoratore di applicazione integrale del contratto. Resta ferma la rilevanza dei minimi collettivi come parametro dell’art. 36 Cost.',
  },
  {
    id: 'lav-l2-026',
    materia: 'Diritto del lavoro',
    difficolta: 2,
    domanda:
      'L’assemblea dei lavoratori in azienda (art. 20 dello Statuto):',
    opzioni: [
      'Si tiene solo fuori dall’orario di lavoro e non è mai retribuita, salvo diversa previsione del contratto aziendale',
      'Si tiene durante l’orario di lavoro nel limite di dodici ore annue retribuite, previa autorizzazione dell’Ispettorato territoriale del lavoro',
      'È convocata dal datore di lavoro, che ne fissa l’ordine del giorno, nel limite di dieci ore annue retribuite',
      'Si tiene fuori dall’orario di lavoro, ovvero durante l’orario nel limite di dieci ore annue retribuite, salvo migliori condizioni collettive',
    ],
    rispostaCorretta: 3,
    spiegazione:
      'L’art. 20 dello Statuto riconosce ai lavoratori il diritto di riunirsi in assemblea nell’unità produttiva, su convocazione singola o congiunta delle rappresentanze sindacali aziendali, fuori orario di lavoro ovvero durante l’orario nei limiti di dieci ore annue retribuite, salvo condizioni migliori previste dai contratti collettivi.',
  },
  {
    id: 'lav-l2-027',
    materia: 'Diritto del lavoro',
    difficolta: 2,
    domanda:
      'Il licenziamento del dirigente:',
    opzioni: [
      'È libero, salva l’indennità supplementare del contratto collettivo se il recesso è ingiustificato e salve le ipotesi di nullità',
      'Richiede la giusta causa o il giustificato motivo della l. n. 604/1966, con la tutela obbligatoria in caso di recesso illegittimo',
      'È libero e non richiede forma scritta, perché ai dirigenti non si applica alcuna disposizione della l. n. 604/1966',
      'Comporta la reintegrazione se ingiustificato, perché il d.lgs. n. 23/2015 estende ai dirigenti la tutela delle tutele crescenti',
    ],
    rispostaCorretta: 0,
    spiegazione:
      'Il dirigente è escluso dal campo di applicazione della l. n. 604/1966 quanto alla necessità di giusta causa o giustificato motivo, ma i contratti collettivi di categoria prevedono la nozione di «giustificatezza» e l’indennità supplementare in caso di recesso ingiustificato. Restano applicabili le regole sulla forma scritta, sul procedimento disciplinare se il recesso ha natura disciplinare, e sulle nullità.',
  },
  {
    id: 'lav-l2-028',
    materia: 'Diritto del lavoro',
    difficolta: 2,
    domanda:
      'Nel pubblico impiego privatizzato, l’annullamento del licenziamento illegittimo comporta:',
    opzioni: [
      'La sola tutela indennitaria del d.lgs. n. 23/2015, che si applica anche ai dipendenti pubblici assunti dopo il 7 marzo 2015',
      'La reintegrazione nel posto di lavoro, secondo l’art. 63 del d.lgs. n. 165/2001, non trovando applicazione il contratto a tutele crescenti',
      'La riassunzione entro tre giorni o, a scelta dell’amministrazione, un’indennità fra 2,5 e 6 mensilità, come nella tutela obbligatoria',
      'La reintegrazione solo se il licenziamento è discriminatorio; negli altri casi un’indennità fra dodici e ventiquattro mensilità',
    ],
    rispostaCorretta: 1,
    spiegazione:
      'L’art. 63, comma 2, del d.lgs. n. 165/2001, come modificato dal d.lgs. n. 75/2017, impone al giudice che annulla o dichiara nullo il licenziamento di condannare l’amministrazione alla reintegrazione e al pagamento di un’indennità commisurata all’ultima retribuzione di riferimento per il TFR, dal licenziamento alla reintegrazione e comunque non superiore a ventiquattro mensilità. La giurisprudenza ha escluso l’applicabilità del d.lgs. n. 23/2015 al pubblico impiego, valorizzando la specialità del regime e il vincolo del concorso pubblico.',
  },
  {
    id: 'lav-l2-029',
    materia: 'Diritto del lavoro',
    difficolta: 2,
    domanda:
      'Nel pubblico impiego, la violazione delle norme sul contratto a termine:',
    opzioni: [
      'Comporta la conversione a tempo indeterminato dalla data del superamento dei limiti, come accade nel lavoro privato ex art. 19',
      'Comporta un’indennità fra 2,5 e 12 mensilità, senza conversione e senza possibilità di provare un maggior danno',
      'Non comporta la conversione a tempo indeterminato, ma un’indennità da quattro a ventiquattro mensilità, salvo prova del maggior danno',
      'Comporta soltanto la responsabilità erariale e disciplinare del dirigente, senza alcun diritto del lavoratore al risarcimento del danno',
    ],
    rispostaCorretta: 2,
    spiegazione:
      'L’art. 36, comma 5, del d.lgs. n. 165/2001 esclude la conversione, in ragione del vincolo costituzionale del concorso (art. 97 Cost.). Le Sezioni Unite (n. 5072/2016) avevano individuato il risarcimento nell’indennità dell’art. 32, comma 5, della l. n. 183/2010 (da 2,5 a 12 mensilità), con esonero dalla prova del danno. L’art. 12 del d.l. n. 131/2024, conv. dalla l. n. 166/2024, ha fissato direttamente nell’art. 36, comma 5, un’indennità da quattro a ventiquattro mensilità dell’ultima retribuzione di riferimento per il TFR, graduata secondo la gravità della violazione, il numero dei contratti in successione e la durata del rapporto, salva la prova del maggior danno.',
  },
  {
    id: 'lav-l2-030',
    materia: 'Diritto del lavoro',
    difficolta: 2,
    domanda:
      'La cassa integrazione guadagni straordinaria può essere richiesta per:',
    opzioni: [
      'Situazioni temporanee di mercato ed eventi meteorologici transitori non imputabili all’impresa',
      'Qualunque riduzione del fatturato superiore al venti per cento rispetto all’anno precedente',
      'Cessazione definitiva dell’attività, in via ordinaria e senza limiti di durata',
      'Riorganizzazione aziendale, crisi aziendale e contratto di solidarietà',
    ],
    rispostaCorretta: 3,
    spiegazione:
      'L’art. 21 del d.lgs. n. 148/2015 individua tre causali: riorganizzazione aziendale, crisi aziendale con esclusione dei casi di cessazione dell’attività salvo le ipotesi transitorie previste dalla legge, e contratto di solidarietà. Ciascuna causale ha durata massima propria, entro il limite complessivo di ventiquattro mesi in un quinquennio mobile.',
  },
  {
    id: 'lav-l2-031',
    materia: 'Diritto del lavoro',
    difficolta: 2,
    domanda:
      'Il contratto di solidarietà difensivo:',
    opzioni: [
      'Prevede una riduzione dell’orario di lavoro per evitare, in tutto o in parte, la riduzione o la dichiarazione di esubero del personale',
      'Prevede una riduzione dell’orario di lavoro per consentire nuove assunzioni, con integrazione salariale a carico del datore',
      'Prevede la sospensione a zero ore di tutti i lavoratori in esubero, con successiva risoluzione consensuale dei rapporti',
      'Prevede una riduzione dell’orario decisa unilateralmente dal datore, senza accordo sindacale, entro il limite del sessanta per cento',
    ],
    rispostaCorretta: 0,
    spiegazione:
      'Il contratto di solidarietà difensivo è un accordo con le organizzazioni sindacali che riduce l’orario per evitare esuberi, con integrazione salariale a carico della CIGS (art. 21, comma 5, d.lgs. n. 148/2015). Dal 1° gennaio 2022 (l. n. 234/2021) la riduzione media oraria non può superare l’ottanta per cento dell’orario giornaliero, settimanale o mensile, e per ciascun lavoratore la riduzione complessiva non può eccedere il novanta per cento nell’arco dell’intero periodo (in precedenza i limiti erano del sessanta e del settanta per cento). Il contratto di solidarietà espansivo (art. 41) riduce invece l’orario per favorire nuove assunzioni.',
  },
  {
    id: 'lav-l2-032',
    materia: 'Diritto del lavoro',
    difficolta: 2,
    domanda:
      'L’infortunio in itinere è indennizzabile dall’INAIL:',
    opzioni: [
      'In ogni caso, anche durante deviazioni per ragioni personali, perché la tutela copre l’intero tempo che precede e segue il lavoro',
      'Quando si verifica nel normale percorso di andata e ritorno fra abitazione e luogo di lavoro, salvo interruzioni o deviazioni non necessitate',
      'Solo se il lavoratore utilizza un mezzo messo a disposizione dal datore, con esclusione di ogni infortunio occorso con mezzo privato o in bicicletta',
      'Solo se il datore ha previamente autorizzato per iscritto il percorso seguito dal lavoratore e il mezzo di trasporto utilizzato',
    ],
    rispostaCorretta: 1,
    spiegazione:
      'L’art. 12 del d.lgs. n. 38/2000 ha codificato la tutela dell’infortunio in itinere, riferendola al normale percorso di andata e ritorno dal luogo di abitazione a quello di lavoro, a quello di consumazione abituale dei pasti e fra due luoghi di lavoro. L’indennizzabilità è esclusa in caso di interruzione o deviazione non necessitate o estranee al lavoro, e di uso non necessitato del mezzo privato.',
  },
  {
    id: 'lav-l2-033',
    materia: 'Diritto del lavoro',
    difficolta: 2,
    domanda:
      'Il danno differenziale nella responsabilità del datore per infortunio:',
    opzioni: [
      'È risarcibile solo in caso di dolo del datore, essendo esclusa la responsabilità per colpa',
      'Coincide con l’intero danno biologico, che il datore deve risarcire senza detrarre quanto già indennizzato dall’INAIL',
      'È la parte di danno che eccede l’indennizzo INAIL, risarcibile dal datore quando ricorra la sua responsabilità',
      'È la parte di danno che eccede l’indennizzo INAIL, ma è a carico dell’INAIL stesso, che la liquida con le tabelle di legge',
    ],
    rispostaCorretta: 2,
    spiegazione:
      'L’indennizzo dell’INAIL copre il danno biologico secondo tabelle e le conseguenze patrimoniali, ma non integralmente il pregiudizio subito. Il lavoratore può agire verso il datore per il danno differenziale — la parte eccedente — e per il danno complementare, cioè le voci non coperte dall’assicurazione, quale il danno morale, quando ricorra la responsabilità civile del datore ai sensi degli artt. 2087 c.c. e 10 del d.P.R. n. 1124/1965.',
  },
  {
    id: 'lav-l2-034',
    materia: 'Diritto del lavoro',
    difficolta: 2,
    domanda:
      'Il licenziamento per giustificato motivo oggettivo, nelle imprese soggette all’art. 18 dello Statuto:',
    opzioni: [
      'Richiede il previo esame congiunto con le rappresentanze sindacali, come nel licenziamento collettivo, per ogni rapporto',
      'È preceduto dalla procedura di conciliazione presso l’Ispettorato anche per i rapporti soggetti al d.lgs. n. 23/2015 sul contratto a tutele crescenti',
      'Non richiede procedure preventive, ma la lettera deve indicare le posizioni alternative verificate ai fini del repêchage',
      'È preceduto da comunicazione all’Ispettorato e al lavoratore e da un tentativo di conciliazione, per i rapporti anteriori al 7 marzo 2015',
    ],
    rispostaCorretta: 3,
    spiegazione:
      'L’art. 7 della l. n. 604/1966, come riformato dalla l. n. 92/2012, impone al datore che possiede i requisiti dimensionali dell’art. 18, comma 8, dello Statuto una comunicazione preventiva all’Ispettorato territoriale del lavoro e al lavoratore, seguita da un tentativo di conciliazione. La procedura non si applica ai rapporti soggetti al d.lgs. n. 23/2015 (art. 3, comma 3), né, per espressa previsione del comma 6, al licenziamento per superamento del comporto e alle cessazioni nei cambi di appalto e in edilizia indicate dall’art. 2, comma 34, della l. n. 92/2012.',
  },
  {
    id: 'lav-l2-035',
    materia: 'Diritto del lavoro',
    difficolta: 2,
    domanda:
      'La sopravvenuta inidoneità fisica del lavoratore:',
    opzioni: [
      'Impone di verificare mansioni compatibili, anche inferiori, e, in caso di disabilità, di adottare accomodamenti ragionevoli prima del recesso',
      'Comporta la risoluzione automatica del rapporto per impossibilità sopravvenuta, senza necessità di licenziamento',
      'Giustifica il licenziamento solo se l’inidoneità è permanente e totale, mentre quella parziale impone la sospensione del rapporto senza retribuzione',
      'Giustifica sempre il licenziamento per giustificato motivo oggettivo, senza obbligo di ricercare mansioni diverse o inferiori',
    ],
    rispostaCorretta: 0,
    spiegazione:
      'La giurisprudenza impone la verifica di soluzioni alternative prima del recesso. In caso di disabilità opera inoltre l’art. 3, comma 3-bis, del d.lgs. n. 216/2003, che recepisce l’obbligo europeo di accomodamenti ragionevoli: il datore deve adottare le misure organizzative appropriate, salvo che comportino un onere finanziario sproporzionato, e ne deve dare prova.',
  },
  {
    id: 'lav-l2-036',
    materia: 'Diritto del lavoro',
    difficolta: 2,
    domanda:
      'Le quote di riserva per i lavoratori disabili (l. n. 68/1999) impongono ai datori con più di cinquanta dipendenti:',
    opzioni: [
      'L’assunzione di due lavoratori disabili, a prescindere dall’organico',
      'L’assunzione di lavoratori disabili nella misura del sette per cento dei lavoratori occupati',
      'L’assunzione di lavoratori disabili nella misura del quindici per cento dei lavoratori occupati',
      'Il solo versamento di un contributo esonerativo al Fondo regionale, in alternativa libera all’assunzione',
    ],
    rispostaCorretta: 1,
    spiegazione:
      'L’art. 3 della l. n. 68/1999 gradua l’obbligo: sette per cento dei lavoratori occupati per i datori con più di cinquanta dipendenti, due lavoratori per quelli da trentasei a cinquanta, un lavoratore per quelli da quindici a trentacinque. Sono previsti esoneri parziali, con versamento di un contributo, solo nei casi e alle condizioni di legge, e la possibilità di convenzioni con i servizi per l’impiego.',
  },
  {
    id: 'lav-l2-037',
    materia: 'Diritto del lavoro',
    difficolta: 2,
    domanda:
      'Le molestie, ai sensi del codice delle pari opportunità:',
    opzioni: [
      'Rilevano solo se integrano un reato e sono accertate con sentenza penale, che costituisce presupposto dell’azione civile antidiscriminatoria',
      'Sono comportamenti indesiderati del solo datore di lavoro, rilevanti soltanto se il lavoratore prova di averne riportato un danno biologico permanente',
      'Sono discriminazioni: comportamenti indesiderati per ragioni connesse al sesso, con lo scopo o l’effetto di violare la dignità e creare un clima ostile',
      'Sono illeciti disciplinari del solo molestatore, che non costituiscono discriminazioni e non consentono l’azione prevista dal codice delle pari opportunità',
    ],
    rispostaCorretta: 2,
    spiegazione:
      'L’art. 26 del d.lgs. n. 198/2006 qualifica come discriminazioni le molestie e le molestie sessuali, definite come comportamenti indesiderati aventi lo scopo o l’effetto di violare la dignità della lavoratrice o del lavoratore e di creare un clima intimidatorio, ostile, degradante, umiliante o offensivo. Sono nulli gli atti ritorsivi adottati in conseguenza del rifiuto o della sottomissione.',
  },
  {
    id: 'lav-l2-038',
    materia: 'Diritto del lavoro',
    difficolta: 2,
    domanda:
      'Il mobbing, nella ricostruzione giurisprudenziale, richiede:',
    opzioni: [
      'Un singolo atto vessatorio di particolare gravità, purché ne derivi una malattia professionale riconosciuta dall’INAIL',
      'La sola percezione soggettiva di ostilità da parte del lavoratore, senza necessità di provare condotte specifiche o un intento',
      'Una pluralità di condotte vessatorie, anche lecite singolarmente, purché poste in essere da colleghi di pari livello e non dal datore',
      'Più condotte protratte nel tempo, unificate da un intento persecutorio, che ledano la salute o la personalità del lavoratore',
    ],
    rispostaCorretta: 3,
    spiegazione:
      'Manca una definizione legislativa: la figura è ricondotta all’art. 2087 c.c. La Cassazione richiede la molteplicità e la sistematicità dei comportamenti, la loro durata, l’evento lesivo della salute o della personalità, il nesso causale e l’intento persecutorio unificante. In mancanza dell’intento, resta configurabile lo straining o comunque la responsabilità per violazione dell’obbligo di sicurezza.',
  },
  {
    id: 'lav-l2-039',
    materia: 'Diritto del lavoro',
    difficolta: 2,
    domanda:
      'Il demansionamento illegittimo può fondare il risarcimento:',
    opzioni: [
      'Dei danni patrimoniali e non patrimoniali, che però non sono in re ipsa e vanno allegati e provati, anche per presunzioni',
      'Automaticamente, in misura pari a una percentuale della retribuzione per ogni mese di demansionamento, senza necessità di prova',
      'Del solo danno patrimoniale documentato, essendo escluso il danno non patrimoniale nella responsabilità contrattuale del datore',
      'Solo se il demansionamento è stato seguito dal licenziamento o dalle dimissioni del lavoratore per giusta causa',
    ],
    rispostaCorretta: 0,
    spiegazione:
      'Le Sezioni Unite (n. 6572/2006) hanno escluso l’automatismo risarcitorio: il danno professionale, biologico o esistenziale non è conseguenza automatica del demansionamento, ma va allegato e provato dal lavoratore, potendo la prova essere raggiunta anche per presunzioni sulla base di qualità e quantità dell’attività, durata del demansionamento e frustrazione delle aspettative professionali.',
  },
  {
    id: 'lav-l2-040',
    materia: 'Diritto del lavoro',
    difficolta: 2,
    domanda:
      'L’accordo individuale di modifica delle mansioni in pejus (art. 2103, comma 6, c.c.):',
    opzioni: [
      'È consentito in qualsiasi forma, anche orale, purché il lavoratore riceva un’indennità pari alla differenza retributiva di un anno e mantenga la categoria legale',
      'È consentito nelle sedi protette, nell’interesse del lavoratore a conservare l’occupazione, acquisire una diversa professionalità o migliorare le condizioni di vita',
      'È consentito solo con l’autorizzazione dell’Ispettorato del lavoro e mai con riduzione della retribuzione o del livello',
      'È nullo ai sensi dell’ultimo comma dell’art. 2103 c.c., che vieta ogni patto contrario alla disciplina delle mansioni',
    ],
    rispostaCorretta: 1,
    spiegazione:
      'Il comma 6 dell’art. 2103 c.c. ammette accordi individuali di modifica delle mansioni, della categoria legale, del livello e della relativa retribuzione, purché stipulati nelle sedi protette dell’art. 2113, ultimo comma, o davanti alle commissioni di certificazione, e nell’interesse del lavoratore alla conservazione dell’occupazione, all’acquisizione di una diversa professionalità o al miglioramento delle condizioni di vita. Il lavoratore può farsi assistere da un rappresentante sindacale, da un avvocato o da un consulente del lavoro. Il divieto di patti contrari dell’ultimo comma fa salvi proprio questi accordi.',
  },
  {
    id: 'lav-l2-041',
    materia: 'Diritto del lavoro',
    difficolta: 2,
    domanda:
      'Il patto di prova apposto a un contratto a termine:',
    opzioni: [
      'Dura al massimo sei mesi, come nel rapporto a tempo indeterminato, salva la durata inferiore prevista dal contratto collettivo',
      'È proporzionato alla durata: un giorno di effettiva prestazione ogni trenta di calendario, con un minimo di cinque giorni e un massimo di sessanta',
      'È proporzionato alla durata: un giorno di effettiva prestazione ogni quindici di calendario, con un minimo di due giorni e massimi di quindici o trenta',
      'È vietato nei contratti di durata non superiore a sei mesi e può essere ripetuto in caso di rinnovo per le stesse mansioni',
    ],
    rispostaCorretta: 2,
    spiegazione:
      'L’art. 7, comma 2, del d.lgs. n. 104/2022 stabilisce che nel rapporto a termine la prova sia proporzionata alla durata del contratto e alle mansioni. Il collegato lavoro (l. n. 203/2024), in vigore dal 12 gennaio 2025, ne ha fissato la misura: salve le disposizioni più favorevoli dei contratti collettivi, un giorno di effettiva prestazione ogni quindici giorni di calendario dall’inizio del rapporto, non meno di due giorni e non più di quindici per i contratti fino a sei mesi e di trenta per quelli da sei a dodici mesi. In caso di rinnovo per le stesse mansioni non può essere previsto un nuovo periodo di prova.',
  },
  {
    id: 'lav-l2-042',
    materia: 'Diritto del lavoro',
    difficolta: 2,
    domanda:
      'Gli obblighi informativi verso il lavoratore, dopo il d.lgs. n. 104/2022:',
    opzioni: [
      'Si esauriscono nella consegna della busta paga e di copia del contratto collettivo applicato, da effettuare entro sei mesi dall’inizio del rapporto di lavoro',
      'Sono facoltativi e possono essere adempiuti oralmente, salvo richiesta scritta del lavoratore entro il primo mese di lavoro',
      'Riguardano solo retribuzione e orario, mentre i sistemi automatizzati sono oggetto della sola informativa sulla privacy',
      'Riguardano molti aspetti del rapporto, da comunicare per iscritto entro termini precisi, compreso l’uso di sistemi decisionali o di monitoraggio automatizzati',
    ],
    rispostaCorretta: 3,
    spiegazione:
      'Il decreto ha ampliato il contenuto dell’informativa dovuta al lavoratore (art. 1 del d.lgs. n. 152/1997), imponendo l’indicazione di elementi quali durata della prova, formazione, ferie, procedure di licenziamento, orario e sua prevedibilità. L’art. 1-bis del d.lgs. n. 152/1997 impone inoltre un’informativa specifica sull’uso di sistemi decisionali o di monitoraggio integralmente automatizzati (così dopo il d.l. n. 48/2023), da fornire anche alle rappresentanze sindacali.',
  },
  {
    id: 'lav-l2-043',
    materia: 'Diritto del lavoro',
    difficolta: 2,
    domanda:
      'La retribuzione del lavoratore va corrisposta:',
    opzioni: [
      'Con strumenti di pagamento tracciabili, essendo vietato il pagamento in contanti della retribuzione',
      'Anche in contanti, purché il lavoratore sottoscriva la busta paga, che vale come quietanza dell’avvenuto pagamento',
      'Solo mediante bonifico sul conto corrente del lavoratore, essendo vietati anche l’assegno e le carte prepagate',
      'In contanti fino alla soglia antiriciclaggio e con strumenti tracciabili oltre tale soglia',
    ],
    rispostaCorretta: 0,
    spiegazione:
      'La l. n. 205/2017 (art. 1, commi 910 ss.) ha vietato dal 1° luglio 2018 il pagamento della retribuzione in contanti, imponendo l’uso di strumenti tracciabili quali bonifico, strumenti di pagamento elettronico o assegno, con sanzione amministrativa a carico del datore. La firma della busta paga non costituisce prova dell’avvenuto pagamento. Il divieto non riguarda i rapporti con le pubbliche amministrazioni e il lavoro domestico.',
  },
  {
    id: 'lav-l2-044',
    materia: 'Diritto del lavoro',
    difficolta: 2,
    domanda:
      'Il principio di onnicomprensività della retribuzione:',
    opzioni: [
      'È un principio generale inderogabile, per cui ogni emolumento corrisposto con continuità entra nella base di calcolo di tutti gli istituti',
      'Non è una regola generale: la base di calcolo di ciascun istituto indiretto o differito è fissata dalla legge o dal contratto collettivo',
      'Vale soltanto per il TFR, per il quale la legge esclude dalla base di calcolo ogni emolumento diverso dalla paga base',
      'È stato introdotto dal d.lgs. n. 66/2003 per il calcolo della retribuzione delle ferie, che deve comprendere ogni elemento',
    ],
    rispostaCorretta: 1,
    spiegazione:
      'La giurisprudenza ha escluso che esista un principio generale di onnicomprensività: la determinazione della base di calcolo di ciascun istituto è rimessa alla disciplina legale o collettiva specifica. Fa eccezione l’art. 2120 c.c., che per il TFR adotta una nozione ampia comprensiva di tutte le somme corrisposte in dipendenza del rapporto, salvo diversa previsione collettiva.',
  },
  {
    id: 'lav-l2-045',
    materia: 'Diritto del lavoro',
    difficolta: 2,
    domanda:
      'Dopo le riforme del 2026, i rider e gli altri lavoratori delle piattaforme digitali:',
    opzioni: [
      'Sono lavoratori autonomi ai quali spettano soltanto le tutele minime del capo V-bis del d.lgs. n. 81/2015, introdotto dal d.l. n. 101/2019',
      'Sono sempre lavoratori subordinati, per effetto di una presunzione assoluta che la piattaforma non può superare con la prova contraria',
      'Beneficiano di presunzioni legali relative di subordinazione: per i rider dal d.l. n. 62/2026, per il lavoro su piattaforma dal d.lgs. n. 208/2026',
      'Sono subordinati solo se il giudice accerta in concreto l’etero-direzione dell’art. 2094 c.c., senza alcuna presunzione legale a loro favore',
    ],
    rispostaCorretta: 2,
    spiegazione:
      'Il d.l. n. 101/2019 ha inciso sull’art. 2 e ha introdotto il capo V-bis del d.lgs. n. 81/2015, con tutele minime per i rider autonomi (forma scritta e informativa, compenso non legato alle sole consegne in mancanza di contratti collettivi, copertura INAIL, tutela antidiscriminatoria); la Cassazione, con la sent. n. 1663/2020, ha ricondotto i rider di quel caso all’art. 2. Nel 2026 il quadro è cambiato: l’art. 12 del d.l. n. 62/2026, conv. dalla l. n. 112/2026, ha introdotto per i rider una presunzione relativa di subordinazione quando la piattaforma organizza e controlla il lavoro con strumenti digitali; il d.lgs. n. 208/2026, che recepisce la direttiva (UE) 2024/2831 ed è in vigore dal 2 dicembre 2026, prevede all’art. 5 una presunzione legale di subordinazione per il lavoro mediante piattaforme, superabile con la prova contraria; per i rapporti in corso vale solo per il periodo successivo all’entrata in vigore.',
  },
  {
    id: 'lav-l2-046',
    materia: 'Diritto del lavoro',
    difficolta: 2,
    domanda:
      'Il lavoro autonomo non imprenditoriale gode, ai sensi della l. n. 81/2017:',
    opzioni: [
      'Della disciplina integrale del lavoro subordinato, quando la collaborazione con lo stesso committente si protrae per più di sei mesi nell’arco di un anno',
      'Delle sole agevolazioni fiscali del regime forfettario e della deducibilità integrale delle spese di formazione professionale',
      'Di un compenso minimo orario fissato per legge e del diritto alla reintegrazione nel rapporto in caso di recesso del committente senza congruo preavviso',
      'Di tutele contro clausole e condotte abusive del committente, della disciplina sui ritardi di pagamento e di tutele in caso di gravidanza, malattia e infortunio',
    ],
    rispostaCorretta: 3,
    spiegazione:
      'Il capo I della l. n. 81/2017 introduce tutele per i lavoratori autonomi non imprenditori: nullità delle clausole che attribuiscono al committente la facoltà di modificare unilateralmente le condizioni o di recedere senza congruo preavviso, applicazione della disciplina sui ritardi di pagamento, sospensione del rapporto in caso di gravidanza, malattia e infortunio, e tutela della proprietà intellettuale sui contributi originali.',
  },
  {
    id: 'lav-l2-047',
    materia: 'Diritto del lavoro',
    difficolta: 2,
    domanda:
      'Il licenziamento ritorsivo:',
    opzioni: [
      'È nullo per illiceità del motivo, che deve essere unico e determinante, con onere della prova a carico del lavoratore',
      'È nullo anche se concorre con una giusta causa effettiva, perché basta che l’intento ritorsivo abbia avuto un qualche peso',
      'È annullabile e dà diritto alla sola indennità risarcitoria, a meno che il datore occupi più di quindici dipendenti',
      'È nullo per motivo illecito, ma l’onere di provare l’assenza di intento ritorsivo grava sempre sul datore di lavoro',
    ],
    rispostaCorretta: 0,
    spiegazione:
      'La ritorsione è ricondotta al motivo illecito determinante ex art. 1345 c.c., richiamato dall’art. 1418 c.c.: il licenziamento è nullo, con reintegrazione piena a prescindere dal requisito dimensionale. La giurisprudenza richiede che l’intento ritorsivo sia l’unica ragione effettiva del recesso e ne pone l’onere probatorio sul lavoratore, sia pure con l’ausilio di presunzioni.',
  },
  {
    id: 'lav-l2-048',
    materia: 'Diritto del lavoro',
    difficolta: 2,
    domanda:
      'Nel processo, la decadenza dall’impugnazione del licenziamento prevista dall’art. 6 della l. n. 604/1966:',
    opzioni: [
      'È rilevata d’ufficio dal giudice in ogni stato e grado, perché tutela l’interesse pubblico alla certezza dei rapporti',
      'Va eccepita dal datore convenuto nella memoria di costituzione, perché non è rilevabile d’ufficio dal giudice',
      'Può essere eccepita dal datore per la prima volta anche in appello, trattandosi di eccezione in senso lato',
      'Opera solo se il datore l’ha indicata nella lettera di licenziamento, avvertendo il lavoratore del termine',
    ],
    rispostaCorretta: 1,
    spiegazione:
      'La decadenza dell’art. 6 della l. n. 604/1966 non riguarda materia sottratta alla disponibilità delle parti: per l’art. 2969 c.c. non può quindi essere rilevata d’ufficio, e il datore deve sollevarla come eccezione in senso stretto nella memoria di costituzione (art. 416 c.p.c.), a pena di preclusione; per la stessa ragione può rinunciarvi, anche non eccependola. La legge non impone al datore di avvertire il lavoratore del termine, che decorre dalla ricezione della comunicazione del licenziamento.',
  },
  {
    id: 'lav-l2-049',
    materia: 'Diritto del lavoro',
    difficolta: 2,
    domanda:
      'La revoca del licenziamento, se effettuata entro quindici giorni dalla comunicazione dell’impugnazione:',
    opzioni: [
      'Non produce effetti senza l’accettazione espressa del lavoratore, che può preferire la prosecuzione del giudizio',
      'Ripristina il rapporto senza soluzione di continuità, ma il lavoratore conserva il diritto all’indennità risarcitoria di legge',
      'Ripristina il rapporto senza soluzione di continuità, con diritto alla retribuzione del periodo, ed esclude i regimi sanzionatori',
      'Ripristina il rapporto solo dalla data della revoca, senza retribuzione per il periodo intercorso dal licenziamento',
    ],
    rispostaCorretta: 2,
    spiegazione:
      'L’art. 18, comma 10, dello Statuto e l’art. 5 del d.lgs. n. 23/2015 prevedono che la revoca tempestiva ripristini il rapporto senza soluzione di continuità, con diritto alla retribuzione maturata nel periodo precedente la revoca e senza applicazione dei regimi sanzionatori. La revoca è atto unilaterale e non necessita dell’accettazione del lavoratore.',
  },
  {
    id: 'lav-l2-050',
    materia: 'Diritto del lavoro',
    difficolta: 2,
    domanda:
      'L’aliunde perceptum, nel calcolo del risarcimento da licenziamento illegittimo:',
    opzioni: [
      'È detraibile solo su eccezione del lavoratore e comprende anche l’indennità di disoccupazione NASpI percepita',
      'Non è mai detraibile, perché il risarcimento per il licenziamento illegittimo ha funzione sanzionatoria',
      'È detraibile solo nella reintegrazione piena e deve essere provato dal lavoratore con le proprie dichiarazioni dei redditi',
      'È detraibile dal risarcimento nel regime della reintegrazione, ed è onere del datore allegarne e provarne gli elementi',
    ],
    rispostaCorretta: 3,
    spiegazione:
      'Sia nella reintegrazione piena sia in quella attenuata va detratto quanto il lavoratore ha percepito, nel periodo di estromissione, per lo svolgimento di altre attività lavorative; nella reintegrazione attenuata (art. 18, comma 4, dello Statuto; art. 3, comma 2, del d.lgs. n. 23/2015) si detrae anche quanto avrebbe potuto percepire cercando con diligenza una nuova occupazione, con il tetto di dodici mensilità. Non si detrae l’indennità di disoccupazione, che non deriva da altra attività lavorativa. L’onere di allegazione e prova grava sul datore, pur potendo il giudice esercitare poteri istruttori d’ufficio; nella reintegrazione piena il risarcimento non può comunque essere inferiore a cinque mensilità.',
  },
  {
    id: 'lav-l2-051',
    materia: 'Diritto del lavoro',
    difficolta: 2,
    domanda:
      'Il lavoratore reintegrato può optare per l’indennità sostitutiva della reintegrazione:',
    opzioni: [
      'Pari a quindici mensilità dell’ultima retribuzione di riferimento per il TFR, da chiedere entro trenta giorni dalla comunicazione del deposito della sentenza o dall’invito a riprendere servizio',
      'Pari a ventiquattro mensilità dell’ultima retribuzione globale di fatto, da chiedere entro sessanta giorni dal passaggio in giudicato della sentenza di reintegrazione',
      'Pari a quindici mensilità, soggette a contribuzione previdenziale, da chiedere in qualunque momento, anche dopo l’effettiva ripresa del servizio',
      'Pari a sei mensilità dell’ultima retribuzione, da chiedere entro trenta giorni, ma solo con il consenso del datore di lavoro',
    ],
    rispostaCorretta: 0,
    spiegazione:
      'L’art. 18, comma 3, dello Statuto e l’art. 2, comma 3, del d.lgs. n. 23/2015 attribuiscono al lavoratore la facoltà di chiedere, in sostituzione della reintegrazione, un’indennità pari a quindici mensilità, non assoggettata a contribuzione. La richiesta va formulata entro trenta giorni dalla comunicazione del deposito della sentenza o dall’invito a riprendere servizio, se anteriore, e determina la risoluzione del rapporto.',
  },
  {
    id: 'lav-l2-052',
    materia: 'Diritto del lavoro',
    difficolta: 2,
    domanda:
      'La procedura di licenziamento collettivo si articola in:',
    opzioni: [
      'Una sola comunicazione all’Ispettorato, che autorizza i licenziamenti entro trenta giorni previa verifica dei criteri di scelta',
      'Una fase sindacale di esame congiunto e un’eventuale fase amministrativa in caso di mancato accordo',
      'Un procedimento davanti al tribunale, che accerta la riduzione di personale e omologa l’elenco dei lavoratori da licenziare',
      'Una fase sindacale obbligatoriamente conclusa da accordo, in mancanza del quale i licenziamenti non possono essere intimati',
    ],
    rispostaCorretta: 1,
    spiegazione:
      'Gli artt. 4 e 24 della l. n. 223/1991 disciplinano la comunicazione preventiva alle rappresentanze sindacali e alle associazioni di categoria, con l’indicazione dei motivi e del numero dei lavoratori interessati, l’esame congiunto su richiesta e, in caso di mancato accordo, l’ulteriore fase davanti all’autorità amministrativa. I vizi della comunicazione o della procedura incidono sulla legittimità dei recessi.',
  },
  {
    id: 'lav-l2-053',
    materia: 'Diritto del lavoro',
    difficolta: 2,
    domanda:
      'La violazione dei criteri di scelta nel licenziamento collettivo comporta, per i rapporti soggetti all’art. 18 dello Statuto:',
    opzioni: [
      'La sola indennità risarcitoria fra dodici e ventiquattro mensilità, come per i vizi della procedura',
      'La reintegrazione con risarcimento non inferiore a cinque mensilità, come per i licenziamenti nulli',
      'La reintegrazione attenuata dell’art. 18, comma 4, con un’indennità risarcitoria non superiore a dodici mensilità',
      'La nullità dell’intera procedura e la reintegrazione di tutti i lavoratori licenziati, anche se scelti correttamente',
    ],
    rispostaCorretta: 2,
    spiegazione:
      'L’art. 5, comma 3, della l. n. 223/1991, come modificato dalla l. n. 92/2012, distingue: il licenziamento intimato senza forma scritta è inefficace con reintegrazione piena; la violazione dei criteri di scelta comporta la reintegrazione attenuata; la violazione delle procedure dà luogo alla sola tutela indennitaria. Nel regime del d.lgs. n. 23/2015 (art. 10) anche la violazione dei criteri è sanzionata in via indennitaria, scelta che la Corte costituzionale (sent. n. 7/2024) ha ritenuto non illegittima.',
  },
  {
    id: 'lav-l2-054',
    materia: 'Diritto del lavoro',
    difficolta: 2,
    domanda:
      'Il collocamento obbligatorio, in caso di mancata assunzione, consente:',
    opzioni: [
      'Al lavoratore il solo risarcimento del danno da ritardata assunzione, perché il giudice non può costituire coattivamente il rapporto',
      'La sola sanzione amministrativa irrogata dall’Ispettorato, senza alcuna azione individuale del lavoratore avviato',
      'Al servizio per l’impiego di assumere il lavoratore in luogo del datore, addebitandogli il costo della retribuzione',
      'Al lavoratore avente diritto di agire per l’accertamento del proprio diritto all’assunzione, con sentenza costitutiva del rapporto',
    ],
    rispostaCorretta: 3,
    spiegazione:
      'La giurisprudenza riconosce al soggetto avente diritto all’assunzione obbligatoria un’azione volta a ottenere una pronuncia costitutiva del rapporto ai sensi dell’art. 2932 c.c. (di recente Cass. n. 5048/2024), oltre al risarcimento del danno da ritardata assunzione. Restano ferme le sanzioni amministrative previste dalla l. n. 68/1999 a carico del datore inadempiente.',
  },
  {
    id: 'lav-l2-055',
    materia: 'Diritto del lavoro',
    difficolta: 2,
    domanda:
      'Il lavoratore che rifiuti la prestazione per inadempimento del datore agli obblighi di sicurezza:',
    opzioni: [
      'Può legittimamente astenersi invocando l’eccezione di inadempimento, purché il rifiuto sia proporzionato e conforme a buona fede',
      'Deve comunque prestare l’attività e può solo agire in giudizio, perché l’art. 1460 c.c. non si applica al rapporto di lavoro',
      'Può astenersi, ma perde in ogni caso il diritto alla retribuzione per tutto il periodo di astensione, anche se il rifiuto è legittimo',
      'Può astenersi solo dopo aver ottenuto un provvedimento d’urgenza del giudice che accerti l’inadempimento del datore',
    ],
    rispostaCorretta: 0,
    spiegazione:
      'Il rifiuto trova fondamento nell’art. 1460 c.c., applicabile anche al rapporto di lavoro: l’astensione è legittima se l’inadempimento datoriale è grave e il rifiuto non è contrario a buona fede, con valutazione comparativa dei comportamenti. Il lavoratore conserva il diritto alla retribuzione, versando il datore in mora accipiendi.',
  },
  {
    id: 'lav-l2-056',
    materia: 'Diritto del lavoro',
    difficolta: 2,
    domanda:
      'Il diritto alla disconnessione:',
    opzioni: [
      'È riconosciuto a tutti i lavoratori subordinati da una norma generale del d.lgs. n. 66/2003, che vieta ogni contatto aziendale dopo le diciotto',
      'È previsto nel lavoro agile: l’accordo individua le misure tecniche e organizzative per la disconnessione dalle strumentazioni di lavoro',
      'È riservato ai dirigenti, che possono rifiutare le comunicazioni fuori orario in base al contratto collettivo di categoria',
      'È previsto nel lavoro agile, ma vieta al datore qualsiasi comunicazione con il lavoratore durante la giornata lavorativa',
    ],
    rispostaCorretta: 1,
    spiegazione:
      'L’art. 19 della l. n. 81/2017 impone che l’accordo di lavoro agile individui i tempi di riposo del lavoratore e le misure tecniche e organizzative necessarie ad assicurarne la disconnessione dalle strumentazioni tecnologiche; il Protocollo nazionale sul lavoro agile del 7 dicembre 2021 ne ha precisato i contenuti. Il diritto è funzionale al rispetto dei limiti di durata dell’orario e alla tutela della salute; non esiste una norma generale per tutti i lavoratori subordinati.',
  },
  {
    id: 'lav-l2-057',
    materia: 'Diritto del lavoro',
    difficolta: 2,
    domanda:
      'Il congedo di paternità obbligatorio:',
    opzioni: [
      'Dura tre mesi e spetta al padre solo in alternativa alla madre, quando questa rinuncia al proprio congedo di maternità',
      'Dura dieci giorni lavorativi, ma è facoltativo e spetta solo se la madre è a sua volta lavoratrice dipendente',
      'Dura dieci giorni lavorativi, fruibili dai due mesi precedenti ai cinque successivi al parto, ed è autonomo rispetto al congedo della madre',
      'Dura un mese, da fruire entro i primi tre mesi di vita del bambino, con un’indennità pari al trenta per cento della retribuzione media giornaliera',
    ],
    rispostaCorretta: 2,
    spiegazione:
      'Il d.lgs. n. 105/2022, attuativo della direttiva (UE) 2019/1158, ha introdotto l’art. 27-bis nel d.lgs. n. 151/2001: congedo obbligatorio di dieci giorni lavorativi (venti in caso di parto plurimo), fruibili anche in modo non continuativo dai due mesi precedenti ai cinque successivi al parto, indennizzati al cento per cento e indipendenti dal congedo della madre. La Corte costituzionale (sent. n. 115/2025) lo ha esteso alla madre intenzionale nelle coppie di donne risultanti genitori nei registri dello stato civile. Va distinto dal congedo di paternità alternativo dell’art. 28 (morte, grave infermità o abbandono della madre).',
  },
  {
    id: 'lav-l2-058',
    materia: 'Diritto del lavoro',
    difficolta: 2,
    domanda:
      'La certificazione dei contratti di lavoro:',
    opzioni: [
      'È obbligatoria per i contratti di collaborazione coordinata e continuativa, che in mancanza di certificazione si presumono subordinati fino a prova contraria',
      'È rilasciata dall’INPS e rende incontestabile la qualificazione del rapporto anche da parte degli enti previdenziali',
      'Rende incontestabile la qualificazione del rapporto fra le parti, che possono impugnarla soltanto per vizi del consenso entro sei mesi dalla certificazione',
      'Produce effetti anche verso i terzi fino alla sentenza di merito; il ricorso richiede il previo tentativo di conciliazione davanti alla commissione',
    ],
    rispostaCorretta: 3,
    spiegazione:
      'Gli artt. 75 ss. del d.lgs. n. 276/2003 attribuiscono agli atti di certificazione piena forza legale fino a sentenza di merito, impugnabili per erronea qualificazione, difformità fra programma negoziale certificato e successiva attuazione, o vizi del consenso. Il ricorso richiede il previo esperimento del tentativo di conciliazione davanti alla commissione di certificazione.',
  },
  {
    id: 'lav-l2-059',
    materia: 'Diritto del lavoro',
    difficolta: 2,
    domanda:
      'Il lavoratore che agisce per differenze retributive deve:',
    opzioni: [
      'Provare i fatti costitutivi del diritto, fra cui le mansioni svolte e i presupposti dell’inquadramento rivendicato',
      'Limitarsi a produrre le buste paga, perché spetta al datore provare di aver corrisposto il trattamento dovuto per l’inquadramento',
      'Provare solo l’esistenza del rapporto, perché l’inquadramento superiore si presume dalla durata del servizio prestato',
      'Ottenere prima l’accertamento ispettivo delle mansioni, che costituisce condizione di procedibilità della domanda giudiziale',
    ],
    rispostaCorretta: 0,
    spiegazione:
      'Vale la regola generale dell’art. 2697 c.c.: chi vuole far valere un diritto deve provarne i fatti costitutivi. Nel giudizio per differenze retributive il lavoratore deve quindi provare le mansioni concretamente svolte e i presupposti dell’inquadramento rivendicato, secondo il consueto procedimento trifasico di accertamento, individuazione della declaratoria contrattuale e raffronto.',
  },
  {
    id: 'lav-l2-060',
    materia: 'Diritto del lavoro',
    difficolta: 2,
    domanda:
      'Le somme dovute al lavoratore, in caso di ritardo:',
    opzioni: [
      'Producono i soli interessi legali dalla domanda giudiziale, mentre la rivalutazione richiede la prova del maggior danno',
      'Danno diritto agli interessi e alla rivalutazione monetaria, che il giudice liquida anche senza domanda specifica',
      'Danno diritto alla rivalutazione monetaria oppure agli interessi, a scelta del lavoratore, ma mai a entrambi',
      'Sono rivalutate solo se il lavoratore ne fa espressa domanda nel ricorso introduttivo, a pena di decadenza',
    ],
    rispostaCorretta: 1,
    spiegazione:
      'L’art. 429, comma 3, c.p.c. impone al giudice, nel condannare al pagamento di somme di denaro per crediti di lavoro, di determinare anche gli interessi e il maggior danno da svalutazione monetaria, senza necessità di specifica domanda e senza che il lavoratore debba provare il maggior danno, come richiederebbe l’art. 1224, comma 2, c.c. Nel lavoro privato i due accessori sono cumulabili; per i crediti dei dipendenti pubblici opera invece il divieto di cumulo dell’art. 22, comma 36, della l. n. 724/1994.',
  },
  {
    id: 'lav-l2-061',
    materia: 'Diritto del lavoro',
    difficolta: 2,
    domanda:
      'La sentenza di primo grado che accoglie la domanda del lavoratore:',
    opzioni: [
      'È esecutiva solo se il giudice la dichiara tale su istanza del lavoratore, quando ricorrano gravi motivi o il pericolo nel ritardo',
      'Non è esecutiva fino al passaggio in giudicato, trattandosi di sentenza resa nei confronti del datore',
      'È provvisoriamente esecutiva, e il giudice d’appello può sospenderla solo se dall’esecuzione possa derivare all’altra parte un gravissimo danno',
      'È provvisoriamente esecutiva, ma la proposizione dell’appello da parte del datore ne sospende automaticamente l’efficacia fino alla decisione',
    ],
    rispostaCorretta: 2,
    spiegazione:
      'L’art. 431 c.p.c. attribuisce provvisoria esecutività alle sentenze di condanna a favore del lavoratore, eseguibili anche con la sola copia del dispositivo. Il giudice d’appello può disporne la sospensione, con ordinanza non impugnabile, solo quando dall’esecuzione possa derivare all’altra parte un gravissimo danno; il criterio meno rigoroso dei «gravi motivi» vale per le sentenze di condanna a favore del datore (art. 431, commi 5 e 6).',
  },
  {
    id: 'lav-l2-062',
    materia: 'Diritto del lavoro',
    difficolta: 2,
    domanda:
      'La conciliazione in sede sindacale:',
    opzioni: [
      'Richiede l’omologazione del tribunale per rendere inoppugnabili le rinunce del lavoratore, come la conciliazione giudiziale',
      'Produce effetti solo nel pubblico impiego, mentre nel lavoro privato le rinunce restano impugnabili entro sei mesi',
      'Rende definitive le rinunce anche se il sindacalista è stato scelto dal datore, purché il verbale sia sottoscritto',
      'È una sede protetta che rende inoppugnabili rinunce e transazioni, purché l’assistenza del sindacalista sia effettiva',
    ],
    rispostaCorretta: 3,
    spiegazione:
      'L’art. 2113, ultimo comma, c.c. sottrae all’invalidità le conciliazioni intervenute nelle sedi di cui agli artt. 185, 410, 411, 412-ter e 412-quater c.p.c., fra cui quella sindacale. La giurisprudenza richiede però che l’assistenza sia effettiva e consapevole: la mera presenza formale di un sindacalista non basta a garantire la genuinità della rinuncia.',
  },
];
