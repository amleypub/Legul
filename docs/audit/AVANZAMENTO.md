# Audit di Legul — registro dei progressi

Avviato l'11 dicembre 2026, su richiesta del titolare: sette ore di lavoro
continuo, con risvegli programmati ogni ora (ultimo alle 07:59 UTC).
Chi riprende il lavoro legge questo file e parte dal primo punto non
spuntato. Ogni blocco completato si committa e si pusha sul ramo
`claude/lawyer-exam-prep-app-kg95ro`.

## Piano

- [x] 0. Inventario: struttura della banca domande, test esistenti, schermata «Come funziona l'esame»
- [ ] 1. Ricerca: novità normative 2026 per materia, e modalità dell'esame (decreti, bandi, date, prove)
- [ ] 2. Revisione delle domande, materia per materia (5.039 domande in 57 file)
- [ ] 3. Domande nuove dove le riforme lo richiedono
- [ ] 4. Schermata dell'esame aggiornata con tutte le informazioni utili
- [ ] 5. Audit dell'app: codice, flussi, accessibilità, cose che bloccano la pubblicazione
- [ ] 6. Resoconto finale per il titolare (`docs/audit/RESOCONTO.md`)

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
