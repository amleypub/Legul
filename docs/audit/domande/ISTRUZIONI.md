# Istruzioni per la revisione delle domande

Ogni revisore ha i propri file e non tocca quelli degli altri.

## Che cosa controllare, domanda per domanda

1. **La chiave.** L'opzione indicata da `rispostaCorretta` (indice da 0) è
   davvero corretta, e le altre tre sono inequivocabilmente sbagliate. Se
   due opzioni sono difendibili, la domanda va riscritta.
2. **La spiegazione.** È giusta, coerente con la chiave, e cita articoli
   e leggi esatti (numero dell'articolo, comma, numero e anno della legge).
3. **L'attualità all'11 dicembre 2026.** Nessuna norma abrogata o
   modificata trattata come vigente; nessuna riforma ignorata.
4. **La chiarezza.** Domanda univoca, italiano corretto, nessun indizio
   che regali la risposta (per esempio l'unica opzione lunga e precisa).

## Regole per le modifiche

- Si corregge solo ciò di cui si è sicuri, dopo averlo verificato. Nel
  dubbio non si cambia: si annota fra i dubbi.
- Non cambiano mai `id`, `materia`, `difficolta`.
- Sempre quattro opzioni distinte e non vuote.
- Una domanda superata dalla legge si riscrive sullo stesso argomento,
  aggiornata, con lo stesso `id`.
- Spostando la risposta esatta in un'altra posizione, si tiene la
  distribuzione del file fra 12% e 40% per posizione.
- Niente importi in euro nelle domande di previdenza e tributario (lo
  vietano i test); i testi unici tributari vanno collocati nel tempo
  (vedi `src/data/__tests__/tributario.test.ts`).
- Stile del file: apostrofo tipografico ’, virgolette « », nessun cambio
  di formattazione fuori dalle domande toccate.

## Verifica

    node scripts/verifica-domande.mjs <i tuoi file>

deve terminare senza problemi. Non serve `npm test`: altri revisori
stanno modificando altri file nello stesso momento.

## Registro

Per ogni file un registro in `docs/audit/domande/<nome-file>.md`:
le domande modificate (id, problema, correzione, fonte) e quelle
lasciate com'erano ma dubbie (id, dubbio).
