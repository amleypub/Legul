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
