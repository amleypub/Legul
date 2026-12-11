import type { Traccia } from '../types';

/**
 * Archivio delle tracce d’esame. Due elenchi, tenuti distinti di proposito.
 *
 * `prove`: le tracce realmente assegnate. Sono le tre prove scritte del
 * 2017-2019 (parere civile e parere penale con due tracce ciascuno, atto a
 * scelta fra civile, penale e amministrativo) e il solo atto del 2023-2025.
 * Nel 2020, 2021 e 2022 non ci sono state prove scritte: l’esame si è
 * svolto con un doppio orale (d.l. 31/2021; per il 2022 art. 39-bis d.l.
 * 73/2022 e D.M. 16 settembre 2022), e un test impedisce di collocarci una
 * prova. I testi sono riassunti scritti da noi sulle ricostruzioni
 * pubblicate dopo ogni prova (Altalex, Scuola di Legge, Cammino Diritto e
 * altre, elencate in `docs/audit/fonti/tracce-ufficiali.md`); le frasi fra
 * « » sono riportate testualmente da quelle fonti. Le tracce di cui le fonti
 * non concordano sui fatti (atto civile e amministrativo 2018, atto civile
 * e penale 2019, atto penale 2017) restano fuori finché non si trova il
 * testo.
 *
 * `esercizi`: tracce scritte da noi sul modello della prova, ognuna con il
 * suo svolgimento. In passato erano presentate come prove assegnate in
 * sessioni precise, ma nessuna corrispondeva alla prova reale, e tre erano
 * collocate nel 2022, che di prove scritte non ne ha avute. Gli id restano
 * quelli di allora perché li usano gli svolgimenti e le tracce già lette
 * dagli utenti.
 *
 * Quando si trova il testo ufficiale integrale di una prova, lo si incolla
 * in `testo` e si imposta:
 *   testoUfficiale: true,
 *   fonte: 'https://www.giustizia.it/...',
 * I testi delle tracce sono atti ufficiali dello Stato e come tali sono
 * liberamente riproducibili (art. 5 l. 633/1941).
 */
