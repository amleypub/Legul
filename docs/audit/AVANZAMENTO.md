# Audit di Legul — registro dei progressi

Avviato l'11 dicembre 2026, su richiesta del titolare: sette ore di lavoro
continuo, con risvegli programmati ogni ora (ultimo alle 07:59 UTC).
Chi riprende il lavoro legge questo file e parte dal primo punto non
spuntato. Ogni blocco completato si committa e si pusha sul ramo
`claude/lawyer-exam-prep-app-kg95ro`.

## Piano

- [x] 0. Inventario: struttura della banca domande, test esistenti, schermata «Come funziona l'esame»
- [x] 1. Ricerca: modalità dell'esame fatta; novità normative fatte per l'area penale e pubblica, incomplete per l'area civile
- [ ] 2. Revisione delle domande, materia per materia (5.039 domande in 57 file) — fatte solo le 30 di `quizzes.ts` e 18 correzioni mirate
- [ ] 3. Domande nuove dove le riforme lo richiedono
- [x] 4. Schermata dell'esame aggiornata con tutte le informazioni utili
- [x] 5. Audit dell'app: codice, flussi, accessibilità, cose che bloccano la pubblicazione
- [x] 6. Resoconto finale per il titolare (`docs/audit/RESOCONTO.md`)

## Registro

- **00:58 UTC** — Avvio. Programmati sette risvegli orari. Inventario: 5.039
  domande in 57 file, tutte strutturalmente valide (nuovo strumento
  `scripts/verifica-domande.mjs`); unica anomalia, le 30 domande di
  `src/data/quizzes.ts` hanno la risposta esatta in seconda posizione nel
  90% dei casi. Scoperto che il bando della sessione 2026 è uscito (GU
  11 settembre 2026) e che gli scritti sono il **15 e 16 dicembre 2026**,
  mentre l'app dice ancora che il bando non c'è: priorità assoluta.
  Avviati sei agenti (dossier esame, due dossier sulle novità normative,
  tre audit del codice) e otto revisori di domande.
- **~01:40 UTC** — Raggiunto il limite di utilizzo delle cinque ore: tutti
  gli agenti fermi, nessun file modificato.
- **02:59 UTC** — Ripresa. Riavviati per primi i sei agenti di ricerca e
  audit; i revisori delle domande ripartono dopo, per non esaurire di
  nuovo il limite prima di aver chiuso le cose urgenti. Revisori fermi
  in attesa: civile-l1, penale-l1, proc-civile-l1, proc-penale-l1,
  amministrativo-l1, civile-l2, penale-l2, proc-civile-l2 (nessuna
  modifica ancora scritta).
- **03:02 UTC** — Corrette e ribilanciate le 30 domande di `quizzes.ts`.
  Arrivati i dossier sull'esame e sulle novità dell'area penale e
  pubblica, e i tre audit del codice. Avviati tre agenti di correzione.
- **~03:20 UTC** — Di nuovo il limite: tutto fermo fino alle 08:00. I
  risvegli dalle 03:59 alle 06:59 non sono potuti ripartire.
- **08:00–08:14 UTC** — Ripresa. Salvati: schermata dell'esame e paywall
  (`117c882`), 18 domande superate da leggi recenti (`e33e0a5`),
  discussione e database (`c6ad821`), progressi e accesso (`b32d99a`,
  `b3c6aa8`), schermate e link (`036a5eb`). 34 gruppi di test, 382 test,
  tutti verdi; `tsc` pulito.
- **08:20 UTC** — Resoconto finale in `docs/audit/RESOCONTO.md`. Restano
  aperti: la revisione completa delle domande (nel 91,7% dei casi la
  risposta esatta è la più lunga), il diritto internazionale fuori
  programma, l'ecclesiastico senza domande, le tracce non ufficiali.
  Fermi in attesa: l'agente che verifica le tracce ufficiali (aspetta un
  permesso dell'utente) e il dossier sulle novità dell'area civile.

## Seconda sessione (11 dicembre 2026, dalle 13:51 ora italiana)

Chiesta dal titolare: «prosegui tutto». Risvegli programmati ogni ora
dalle 13:51 alle 19:51 (ora italiana). Ordine di lavoro: si parte dal
primo punto non spuntato. Ogni punto finito si committa e si pusha solo
con `npx tsc --noEmit` e `npx jest` verdi.

- [x] S1. Tracce, passo 1: le 12 tracce di `src/data/tracce.ts` diventano
      esercizi dichiarati (`esercizio: true`, «Esercizio» nella sessione,
      mai «prova scritta 2022»). Correggere il commento in testa al file e
      il sottotitolo di `TracceScreen.tsx`. Gli svolgimenti restano
      collegati agli stessi id.
- [x] S2. Tracce, passo 2: aggiungere le 9 tracce reali 2023-2025 dai
      riassunti di `docs/audit/fonti/tracce-ufficiali.md`, sezione C,
      senza `testoUfficiale`. Se la rete lo consente, copiare i testi
      integrali da giustizia.it o Altalex.
- [ ] S3. Revisione delle domande secondo `docs/audit/domande/ISTRUZIONI.md`:
      correttezza, aggiornamento e distrattori lunghi quanto la risposta
      esatta. Prima le materie obbligatorie, livello 1, poi gli altri
      livelli.
