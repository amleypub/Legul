# Registro di revisione — previdenza forense (`previdenza-l1` … `previdenza-l4`)

Revisione del 17-18 dicembre 2026 secondo `ISTRUZIONI.md`: 64 domande di
previdenza forense, 16 per livello. Per ogni domanda ho controllato chiave,
spiegazione, attualità e chiarezza, e ho riscritto i distrattori perché la
risposta esatta non si riconosca dalla lunghezza. Nessun `id`, `materia` o
`difficolta` è cambiato; le risposte esatte restano nelle posizioni di
prima (25% per posizione in ogni file). Nessuna domanda contiene importi
in euro (`src/data/__tests__/previdenza.test.ts`).

**Fonti e limiti.** Le verifiche sono state fatte con WebSearch, perché
WebFetch non raggiunge i siti esterni da questa sessione
(`www.dirittobancario.it` e `www.consiglionazionaleforense.it` non si
risolvono; dopo il secondo errore non ho tentato altri siti). Il testo del
Regolamento unico della previdenza forense non è stato letto per esteso:
per questo nelle spiegazioni **non cito numeri di articolo del
Regolamento unico** e ho tolto l’unico che c’era (prev-l1-005, «art. 18»,
non verificato).

## Il d.lgs. 216/2026

Il d.lgs. 25 novembre 2026, n. 216 (in vigore dal 26 novembre 2026) ha
sostituito la l. 247/2012. Non ho potuto leggerne il testo. Una sola fonte
secondaria (fiscoetasse.com) riferisce che l’art. 16 del decreto parla del
contributo integrativo dovuto alla Cassa; non ho trovato nulla sulla
contestuale iscrizione alla Cassa (oggi art. 21, comma 8, l. 247/2012) né
sulla prescrizione decennale dei contributi (oggi art. 66). Le regole
chieste dalle domande sembrano invariate nella sostanza: ho lasciato le
citazioni della l. 247/2012 e le elenco qui sotto, fra le domande da
riallineare.

## previdenza-l1

### Errori di contenuto corretti

| id | problema | correzione | fonte |
|---|---|---|---|
| prev-l1-003 | La spiegazione faceva risalire alla l. 576/1980 anche il contributo di maternità, che nasce con la l. 379/1990 ed è oggi previsto dall’art. 83 d.lgs. 151/2001. | Spiegazione corretta: soggettivo e integrativo dalla l. 576/1980 (artt. 10 e 11), maternità dall’art. 83 d.lgs. 151/2001. Distrattori riscritti. | art. 83 d.lgs. 151/2001 (brocardi, leggeinchiaro); l. 11 dicembre 1990, n. 379 |
| prev-l1-016 | Chiave sbagliata: diceva che l’iscrizione alla Cassa è «incompatibile» con l’iscrizione obbligatoria a un’altra previdenza. Per l’art. 21, comma 8, l. 247/2012 l’iscrizione alla Cassa segue a quella all’albo, senza eccezioni per chi ha un’altra copertura obbligatoria per un’attività compatibile; la spiegazione, poi, parlava d’altro (la contribuzione «in luogo» della Cassa). | Domanda riscritta sullo stesso tema: l’avvocato già coperto da un’altra gestione per un’attività compatibile resta iscritto alla Cassa e le versa i contributi sul reddito forense. Distrattori: esonero a scelta, gestione separata INPS (regime anteriore al 2013), cancellazione dall’albo. | art. 21, comma 8, l. 247/2012; Cass. ord. n. 21315/2026 (contributo dovuto per la sola iscrizione all’albo); Corte cost. n. 104/2022 (gestione separata per gli avvocati non iscritti alla Cassa) |

### Precisazioni minori (chiave giusta)

