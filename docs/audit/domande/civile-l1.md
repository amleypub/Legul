# Registro di revisione — `src/data/questions/civile-l1.ts`

Revisione all’11 dicembre 2026 secondo `ISTRUZIONI.md`: 158 domande di
diritto civile, livello 1. Tutte le domande sono state controllate per
chiave, spiegazione, attualità e chiarezza; 111 sono state modificate,
quasi sempre nei soli distrattori. Nessun `id`, `materia`, `difficolta`
o `rispostaCorretta` è cambiato.

## Domande con errori di contenuto corretti

| id | problema | correzione | fonte |
|---|---|---|---|
| civ-l1-062 | La risposta esatta diceva che il creditore può rifiutare l’adempimento del terzo «solo se» ha interesse all’esecuzione personale del debitore: falso, può rifiutarlo anche se il debitore gli ha manifestato la sua opposizione | Risposta riformulata sul testo del comma 1 («anche contro la volontà del creditore, se questi non ha interesse…»); spiegazione con entrambi i casi di rifiuto | art. 1180, commi 1 e 2, c.c. |
| civ-l1-105 | La risposta esatta definiva «familiare» solo coniuge, parenti entro il terzo grado e affini entro il secondo, e la spiegazione rinviava all’art. 230-ter c.c. come se fosse vigente: la Corte costituzionale ha incluso il convivente di fatto fra i familiari dell’art. 230-bis e ha dichiarato illegittimo l’art. 230-ter | Risposta esatta con il convivente di fatto; la vecchia definizione è diventata un distrattore («con esclusione del convivente di fatto»); spiegazione riscritta | Corte cost. 25 luglio 2024, n. 148 (G.U. 31 luglio 2024) |
| civ-l1-117 | La risposta esatta diceva che le servitù non apparenti si costituiscono «soltanto per contratto o per testamento», dimenticando la costituzione coattiva | Risposta riformulata sul testo dell’art. 1061 (niente usucapione né destinazione del padre di famiglia); spiegazione con l’art. 1031 | artt. 1031 e 1061 c.c. |

## Precisazioni minori (chiave giusta, testo migliorabile)

| id | problema | intervento | fonte |
|---|---|---|---|
| civ-l1-007 | La domanda chiedeva il modo «oggi» di acquisto della personalità senza riserve, ma gli enti del Terzo settore possono acquistarla anche con l’iscrizione al RUNTS | Aggiunto «di regola» nella domanda; spiegazione integrata con l’art. 22 d.lgs. 117/2017 e con l’abrogazione dell’art. 12 c.c. | art. 1 D.P.R. 361/2000; art. 22 d.lgs. 117/2017 |
| civ-l1-081 | La domanda sui termini di denuncia dei vizi non precisava la fonte, mentre nella vendita al consumatore valgono termini diversi (codice del consumo) | Aggiunto «Secondo il codice civile» | art. 1495 c.c. |
| civ-l1-155 | La risposta esatta riferiva il «salvo che sia disposto altrimenti» sia all’interruzione sia alla sospensione; la riserva vale solo per la sospensione | Risposta riformulata: niente interruzione né, salvo diversa disposizione, sospensione | art. 2964 c.c. |
| civ-l1-136 | Spiegazione | Aggiunto il limite delle somme riscosse in caso di più assicurazioni, ora oggetto di un distrattore | art. 1910, comma 3, c.c. |

## Domande dubbie lasciate com’erano

| id | dubbio |
|---|---|
| civ-l1-106 | La spiegazione dice, in termini generali, che dopo la l. 55/2015 la comunione si scioglie «già nella fase iniziale» della separazione. Il testo dell’art. 191, comma 2, c.c. parla ancora dell’autorizzazione a vivere separati data dal «presidente del tribunale», figura che il rito unificato della riforma Cartabia (d.lgs. 149/2022) ha superato. Non ho trovato una fonte certa su un’eventuale modifica del testo: la spiegazione resta generica e corretta nella sostanza, ma conviene verificarla su Normattiva prima di aggiungere dettagli. |

## Lunghezza delle opzioni

Prima della revisione la risposta esatta era l’unica opzione più lunga nel
68% delle domande (108 su 158). I distrattori sono stati riscritti con lo
stesso registro tecnico della risposta esatta, ciascuno sbagliato per una
ragione precisa (termine o durata diversa, articolo vicino, istituto
confinante: inabilitazione e amministrazione di sostegno accanto
all’interdizione, delegazione ed espromissione accanto all’accollo, e
così via). In alcune domande la risposta esatta è stata asciugata senza
perdere precisione (032, 042, 057, 068, 073, 078, 086, 091, 097, 107, 111, 127,
135, 140, 157).

Dopo la revisione (`node scripts/verifica-domande.mjs --lunghezza`):

- risposta esatta più lunga delle altre: **22%** (34 domande su 158);
- risposta esatta più corta delle altre: 25%, quindi nessun indizio
  rovesciato;
- risposte esatte per posizione A-D: 25% ciascuna (invariate).
