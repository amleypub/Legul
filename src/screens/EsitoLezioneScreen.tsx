import React, { useEffect, useRef, useState } from 'react';
import { Alert, Animated, ScrollView, StyleSheet, Text, View } from 'react-native';
import Rianimato, {
  runOnJS,
  useAnimatedReaction,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import * as Haptics from 'expo-haptics';
import { Icona } from '../components/Icona';
import { BADGES, useGamification } from '../gamification/GamificationContext';
import { ORE_PROPOSTE } from '../notifiche/promemoria';
import { Bottone } from '../components/Bottone';
import { Monolite } from '../components/Monolite';
import { Polvere } from '../components/Polvere';
import { playSound, suonoStella } from '../audio/sounds';
import { esitoCompleto, indietroOppureHome } from '../navigation/linking';
import type { RootStackScreenProps } from '../navigation/types';
import { alpha, colors, molla, ombra, radius, spacing, tintaMateria } from '../theme';

function Stella({ accesa, ritardo, n }: { accesa: boolean; ritardo: number; n: number }) {
  const scale = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.delay(ritardo),
      Animated.spring(scale, { toValue: 1, speed: 10, bounciness: 14, useNativeDriver: true }),
    ]).start();

    // Ogni stella che si accende ha la sua nota, sincronizzata con la
    // comparsa: Do, Mi, Sol, un accordo che sale. Prima era la stessa nota
    // tre volte, nonostante questo commento lo promettesse già.
    if (!accesa) return;
    const t = setTimeout(() => playSound(suonoStella(n)), ritardo);
    return () => clearTimeout(t);
  }, [ritardo, scale, accesa, n]);

  return (
    <Animated.View style={{ transform: [{ scale }] }}>
      {/* Su carta una stella champagne disegnata solo col tratto si
          perde (contrasto 2,2): accesa è piena, spenta è un contorno
          grigio. La differenza fra le due si legge da lontano. */}
      <Icona
        nome="star"
        size={38}
        color={accesa ? colors.accent : colors.textFaint}
        pieno={accesa}
        strokeWidth={accesa ? 1.2 : 1.3}
      />
    </Animated.View>
  );
}

