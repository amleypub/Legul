# Audit di Legul — resoconto

11 dicembre 2026, dalle 00:58 alle 08:20 UTC. Il limite di utilizzo ha
fermato tutto due volte, da circa le 01:05 alle 02:59 e da circa le 03:20
alle 08:00: delle sette ore, il lavoro effettivo è stato di circa un'ora
e mezza. I risvegli programmati non possono ripartire prima che il
limite si azzeri.

## In breve

- **L'app oggi non si può vendere.** Mancano gli acquisti veri: chiunque
  attiva Premium gratis e per sempre. Mancano i dati del titolare nei
  documenti legali. Sono decisioni e account tuoi.
- **Le domande hanno un difetto grave e diffuso.** Nel 92% dei casi la
  risposta giusta è la più lunga delle quattro: chi sceglie sempre la più
  lunga fa il 92% senza studiare. Va rifatto, domanda per domanda.
- **Il diritto internazionale è quasi tutto fuori programma.** All'esame
  è solo il privato e processuale, ma tre livelli su quattro (186
  domande) sono di diritto internazionale pubblico.
- **Le «tracce degli anni passati» non sono le tracce vere.** Delle 12
  presentate come prove assegnate, nessuna corrisponde a una traccia
  reale, nemmeno in parte. Tre si riferiscono alla sessione 2022, che non
  ha avuto prove scritte. Mancano tutte le tracce vere del 2023, 2024 e
  2025. Dettagli e riassunti delle tracce reali in
  `docs/audit/fonti/tracce-ufficiali.md`.
- Corretti: la schermata dell'esame (gli scritti sono il 15 e 16
  dicembre), 18 domande superate da leggi recenti, un buco di sicurezza
  grave e una ventina di difetti del codice.

## Che cosa è stato fatto

| Salvataggio | Contenuto |
|---|---|
| `117c882` | «Come funziona l'esame» aggiornata alla sessione 2026: bando del 3 settembre 2026, scritti il 15 e 16 dicembre dalle 9, sette ore, correzione in un'altra Corte d'appello, punteggi completi (18 su 30 per scritto, 90 su 150 all'orale), testi ammessi decisi dalle singole Corti, tutele per DSA e disabilità. Il diritto ecclesiastico è tornato fra le materie a scelta (d.l. 144/2026): sono sette, non sei. Un test rifiuta ogni data non verificata. Paywall: tolte tre promesse che l'app stessa smentisce, condizioni dell'abbonamento complete. |
| `ae63adb`, `e33e0a5` | 23 domande corrette. Fra queste: l'annullamento d'ufficio, che dal dicembre 2025 si fa entro sei mesi e non dodici (11 domande); lo stand-still negli appalti; i reati di omesso versamento dopo il d.lgs. 87/2024; il limite di 45 giorni per le intercettazioni; l'appello tributario dopo la Corte cost. 36/2025. Fonti in `docs/audit/domande/`. |
| `c6ad821` | **Sicurezza**: chiunque, anche senza account, poteva cancellare qualunque commento della discussione. Chiuso, e tutte le funzioni del database sono ora concesse solo a chi le deve chiamare. I voti si potevano gonfiare: chiuso. Il voto dato nell'app non arrivava mai al server: corretto. Eliminando un account sparivano anche le risposte degli altri: corretto. |
| `b32d99a`, `b3c6aa8` | Progressi: dopo «Esci», chi accedeva con un altro account ereditava i progressi (e il Premium) del precedente. La sincronizzazione poteva cancellare lezioni fatte su un altro telefono e non salvava il ripasso. «Azzera i progressi» toglieva Premium a chi l'aveva pagato. Il ripasso a intervalli si aggirava in pochi minuti. I badge di fine lezione non comparivano mai. Il programma contava anche le cinque materie a scelta che non si portano. |
| `036a5eb` | Schermate: link che facevano crollare l'app, fine lezione registrabile due volte, precisione sbagliata, foglio che copriva le risposte, simulatore che proponeva casi Premium a chi non li ha, suoni che ignoravano l'interruttore silenzioso, tasto indietro di Android che chiudeva l'app durante le domande iniziali, contrasti illeggibili, accessibilità per chi usa un lettore di schermo, testi del materiale Amazon. |