| id | intervento | fonte |
|---|---|---|
| prev-l1-005 | Tolto il riferimento all’«art. 18 del Regolamento unico», non verificato. | — |
| prev-l1-009 | Citato il testo dell’art. 16, comma 3, cdf: «corrispondere regolarmente e tempestivamente i contributi dovuti alle istituzioni forensi» (prima: «con regolarità e puntualità»). | art. 16 cdf |
| prev-l1-012 | Indicati i Ministeri vigilanti che hanno approvato il Regolamento unico: lavoro, economia e giustizia. | comunicato del Ministero del lavoro; cassaforense.it |
| prev-l1-015 | L’indennità spetta alle libere professioniste (non «ai liberi professionisti»); aggiunto l’art. 83 d.lgs. 151/2001 come base del contributo. | artt. 70 e 83 d.lgs. 151/2001 |
| prev-l1-001, 004, 007, 010, 014 | Spiegazioni completate con la ragione per cui il distrattore nuovo è sbagliato (adesione facoltativa, reddito di altra fonte, iscrizione d’ufficio, aliquota ridotta oltre il tetto, ricongiunzione). | — |

### Da riallineare al d.lgs. 216/2026

prev-l1-002 e prev-l1-016 (art. 21, comma 8, l. 247/2012; la 016 cita anche
gli artt. 18 e 19).

### Dubbi

| id | dubbio |
|---|---|
| prev-l1-010 | Una rassegna stampa del 2024 riferisce che il contributo modulare volontario può arrivare al 15% del reddito (prima 10%). La domanda non dipende dalla percentuale, che non ho indicato. |
| prev-l1-013 | Non ho verificato che l’innalzamento graduale da 65 a 70 anni sia partito con la riforma regolamentare del 2012, come dice la spiegazione. La chiave (70 anni) è confermata dal dossier. |

### Quote finali

`node scripts/verifica-domande.mjs --lunghezza src/data/questions/previdenza-l1.ts`:
posizioni A-D 25% 25% 25% 25%; risposta esatta più lunga delle altre **6%**
(1 su 16, prima 69%); più corta **19%** (3 su 16, prima 0%).

## previdenza-l2

### Errori di contenuto corretti

| id | problema | correzione | fonte |
|---|---|---|---|
| prev-l2-010 | La chiave riferiva il reddito al «secondo anno anteriore alla domanda»; il testo vigente dell’art. 70, comma 2, d.lgs. 151/2001 dice «a quello dell’evento». La spiegazione parlava di «cinque mesi di astensione», ma per la libera professionista l’indennità non presuppone l’astensione. | Chiave: «secondo anno anteriore all’evento». La vecchia formula («domanda») resta in un distrattore, sbagliato anche per la percentuale. Spiegazione riscritta, con l’importo minimo del comma 3. | art. 70 d.lgs. 151/2001 (brocardi, miolegale); scheda Inarcassa sull’indennità di maternità; l. 289/2003 |
| prev-l2-005 | La chiave affidava la «valutazione disciplinare» al Consiglio dell’Ordine. Dalla l. 247/2012 il potere disciplinare spetta ai consigli distrettuali di disciplina; l’ordine riceve la notizia e la trasmette. | Chiave: sanzioni del Regolamento unico e possibile procedimento davanti al consiglio distrettuale di disciplina. Spiegazione corretta. | art. 50 l. 247/2012; art. 16 cdf |

### Precisazioni minori (chiave giusta)

