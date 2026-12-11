import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { lezioneSbloccata, NOMI_UNITA, trovaLezione } from '../data/percorso';
import { useGamification } from '../gamification/GamificationContext';
import { Bottone } from '../components/Bottone';
import { Monolite } from '../components/Monolite';
import { EsecuzioneQuiz, type EsitoQuiz } from './EsecuzioneQuiz';
import { indietroOppureHome } from '../navigation/linking';
import type { RootStackScreenProps } from '../navigation/types';
import { colors, spacing, tintaMateria } from '../theme';

export { CUORI_INIZIALI } from './EsecuzioneQuiz';

export default function LezioneScreen({ route, navigation }: RootStackScreenProps<'Lezione'>) {
  const { materia, lezioneId } = route.params;
  const tinte = tintaMateria(materia);
  const { state, registraLezioneCompletata } = useGamification();

  const lezione = useMemo(() => trovaLezione(materia, lezioneId), [materia, lezioneId]);

  /*
    Lo sblocco si controlla anche qui, non solo sul percorso.

    Il percorso non lascia toccare una lezione chiusa, ma un link
    `legul://lezione/…` ci arriva senza passare di lì: bastava scriverlo
    per saltare tutte le lezioni precedenti. Si fotografa all'ingresso,
    così completare la lezione mentre la si fa non cambia la schermata.
  */
  const [aperta] = useState(
    () => lezione !== undefined && lezioneSbloccata(materia, lezioneId, state.lezioni)
  );

  const [iniziata, setIniziata] = useState(false);
  /** Alzata quando siamo noi a uscire (fine lezione o abbandono confermato). */
  const uscitaConsentita = useRef(false);

  /**
   * Chiede conferma prima di abbandonare una lezione già iniziata: le
   * risposte date non vengono salvate da nessuna parte, e prima bastava
   * sfiorare la X alla nona domanda su dieci per perdere tutto.
   *
   * Intercetta l'uscita e non solo il tocco sulla X, così vale anche per
   * il tasto indietro di Android e per il gesto di trascinamento su iOS.
   */
  useEffect(
    () =>
      navigation.addListener('beforeRemove', (e) => {
        if (uscitaConsentita.current || !iniziata) return;
        e.preventDefault();
        Alert.alert(
          'Vuoi uscire dalla lezione?',
          'Le risposte date finora andranno perse e la lezione ripartirà da capo.',
          [
            { text: 'Continua la lezione', style: 'cancel' },
            {
              text: 'Esci',
              style: 'destructive',
              onPress: () => {
                uscitaConsentita.current = true;
                navigation.dispatch(e.data.action);
              },
            },
          ]
        );
      }),
    [navigation, iniziata]
  );

  const onFine = useCallback(
    (esito: EsitoQuiz) => {
      uscitaConsentita.current = true;
      if (esito.fallita) {
        navigation.replace('EsitoLezione', {
          materia,
          lezioneId,
          fallito: true,
          corrette: esito.corrette,
          totale: esito.totale,
          stelle: 0,
          punti: esito.punti,
          messaggio: 'Ripassa le spiegazioni e riprova: sei più vicino di quanto pensi.',
          nuoviBadge: esito.badge,
        });
        return;
      }
      const completata = registraLezioneCompletata(lezioneId, esito.corrette, esito.totale);
      navigation.replace('EsitoLezione', {
        materia,
        lezioneId,
        fallito: false,
        corrette: esito.corrette,
        totale: esito.totale,
        stelle: completata.stelle ?? 0,
        punti: esito.punti + completata.puntiGuadagnati,
        messaggio: completata.messaggio,
        nuoviBadge: [...esito.badge, ...completata.nuoviBadge.map((b) => b.id)],
      });
    },
    [navigation, materia, lezioneId, registraLezioneCompletata]
  );

  // Da qui si esce senza conferma: non c'è nulla da perdere, e la
  // schermata può essere l'unica dello stack se ci ha portati un link.
  if (!lezione || !aperta) {
    return (
      <SafeAreaView style={styles.vuoto}>
        <Monolite state="studying" size={96} />
        <Text style={styles.vuotoTitolo} accessibilityRole="header">
          {lezione ? 'Lezione ancora chiusa' : 'Lezione non trovata'}
        </Text>
        <Text style={styles.vuotoTesto}>
          {lezione
            ? 'Si apre quando completi con almeno una stella la lezione che la precede.'
            : 'Il collegamento che hai seguito non porta a nessuna lezione.'}
        </Text>
        {lezione ? (
          <Bottone
            label="Vai al percorso"
            variante="accento"
            onPress={() => navigation.replace('Percorso', { materia })}
            style={styles.vuotoBtn}
          />
        ) : (
          <Bottone
            label="Torna indietro"
            variante="scuro"
            onPress={() => indietroOppureHome(navigation)}
            style={styles.vuotoBtn}
          />
        )}
      </SafeAreaView>
    );
  }

  return (
    <EsecuzioneQuiz
      domande={lezione.domande}
      tinte={tinte}
      // Con l'unità: la numerazione riparte da uno a ogni unità, e
      // «Lezione 1» da solo non dice quale delle quattro.
      kicker={`${materia} · ${NOMI_UNITA[lezione.difficolta]} · Lezione ${lezione.indice + 1}`}
      onEsci={() => indietroOppureHome(navigation)}
      onIniziata={setIniziata}
      onFine={onFine}
    />
  );
}

const styles = StyleSheet.create({
  vuoto: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.lg,
    gap: spacing.sm,
  },
  vuotoTitolo: { fontSize: 21, fontWeight: '700', color: colors.text, marginTop: spacing.sm },
  vuotoTesto: {
    fontSize: 15,
    color: colors.textMuted,
    textAlign: 'center',
    lineHeight: 22,
  },
  vuotoBtn: { alignSelf: 'stretch', marginTop: spacing.md },
});