const prove: Traccia[] = [
  // ——— 2025: prova scritta unica, 11 dicembre 2025 ———
  {
    id: 'prova-2025-atto-civile',
    anno: 2025,
    sessione: 'Sessione 2025 (prova scritta – 11 dicembre 2025)',
    tipo: 'Atto di diritto civile',
    titolo: 'Caduta da una passerella sull’arenile: la difesa del Comune',
    argomenti: [
      'Cose in custodia (art. 2051 c.c.)',
      'Legittimazione passiva della P.A.',
      'Caso fortuito',
      'Danno da perdita del congiunto',
    ],
    testo:
      'Un uomo di 78 anni cade da una passerella instabile, collocata lungo il muro perimetrale della strada comunale e sovrapposta all’arenile, e muore dopo alcuni giorni di ricovero. Gli eredi convengono il Comune davanti al Tribunale e chiedono il risarcimento del danno per la perdita del congiunto e per le sofferenze da lui patite prima del decesso.\n\n' +
      'Il Comune sostiene di non aver mai allestito la passerella, realizzata da ignoti poco prima del sinistro, a sua insaputa e su suolo demaniale; di averne avuto notizia solo dopo il fatto; e che all’arenile si accedeva anche da un altro varco, dotato di idonee segnalazioni.\n\n' +
      'Il candidato, assunte le vesti del legale del Comune, rediga l’atto difensivo, soffermandosi sugli istituti e sulle questioni sottese al caso.',
  },
  {
    id: 'prova-2025-atto-penale',
    anno: 2025,
    sessione: 'Sessione 2025 (prova scritta – 11 dicembre 2025)',
    tipo: 'Atto di diritto penale',
    titolo: 'Irruzione in casa e reazione con il coltello',
    argomenti: [
      'Legittima difesa domiciliare (art. 52 c.p.)',
      'Eccesso colposo (art. 55 c.p.)',
      'Lesioni personali gravi',
      'Proporzione fra offesa e difesa',
    ],
    testo:
      'Caio, disarmato ma con evidenti intenti aggressivi, fa irruzione nell’abitazione di Tizio sfondando la porta e lo aggredisce con calci e pugni. Tizio, fisicamente più robusto, reagisce con un coltello e colpisce Caio, procurandogli ferite da taglio che lo pongono in pericolo di vita.\n\n' +
      'In primo grado Tizio è condannato per lesioni personali gravi, con esclusione della legittima difesa domiciliare.\n\n' +
      '«Assuma il candidato le vesti di difensore di Tizio» e rediga l’atto ritenuto più idoneo.',
  },
  {
    id: 'prova-2025-atto-amministrativo',
    anno: 2025,
    sessione: 'Sessione 2025 (prova scritta – 11 dicembre 2025)',
    tipo: 'Atto di diritto amministrativo',
    titolo: 'Il padre chiede la carriera universitaria della figlia',
    argomenti: [
      'Accesso ai documenti (artt. 22 ss. l. 241/1990)',
      'Accesso difensivo e riservatezza (art. 24, comma 7)',
      'Rito dell’accesso (art. 116 c.p.a.)',
      'Mantenimento del figlio maggiorenne',
    ],
    testo:
      'Tizio, padre di una figlia ormai trentenne, chiede all’Università di R., ai sensi degli artt. 22 ss. l. 241/1990, i documenti sul percorso universitario della figlia: iscrizione, esami sostenuti con date e voti, eventuale conseguimento della laurea. Gli servono per verificare se persista il suo obbligo di mantenimento.\n\n' +
      'L’Università nega l’accesso, ritenendo prevalente la riservatezza della figlia. Richiama l’art. 24 l. 241/1990 e il regolamento di ateneo, secondo cui gli atti sul curriculum studiorum e sulla vita privata degli studenti sono accessibili solo con il consenso dell’interessato.\n\n' +
      'Il candidato, assunte le vesti del difensore di Tizio, rediga l’atto giudiziario ritenuto più idoneo.',
  },

  // ——— 2024: prova scritta unica, 10 dicembre 2024 ———
  {
    id: 'prova-2024-atto-civile',
    anno: 2024,
    sessione: 'Sessione 2024 (prova scritta – 10 dicembre 2024)',
    tipo: 'Atto di diritto civile',
    titolo: 'Infiltrazioni dal tetto rifatto: appaltatore e direttore dei lavori',
    argomenti: [
      'Appalto',
      'Vizi dell’opera (artt. 1667-1669 c.c.)',
      'Responsabilità del direttore dei lavori',
      'Materiali forniti dal committente',
    ],
    testo:
      '«Tizio affida a Caio i lavori di rifacimento integrale della copertura della sua abitazione, consistente in una villa unifamiliare con tetto a falde, che è da tempo affetto da numerose infiltrazioni. Tizio nomina Sempronio Direttore dei Lavori, con compiti sia di progettazione sia di vigilanza sulla corretta esecuzione dei lavori.» Le parti convengono che la fornitura dei materiali sia a carico del committente.\n\n' +
      'Terminati i lavori, le infiltrazioni persistono, per un difetto del materiale e per vizi di progettazione e di esecuzione. Tizio vuole ottenere il ripristino a regola d’arte della copertura e il risarcimento dei danni.\n\n' +
      '«Il candidato, assunte le vesti del legale di Tizio, rediga l’atto più adeguato per tutelare le ragioni del proprio assistito in giudizio.»',
  },
  {
    id: 'prova-2024-atto-penale',
    anno: 2024,
    sessione: 'Sessione 2024 (prova scritta – 10 dicembre 2024)',
    tipo: 'Atto di diritto penale',
    titolo: 'La madre che crede morto il figlio',
    argomenti: [
      'Omicidio volontario',
      'Errore sul fatto e dolo',
      'Omicidio preterintenzionale e art. 586 c.p.',
      'Atto di appello',
    ],
    testo:
      'Tizia schiaffeggia il figlio di due anni, che batte la testa contro la sponda del lettino. Credendolo morto, lo chiude in un sacchetto di plastica e lo nasconde nell’armadio. L’autopsia accerta che il bambino è morto per asfissia: era ancora vivo quando è stato chiuso nel sacchetto.\n\n' +
      'La Corte d’assise condanna Tizia all’ergastolo per omicidio volontario aggravato.\n\n' +
      'Il candidato, assunte le vesti del difensore di Tizia, rediga l’atto di appello.',
  },
  {
    id: 'prova-2024-atto-amministrativo',
    anno: 2024,
    sessione: 'Sessione 2024 (prova scritta – 10 dicembre 2024)',
    tipo: 'Atto di diritto amministrativo',
    titolo: 'Raggruppamento, affitto d’azienda e revoca dell’aggiudicazione',
    argomenti: [
      'Contratti pubblici',
      'Raggruppamento temporaneo di imprese',
      'Modifiche soggettive del raggruppamento',
      'Revoca dell’aggiudicazione',
    ],
    testo:
      'Il Comune di Zeta bandisce una gara per l’affidamento del servizio di refezione scolastica, alla quale partecipano due raggruppamenti temporanei di imprese, RTI Omega e RTI Delta. L’appalto è aggiudicato a RTI Omega.\n\n' +
      'Prima della stipula del contratto, la mandante Alfa di RTI Omega conclude con la società Iota un contratto di affitto d’azienda e chiede al Comune di riconoscere Iota come subentrante nel raggruppamento. Il Comune nega il subentro, revoca l’aggiudicazione a RTI Omega e aggiudica l’appalto a RTI Delta.\n\n' +
      'Il candidato, assunte le vesti del legale di RTI Omega, rediga l’atto ritenuto più idoneo a tutelarne le ragioni in giudizio.',
  },

  // ——— 2023: prova scritta unica, 12 dicembre 2023 ———
  {
    id: 'prova-2023-atto-civile',
    anno: 2023,
    sessione: 'Sessione 2023 (prova scritta – 12 dicembre 2023)',
    tipo: 'Atto di diritto civile',
    titolo: 'Autorimessa allagata e sfratto per morosità',
    argomenti: [
      'Locazione non abitativa',
      'Sfratto per morosità',
      'Eccezione di inadempimento (art. 1460 c.c.)',
      'Domanda riconvenzionale e chiamata del terzo',
    ],
    testo:
      'Tizio è conduttore di un immobile destinato a uso diverso dall’abitazione, nel quale esercita un’attività di autorimessa. Due mesi prima, per il rigurgito di liquami da uno dei tombini del pavimento, il locale si è interamente allagato; dopo il sopralluogo dei Vigili del fuoco è stato dichiarato inagibile fino al completo ripristino delle condutture.\n\n' +
      'Tizio vuole mantenere in vita il contratto, ma senza pagare il canone mentre l’azienda è inattiva, e non ha versato le ultime due mensilità. Il locatore gli notifica intimazione di sfratto per morosità con citazione per la convalida.\n\n' +
      '«Il candidato rediga la comparsa di costituzione e risposta per la parte intimata, valutando altresì l’esperibilità di azione riconvenzionale nei confronti dell’intimante e dei terzi.»',
  },
  {
    id: 'prova-2023-atto-penale',
    anno: 2023,
    sessione: 'Sessione 2023 (prova scritta – 12 dicembre 2023)',
    tipo: 'Atto di diritto penale',
    titolo: 'Il medico che cura il latitante',
    argomenti: [
      'Favoreggiamento personale (art. 378 c.p.)',
      'Aggravante mafiosa',
      'Gravi indizi di colpevolezza',
      'Esigenze cautelari',
    ],
    testo:
      'Tizio, primario ortopedico di un ospedale pubblico di Napoli, è raggiunto da un’ordinanza con cui il giudice per le indagini preliminari dispone nei suoi confronti la custodia cautelare in carcere per favoreggiamento personale aggravato.\n\n' +
      'Secondo l’accusa, Tizio «aveva gratuitamente e riservatamente assistito in tale struttura un pericoloso e celebre capo di una cosca camorristica latitante», conoscendone l’identità, senza annotare la visita nei documenti dell’ospedale.\n\n' +
      '«Il candidato, assunte le vesti del difensore del sanitario indagato, rediga l’atto stimato opportuno.»',
  },
  {
    id: 'prova-2023-atto-amministrativo',
    anno: 2023,
    sessione: 'Sessione 2023 (prova scritta – 12 dicembre 2023)',
    tipo: 'Atto di diritto amministrativo',
    titolo: 'Interdittiva antimafia fondata su elementi risalenti',
    argomenti: [
      'Interdittiva antimafia (artt. 84 e 91 d.lgs. 159/2011)',
      'Attualità del pericolo di infiltrazione',
      'Rilievo dei proscioglimenti',
      'Tutela cautelare',
    ],
    testo:
      'Il 10 giugno 2023 la Prefettura di Palermo emette, ai sensi degli artt. 91 ss. d.lgs. 159/2011, un’informazione interdittiva antimafia nei confronti di Alpha S.r.l., società attiva nell’edilizia pubblica e privata e partecipata in parti uguali dai fratelli Tizio e Caio.\n\n' +
      'Il provvedimento si fonda su un precedente provvedimento del 20 maggio 2016, adottato nell’ambito di un’operazione antimafia, da cui era derivata una misura interdittiva dell’attività d’impresa a carico dei due fratelli; richiama inoltre vicende penali concluse con il proscioglimento dei soci, anche dal reato di cui all’art. 416-bis c.p. Gli elementi indiziari sono dunque risalenti nel tempo.\n\n' +
      'Il candidato, assunte le vesti del legale della società, rediga l’atto giudiziario ritenuto più idoneo a tutelarne gli interessi.',
  },

  // ——— 2019: parere civile 10 dicembre, parere penale 11, atto 12 ———
  {
    id: 'prova-2019-parere-civile-1',
    anno: 2019,
    sessione: 'Sessione 2019 (parere civile – 10 dicembre 2019), traccia 1',
    tipo: 'Parere di diritto civile',
    titolo: 'Leasing, inadempimento e regresso del garante',
    argomenti: [
      'Leasing finanziario',
      'Risoluzione per inadempimento (art. 1526 c.c.)',
      'Fideiussione e regresso (art. 1950 c.c.)',
    ],
    testo:
      'Un imprenditore fa acquistare da una società di leasing un macchinario e lo prende in locazione finanziaria. A fronte del suo inadempimento nel pagamento dei canoni, il garante paga i canoni residui rimasti insoluti e agisce poi in regresso.\n\n' +
      'Il candidato rediga motivato parere sulle questioni sottese al caso, indicando la linea più utile per la parte assistita.',
  },
  {
    id: 'prova-2019-parere-civile-2',
    anno: 2019,
    sessione: 'Sessione 2019 (parere civile – 10 dicembre 2019), traccia 2',
    tipo: 'Parere di diritto civile',
    titolo: 'Il preventivo corretto a penna',
    argomenti: [
      'Formazione del contratto',
      'Proposta e controproposta (art. 1326 c.c.)',
      'Preventivo di spesa',
      'Appalto',
    ],
    testo:
      'Un imprenditore edile si dichiara disponibile a eseguire personalmente alcuni lavori e predispone un preventivo di 45.000 euro. Il destinatario lo modifica a penna, indicando un corrispettivo di 35.000 euro, e lo restituisce.\n\n' +
      'Il candidato rediga motivato parere sulle questioni sottese al caso.',
  },
  {
    id: 'prova-2019-parere-penale-1',
    anno: 2019,
    sessione: 'Sessione 2019 (parere penale – 11 dicembre 2019), traccia 1',
    tipo: 'Parere di diritto penale',
    titolo: 'Sorveglianza in azienda, colluttazione e colpo di pistola',
    argomenti: [
      'Legittima difesa putativa (art. 59, comma 4, c.p.)',
      'Errore colposo sulla scriminante',
      'Omicidio colposo',
      'Sottrazione della pen drive',
    ],
    testo:
      'Tizio, dipendente di una multinazionale, riceve dal superiore Mevio l’incarico di sorvegliare il collega Caio, per evitare che divulghi segreti aziendali ai concorrenti. «Un giorno Tizio segue Caio nei locali dove è in corso di svolgimento una convention e nota che lo stesso, dopo essersi appartato con due persone, consegna loro una pen drive e ne riceve in cambio una busta.»\n\n' +
      'Tizio interviene bruscamente e ne nasce una colluttazione. Credendo di scorgere un’arma puntata contro di sé, impugna la pistola che detiene legalmente ed esplode un colpo verso Caio, che muore. Poi si allontana portando con sé la pen drive caduta a terra.\n\n' +
      'Il candidato, assunte le vesti del legale di Tizio, rediga motivato parere individuando i reati configurabili e la linea difensiva più utile.',
  },
  {
    id: 'prova-2019-parere-penale-2',
    anno: 2019,
    sessione: 'Sessione 2019 (parere penale – 11 dicembre 2019), traccia 2',
    tipo: 'Parere di diritto penale',
    titolo: 'Foto intime chieste a una tredicenne in chat',
    argomenti: [
      'Pornografia minorile (art. 600-ter c.p.)',
      'Adescamento di minorenni (art. 609-undecies c.p.)',
      'Tentativo',
    ],
    testo:
      '«Il diciannovenne Caio conosce su facebook la tredicenne Mevia e tra i due inizia una fitta corrispondenza via chat, senza che mai avvenga un incontro effettivo. Caio, dopo qualche tempo, chiede a Mevia di inviargli delle foto in cui lei mostri le sue parti intime.»\n\n' +
      'La madre della ragazza scopre la corrispondenza e denuncia Caio.\n\n' +
      'Il candidato rediga motivato parere sulla responsabilità penale di Caio.',
  },
  {
    id: 'prova-2019-atto-amministrativo',
    anno: 2019,
    sessione: 'Sessione 2019 (atto giudiziario – 12 dicembre 2019)',
    tipo: 'Atto di diritto amministrativo',
    titolo: 'Esclusione dalla gara per gli oneri di sicurezza non indicati',
    argomenti: ['Contratti pubblici', 'Oneri di sicurezza aziendali', 'Soccorso istruttorio'],
    testo:
      '«L’impresa Alfa partecipa nel 2019 a una procedura di gara sopra la soglia comunitaria indetta da una AUSL, per il servizio di raccolta e smaltimento di rifiuti sanitari pericolosi.» Alfa è esclusa perché nell’offerta non ha indicato separatamente gli oneri per la sicurezza aziendale, e la stazione appaltante non ammette il soccorso istruttorio.\n\n' +
      'Il candidato, assunte le vesti del legale di Alfa, rediga l’atto giudiziario ritenuto più idoneo.',
  },

  // ——— 2018: parere civile 11 dicembre, parere penale 12, atto 13 ———
  {
    id: 'prova-2018-parere-civile-1',
    anno: 2018,
    sessione: 'Sessione 2018 (parere civile – 11 dicembre 2018), traccia 1',
    tipo: 'Parere di diritto civile',
    titolo: '«Villa Adelaide»: l’usucapione contro chi ha trascritto',
    argomenti: [
      'Usucapione (art. 1158 c.c.)',
      'Trascrizione (artt. 2643-2644 c.c.)',
      'Opponibilità all’acquirente',
    ],
    testo:
      '«Tizio, residente nel comune di Alfa, è proprietario di un immobile denominato “Villa Adelaide”, sito nella nota località balneare del comune di Beta.» Tizio vende la villa a Sempronio, che trascrive l’atto di acquisto il 20 ottobre 2009.\n\n' +
      'Quando si reca a Beta per prendere possesso dell’immobile, Sempronio vi trova Caio, che gli nega l’accesso e fa valere l’usucapione maturata in suo favore.\n\n' +
      'Il candidato rediga motivato parere sull’opponibilità a Sempronio dell’acquisto di Caio.',
  },
  {
    id: 'prova-2018-parere-civile-2',
    anno: 2018,
    sessione: 'Sessione 2018 (parere civile – 11 dicembre 2018), traccia 2',
    tipo: 'Parere di diritto civile',
    titolo: 'Il debito di poker contratto da ubriaco',
    argomenti: [
      'Debiti di gioco (art. 1933 c.c.)',
      'Incapacità naturale (art. 428 c.c.)',
      'Obbligazioni naturali',
    ],
    testo:
      'Durante una partita di poker in cui tutti i partecipanti hanno bevuto molto whisky, Tizio perde 1.000 euro con Caio e non riesce a pagarli.\n\n' +
      '«Il candidato, assunte le vesti del legale di Tizio, rediga motivato parere esaminando le questioni sottese al caso ed individuando le varie possibilità di tutela offerte dall’ordinamento.»',
  },
  {
    id: 'prova-2018-parere-penale-1',
    anno: 2018,
    sessione: 'Sessione 2018 (parere penale – 12 dicembre 2018), traccia 1',
    tipo: 'Parere di diritto penale',
    titolo: 'Maternità surrogata all’estero',
    argomenti: [
      'Surrogazione di maternità (art. 12, comma 6, l. 40/2004)',
      'Reato commesso all’estero (art. 9 c.p.)',
      'Riforma della l. 169/2024',
    ],
    testo:
      'Una coppia sposata da circa dieci anni e residente in Italia si reca all’estero, in un Paese dove la pratica è consentita dalla legge, per ricorrere alla fecondazione eterologa e alla gravidanza per surrogazione. L’embrione è trasferito nell’utero di una terza donna, maggiorenne e volontaria, che porta a termine la gravidanza.\n\n' +
      'Il candidato, assunte le vesti del legale della coppia, «premessi cenni sulla punibilità in Italia del reato commesso [all’estero], rediga motivato parere esaminando le questioni giuridiche sottese al caso in esame».\n\n' +
      'Chi la svolge oggi deve tenere conto della l. 4 novembre 2024, n. 169, che rende punibile in Italia la surrogazione di maternità commessa all’estero dal cittadino italiano.',
  },
  {
    id: 'prova-2018-parere-penale-2',
    anno: 2018,
    sessione: 'Sessione 2018 (parere penale – 12 dicembre 2018), traccia 2',
    tipo: 'Parere di diritto penale',
    titolo: 'La sorella che sostiene l’esame al posto dell’altra',
    argomenti: [
      'Sostituzione di persona (art. 494 c.p.)',
      'Falsità negli esami pubblici (l. 475/1925)',
      'Truffa',
      'Concorso apparente di norme',
    ],
    testo:
      'Caia deve sostenere le prove del concorso per la carriera diplomatica, ma non conosce adeguatamente l’inglese. Convince la sorella Tizia a sostituirla nella relativa prova, promettendole in cambio i preziosi orecchini di diamanti ereditati dalla nonna comune. Tizia si presenta all’esame al posto della sorella e consegna l’elaborato.\n\n' +
      'Il candidato, assunte le vesti del legale di Tizia, rediga motivato parere illustrando le conseguenze penali della sua condotta.',
  },
  {
    id: 'prova-2018-atto-penale',
    anno: 2018,
    sessione: 'Sessione 2018 (atto giudiziario – 13 dicembre 2018)',
    tipo: 'Atto di diritto penale',
    titolo: 'Il cane aggredito ai giardini pubblici',
    argomenti: [
      'Uccisione di animali (art. 544-bis c.p.)',
      'Necessità della condotta',
      'Stato di necessità (art. 54 c.p.)',
    ],
    testo:
      '«In data 9 febbraio 2016 Tizio si trova nei giardini pubblici del Comune di Alfa con il proprio cane di piccola taglia tenuto a guinzaglio.» Il cane viene aggredito da un cane di grossa taglia, e Tizio reagisce uccidendo l’aggressore.\n\n' +
      'Tizio è condannato per il reato di cui all’art. 544-bis c.p. e si rivolge a un difensore.\n\n' +
      'Il candidato, assunte le vesti del difensore di Tizio, rediga l’atto ritenuto più idoneo.',
  },

  // ——— 2017: parere civile 12 dicembre, parere penale 13, atto 14 ———
  {
    id: 'prova-2017-parere-civile-1',
    anno: 2017,
    sessione: 'Sessione 2017 (parere civile – 12 dicembre 2017), traccia 1',
    tipo: 'Parere di diritto civile',
    titolo: 'Nuda proprietà in cambio di assistenza',
    argomenti: [
      'Contratto di mantenimento (vitalizio assistenziale)',
      'Aleatorietà',
      'Nuda proprietà e usufrutto',
    ],
    testo:
      'Caia, di 86 anni, e la nipote Mevia, di 43, stipulano con l’assistenza di un notaio un contratto con il quale Caia trasferisce a Mevia la nuda proprietà di un appartamento, riservandosi l’usufrutto, a fronte di prestazioni di assistenza a carico della nipote.\n\n' +
      'Il candidato, assunte le vesti del legale di Caia, rediga motivato parere illustrando le questioni sottese al caso e le azioni esperibili a tutela dell’assistita.',
  },
  {
    id: 'prova-2017-parere-civile-2',
    anno: 2017,
    sessione: 'Sessione 2017 (parere civile – 12 dicembre 2017), traccia 2',
    tipo: 'Parere di diritto civile',
    titolo: 'Il concepito e la perdita del congiunto',
    argomenti: [
      'Soggettività del concepito',
      'Danno da perdita del rapporto parentale',
      'Nesso di causalità',
    ],
    testo:
      'Un figlio è già concepito, ma non ancora nato, quando un suo prossimo congiunto muore per il fatto illecito di un terzo. Si chiede se, una volta nato, possa ottenere il risarcimento del danno per la perdita del congiunto.\n\n' +
      'Il candidato, premessi brevi cenni sulla condizione giuridica del concepito, rediga motivato parere.',
  },
  {
    id: 'prova-2017-parere-penale-1',
    anno: 2017,
    sessione: 'Sessione 2017 (parere penale – 13 dicembre 2017), traccia 1',
    tipo: 'Parere di diritto penale',
    titolo: 'L’amministratrice di sostegno e l’anziano malato',
    argomenti: [
      'Abbandono di persone incapaci (art. 591 c.p.)',
      'Amministrazione di sostegno',
      'Posizione di garanzia',
    ],
    testo:
      'Caia è amministratrice di sostegno dell’anziano Tizio, affetto da demenza senile di tipo Alzheimer. Si discute della sua responsabilità penale per le condotte tenute nei confronti del beneficiario.\n\n' +
      '«Il candidato, assunte le vesti del legale di Caia, premessi i brevi cenni sul reato di abbandono di persone incapaci, rediga motivato parere esaminando le questioni sottese al caso in esame.»',
  },
  {
    id: 'prova-2017-parere-penale-2',
    anno: 2017,
    sessione: 'Sessione 2017 (parere penale – 13 dicembre 2017), traccia 2',
    tipo: 'Parere di diritto penale',
    titolo: 'Entra con l’inganno in casa di un anziano',
    argomenti: [
      'Furto in abitazione (art. 624-bis c.p.)',
      'Truffa aggravata',
      'Procedibilità',
      'Misure cautelari',
    ],
    testo:
      'Tizio, pluripregiudicato per reati contro il patrimonio, carpisce con l’inganno il consenso di Mevio, pensionato di 75 anni, a entrare nella sua abitazione e, approfittando di un suo momento di distrazione, si impossessa di beni che gli appartengono.\n\n' +
      '«Il candidato, assunte le vesti del legale di Tizio, rediga motivato parere individuando i reati configurabili nel caso di specie e la relativa disciplina, anche in ordine alla procedibilità dell’azione penale e alla possibilità di applicazione di misura cautelare.»',
  },
  {
    id: 'prova-2017-atto-civile',
    anno: 2017,
    sessione: 'Sessione 2017 (atto giudiziario – 14 dicembre 2017)',
    tipo: 'Atto di diritto civile',
    titolo: 'La fattura non pagata dell’associazione non riconosciuta',
    argomenti: [
      'Associazione non riconosciuta',
      'Responsabilità di chi agisce per l’associazione (art. 38 c.c.)',
      'Obbligazioni dell’associazione',
    ],
    testo:
      'Tizio, agendo per un’associazione non riconosciuta, conclude con una società un contratto per la stampa di materiale promozionale. La fattura resta non pagata. Nel luglio 2017 la società, «preferendo non rivolgere istanze giudiziarie contro l’associazione, notifica a Tizio un atto di citazione per l’udienza del 25 gennaio 2018», chiedendone la condanna al pagamento.\n\n' +
      '«Il candidato, assunte le vesti del legale di Tizio, rediga l’atto giudiziario ritenuto più utile alla difesa del proprio assistito.»',
  },
  {
    id: 'prova-2017-atto-amministrativo',
    anno: 2017,
    sessione: 'Sessione 2017 (atto giudiziario – 14 dicembre 2017)',
    tipo: 'Atto di diritto amministrativo',
    titolo: 'Risarcimento dopo l’annullamento del titolo edilizio',
    argomenti: [
      'Risarcimento del danno da provvedimento illegittimo',
      'Annullamento del titolo edilizio',
      'Giurisdizione',
      'Colpa dell’amministrazione',
    ],
    testo:
      'Il Comune di Alfa aveva rilasciato a Tizio un titolo edilizio, poi annullato. Tizio ha proposto ricorso al TAR per ottenere la condanna del Comune al risarcimento del danno conseguente all’annullamento.\n\n' +
      'Il candidato, assunte le vesti del legale del Comune, rediga la memoria di costituzione in giudizio, facendo valere le ragioni dell’assistito sia in punto di giurisdizione sia nel merito.',
  },
];