| id | intervento | fonte |
|---|---|---|
| prev-l2-003 | Il dubbio del dossier è risolto: per chi si iscrive prima dei 35 anni sono dimezzati per sei anni sia il minimo soggettivo sia il minimo integrativo, e l’anno vale per intero. Chiave asciugata, senza togliere nulla. | comunicati di Cassa Forense e degli ordini (Bari, Nola, Ragusa), ottobre 2024; studiocataldi, ildiritto |
| prev-l2-004 | Aggiunto che il saldo dell’autoliquidazione scade il 31 dicembre (la prima rata il 30 settembre, con il modello 5). | diritto.it, Altalex, edotto (scadenze 2026) |
| prev-l2-006 | Tolta l’affermazione, non verificata, che la legittimità del minimo integrativo sia stata «confermata dalla giurisprudenza amministrativa». Aggiunto che il Regolamento unico ha ridotto il minimo integrativo senza sopprimerlo. | comunicati di Cassa Forense, ottobre 2024 |
| prev-l2-011 | Chiave sul testo dell’art. 16, comma 3, cdf: «regolarmente e tempestivamente» (prima: «con regolarità e puntualità»). | art. 16 cdf |
| prev-l2-012 | Precisato «nel testo vigente» e citati gli artt. 21 e 22 cdf per aumento e diminuzione della sanzione. | codice annotato del CNF (versione in vigore dal 2 luglio 2024), secondo l’estratto di ricerca |
| prev-l2-009, 013, 014 | Spiegazioni completate con la ragione per cui i distrattori nuovi sono sbagliati (durata del tirocinio, cancellazione dall’albo, minimi ridotti e non soppressi). | — |

### Da riallineare al d.lgs. 216/2026

prev-l2-005 (art. 50 l. 247/2012) e prev-l2-016 (art. 21, comma 8).

### Dubbi

| id | dubbio |
|---|---|
| prev-l2-015 | **Da verificare sul testo del Regolamento unico; fonti discordi.** Le rassegne sulla bozza di riforma del 2023-2024 (fiscoetasse.com, NT+ Diritto «Previdenza forense, dal 2024 si cambia») riferiscono che per i nuovi iscritti al montante si aggiunge «un punto percentuale» di quanto versato come contributo integrativo. Una guida del 2026 sui contributi (thefuturelawstudio.com) afferma invece che l’integrativo non alimenta il montante. Le pagine di Cassa Forense trovate (vademecum gennaio 2025, pagina sul Regolamento unico) non chiariscono la quota; un articolo della rivista La Previdenza Forense ricorda che la legge consente agli enti in regime contributivo di destinare parte dell’integrativo ai montanti, con l’approvazione dei Ministeri. Il testo del Regolamento (cassaforense.it, PDF) non si raggiunge da questa sessione. Ho fatto la verifica chiesta dal coordinatore il 18 dicembre con altre quattro ricerche: le fonti non sono chiare, quindi ho lasciato la domanda com’era. Se il testo approvato prevede l’accredito, la chiave («non alimenta il montante») è sbagliata e la domanda va riscritta. Lo stesso vale per prev-l4-008. |
| prev-l2-012 | Le sanzioni dell’art. 16 cdf sono cambiate fra le versioni del codice annotato (in una l’avvertimento per il comma 1). Secondo l’estratto del codice annotato del CNF in vigore dal 2 luglio 2024 la sanzione è la censura, ma non ho letto il testo; da controllare comma per comma. |
| prev-l2-013 | Non ho verificato la regola per cui con quarant’anni di contribuzione la pensione è piena già a 65 anni. |
| prev-l2-001 | Una fonte giornalistica colloca il 18% dal 2028; il dossier e le altre fonti dicono 2027. Lasciato 2027. |

### Quote finali

`node scripts/verifica-domande.mjs --lunghezza src/data/questions/previdenza-l2.ts`:
posizioni A-D 25% 25% 25% 25%; risposta esatta più lunga delle altre **13%**
(2 su 16, prima 69%); più corta **6%** (1 su 16, prima 13%).

## previdenza-l3

### Errori di contenuto corretti

Nessuno: le chiavi reggono. Le correzioni sono precisazioni.

### Precisazioni minori (chiave giusta)