Tutti i 382 test passano.

## Che cosa decidi tu

1. **Acquisti in-app.** Serve scegliere come venderli: RevenueCat
   (`react-native-purchases`, consigliato perché gestisce anche il
   ripristino e le notifiche degli store) oppure `expo-iap`. Poi creare i
   prodotti su App Store Connect e Google Play Console. Il diritto a
   Premium deve venire dallo store, non da un valore sul telefono: oggi
   chiunque potrebbe anche scriverselo da solo sul cloud.
2. **Dati del titolare** in `src/data/legale.ts`: partita IVA, sede,
   email di contatto. Poi `npm run legale` per rigenerare le pagine
   pubbliche, che oggi sono anche vecchie (manca la parte sulla
   discussione fra utenti).
3. **Le tracce d'esame.** La schermata dice «le prove scritte degli
   anni passati», ma nessuna delle 12 lo è. In un'app a pagamento è
   una pubblicità ingannevole, quindi va corretta prima della
   pubblicazione. Gli svolgimenti a pagamento (13) sono scritti su
   queste tracce. Due strade, combinabili:
   - dichiararle subito «esercizi sul modello della prova» (poco lavoro,
     gli svolgimenti restano validi);
   - aggiungere le tracce vere 2023-2025, i cui riassunti sono già
     pronti. Per i testi integrali vanno autorizzati in rete
     `www.giustizia.it`, `www.altalex.com`, `www.diritto.it` e
     `www.giuristaefficace.com`, e gli svolgimenti vanno scritti da capo.
4. **Accedi con Apple nativo** (`expo-apple-authentication`): Apple
   chiede di revocare il suo token quando si elimina l'account, e con
   l'accesso via web di Supabase non si può.
5. **Progetto Supabase**: va creato e configurato (`docs/supabase.md`,
   aggiornato con le istruzioni per applicare le nuove regole).

## Che cosa resta da fare (lavoro mio, se vuoi)

- **Revisione completa delle 5.039 domande**, con la riscrittura dei
  distrattori troppo corti. È il lavoro più grande: le istruzioni per i
  revisori sono pronte (`docs/audit/domande/ISTRUZIONI.md`) e lo
  strumento `node scripts/verifica-domande.mjs --lunghezza <file>` misura
  il difetto file per file. Con i limiti di utilizzo attuali richiede più
  sessioni.
- **Diritto internazionale**: riscrivere i livelli 1, 2 e 4 sul diritto
  internazionale privato e processuale (l. 218/1995, regolamenti UE).
- **Diritto ecclesiastico**: un percorso nuovo (oggi la materia compare
  come «non ancora coperta»).
- Le altre segnalazioni minori dei dossier (voci B e C in
  `docs/audit/fonti/novita-area-penale-pubblica.md`) e il dossier
  dell'area civile, rimasto incompleto.
- Limiti noti della sincronizzazione: due telefoni che salvano nello
  stesso istante possono ancora sovrascriversi; serve una fusione lato
  database.

## Dove sono le fonti

- `docs/audit/fonti/esame-2026.md` — modalità dell'esame, con il grado di
  affidabilità di ogni dato.
- `docs/audit/fonti/novita-area-penale-pubblica.md` — novità 2024-2026 di
  penale, procedura penale, amministrativo, costituzionale, UE,
  internazionale, tributario, con le domande da rivedere.
- `docs/audit/domande/` — istruzioni per i revisori e registro di ogni
  domanda corretta.
- `docs/audit/AVANZAMENTO.md` — il registro ora per ora.
