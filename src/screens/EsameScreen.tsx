import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Icona } from '../components/Icona';
import {
  AGGIORNATO_IL,
  AVVISO_DOPO_GLI_SCRITTI,
  AVVISO_PRIMA_DEGLI_SCRITTI,
  DATA_ULTIMO_SCRITTO,
  CONFRONTO,
  CONSIGLI,
  PROVE,
  RIFORMA,
  SEZIONI,
  type Prova,
} from '../data/esame';
import { oggiISO } from '../gamification/ripasso';
import type { RootStackScreenProps } from '../navigation/types';
import { alpha, colors, radius, spacing } from '../theme';

/*
  Le due prove restano distinguibili, ma per temperatura e non per
  saturazione: il blu reale e l'ambra pieni erano un secondo accento che
  litigava con lo champagne delle azioni. Qui il colore vive solo nei
  tratti sottili e nei testi piccoli, mai come riempimento.
*/
/* Le tinte scure sono quelle che si leggono: con il ritorno alla carta
   i valori del tema scuro (#9DB0D4, #C9AC86) erano rimasti, e sul fondo
   chiaro i numeri delle prove e «Scegli fra…» stavano a contrasto 2:1. */
const TINTA_SCRITTO = { chiaro: alpha.velo, scuro: '#4A6496', bordo: 'rgba(74,100,150,0.30)' };
const TINTA_ORALE = { chiaro: alpha.velo, scuro: '#80602F', bordo: 'rgba(128,96,47,0.30)' };

function BloccoProva({ prova, onEsercitati }: { prova: Prova; onEsercitati?: () => void }) {
  const tinta = prova.tipo === 'scritto' ? TINTA_SCRITTO : TINTA_ORALE;
  return (
    <View style={styles.provaRiga}>
      {/* La colonna di sinistra fa da linea del tempo: il pallino numerato
          e la stanghetta che lo collega alla prova successiva. */}
      <View style={styles.provaColonna}>
        <View style={[styles.provaPallino, { borderColor: tinta.bordo }]}>
          <Text style={[styles.provaNumero, { color: tinta.scuro }]}>{prova.ordine}</Text>
        </View>
        <View style={[styles.provaLinea, { backgroundColor: tinta.bordo }]} />
      </View>

      <View style={styles.provaCorpoWrap}>
        <View style={styles.provaCorpo}>
          <Text style={styles.provaTitolo}>{prova.titolo}</Text>
          <Text style={styles.provaSintesi}>{prova.sintesi}</Text>

          {prova.scelta ? (
            <View style={[styles.provaScelta, { backgroundColor: tinta.chiaro }]}>
              <Icona nome="options-outline" size={14} color={tinta.scuro} />
              <Text style={[styles.provaSceltaTesto, { color: tinta.scuro }]}>
                Scegli fra {prova.scelta}
              </Text>
            </View>
          ) : null}

          {prova.dettagli.map((d) => (
            <View key={d} style={styles.puntoRiga}>
              <View style={[styles.puntoPallino, { backgroundColor: tinta.bordo }]} />
              <Text style={styles.puntoTesto}>{d}</Text>
            </View>
          ))}

          {/* Sulla prova nuova la descrizione da sola lascia a mani
              vuote: da qui si passa direttamente all'esercizio. */}
          {onEsercitati && (
            <Pressable
              onPress={onEsercitati}
              accessibilityRole="button"
              style={({ pressed }) => [
                styles.esercitati,
                { backgroundColor: tinta.chiaro },
                pressed && styles.esercitatiPremuto,
              ]}
            >
              <Icona nome="mic" size={16} color={tinta.scuro} />
              <Text style={[styles.esercitatiTesto, { color: tinta.scuro }]}>
                Esercitati sul caso pratico
              </Text>
              <Icona nome="chevron-forward" size={15} color={tinta.scuro} />
            </Pressable>
          )}
        </View>
      </View>
    </View>
  );
}