| id | intervento | fonte |
|---|---|---|
| prev-l3-009 | La chiave parlava di «riduzione progressiva dell’importo» del trattamento minimo; ciò che si riduce per gradi è l’integrazione al minimo, come già diceva la spiegazione. Chiave allineata. | dossier `novita-area-civile.md`, PF1 |
| prev-l3-012 | Aggiunto che la pensione di anzianità resta, con i requisiti di prima, per chi era già iscritto, che per chi si iscrive dal 2025 c’è la sola pensione di vecchiaia contributiva e che la reiscrizione all’albo la sospende. | cassaforense.it e ordini (comunicati di ottobre 2024); guide di studiocataldi e businessonline |
| prev-l3-014 | Tolta l’affermazione, non verificata, che il Regolamento unico commisuri il costo del riscatto «ai redditi professionali dichiarati». | — |
| prev-l3-003, 010, 013 | Spiegazioni completate con la ragione per cui i distrattori nuovi sono sbagliati (soglia dell’invalidità, adozione già coperta dall’art. 72, integrativo dovuto anche dal pensionato). | artt. 70 e 72 d.lgs. 151/2001 |

### Da riallineare al d.lgs. 216/2026

Nessuna domanda di questo file cita la l. 247/2012.

### Dubbi

| id | dubbio |
|---|---|
| prev-l3-003, prev-l3-004 | Requisiti di inabilità e invalidità (iscrizione continuativa anteriore ai quarant’anni e cinque anni di contribuzione; riduzione a meno di un terzo) non verificati sul testo del Regolamento unico. Sono quelli della disciplina storica (l. 576/1980) e il dossier non segnala novità. |
| prev-l3-011 | Il divieto di cumulo è ricavato dagli artt. 70 e 71 d.lgs. 151/2001; non ho verificato il comma preciso (la dichiarazione di inesistenza del diritto ad altre indennità che accompagna la domanda). |
| prev-l3-013 | Il dossier segnala, da una sola fonte non verificata, che l’aliquota soggettiva dei pensionati attivi sarebbe salita. La chiave dice solo «ridotta rispetto all’aliquota ordinaria» e regge comunque; non ho indicato percentuali. |

### Quote finali

`node scripts/verifica-domande.mjs --lunghezza src/data/questions/previdenza-l3.ts`:
posizioni A-D 25% 25% 25% 25%; risposta esatta più lunga delle altre **19%**
(3 su 16, prima 69%); più corta **0%** (prima 0%).

## previdenza-l4

### Errori di contenuto corretti

| id | problema | correzione | fonte |
|---|---|---|---|
| prev-l4-010 | La spiegazione diceva che la Cassa segnala l’inadempimento al consiglio dell’ordine, «cui spetta valutare la condotta e, se del caso, aprire il procedimento». Il potere disciplinare spetta ai consigli distrettuali di disciplina; l’ordine trasmette la notizia. | Spiegazione corretta. Il distrattore sulla «sospensione amministrativa disposta dalla Cassa» resta sbagliato e la spiegazione dice perché. | art. 50 l. 247/2012; art. 16 cdf |
| prev-l4-006 | La spiegazione presentava l’orizzonte trentennale dell’art. 3, comma 12, l. 335/1995 come l’unico vincolo di equilibrio. Dal 2011 i bilanci tecnici devono coprire cinquant’anni. | Chiave invariata (la domanda chiede dell’art. 3, comma 12); spiegazione completata con l’art. 24, comma 24, d.l. 201/2011. Nessun distrattore parla di cinquant’anni, così le opzioni restano univoche. | art. 3, comma 12, l. 335/1995; art. 24, comma 24, d.l. 201/2011 |

### Precisazioni minori (chiave giusta)

