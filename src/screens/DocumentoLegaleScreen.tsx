import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { DOCUMENTI, type DocumentoLegale } from '../data/legale';
import type { RootStackScreenProps } from '../navigation/types';
import { colors, radius, spacing } from '../theme';

/**
 * Il testo di un documento legale (privacy o termini), dalla stessa
 * sorgente da cui vengono generate le pagine pubbliche.
 *
 * Sta fuori dalla schermata perché serve anche dove la navigazione non
 * c'è ancora: la schermata di accesso del primo avvio lo apre in un
 * foglio, e chi deve accettare i Termini deve poterli leggere prima.
 *
 * Qui la leggibilità conta più dello stile: righe corte, buona
 * interlinea, numerazione visibile. Un testo legale illeggibile è un
 * testo che nessuno legge, e questo vale anche davanti a un giudice.
 */
export function ContenutoDocumento({ documento }: { documento: DocumentoLegale['id'] }) {
  // Il parametro può arrivare da un link scritto da chiunque: un nome che
  // non esiste mostra la privacy invece di far crollare la schermata.
  const doc = DOCUMENTI[documento] ?? DOCUMENTI.privacy;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.occhiello}>{doc.occhiello}</Text>
      <View style={styles.dataPill}>
        <Text style={styles.data}>Aggiornato il {doc.aggiornatoIl}</Text>
      </View>

      {doc.sezioni.map((sezione) => (
        <View key={sezione.titolo} style={styles.sezione}>
          <Text style={styles.sezioneTitolo}>{sezione.titolo}</Text>
          {sezione.paragrafi.map((p, i) => (
            <Text key={i} style={styles.paragrafo}>
              {p}
            </Text>
          ))}
        </View>
      ))}
    </ScrollView>
  );
}

export default function DocumentoLegaleScreen({
  route,
}: RootStackScreenProps<'DocumentoLegale'>) {
  return <ContenutoDocumento documento={route.params.documento} />;
}

const styles = StyleSheet.create({
  container: { flex: 1, },
  content: { padding: spacing.md, paddingBottom: spacing.xl * 2 },
  occhiello: {
    fontSize: 15,
    lineHeight: 22,
    color: colors.text,
    fontWeight: '600',
  },
  dataPill: {
    alignSelf: 'flex-start',
    backgroundColor: colors.accentSoft,
    borderRadius: radius.pill,
    paddingHorizontal: 12,
    paddingVertical: 5,
    marginTop: spacing.sm,
  },
  data: { fontSize: 12, fontWeight: '700', color: colors.accentEdge },
  sezione: { marginTop: spacing.lg },
  sezioneTitolo: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.accentTesto,
    marginBottom: spacing.sm,
  },
  paragrafo: {
    fontSize: 14.5,
    lineHeight: 23,
    color: colors.text,
    marginBottom: spacing.sm + 2,
  },
});
