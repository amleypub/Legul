import React, { useEffect, useRef, useState } from 'react';
import {
  AccessibilityInfo,
  Animated,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Rianimato, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { Icona } from '../components/Icona';
import { playSound } from '../audio/sounds';
import { useGamification } from '../gamification/GamificationContext';
import { Bottone } from '../components/Bottone';
import type { QuizQuestion } from '../types';
import { SCALA_PRESSIONE, alpha, colors, ombra, radius, spacing, type } from '../theme';

export const CUORI_INIZIALI = 4;

export interface Tinte {
  start: string;
  end: string;
  edge: string;
  soft: string;
}

export interface EsitoQuiz {
  corrette: number;
  /**
   * Le domande a cui si è risposto. A cuori esauriti sono meno di quelle
   * della serie: contare anche quelle mai viste dava a chi si ferma alla
   * quarta domanda con tre giuste una precisione del trenta per cento.
   */
  totale: number;
  punti: number;
  badge: string[];
  /** Vero solo quando i cuori si esauriscono prima della fine. */
  fallita: boolean;
}

/** Risposta "a blocco": si abbassa sul bordo 3D quando la premi. */
function Opzione({
  testo,
  stato,
  tinte,
  disabled,
  onPress,
}: {
  testo: string;
  stato: 'idle' | 'selezionata' | 'corretta' | 'errata';
  tinte: Tinte;
  disabled: boolean;
  onPress: () => void;
}) {
  const premuto = useRef(new Animated.Value(0)).current;
  const giu = (down: boolean) =>
    Animated.spring(premuto, {
      toValue: down ? 1 : 0,
      speed: 40,
      bounciness: 0,
      useNativeDriver: true,
    }).start();

  const palette = {
    /* Il bordo a riposo era un grigio chiarissimo ereditato dal tema
       chiaro: sul fondo ossidiana diventava un contorno bianco che
       gridava più della risposta stessa. Ora è un vetro appena inciso. */
    idle: { bg: alpha.vetro, bordo: alpha.bordo, edge: alpha.bordo, testo: colors.text },
    /* Il testo della scelta era nella tinta scura della materia: su
       fondo ossidiana si leggeva a fatica. Ora resta chiaro e a
       segnalare la selezione è il bordo. */
    selezionata: { bg: tinte.soft, bordo: tinte.edge, edge: tinte.edge, testo: colors.text },
    corretta: {
      bg: colors.successSoft,
      bordo: colors.success,
      edge: colors.successEdge,
      testo: colors.successEdge,
    },
    errata: {
      bg: colors.errorSoft,
      bordo: colors.error,
      edge: colors.errorEdge,
      testo: colors.errorEdge,
    },
  }[stato];

  const etichetta = {
    idle: '',
    selezionata: ', selezionata',
    corretta: ', risposta corretta',
    errata: ', risposta sbagliata',
  }[stato];

  return (
    <Pressable
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={`${testo}${etichetta}`}
      accessibilityState={{ selected: stato === 'selezionata', disabled }}
      onPressIn={() => giu(true)}
      onPressOut={() => giu(false)}
      onPress={onPress}
    >
      <View style={styles.opzioneWrap}>
        <Animated.View
          style={[
            styles.opzione,
            { backgroundColor: palette.bg, borderColor: palette.bordo },
            { transform: [
                {
                  scale: premuto.interpolate({
                    inputRange: [0, 1],
                    outputRange: [1, SCALA_PRESSIONE],
                  }),
                },
              ] },
          ]}
        >
          <Text
            style={[
              styles.opzioneTesto,
              { color: palette.testo },
              stato !== 'idle' && styles.opzioneTestoAttivo,
            ]}
          >
            {testo}
          </Text>
          {stato === 'corretta' && (
            <Icona nome="checkmark-circle" size={22} color={colors.success} />
          )}
          {stato === 'errata' && <Icona nome="close-circle" size={22} color={colors.error} />}
        </Animated.View>
      </View>
    </Pressable>
  );
}

/**
 * Lo svolgimento di una serie di domande: avanzamento, cuori, risposta,
 * spiegazione.
 *
 * Vive qui e non dentro la schermata della lezione perché lo usano in
 * due — la lezione del percorso e il ripasso degli errori — e tenerne
 * due copie significherebbe correggere ogni difetto due volte.
 */
export function EsecuzioneQuiz({
  domande,
  tinte,
  kicker,
  /** Con i cuori la prova si può fallire; con `null` si arriva in fondo comunque. */
  cuoriIniziali = CUORI_INIZIALI,
  onEsci,
  onIniziata,
  onFine,
}: {
  domande: QuizQuestion[];
  tinte: Tinte;
  kicker: string;
  cuoriIniziali?: number | null;
  onEsci: () => void;
  onIniziata?: (iniziata: boolean) => void;
  onFine: (esito: EsitoQuiz) => void;
}) {
  const { registraRisposta } = useGamification();

  const [indice, setIndice] = useState(0);
  const [cuori, setCuori] = useState(cuoriIniziali ?? 0);
  const [selezionata, setSelezionata] = useState<number | null>(null);
  const [confermata, setConfermata] = useState(false);
  const [messaggio, setMessaggio] = useState('');
  const [puntiRisposta, setPuntiRisposta] = useState(0);
  const corrette = useRef(0);
  const puntiTotali = useRef(0);
  const badgeRaccolti = useRef<string[]>([]);
  /*
    Alzato quando la serie è chiusa. Un doppio tocco su «Vedi il
    risultato» arrivava prima che la schermata se ne andasse e
    registrava la stessa lezione due volte: punti e badge doppi.
  */
  const finito = useRef(false);
  /**
   * Quanto è alto il foglio della spiegazione: sui telefoni piccoli
   * copriva le ultime opzioni, e con lui sopra non si poteva scorrere
   * fino a vedere quale fosse la risposta giusta evidenziata.
   */
  const [altezzaFoglio, setAltezzaFoglio] = useState(0);
  const titoloFoglio = useRef<Text>(null);

  /*
    La barra di avanzamento anima una larghezza in percentuale, che il
    driver nativo di `Animated` non sa gestire: girava quindi sul thread
    JavaScript, lo stesso che sta rendendo la domanda successiva e il
    foglio di feedback. Reanimated anima anche le proprietà di layout
    sul thread dell'interfaccia, dove nulla la può far scattare.
  */
  const progress = useSharedValue(0);
  const sheet = useRef(new Animated.Value(400)).current;
  const heartShake = useRef(new Animated.Value(0)).current;

  const domanda = domande[indice];
  const iniziata = indice > 0 || confermata || selezionata !== null;

  useEffect(() => {
    onIniziata?.(iniziata);
  }, [iniziata, onIniziata]);

  useEffect(() => {
    const quota = (indice + (confermata ? 1 : 0)) / Math.max(domande.length, 1);
    progress.value = withTiming(quota, { duration: 350 });
  }, [indice, confermata, domande.length, progress]);

  const stileAvanzamento = useAnimatedStyle(() => ({
    width: `${progress.value * 100}%`,
  }));

  useEffect(() => {
    if (confermata) {
      Animated.spring(sheet, { toValue: 0, speed: 14, bounciness: 6, useNativeDriver: true }).start();
    } else {
      sheet.setValue(400);
    }
  }, [confermata, sheet]);

  /*
    Il lettore di schermo si sposta sull'esito.

    Il foglio compare in fondo mentre il fuoco è rimasto sull'opzione
    toccata: chi non vede lo schermo non sapeva se aveva risposto giusto
    finché non andava a cercarlo. L'annuncio lo dice subito, il fuoco
    sul titolo lo mette dove si continua a leggere.
  */
  useEffect(() => {
    if (!confermata || !titoloFoglio.current) return;
    const t = setTimeout(() => {
      if (titoloFoglio.current) AccessibilityInfo.sendAccessibilityEvent(titoloFoglio.current, 'focus');
    }, 350);
    return () => clearTimeout(t);
  }, [confermata, indice]);

  if (!domanda) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.domandaTesto}>Nessuna domanda disponibile.</Text>
      </SafeAreaView>
    );
  }

  const giusta = selezionata === domanda.rispostaCorretta;
  const ultima = indice === domande.length - 1;
  const senzaCuori = cuoriIniziali !== null && cuori <= 0;

  function conferma() {
    if (selezionata === null || confermata) return;
    const corretta = selezionata === domanda.rispostaCorretta;
    const evento = registraRisposta(corretta, domanda);
    puntiTotali.current += evento.puntiGuadagnati;
    badgeRaccolti.current.push(...evento.nuoviBadge.map((b) => b.id));
    if (corretta) {
      corrette.current += 1;
      playSound('correct');
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
    } else {
      if (cuoriIniziali !== null) setCuori((c) => c - 1);
      playSound('wrong');
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error).catch(() => {});
      Animated.sequence([
        Animated.timing(heartShake, { toValue: 8, duration: 60, useNativeDriver: true }),
        Animated.timing(heartShake, { toValue: -8, duration: 60, useNativeDriver: true }),
        Animated.timing(heartShake, { toValue: 5, duration: 50, useNativeDriver: true }),
        Animated.timing(heartShake, { toValue: 0, duration: 50, useNativeDriver: true }),
      ]).start();
    }
    setMessaggio(evento.messaggio);
    setPuntiRisposta(evento.puntiGuadagnati);
    setConfermata(true);
    AccessibilityInfo.announceForAccessibility(
      corretta
        ? 'Corretto.'
        : `Risposta errata. Quella esatta è: ${domanda.opzioni[domanda.rispostaCorretta]}`
    );
  }

  function continua() {
    if (finito.current) return;
    // `cuori` è già stato decrementato in conferma() al momento dell'errore.
    if (!giusta && senzaCuori) {
      finito.current = true;
      onFine({
        corrette: corrette.current,
        // Questa è l'ultima risposta data: le successive non sono mai arrivate.
        totale: indice + 1,
        punti: puntiTotali.current,
        badge: badgeRaccolti.current,
        fallita: true,
      });
      return;
    }
    if (!ultima) {
      setIndice((i) => i + 1);
      setSelezionata(null);
      setConfermata(false);
      return;
    }
    finito.current = true;
    onFine({
      corrette: corrette.current,
      totale: domande.length,
      punti: puntiTotali.current,
      badge: badgeRaccolti.current,
      fallita: false,
    });
  }

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      {/* Barra superiore: chiudi, avanzamento, cuori */}
      <View style={styles.topBar}>
        <Pressable onPress={onEsci} hitSlop={12} accessibilityRole="button" accessibilityLabel="Chiudi">
          <Icona nome="close" size={28} color={colors.textMuted} />
        </Pressable>
        <View
          style={styles.progressTrack}
          accessible
          accessibilityRole="progressbar"
          accessibilityLabel={`Domanda ${indice + 1} di ${domande.length}`}
          accessibilityValue={{ min: 0, max: domande.length, now: indice + (confermata ? 1 : 0) }}
        >
          <Rianimato.View
            style={[styles.progressFill, { backgroundColor: tinte.start }, stileAvanzamento]}
          />
        </View>
        {cuoriIniziali === null ? (
          <Text style={styles.contatore}>
            {indice + 1}/{domande.length}
          </Text>
        ) : (
          <Animated.View
            style={[styles.cuoriWrap, { transform: [{ translateX: heartShake }] }]}
            accessible
            accessibilityLabel={cuori === 1 ? 'Un cuore rimasto' : `${cuori} cuori rimasti`}
          >
            <Icona nome="heart" size={22} color="#E4405F" />
            <Text style={styles.cuoriTesto}>{cuori}</Text>
          </Animated.View>
        )}
      </View>

      <ScrollView
        style={styles.body}
        contentContainerStyle={[
          styles.bodyContent,
          // Con il foglio aperto l'ultima opzione deve poter salire sopra di lui.
          confermata && { paddingBottom: altezzaFoglio + spacing.md },
        ]}
      >
        <Text style={styles.kicker}>{kicker}</Text>
        <Text style={styles.domandaTesto}>{domanda.domanda}</Text>

        {domanda.opzioni.map((opzione, i) => {
          const isSelezionata = i === selezionata;
          const isCorretta = i === domanda.rispostaCorretta;
          const stato = confermata
            ? isCorretta
              ? 'corretta'
              : isSelezionata
                ? 'errata'
                : 'idle'
            : isSelezionata
              ? 'selezionata'
              : 'idle';
          return (
            <Opzione
              key={i}
              testo={opzione}
              stato={stato}
              tinte={tinte}
              disabled={confermata}
              onPress={() => {
                setSelezionata(i);
                playSound('tap');
                Haptics.selectionAsync().catch(() => {});
              }}
            />
          );
        })}
      </ScrollView>

      {!confermata && (
        <View style={styles.footer}>
          {/* L'azione principale è champagne come ovunque: tingerla con
              la materia dava a ogni schermata un bottone di un colore
              diverso, e nessuno di quei colori era l'accento. */}
          <Bottone
            label="Conferma"
            variante="accento"
            onPress={conferma}
            disabled={selezionata === null}
          />
        </View>
      )}

      {confermata && (
        <Animated.View
          style={[
            styles.sheet,
            giusta ? styles.sheetOk : styles.sheetKo,
            { transform: [{ translateY: sheet }] },
          ]}
          onLayout={(e) => setAltezzaFoglio(e.nativeEvent.layout.height)}
        >
          <View style={styles.sheetHeader}>
            <Icona
              nome={giusta ? 'checkmark-circle' : 'close-circle'}
              size={28}
              color={giusta ? colors.success : colors.error}
            />
            <Text
              ref={titoloFoglio}
              accessibilityRole="header"
              style={[styles.sheetTitolo, { color: giusta ? colors.success : colors.error }]}
            >
              {giusta ? 'Corretto!' : 'Risposta errata'}
            </Text>
            <Text style={styles.sheetPunti}>+{puntiRisposta} punti</Text>
          </View>
          {!giusta && (
            <Text style={styles.sheetSoluzione}>
              Risposta esatta: {domanda.opzioni[domanda.rispostaCorretta]}
            </Text>
          )}
          <ScrollView style={styles.sheetSpiegazioneScroll}>
            <Text style={styles.sheetSpiegazione}>{domanda.spiegazione}</Text>
            <Text style={styles.sheetMessaggio}>{messaggio}</Text>
          </ScrollView>
          {/*
            Il bottone porta l'accento, non il colore dell'esito.

            Il verde per il giusto e il rosso per lo sbagliato erano il
            rinforzo tipico del linguaggio da gioco. L'esito è già detto
            due volte — dall'icona e dal titolo in cima al foglio, e dal
            filo colorato sul bordo superiore — e ripeterlo sul comando
            significa colorare di semaforo l'unica azione della
            schermata. Qui l'azione primaria ha sempre lo stesso aspetto,
            che è ciò che la rende immediata da trovare.
          */}
          <Bottone
            label={ultima || (!giusta && senzaCuori) ? 'Vedi il risultato' : 'Continua'}
            onPress={continua}
          />
        </Animated.View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  progressTrack: {
    flex: 1,
    height: 14,
    borderRadius: 7,
    backgroundColor: alpha.veloForte,
    overflow: 'hidden',
  },
  progressFill: { height: '100%', borderRadius: 7 },
  cuoriWrap: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  cuoriTesto: { fontSize: 16, fontWeight: '600', color: '#E4405F' },
  contatore: { fontSize: 15, fontWeight: '600', color: colors.textMuted },
  body: { flex: 1 },
  bodyContent: { padding: spacing.md, paddingBottom: spacing.xl },
  kicker: {
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    color: colors.textMuted,
    marginBottom: spacing.sm,
  },
  domandaTesto: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.text,
    lineHeight: 28,
    marginBottom: spacing.lg,
  },
  opzioneWrap: { marginBottom: spacing.sm },
  opzione: {
    borderRadius: radius.lg,
    borderWidth: 1.5,
    paddingVertical: spacing.md - 2,
    paddingHorizontal: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  opzioneTesto: { flex: 1, fontSize: 15, lineHeight: 21, fontWeight: '600' },
  opzioneTestoAttivo: { fontWeight: '600' },
  footer: { padding: spacing.md },
  sheet: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    borderTopWidth: 1,
    padding: spacing.md,
    paddingBottom: spacing.lg,
    /*
      Base opaca, non solo il velo semantico.

      I veli `successSoft` e `errorSoft` sono trasparenti: da soli
      lascerebbero trasparire le opzioni del quiz sotto la spiegazione,
      che è il testo che si legge più a lungo di tutta l'app. Il colore
      dell'esito resta, ma sopra un fondo che regge il contrasto.
    */
    backgroundColor: colors.card,
    ...ombra.alta,
  },
  sheetOk: { borderTopColor: 'rgba(79,191,139,0.45)' },
  sheetKo: { borderTopColor: 'rgba(226,86,107,0.45)' },
  sheetHeader: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  sheetTitolo: { flex: 1, fontSize: 19, fontWeight: '600' },
  sheetPunti: { fontSize: 14, fontWeight: '600', color: colors.accentTesto },
  sheetSoluzione: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.text,
    marginTop: spacing.sm,
  },
  /*
    Il serif ha interlinea più larga dell'interfaccia, quindi nello stesso
    riquadro entrano meno righe e la spiegazione si tronca a metà frase
    contro il bottone: sembra un difetto anche se il testo scorre. Più
    spazio, e interlinea un po' più stretta di quella da lettura lunga —
    qui il testo è dentro un foglio, non su una pagina.
  */
  sheetSpiegazioneScroll: { maxHeight: 230, marginVertical: spacing.sm },
  // La spiegazione è il testo che si legge più a lungo: serif e interlinea larga.
  sheetSpiegazione: { ...type.corpoLungo, fontSize: 14.5, lineHeight: 23, color: colors.text },
  sheetMessaggio: {
    fontSize: 13,
    color: colors.textMuted,
    marginTop: spacing.sm,
    fontStyle: 'italic',
  },
});