| id | intervento | fonte |
|---|---|---|
| prev-l4-002 | La chiave diceva che il quinquennio restava solo «per le prescrizioni già maturate». Riformulata come nel dossier: il termine decennale vale per i contributi la cui prescrizione decorre dal 2 febbraio 2013; per gli altri resta il quinquennale. Spiegazione allineata, con il richiamo a Cass. ord. n. 21315/2026. | dossier `novita-area-civile.md`, PF4 (Cass. n. 6729/2013; ord. n. 21315/2026) |
| prev-l4-003 | La spiegazione si fondava sul solo art. 2940 c.c. Aggiunti l’art. 3, comma 9, l. 335/1995 («si prescrivono e non possono essere versate») e l’art. 2937 c.c. sulla rinuncia; chiave riformulata. | art. 3, comma 9, l. 335/1995; artt. 2937 e 2940 c.c. |
| prev-l4-008 | Tolto il riferimento, non verificato, a ipotesi di restituzione del contributo soggettivo «regolate dal Regolamento unico». | — |
| prev-l4-009 | Tolta l’affermazione, non verificata, che la legittimità del minimo integrativo sia stata confermata dalla «giurisprudenza amministrativa». La spiegazione ora si fonda sull’art. 21, commi 8 e 9, l. 247/2012 (il comma 9 affida alla Cassa i minimi per chi non raggiunge parametri reddituali) e su Cass. ord. n. 21315/2026. Il distrattore sull’eccesso di potere regolamentare è sbagliato proprio per il comma 9. | art. 21, commi 8 e 9, l. 247/2012; Cass. ord. n. 21315/2026 |
| prev-l4-013 | La spiegazione ripeteva due volte la stessa frase. Riscritta, con i Ministeri che hanno approvato il Regolamento unico (lavoro, di concerto con economia e giustizia). | art. 3, comma 2, d.lgs. 509/1994; comunicato del Ministero del lavoro, 2024 |
| prev-l4-014 | La chiave diceva «non può in ogni caso essere iscritto…, salve le ipotesi…»: contraddittoria. Riformulata. | artt. 18 e 19 l. 247/2012 |
| prev-l4-004, 005, 007, 012, 015 | Spiegazioni completate con la ragione per cui i distrattori nuovi sono sbagliati (rito degli artt. 442 ss. c.p.c., previdenza complementare, niente divieto assoluto, ambito dell’art. 3, comma 12, versamento dovuto anche se il cliente non paga). | — |

### Da riallineare al d.lgs. 216/2026

prev-l4-001 e prev-l4-002 (art. 66 l. 247/2012: **priorità**, perché se il
nuovo decreto non riproducesse la regola tornerebbe la prescrizione
quinquennale), prev-l4-009 e prev-l4-016 (art. 21), prev-l4-010 (art. 50),
prev-l4-014 (artt. 18 e 19: secondo le fonti sul decreto le attività
compatibili sono state ampliate, mentre l’incompatibilità con il lavoro
subordinato sarebbe confermata).

### Dubbi

| id | dubbio |
|---|---|
| prev-l4-008 | Vedi prev-l2-015: se una quota dell’integrativo va al montante dei nuovi iscritti, la ragione data nella chiave non regge per loro. |
| prev-l4-002 | Cass. n. 6729/2013 e ord. n. 21315/2026 non lette: vengono dal dossier, che le dà per probabili. |
| prev-l4-003 | La domanda è generale («contributi previdenziali obbligatori») e la chiave regge. Per la sola Cassa Forense, però, l’art. 66 l. 247/2012 esclude l’intero art. 3 l. 335/1995: non ho verificato su quale norma si fondi, per i contributi forensi, il divieto di versare contributi prescritti. |

### Quote finali

`node scripts/verifica-domande.mjs --lunghezza src/data/questions/previdenza-l4.ts`:
posizioni A-D 25% 25% 25% 25%; risposta esatta più lunga delle altre **19%**
(3 su 16, prima 81%); più corta **6%** (1 su 16, prima 6%).

## Riepilogo

| file | più lunga prima → dopo | più corta prima → dopo | errori di contenuto corretti |
|---|---|---|---|
| previdenza-l1 | 69% → 6% | 0% → 19% | prev-l1-003, prev-l1-016 |
| previdenza-l2 | 69% → 13% | 13% → 6% | prev-l2-005, prev-l2-010 |
| previdenza-l3 | 69% → 19% | 0% → 0% | — |
| previdenza-l4 | 81% → 19% | 6% → 6% | prev-l4-006, prev-l4-010 |

`npx jest src/data/__tests__/previdenza.test.ts`: passa (nessun importo in
euro, ogni spiegazione ancorata a una fonte, almeno dieci domande per
livello).
