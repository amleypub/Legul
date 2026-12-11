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

## Per chi riprende

Parti dal punto 2. Leggi `docs/audit/domande/ISTRUZIONI.md`, poi un file
alla volta: `node scripts/verifica-domande.mjs --lunghezza <file>` deve
passare prima del commit. Ordine consigliato: le materie obbligatorie
(civile, penale, procedure, amministrativo, deontologia), livello 1 per
primo, perché sono le domande che vede chi prova l'app.