/** Riquadro statistica: vetro bianco con un filo di bordo. */
function StatBlocco({
  label,
  valore,
  icona,
  valoreLetto = valore,
}: {
  label: string;
  valore: string;
  icona: string;
  /** Il valore per il lettore di schermo, quando quello mostrato è ancora in animazione. */
  valoreLetto?: string;
}) {
  return (
    <View style={styles.statCard} accessible accessibilityLabel={`${label}: ${valoreLetto}`}>
      <Icona nome={icona} size={16} color={colors.textMuted} />
      <Text style={styles.statValore} numberOfLines={1} adjustsFontSizeToFit>
        {valore}
      </Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

export default function EsitoLezioneScreen({
  route,
  navigation,
}: RootStackScreenProps<'EsitoLezione'>) {
  const { materia, lezioneId, fallito, corrette, totale, stelle, punti, messaggio, nuoviBadge } =
    esitoCompleto(route.params);
  const tinte = tintaMateria(materia);
  const badgeSbloccati = BADGES.filter((b) => nuoviBadge.includes(b.id));
  // `totale` sono le domande a cui si è risposto: a cuori esauriti
  // contare anche quelle mai viste abbassava la precisione a caso.
  const precisione = totale > 0 ? Math.round((corrette / totale) * 100) : 0;

  const { state, impostaPromemoria, segnaPromemoriaProposto } = useGamification();
  const proponiPromemoria =
    !fallito &&
    materia !== 'Ripasso' &&
    !state.promemoriaProposto &&
    !state.promemoriaAttivo &&
    state.quizCompletati >= 1;

  async function accettaPromemoria() {
    segnaPromemoriaProposto();
    const riuscito = await impostaPromemoria(true, state.oraPromemoria || ORE_PROPOSTE[0]);
    if (!riuscito) {
      Alert.alert(
        'Notifiche disattivate',
        'Per ricevere il promemoria devi consentire le notifiche a Legul dalle impostazioni del telefono.'
      );
    }
  }

  const [puntiMostrati, setPuntiMostrati] = useState(0);
  /*
    Il conteggio dei punti che sale.

    Prima era un `Animated.Value` senza driver nativo con un listener che
    chiamava `setState` a ogni fotogramma: un render di React ogni sedici
    millesimi, sulla schermata dove nel frattempo cadono i coriandoli.
    Ora l'interpolazione avviene sul thread dell'interfaccia e il valore
    torna in JavaScript solo quando cambia di uno scalino, che è la sola
    cosa che l'occhio distingue.
  */
  const contatore = useSharedValue(0);
  const passo = Math.max(1, Math.ceil(punti / 30));
  useAnimatedReaction(
    () => Math.min(punti, Math.round(contatore.value / passo) * passo),
    (attuale, precedente) => {
      if (attuale !== precedente) runOnJS(setPuntiMostrati)(attuale);
    }
  );

  // Ingresso 3D della mascotte (pop + rotazione sull'asse Y).
  const entrata = useSharedValue(0);

  useEffect(() => {
    Haptics.notificationAsync(
      fallito ? Haptics.NotificationFeedbackType.Warning : Haptics.NotificationFeedbackType.Success
    ).catch(() => {});
    /*
      Il suono finale arriva dopo l'ultima stella, non insieme: partendo
      al montaggio si sovrapponeva alle tre note e le confondeva. Così le
      stelle salgono e l'accordo le risolve.
    */
    const ultimaStella = 200 + 250 * (Math.max(1, Math.min(3, stelle)) - 1);
    const finale = fallito
      ? null
      : setTimeout(() => playSound(stelle === 3 ? 'perfect' : 'complete'), ultimaStella + 320);

    entrata.value = withDelay(150, withSpring(1, molla.ampia));
    contatore.value = withDelay(500, withTiming(punti, { duration: 1100 }));
    // Chi esce prima che l'accordo parta non deve sentirlo nella schermata dopo.
    return () => {
      if (finale) clearTimeout(finale);
    };
  }, [contatore, entrata, punti, fallito, stelle]);

  const mascotStyle = useAnimatedStyle(() => ({
    transform: [
      { perspective: 800 },
      { scale: 0.3 + entrata.value * 0.7 },
      { rotateY: `${180 - entrata.value * 180}deg` },
    ],
  }));

  const titolo = materia === 'Ripasso'
    ? 'Ripasso completato'
    : fallito
    ? 'Cuori esauriti'
    : stelle === 3
      ? 'Perfetto!'
      : stelle === 2
        ? 'Ottimo lavoro!'
        : 'Lezione completata';

  /*
    Le due azioni con l'indicazione di quale sia la principale. Sono
    ordinate mettendo la principale per ultima, cioè in fondo allo
    schermo: è la posizione che il pollice raggiunge senza spostare la
    mano, e a cuori esauriti la principale diventa riprovare.
  */
  const azioni = [
    ...(materia !== 'Ripasso' && (fallito || stelle < 3)
      ? [
          {
            label: 'Riprova la lezione',
            onPress: () => navigation.replace('Lezione', { materia, lezioneId }),
            primaria: fallito,
          },
        ]
      : []),
    { label: 'Continua', onPress: () => indietroOppureHome(navigation), primaria: !fallito },
  ].sort((a, b) => Number(a.primaria) - Number(b.primaria));

  return (
    <LinearGradient
      /*
        Il fondo era una lastra piena della tinta della materia: era la
        schermata più «premio di livello» dell'app. Ora è lo stesso
        fondale obsidiana delle altre, con la tinta ridotta a un velo in
        alto: la festa la fanno le stelle e il numero, non il colore
        steso su tutto lo schermo.
      */
      colors={fallito ? ['#ECEAE4', colors.background] : [tinte.soft, colors.background]}
      style={styles.gradient}
    >
      <StatusBar style="dark" />
      {!fallito && <Polvere count={stelle === 3 ? 42 : 28} />}
      <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
        <ScrollView contentContainerStyle={styles.content}>
          <Rianimato.View style={mascotStyle}>
            <Monolite state={fallito ? 'studying' : 'celebrating'} size={128} animated={!fallito} />
          </Rianimato.View>

          {materia !== 'Ripasso' && (
            <View style={styles.stelleRow}>
              <Stella accesa={!fallito && stelle >= 1} ritardo={200} n={1} />
              <View style={styles.stellaCentro}>
                <Stella accesa={!fallito && stelle >= 2} ritardo={450} n={2} />
              </View>
              <Stella accesa={!fallito && stelle >= 3} ritardo={700} n={3} />
            </View>
          )}

          <Text style={styles.titolo} accessibilityRole="header">
            {titolo}
          </Text>
          <Text style={styles.messaggio}>{messaggio}</Text>

          <View style={styles.statsRow}>
            <StatBlocco
              label="Punti"
              valore={`+${puntiMostrati}`}
              valoreLetto={`+${punti}`}
              icona="flash"
            />
            <StatBlocco label="Precisione" valore={`${precisione}%`} icona="analytics" />
            <StatBlocco label="Risposte" valore={`${corrette}/${totale}`} icona="checkmark-done" />
          </View>

          {/*
            La proposta del promemoria arriva qui e non all'installazione.

            Chiedere il permesso alle notifiche prima che l'app abbia
            dimostrato di valere qualcosa è il modo più affidabile di
            farselo negare, e su iOS quel «no» è quasi definitivo: per
            tornare indietro bisogna passare dalle impostazioni di
            sistema. Dopo la prima lezione completata la domanda ha un
            senso che si può vedere, ed è il momento in cui costa meno
            dire di sì. Si chiede una volta sola.
          */}
          {proponiPromemoria && (
            <View style={styles.promemoria}>
              <Icona nome="notifications" size={26} color={colors.accentTesto} />
              <View style={styles.promemoriaTesto}>
                <Text style={styles.promemoriaTitolo}>Ti ricordo di studiare domani?</Text>
                <Text style={styles.promemoriaSub}>
                  Un promemoria al giorno, all’ora che preferisci. Si spegne dal Profilo quando
                  vuoi.
                </Text>
              </View>
              <View style={styles.promemoriaAzioni}>
                <Bottone
                  label="Sì"
                  compatto
                  onPress={accettaPromemoria}
                  variante="accento"
                />
                <Bottone
                  label="No"
                  compatto
                  onPress={segnaPromemoriaProposto}
                  variante="chiaro"
                />
              </View>
            </View>
          )}

          {badgeSbloccati.length > 0 && (
            <View style={styles.badgeWrap}>
              <Text style={styles.badgeTitolo}>Nuovi badge sbloccati</Text>
              {badgeSbloccati.map((b) => (
                <View key={b.id} style={styles.badgeCard}>
                  <Icona nome={b.icona} size={26} color={colors.accentTesto} />
                  <View style={styles.badgeTextWrap}>
                    <Text style={styles.badgeNome}>{b.nome}</Text>
                    <Text style={styles.badgeDescr}>{b.descrizione}</Text>
                  </View>
                </View>
              ))}
            </View>
          )}
        </ScrollView>

        {/*
          A cuori esauriti l'oro stava su «Continua», cioè su «vattene»,
          mentre il sottotitolo diceva di ripassare e riprovare: il
          bottone contraddiceva il testo sopra di sé. Quando invece la
          lezione è passata e mancano stelle, riprovare è facoltativo e
          l'azione principale torna a essere andare avanti.

          La primaria sta in fondo, dove arriva il pollice.
        */}
        <View style={styles.footer}>
          {azioni.map((a) => (
            <Bottone
              key={a.label}
              label={a.label}
              onPress={a.onPress}
              variante={a.primaria ? 'accento' : 'scuro'}
            />
          ))}
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  promemoria: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: alpha.vetroForte,
    borderWidth: 1,
    borderColor: alpha.bordo,
    borderRadius: radius.xl,
    padding: spacing.md,
    marginTop: spacing.lg,
  },
  promemoriaTesto: { flex: 1, gap: 2 },
  promemoriaTitolo: { fontSize: 15, fontWeight: '600', color: colors.text },
  promemoriaSub: { fontSize: 12.5, color: colors.textMuted, lineHeight: 18 },
  promemoriaAzioni: { gap: 6, width: 74 },
  gradient: { flex: 1 },
  safe: { flex: 1 },
  content: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: spacing.lg,
    alignItems: 'center',
    paddingBottom: spacing.xl,
  },
  stelleRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: spacing.sm,
    marginTop: spacing.xl,
  },
  stellaCentro: { marginBottom: 14 },
  titolo: { fontSize: 30, fontWeight: '600', color: colors.text, marginTop: spacing.lg },
  messaggio: {
    fontSize: 15,
    color: colors.textMuted,
    textAlign: 'center',
    lineHeight: 22,
    marginTop: spacing.sm,
  },
  statsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.xl,
    alignSelf: 'stretch',
  },
  statCard: {
    flex: 1,
    backgroundColor: alpha.vetroForte,
    borderWidth: 1,
    borderColor: alpha.bordo,
    borderRadius: radius.lg,
    paddingVertical: spacing.sm + 4,
    paddingHorizontal: spacing.xs,
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    color: colors.textMuted,
    marginTop: 2,
  },
  statValore: { fontSize: 22, fontWeight: '700', color: colors.text, marginTop: 2 },
  badgeWrap: { alignSelf: 'stretch', marginTop: spacing.lg, gap: spacing.sm },
  badgeTitolo: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.text,
    textAlign: 'center',
    marginBottom: spacing.xs,
  },
  badgeCard: {
    backgroundColor: alpha.vetroForte,
    borderWidth: 1,
    borderColor: alpha.bordo,
    borderRadius: radius.md,
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    ...ombra.media,
  },
  badgeTextWrap: { flex: 1 },
  badgeNome: { fontSize: 15, fontWeight: '700', color: colors.text },
  badgeDescr: { fontSize: 12, color: colors.textMuted, marginTop: 2 },
  footer: { padding: spacing.md, gap: spacing.sm },
});