/**
 * Esercizi scritti da noi sul modello della prova, ognuno con lo
 * svolgimento. Il campo `anno` non ha significato per gli esercizi: la
 * schermata li raccoglie in una sezione a parte, mai sotto un anno.
 */
const esercizi: Traccia[] = [
  {
    id: '2026-parere-amministrativo',
    anno: 2026,
    sessione: 'Esercizio sulla prova riformata (d.l. 100/2026)',
    tipo: 'Parere di diritto amministrativo',
    titolo: 'Parere motivato in materia di diritto amministrativo',
    esercizio: true,
    notaEsercizio:
      'Il parere in diritto amministrativo diventa possibile con il d.l. 100/2026 e fra le prove assegnate non ce n’è nessuno.',
    argomenti: ['SCIA', 'Poteri inibitori', 'Tutela del terzo', 'Autotutela'],
    testo:
      'Il candidato rediga motivato parere sulla questione sottopostagli.\n\n' +
      'Tizio è proprietario di un’abitazione confinante con il fondo di Caio. Il 10 marzo Caio presenta al Comune una segnalazione certificata di inizio attività per la sopraelevazione di un fabbricato accessorio posto lungo il confine, e avvia i lavori il giorno successivo.\n\n' +
      'Tizio si avvede dell’intervento a lavori iniziati e ritiene che l’opera violi le distanze legali e superi i limiti di altezza previsti dal regolamento edilizio. Il 5 maggio presenta al Comune un esposto documentato, chiedendo che venga inibita la prosecuzione dei lavori e ordinata la rimessione in pristino.\n\n' +
      'Il Comune non adotta alcun provvedimento e non risponde. I lavori proseguono e risultano ormai in fase avanzata.\n\n' +
      'Il candidato, assunte le vesti del legale di Tizio, rediga parere motivato illustrando la natura giuridica della segnalazione, i poteri esercitabili dall’amministrazione e i termini entro cui possono esserlo, nonché i rimedi esperibili dal terzo, indicando quale sia la via più conveniente e con quali prospettive.',
  },
  {
    id: '2023-atto-civile',
    anno: 2023,
    sessione: 'Esercizio sul modello dell’atto',
    esercizio: true,
    tipo: 'Atto di diritto civile',
    titolo: 'Atto in materia di diritto civile',
    argomenti: ['Responsabilità contrattuale', 'Inadempimento', 'Risarcimento del danno'],
    testo:
      'Il candidato, assunte le vesti del difensore, rediga l’atto giudiziario ritenuto più idoneo alla tutela del proprio assistito in una vicenda di inadempimento contrattuale.\n\n' +
      'Tizio ha concluso con la società Alfa un contratto avente ad oggetto la fornitura e posa in opera di serramenti per la propria abitazione, versando un cospicuo acconto. La società ha eseguito la prestazione con notevole ritardo e con vizi tali da rendere i beni inidonei all’uso. I solleciti bonari non hanno avuto esito.\n\n' +
      'Il candidato individui lo strumento processuale più opportuno, illustri le questioni sostanziali e processuali rilevanti (risoluzione per inadempimento, garanzia per vizi, risarcimento del danno, mezzi di prova) e rediga l’atto completo di conclusioni.',
  },
  {
    id: '2023-atto-penale',
    anno: 2023,
    sessione: 'Esercizio sul modello dell’atto',
    esercizio: true,
    tipo: 'Atto di diritto penale',
    titolo: 'Atto in materia di diritto penale',
    argomenti: ['Impugnazioni', 'Elemento soggettivo', 'Circostanze del reato'],
    testo:
      'Il candidato, assunte le vesti del difensore dell’imputato, rediga l’atto di impugnazione ritenuto più idoneo.\n\n' +
      'Caio è stato condannato in primo grado per un delitto contro il patrimonio; la sentenza ha ritenuto sussistente l’elemento soggettivo sulla base di elementi indiziari e ha negato le circostanze attenuanti generiche, senza motivare specificamente sul punto.\n\n' +
      'Il candidato individui i motivi di impugnazione proponibili (vizio di motivazione, erronea qualificazione giuridica, trattamento sanzionatorio), illustri la disciplina delle impugnazioni applicabile dopo la riforma Cartabia, anche quanto ai requisiti di forma a pena di inammissibilità, e rediga l’atto completo di richieste.',
  },
  {
    id: '2022-atto-civile',
    anno: 2022,
    sessione: 'Esercizio sul modello dell’atto',
    esercizio: true,
    tipo: 'Atto di diritto civile',
    titolo: 'Atto in materia di diritto civile',
    argomenti: ['Contratto preliminare', 'Esecuzione in forma specifica', 'Trascrizione'],
    testo:
      'Il candidato, assunte le vesti del difensore del promissario acquirente, rediga l’atto giudiziario più idoneo.\n\n' +
      'Sempronio ha stipulato un contratto preliminare di compravendita immobiliare versando una caparra confirmatoria. Alla data fissata per il rogito, il promittente venditore ha rifiutato di stipulare, adducendo pretestuosamente la sopravvenuta variazione del valore di mercato dell’immobile.\n\n' +
      'Il candidato esamini i rimedi esperibili (esecuzione in forma specifica ex art. 2932 c.c., risoluzione con ritenzione o richiesta del doppio della caparra ex art. 1385 c.c.), valuti l’opportunità della trascrizione della domanda giudiziale e rediga l’atto introduttivo completo.',
  },
  {
    id: '2022-atto-penale',
    anno: 2022,
    sessione: 'Esercizio sul modello dell’atto',
    esercizio: true,
    tipo: 'Atto di diritto penale',
    titolo: 'Atto in materia di diritto penale',
    argomenti: ['Misure cautelari', 'Riesame', 'Esigenze cautelari'],
    testo:
      'Il candidato, assunte le vesti del difensore dell’indagato, rediga l’atto ritenuto più idoneo.\n\n' +
      'Nei confronti di Mevio è stata applicata la misura della custodia cautelare in carcere per un reato contro la pubblica amministrazione. L’ordinanza valorizza esclusivamente la gravità del fatto, senza confrontarsi con gli elementi difensivi e con il tempo trascorso dai fatti contestati.\n\n' +
      'Il candidato illustri i presupposti applicativi delle misure cautelari personali (artt. 273, 274 e 275 c.p.p.), i principi di proporzionalità e attualità delle esigenze cautelari e rediga la richiesta di riesame ex art. 309 c.p.p. completa di motivi.',
  },
  {
    id: '2019-parere-civile',
    anno: 2019,
    sessione: 'Esercizio sul modello del parere',
    esercizio: true,
    tipo: 'Parere di diritto civile',
    titolo: 'Parere motivato in materia di diritto civile',
    argomenti: ['Successioni', 'Collazione', 'Donazione indiretta'],
    testo:
      'Il candidato rediga un parere motivato in materia successoria.\n\n' +
      'Il de cuius, in vita, ha corrisposto a uno dei figli somme di denaro utilizzate per l’acquisto di un immobile, intestato direttamente al figlio. Alla morte del genitore, gli altri coeredi chiedono che il valore dell’immobile sia conferito in collazione, mentre il beneficiario sostiene che oggetto dell’eventuale collazione sarebbe solo il denaro donato.\n\n' +
      'Il candidato, premessi brevi cenni sulla donazione indiretta e sull’istituto della collazione (artt. 737 ss. c.c.), esamini l’oggetto della collazione nella donazione indiretta di immobile alla luce della giurisprudenza di legittimità e concluda con la soluzione più favorevole al proprio assistito.',
  },
  {
    id: '2019-parere-penale',
    anno: 2019,
    sessione: 'Esercizio sul modello del parere',
    esercizio: true,
    tipo: 'Parere di diritto penale',
    titolo: 'Parere motivato in materia di diritto penale',
    argomenti: ['Reati contro il patrimonio', 'Truffa', 'Circonvenzione di incapace'],
    testo:
      'Il candidato rediga un parere motivato.\n\n' +
      'Tizio, approfittando della condizione di fragilità psichica di un’anziana vicina di casa, si fa consegnare ripetutamente somme di denaro prospettando investimenti in realtà inesistenti.\n\n' +
      'Il candidato, premessi brevi cenni sugli elementi costitutivi della truffa (art. 640 c.p.) e della circonvenzione di persone incapaci (art. 643 c.p.), esamini i criteri distintivi tra le due fattispecie elaborati dalla giurisprudenza, con particolare riguardo allo stato di vulnerabilità della persona offesa e all’induzione, e individui la qualificazione giuridica più corretta del fatto, valutando i profili sanzionatori e le strategie difensive.',
  },
  {
    id: '2018-parere-civile',
    anno: 2018,
    sessione: 'Esercizio sul modello del parere',
    esercizio: true,
    tipo: 'Parere di diritto civile',
    titolo: 'Parere motivato in materia di diritto civile',
    argomenti: ['Responsabilità sanitaria', 'Consenso informato', 'Danno non patrimoniale'],
    testo:
      'Il candidato rediga un parere motivato in materia di responsabilità sanitaria.\n\n' +
      'Un paziente, sottoposto a intervento chirurgico tecnicamente ben eseguito, lamenta di non essere stato adeguatamente informato dei rischi dell’operazione, dai quali è derivato un pregiudizio alla salute; sostiene che, se informato, avrebbe rifiutato l’intervento.\n\n' +
      'Il candidato, premessi brevi cenni sulla natura della responsabilità della struttura e del medico dopo la legge Gelli-Bianco (l. 24/2017) e sul fondamento del consenso informato (art. 32 Cost.; l. 219/2017), esamini l’autonoma risarcibilità della lesione del diritto all’autodeterminazione, l’onere della prova e la liquidazione del danno, e concluda nell’interesse del proprio assistito.',
  },
  {
    id: '2018-parere-penale',
    anno: 2018,
    sessione: 'Esercizio sul modello del parere',
    esercizio: true,
    tipo: 'Parere di diritto penale',
    titolo: 'Parere motivato in materia di diritto penale',
    argomenti: ['Concorso di persone', 'Desistenza', 'Recesso attivo'],
    testo:
      'Il candidato rediga un parere motivato.\n\n' +
      'Due soggetti pianificano un furto in abitazione; giunti sul posto, uno dei due si allontana prima dell’inizio dell’esecuzione, tentando anche di dissuadere il complice, che porta invece a termine la sottrazione.\n\n' +
      'Il candidato, premessi brevi cenni sul concorso di persone nel reato (art. 110 c.p.) e sulla disciplina della desistenza volontaria e del recesso attivo (art. 56, commi 3 e 4, c.p.), esamini i presupposti perché la desistenza operi in favore del concorrente, alla luce della giurisprudenza sulla necessità di neutralizzare il contributo già prestato, e individui la soluzione più favorevole all’assistito.',
  },
  {
    id: '2017-parere-civile',
    anno: 2017,
    sessione: 'Esercizio sul modello del parere',
    esercizio: true,
    tipo: 'Parere di diritto civile',
    titolo: 'Parere motivato in materia di diritto civile',
    argomenti: ['Garanzia per vizi', 'Compravendita', 'Prescrizione e decadenza'],
    testo:
      'Il candidato rediga un parere motivato in materia di compravendita.\n\n' +
      'L’acquirente di un bene scopre, a distanza di tempo dalla consegna, vizi che ne diminuiscono in modo apprezzabile il valore. Il venditore eccepisce la decadenza dalla garanzia per tardiva denuncia e la prescrizione dell’azione.\n\n' +
      'Il candidato, premessi brevi cenni sulla garanzia per i vizi della cosa venduta (artt. 1490 ss. c.c.), esamini i termini di decadenza e prescrizione ex art. 1495 c.c., la distinzione tra vizi, mancanza di qualità e aliud pro alio — con le diverse conseguenze in punto di rimedi esperibili — e concluda con la strategia più utile per l’assistito.',
  },
  {
    id: '2017-atto',
    anno: 2017,
    sessione: 'Esercizio sul modello dell’atto',
    esercizio: true,
    tipo: 'Atto di diritto civile',
    titolo: 'Atto giudiziario su quesito in materia di diritto civile',
    argomenti: ['Opposizione a decreto ingiuntivo', 'Prova scritta', 'Eccezioni'],
    testo:
      'Il candidato, assunte le vesti del difensore dell’ingiunto, rediga l’atto ritenuto più idoneo.\n\n' +
      'Una società ha ottenuto decreto ingiuntivo per il pagamento di fatture relative a merce che l’ingiunto assume mai consegnata e comunque affetta da vizi tempestivamente denunciati.\n\n' +
      'Il candidato rediga l’atto di citazione in opposizione a decreto ingiuntivo (artt. 645 ss. c.p.c.), illustrando il riparto dell’onere probatorio nel giudizio di opposizione, le eccezioni proponibili e l’eventuale istanza di sospensione della provvisoria esecutorietà ex art. 649 c.p.c.',
  },
  /*
    I due esercizi d'atto di diritto amministrativo.

    Furono scritti quando l'archivio non aveva nessuna traccia di
    amministrativo. Oggi le prove assegnate ci sono (atti 2017, 2019 e
    2023-2025), e questi restano come esercizi con lo svolgimento.
  */
  {
    id: '2023-atto-amministrativo',
    anno: 2023,
    sessione: 'Esercizio sul modello dell’atto',
    esercizio: true,
    tipo: 'Atto di diritto amministrativo',
    titolo: 'Atto in materia di diritto amministrativo',
    argomenti: ['Contratti pubblici', 'Illecito professionale grave', 'Tutela cautelare'],
    testo:
      'Il candidato, assunte le vesti del difensore, rediga l’atto giudiziario ritenuto più idoneo alla tutela dell’operatore economico assistito.\n\n' +
      'La società Alfa partecipa a una procedura aperta per l’affidamento di un appalto di servizi. La stazione appaltante la esclude richiamando un decreto che ha disposto il rinvio a giudizio del suo amministratore per un reato commesso nell’esecuzione di un precedente contratto pubblico, e qualificando il fatto come illecito professionale grave. Il provvedimento di esclusione dà atto della pendenza del procedimento penale ma non spiega perché quel fatto incida sull’affidabilità e sull’integrità della società, né considera le misure organizzative che Alfa aveva dichiarato in gara. Alfa era prima in graduatoria e l’aggiudicazione è stata nel frattempo disposta in favore della seconda classificata.\n\n' +
      'Il candidato individui il rimedio esperibile e il giudice competente, illustri le questioni sostanziali e processuali rilevanti — in particolare i presupposti dell’illecito professionale grave, l’onere motivazionale della stazione appaltante, il termine di impugnazione e la tutela cautelare — e rediga l’atto completo di conclusioni.',
  },
  {
    id: '2022-atto-amministrativo',
    anno: 2022,
    sessione: 'Esercizio sul modello dell’atto',
    esercizio: true,
    tipo: 'Atto di diritto amministrativo',
    titolo: 'Atto in materia di diritto amministrativo',
    argomenti: ['Autotutela', 'Affidamento del privato', 'Edilizia'],
    testo:
      'Il candidato, assunte le vesti del difensore, rediga l’atto giudiziario ritenuto più idoneo alla tutela del proprio assistito.\n\n' +
      'A Tizio è stato rilasciato un permesso di costruire per l’ampliamento di un immobile. Iniziati i lavori e sostenute spese rilevanti, a distanza di oltre due anni il Comune annulla d’ufficio il titolo, affermando che l’intervento eccedeva i limiti volumetrici consentiti. Il provvedimento non indica alcun interesse pubblico ulteriore rispetto al mero ripristino della legalità violata, non dà conto dell’affidamento maturato dal privato e non è stato preceduto da alcuna comunicazione. Tizio non ha reso dichiarazioni non veritiere in sede di istanza.\n\n' +
      'Il candidato individui il rimedio esperibile e il giudice competente, illustri le questioni sostanziali e processuali rilevanti — in particolare i limiti temporali e motivazionali dell’annullamento d’ufficio, la partecipazione al procedimento e le conseguenze della loro violazione — e rediga l’atto completo di conclusioni.',
  },
];

/** Tutte le tracce: prima le prove assegnate, poi gli esercizi. */
export const tracce: Traccia[] = [...prove, ...esercizi];

/** Solo le prove realmente assegnate. */
export const proveAssegnate: Traccia[] = prove;

/** Solo gli esercizi scritti da noi. */
export const eserciziTracce: Traccia[] = esercizi;

/** Anni delle prove assegnate, in ordine decrescente. Gli esercizi non hanno anno. */
export const anniDisponibili: number[] = [...new Set(prove.map((t) => t.anno))].sort(
  (a, b) => b - a
);

/** Le prove assegnate in un anno. */
export function tracceByAnno(anno: number): Traccia[] {
  return prove.filter((t) => t.anno === anno);
}