- [ ] S4. Diritto internazionale: riscrivere i livelli 1, 2 e 4 sul
      diritto internazionale privato e processuale.
- [ ] S5. Diritto ecclesiastico: banca domande nuova.
- [x] S6. Dossier novità dell'area civile (ricerca interrotta), poi
      correzione delle domande che ne escono.
- [x] S7. Piccole cose: Home «Riprendi dalla lezione N» senza l'unità;
      il riquadro «Comincia da…» guarda ancora tutte le 12 materie.

### Registro della seconda sessione (ora italiana)

- **13:51** — Ripresa. Avviati tre revisori: civile-l1, penale-l1,
  proc-civile-l1.
- **~13:55** — S1 e S2 fatti: le 12 vecchie tracce sono esercizi, in una
  sezione a parte; entrano 25 prove reali riassunte (2017-2019 e
  2023-2025). Restano fuori, perché le fonti non concordano, gli atti
  civile e amministrativo 2018, civile e penale 2019, penale 2017. I testi
  integrali non ci sono: la rete dell'ambiente non apre i siti delle fonti.
  Rigenerate le pagine legali pubbliche.
- **~13:58** — S7 fatto: la Home dice l'unità da cui riprendere, e Home e
  Diagnosi guardano solo le materie del programma.

- **~14:15** — Civile L1 (3 errori, lunga 22%) e penale L1 (12
  spiegazioni, lunga 25%) completati. Avviati procedura penale L1 e
  amministrativo L1. Lo strumento di verifica controlla anche la quota
  della risposta esatta più corta (massimo 30%).
- **~14:20-18:50** — Limite di utilizzo: tutti gli agenti fermi.
- **18:51** — Ripresi i quattro agenti (procedura civile, procedura
  penale e amministrativo L1, dossier dell'area civile).
- **~19:00-20:30** — Procedura civile L1 completata (14 correzioni,
  lunga 26%, corta 17%) e procedura penale L1 (5 errori, 11
  precisazioni, lunga 19%, corta 19%). Dossier dell'area civile completo
  (`docs/audit/fonti/novita-area-civile.md`); corrette le sue quattro
  priorità A ancora aperte: civ-l4-147, lav-l4-043, lav-l2-010,
  comm-l4-050. Avviati deontologia L1, civile L2 e penale L2.
- **~20:30** — Di nuovo il limite (azzerato alle 23:50). Dopo le 19:51
  non c'erano risvegli programmati, quindi il lavoro è rimasto fermo fino
  al mattino.
- **12 dicembre, 09:54** — Ripresi i quattro revisori: amministrativo
  L1 (quasi finito: lunga 25%, corta 20%), deontologia L1, civile L2,
  penale L2. Su tutta la banca la risposta esatta è ora la più lunga
  nell'82% delle domande (era il 92%).

- **12 dicembre, ~10:30** — Amministrativo L1 completato (2 errori,
  lunga 25%, corta 20%) e deontologia L1 (2 errori, 22 precisazioni,
  lunga 24%, corta 26%). Scoperto il **d.lgs. 25 novembre 2026, n. 216**,
  in vigore dal 26 novembre, che sostituisce la l. 247/2012: aggiornata
  la schermata dell'esame. **Deontologia L2-L4 e deontologia-2025 in
  attesa**: citano la l. 247/2012 e vanno riallineate sul testo del
  decreto, che da qui non si legge (servono gazzettaufficiale.it o
  normattiva.it nella rete dell'ambiente). Avviati procedura civile L2 e
  procedura penale L2.

- **12 dicembre, 10:30-12:30** — Completati civile L2 (2 errori, 10
  precisazioni), penale L2 (17 domande corrette) e procedura civile L2
  (20 domande corrette). Avviati amministrativo L2, procedura penale L2,
  civile L3, penale L3.
- **12-16 dicembre** — Limiti di utilizzo, compreso quello settimanale
  (azzerato il 16 alle 02:00).
- **16 dicembre, ~19:50** — Procedura penale L2 completata (17 domande
  corrette). File rivisti e nei limiti (lunga ≤35%, corta ≤30%): civile,
  penale, procedura civile, procedura penale e amministrativo L1 e L2,
  deontologia L1. Su tutta la banca la risposta esatta più lunga è scesa
  al 69%.
- **16-17 dicembre** — Completati civile L3 (8 errori, 40
  precisazioni), penale L3 (23), procedura penale L3 (25), amministrativo
  L3 (15 errori, 45 precisazioni), procedura civile L3 (36), civile L4
  (17), procedura civile L4 (37) e penale L4 (27). Avviati
  amministrativo L4, procedura penale L4, deontologia L2 e previdenza
  forense (L1-L4) con le modifiche deontologiche 2025. Poi di nuovo il
  limite.
- **18 dicembre, 22:25** — Ripresi i quattro revisori. File rivisti e
  nei limiti: 19, con 2.959 domande. Su tutta la banca (5.068 domande)
  la risposta esatta più lunga è scesa al 51%.

## Per chi riprende

Parti dal punto 2. Leggi `docs/audit/domande/ISTRUZIONI.md`, poi un file
alla volta: `node scripts/verifica-domande.mjs --lunghezza <file>` deve
passare prima del commit. Ordine consigliato: le materie obbligatorie
(civile, penale, procedure, amministrativo, deontologia), livello 1 per
primo, perché sono le domande che vede chi prova l'app.
