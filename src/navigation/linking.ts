import { Linking } from 'react-native';
import type { LinkingOptions } from '@react-navigation/native';
import type { RootStackParamList } from './types';

/**
 * Deep link dell'app (schema `legul://` su mobile, path normali sul web).
 * Serve per aprire una schermata precisa da una notifica o da un link
 * condiviso, e permette di raggiungere ogni schermata direttamente in fase
 * di verifica grafica.
 */
/**
 * Un intero non negativo, comunque sia fatta la stringa in arrivo.
 *
 * `Number` da solo risponde `NaN` a qualunque cosa non sia un numero, e
 * un indirizzo come `legul://esito/…?punti=abc` lo può scrivere
 * chiunque. Quel `NaN` finiva nel contatore che fa salire i punti, che
 * lo passa a un'animazione: sullo schermo restava «+NaN» e il conto non
 * partiva. Un deep link malformato deve poter fallire in modo noioso.
 */
function intero(v: string): number {
  const n = Number(v);
  return Number.isFinite(n) ? Math.max(0, Math.trunc(n)) : 0;
}

/**
 * Il documento legale da aprire: solo i due che esistono.
 *
 * `legul://legale/xyz` arrivava fino al titolo della schermata, che
 * cercava `xyz` fra i documenti e si rompeva leggendo il titolo di
 * niente. Un nome sconosciuto apre l'informativa, che è il documento
 * che chi segue un link legale cerca più spesso.
 */
export function documentoValido(v: string | undefined): 'privacy' | 'termini' {
  return v === 'termini' ? 'termini' : 'privacy';
}

/**
 * I parametri dell'esito con un valore per ciascuno.
 *
 * Dalla lezione arrivano sempre tutti, ma un indirizzo come
 * `legul://esito/…` senza la parte dopo il punto interrogativo non ne
 * porta nessuno: la schermata cercava i badge dentro un elenco che non
 * c'era e finiva nella scheda d'errore. Peggio, «Riprova» rileggeva lo
 * stesso indirizzo e si rompeva di nuovo.
 */
export function esitoCompleto(
  p: Partial<RootStackParamList['EsitoLezione']> | undefined
): RootStackParamList['EsitoLezione'] {
  const numero = (n: unknown) =>
    typeof n === 'number' && Number.isFinite(n) ? Math.max(0, Math.trunc(n)) : 0;
  const corrette = numero(p?.corrette);
  return {
    materia: p?.materia ?? 'Ripasso',
    lezioneId: p?.lezioneId ?? '',
    fallito: p?.fallito === true,
    corrette,
    // Mai meno delle corrette: «5/3» non è un risultato, è un errore.
    totale: Math.max(corrette, numero(p?.totale)),
    stelle: Math.min(3, numero(p?.stelle)),
    punti: numero(p?.punti),
    messaggio: typeof p?.messaggio === 'string' ? p.messaggio : '',
    nuoviBadge: Array.isArray(p?.nuoviBadge) ? p.nuoviBadge : [],
  };
}

/**
 * Indietro, oppure alla Home se dietro non c'è nulla.
 *
 * Una schermata aperta da un link può trovarsi da sola nello stack (per
 * esempio quando la navigazione è stata ricostruita da un errore): lì
 * `goBack` non fa nulla e il bottone «Continua» sembrava rotto.
 */
export function indietroOppureHome(navigation: {
  canGoBack: () => boolean;
  goBack: () => void;
  navigate: (schermata: 'Tabs') => void;
}) {
  if (navigation.canGoBack()) navigation.goBack();
  else navigation.navigate('Tabs');
}

/*
  L'indirizzo con cui è stata aperta l'app vale una volta sola.

  Se la schermata che apre si rompe, «Riprova» della scheda d'errore
  rimonta la navigazione, che chiederebbe di nuovo l'indirizzo iniziale
  e riaprirebbe la stessa schermata rotta: un anello da cui si esce solo
  chiudendo l'app. Al secondo giro si riparte dalla Home.
*/
let urlInizialeLetto = false;

/** Solo per i test: riporta lo stato a un'app appena aperta. */
export function dimenticaUrlIniziale() {
  urlInizialeLetto = false;
}

export const linking: LinkingOptions<RootStackParamList> = {
  prefixes: ['legul://', 'https://legul.app'],
  /*
    Il ritorno dal link di accesso dell'email porta i token
    nell'indirizzo e lo legge `AuthContext`. Se è stato quel link ad
    avviare l'app, la navigazione — che nasce dopo l'intro e l'accesso —
    lo ritroverebbe come indirizzo iniziale e aprirebbe la schermata di
    accesso per un istante, giusto il tempo di richiudersi.
  */
  async getInitialURL() {
    if (urlInizialeLetto) return null;
    urlInizialeLetto = true;
    const url = await Linking.getInitialURL();
    if (url && /access_token=|error_description=/.test(url)) return null;
    return url;
  },
  config: {
    /*
      Sotto la schermata aperta da un link c'è sempre la Home.

      Senza, `legul://traccia/…` apriva la traccia come unica schermata
      dello stack: la freccia indietro non faceva nulla e su Android il
      tasto indietro chiudeva l'app.
    */
    initialRouteName: 'Tabs',
    screens: {
      Tabs: {
        screens: {
          Home: '',
          Quiz: 'quiz',
          Tracce: 'tracce',
          Materiale: 'materiale',
          Profilo: 'profilo',
        },
      },
      Percorso: 'percorso/:materia',
      Lezione: 'lezione/:materia/:lezioneId',
      Ripasso: 'ripasso',
      EsitoLezione: {
        path: 'esito/:materia/:lezioneId',
        // I parametri arrivano dall'URL come stringhe: qui tornano ai tipi giusti.
        parse: {
          fallito: (v: string) => v === 'true',
          corrette: intero,
          totale: intero,
          stelle: intero,
          punti: intero,
          nuoviBadge: (v: string) => (v ? v.split(',') : []),
        },
        stringify: {
          fallito: (v: boolean) => String(v),
          nuoviBadge: (v: string[]) => v.join(','),
        },
      },
      Paywall: 'premium',
      Login: 'accedi',
      TracciaDetail: 'traccia/:tracciaId',
      Svolgimento: 'svolgimento/:tracciaId',
      Discussione: 'discussione/:argomento',
      Esame: 'esame',
      Diagnosi: 'dove-sei-debole',
      Simulatore: 'caso-pratico',
      CasoPratico: 'caso-pratico/:casoId',
      Comunita: 'comunita',
      DocumentoLegale: {
        path: 'legale/:documento',
        parse: { documento: documentoValido },
      },
    },
  },
};