export default function EsameScreen({ navigation }: RootStackScreenProps<'Esame'>) {
  const scritti = PROVE.filter((p) => p.tipo === 'scritto');
  const orali = PROVE.filter((p) => p.tipo === 'orale');

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Testata: che cosa è cambiato e da quando, prima di ogni dettaglio */}
      <View style={styles.testataWrap}>
        <LinearGradient
          colors={['rgba(255,255,255,0.97)', 'rgba(255,255,255,0.82)']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.testata}
        >
          <View style={styles.testataChip}>
            <Icona nome="sparkles" size={12} color={colors.accentTesto} />
            <Text style={styles.testataChipTesto}>NUOVE REGOLE</Text>
          </View>
          <Text style={styles.testataTitolo}>Due prove scritte e un orale in cinque parti</Text>
          <Text style={styles.testataTesto}>
            L’esame è stato riscritto dal {RIFORMA.decreto}, convertito con {RIFORMA.conversione}.
            Le nuove regole valgono dalla {RIFORMA.decorrenza}.
          </Text>
        </LinearGradient>
      </View>

      {/* Il dato più importante da sapere subito, che cambia con la data:
          prima degli scritti le date e le regole dell'aula, dopo i tempi
          della correzione. */}
      <View style={styles.avvisoWrap}>
        <View style={styles.avviso}>
          <Icona nome="time-outline" size={17} color={colors.accentTesto} />
          <Text style={styles.avvisoTesto}>
            {oggiISO() <= DATA_ULTIMO_SCRITTO
              ? AVVISO_PRIMA_DEGLI_SCRITTI
              : AVVISO_DOPO_GLI_SCRITTI}
          </Text>
        </View>
      </View>

      <Text style={styles.sezioneTitolo}>Le prove scritte</Text>
      <Text style={styles.sezioneNota}>
        Due prove in presenza. Per ciascuna scegli la materia fra le tracce dettate in aula.
      </Text>
      {scritti.map((p) => (
        <BloccoProva key={p.id} prova={p} />
      ))}

      <Text style={[styles.sezioneTitolo, styles.stacco]}>La prova orale</Text>
      <Text style={styles.sezioneNota}>
        Un colloquio unico, articolato in cinque parti valutate separatamente.
      </Text>
      {orali.map((p) => (
        <BloccoProva
          key={p.id}
          prova={p}
          onEsercitati={
            p.id === 'orale-caso' ? () => navigation.navigate('Simulatore') : undefined
          }
        />
      ))}

      {/* Confronto con il regime precedente: è la domanda che si fanno tutti */}
      <Text style={[styles.sezioneTitolo, styles.stacco]}>Che cosa cambia</Text>
      <View style={styles.tabella}>
        <View style={styles.tabellaIntestazione}>
          <Text style={[styles.tabellaCella, styles.tabellaAspetto, styles.tabellaIntestazioneTesto]}>
            {' '}
          </Text>
          <Text style={[styles.tabellaCella, styles.tabellaIntestazioneTesto]}>Prima</Text>
          <Text style={[styles.tabellaCella, styles.tabellaIntestazioneTesto]}>Adesso</Text>
        </View>
        {CONFRONTO.map((voce, i) => (
          <View key={voce.aspetto} style={[styles.tabellaRiga, i % 2 === 1 && styles.tabellaRigaAlt]}>
            <Text style={[styles.tabellaCella, styles.tabellaAspetto]}>{voce.aspetto}</Text>
            <Text style={[styles.tabellaCella, styles.tabellaPrima]}>{voce.prima}</Text>
            <Text style={[styles.tabellaCella, styles.tabellaAdesso]}>{voce.adesso}</Text>
          </View>
        ))}
      </View>

      {SEZIONI.map((sezione) => (
        <View key={sezione.id} style={styles.schedaWrap}>
          <View style={styles.scheda}>
            <View style={styles.schedaTestata}>
              <Icona
                nome={sezione.icona as string}
                size={19}
                color={colors.accentTesto}
              />
              <Text style={styles.schedaTitolo}>{sezione.titolo}</Text>
            </View>
            {sezione.paragrafi.map((p) => (
              <Text key={p} style={styles.schedaTesto}>
                {p}
              </Text>
            ))}
          </View>
        </View>
      ))}

      <Text style={[styles.sezioneTitolo, styles.stacco]}>Dove studiarlo, qui dentro</Text>
      <View style={styles.consigli}>
        {CONSIGLI.map((c) => (
          <View key={c.id} style={styles.consiglio}>
            <View style={styles.consiglioIcona}>
              <Icona
                nome={c.icona as string}
                size={17}
                color="#FFFFFF"
              />
            </View>
            <View style={styles.consiglioTesti}>
              <Text style={styles.consiglioTitolo}>{c.titolo}</Text>
              <Text style={styles.consiglioTesto}>{c.testo}</Text>
            </View>
          </View>
        ))}
      </View>

      {/* Ogni affermazione deve poter essere verificata alla fonte, e il
          lettore deve sapere a quando risale la verifica. */}
      <View style={styles.fonte}>
        <Icona nome="document-attach-outline" size={15} color={colors.textMuted} />
        <Text style={styles.fonteTesto}>
          Fonti: {RIFORMA.decreto}, convertito con {RIFORMA.conversione} ({RIFORMA.gazzetta}), che
          ha abrogato gli {RIFORMA.abrogati}; {RIFORMA.modifica}; bando: {RIFORMA.bando}.
          Contenuti aggiornati al {AGGIORNATO_IL}: verifica sempre il bando e le comunicazioni
          della tua Corte d’appello, che prevalgono su ogni sintesi.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, },
  content: { padding: spacing.md, paddingBottom: spacing.xl },

  testataWrap: { },
  testata: { borderRadius: radius.xxl, padding: spacing.md, gap: spacing.sm },
  testataChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    alignSelf: 'flex-start',
    backgroundColor: colors.accentSoft,
    borderRadius: radius.sm,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  testataChipTesto: { fontSize: 10.5, fontWeight: '700', letterSpacing: 1, color: colors.accentTesto },
  testataTitolo: { fontSize: 21, fontWeight: '700', color: colors.text, lineHeight: 27 },
  testataTesto: { fontSize: 13.5, color: colors.textMuted, lineHeight: 20 },

  avvisoWrap: { marginTop: spacing.md },
  /* La cautela si segnala con un filo d'ambra sul fianco, non stendendo
     la tinta delle azioni su tutto il riquadro: un blocco intero color
     champagne faceva sembrare l'avviso la cosa da fare. */
  avviso: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
    backgroundColor: alpha.vetro,
    borderRadius: radius.lg,
    borderLeftWidth: 2,
    borderLeftColor: colors.accentEdge,
    padding: spacing.md - 2,
  },
  avvisoTesto: { flex: 1, fontSize: 13, color: colors.textMuted, lineHeight: 19 },

  sezioneTitolo: {
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 1,
    textTransform: 'uppercase',
    color: colors.textMuted,
    marginTop: spacing.lg,
  },
  sezioneNota: {
    fontSize: 13.5,
    color: colors.textMuted,
    lineHeight: 19,
    marginTop: 4,
    marginBottom: spacing.md,
  },
  stacco: { marginTop: spacing.xl },

  provaRiga: { flexDirection: 'row', gap: spacing.sm + 2 },
  provaColonna: { alignItems: 'center', width: 30 },
  provaPallino: {
    width: 28,
    height: 28,
    // Quadrato smussato, non pastiglia: le forme tonde erano il residuo
    // più riconoscibile del linguaggio precedente.
    borderRadius: radius.sm,
    borderWidth: 1,
    backgroundColor: alpha.vetroForte,
    alignItems: 'center',
    justifyContent: 'center',
  },
  provaNumero: { fontWeight: '700', fontSize: 13 },
  provaLinea: { width: 1, flex: 1, marginVertical: 4 },

  provaCorpoWrap: { flex: 1, marginBottom: spacing.sm },
  provaCorpo: {
    backgroundColor: alpha.vetroForte,
    borderRadius: radius.xl,
    padding: spacing.md - 2,
    gap: 7,
    borderWidth: StyleSheet.hairlineWidth * 1.5,
    borderColor: alpha.bordo,
  },
  provaTitolo: { fontSize: 16.5, fontWeight: '600', color: colors.text },
  provaSintesi: { fontSize: 14, color: colors.text, lineHeight: 20 },
  provaScelta: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 6,
    borderRadius: radius.md,
    paddingHorizontal: 10,
    paddingVertical: 7,
    marginTop: 1,
  },
  provaSceltaTesto: { flex: 1, fontSize: 12.5, fontWeight: '700', lineHeight: 17 },
  puntoRiga: { flexDirection: 'row', alignItems: 'flex-start', gap: 8 },
  puntoPallino: { width: 5, height: 5, borderRadius: 3, marginTop: 7 },
  esercitati: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderRadius: radius.md,
    paddingHorizontal: 10,
    paddingVertical: 9,
    marginTop: spacing.sm + 2,
  },
  esercitatiPremuto: { opacity: 0.75 },
  esercitatiTesto: { flex: 1, fontSize: 13.5, fontWeight: '600' },

  puntoTesto: { flex: 1, fontSize: 13, color: colors.textMuted, lineHeight: 19 },

  tabella: {
    backgroundColor: alpha.vetroForte,
    borderRadius: radius.xl,
    overflow: 'hidden',
    marginTop: spacing.md,
    borderWidth: StyleSheet.hairlineWidth * 1.5,
    borderColor: alpha.bordo,
  },
  tabellaIntestazione: {
    flexDirection: 'row',
    backgroundColor: alpha.velo,
    paddingVertical: 8,
  },
  tabellaIntestazioneTesto: {
    fontSize: 10.5,
    fontWeight: '700',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    color: colors.textMuted,
  },
  tabellaRiga: { flexDirection: 'row', paddingVertical: 10 },
  tabellaRigaAlt: { backgroundColor: alpha.velo },
  tabellaCella: { flex: 1, paddingHorizontal: 9, fontSize: 12.5, lineHeight: 17 },
  tabellaAspetto: { flex: 0.85, fontWeight: '600', color: colors.text },
  tabellaPrima: { color: colors.textMuted },
  tabellaAdesso: { color: colors.success, fontWeight: '700' },

  schedaWrap: { marginTop: spacing.md },
  scheda: {
    backgroundColor: alpha.vetroForte,
    borderRadius: radius.xl,
    padding: spacing.md - 2,
    gap: spacing.sm,
    borderWidth: StyleSheet.hairlineWidth * 1.5,
    borderColor: alpha.bordo,
  },
  schedaTestata: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  schedaTitolo: { fontSize: 16, fontWeight: '600', color: colors.text },
  schedaTesto: { fontSize: 13.5, color: colors.textMuted, lineHeight: 20 },

  consigli: {
    backgroundColor: alpha.vetroForte,
    borderRadius: radius.xl,
    padding: spacing.md - 4,
    marginTop: spacing.md,
    gap: spacing.xs,
    borderWidth: StyleSheet.hairlineWidth * 1.5,
    borderColor: alpha.bordo,
  },
  consiglio: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm + 2,
    padding: 8,
  },
  consiglioIcona: {
    width: 32,
    height: 32,
    borderRadius: 11,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  consiglioTesti: { flex: 1 },
  consiglioTitolo: { fontSize: 14.5, fontWeight: '600', color: colors.text },
  consiglioTesto: { fontSize: 12.5, color: colors.textMuted, lineHeight: 18, marginTop: 2 },

  fonte: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 7,
    marginTop: spacing.xl,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: alpha.bordo,
  },
  fonteTesto: { flex: 1, fontSize: 11.5, color: colors.textMuted, lineHeight: 17 },
});
