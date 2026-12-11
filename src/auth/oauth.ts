import { Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as WebBrowser from 'expo-web-browser';
import * as Linking from 'expo-linking';
import type { Provider } from '@supabase/supabase-js';
import { supabase } from './supabase';

// Chiude il popup di autenticazione rimasto aperto dopo un reload (solo web).
WebBrowser.maybeCompleteAuthSession();

/*
  Quando è partito dall'app l'ultimo accesso.

  Il ritorno con i token nell'indirizzo è un link come un altro: chiunque
  può costruirne uno con i token del *proprio* account e farlo aprire a
  qualcun altro. Prima l'app lo accettava sempre, e la vittima si
  ritrovava dentro l'account dell'altro senza accorgersene — a studiare,
  e a riversarci i propri progressi. Ora un ritorno vale solo se un
  accesso è stato avviato da qui, di recente.

  La soluzione vera è il flusso PKCE (`flowType: 'pkce'` nel client):
  il ritorno porta un codice che vale solo insieme a un segreto rimasto
  sul telefono, e un link costruito altrove non può aprire nulla. Va però
  provato con un progetto Supabase vero, sui link dell'email e su
  entrambi i provider, prima di cambiare il modo in cui si entra.
*/
const CHIAVE_ACCESSO_AVVIATO = '@legul/auth/accesso-avviato';

/** Il link dell'email si apre anche il giorno dopo: oltre, si richiede. */
export const VALIDITA_ACCESSO_MS = 24 * 60 * 60 * 1000;

async function segnaAccessoAvviato(): Promise<void> {
  await AsyncStorage.setItem(CHIAVE_ACCESSO_AVVIATO, String(Date.now())).catch(() => {});
}

/** Un accesso usato non deve poterne autorizzare un secondo. */
async function chiudiAccessoAvviato(): Promise<void> {
  await AsyncStorage.removeItem(CHIAVE_ACCESSO_AVVIATO).catch(() => {});
}

async function accessoAvviatoDiRecente(): Promise<boolean> {
  const salvato = await AsyncStorage.getItem(CHIAVE_ACCESSO_AVVIATO).catch(() => null);
  if (!salvato) return false;
  const trascorso = Date.now() - Number(salvato);
  return trascorso >= 0 && trascorso <= VALIDITA_ACCESSO_MS;
}

/**
 * L'indirizzo è il ritorno di accesso di questa app: esattamente quello
 * passato a Supabase, non uno qualunque che contenga la parola.
 */
function eRitornoDiAccesso(url: string): boolean {
  const prefisso = Linking.createURL('accedi');
  if (!url.startsWith(prefisso)) return false;
  const resto = url.slice(prefisso.length);
  return resto === '' || /^[/?#]/.test(resto);
}

/**
 * Estrae i token dal frammento (`#access_token=...`) o dalla query string
 * dell'URL con cui il browser rimanda all'app dopo il consenso.
 */
function estraiToken(url: string): { access_token: string; refresh_token: string } | null {
  const parti = url.split(/[#?]/).slice(1).join('&');
  if (!parti) return null;
  const p = new URLSearchParams(parti);
  const access_token = p.get('access_token');
  const refresh_token = p.get('refresh_token');
  if (!access_token || !refresh_token) return null;
  return { access_token, refresh_token };
}

/**
 * Accesso con un provider esterno (Apple, Google).
 *
 * Su mobile apriamo il consenso in una scheda del browser di sistema —
 * è quello che Apple e Google richiedono, e l'utente vede il lucchetto
 * del dominio vero invece di una WebView che potrebbe essere chiunque.
 * Al ritorno l'app riceve i token sullo schema `legul://` e li consegna
 * a Supabase. Sul web basta il redirect normale.
 */
export async function accediConProvider(provider: Provider): Promise<void> {
  if (!supabase) throw new Error('Supabase non configurato.');

  const redirectTo = Linking.createURL('accedi');
  // Prima di aprire il browser: su Android il ritorno può arrivare anche
  // come link, e lì viene accettato solo se l'accesso risulta avviato.
  await segnaAccessoAvviato();

  const { data, error } = await supabase.auth.signInWithOAuth({
    provider,
    options: {
      redirectTo,
      // Sul web lasciamo che sia il browser a seguire il redirect.
      skipBrowserRedirect: Platform.OS !== 'web',
    },
  });
  if (error) throw error;
  if (Platform.OS === 'web') return;
  if (!data?.url) throw new Error('Supabase non ha restituito l’indirizzo di accesso.');

  const esito = await WebBrowser.openAuthSessionAsync(data.url, redirectTo);
  if (esito.type !== 'success') {
    // L'utente ha annullato: non è un errore da mostrare.
    if (esito.type === 'cancel' || esito.type === 'dismiss') return;
    throw new Error('Accesso non completato.');
  }

  const token = estraiToken(esito.url);
  if (!token) throw new Error('Risposta di accesso non valida.');
  if (await consegnaToken(token)) await chiudiAccessoAvviato();
}

/** Il messaggio d'errore che Supabase mette nell'indirizzo di ritorno, se c'è. */
function estraiErrore(url: string): string | null {
  const parti = url.split(/[#?]/).slice(1).join('&');
  if (!parti) return null;
  const p = new URLSearchParams(parti);
  return p.get('error_description') ?? p.get('error');
}

let ultimoTokenAccettato: string | null = null;

/**
 * Apre la sessione con i token ricevuti, una volta sola per token.
 *
 * Su Android lo stesso ritorno arriva per due strade: come risultato
 * della scheda del browser e come link che riapre l'app. Senza questo
 * controllo la sessione verrebbe impostata due volte.
 */
async function consegnaToken(token: { access_token: string; refresh_token: string }): Promise<boolean> {
  if (!supabase || token.access_token === ultimoTokenAccettato) return false;
  ultimoTokenAccettato = token.access_token;
  const { error } = await supabase.auth.setSession(token);
  if (error) {
    ultimoTokenAccettato = null;
    throw error;
  }
  return true;
}

/**
 * Il ritorno dal link dell'email.
 *
 * Toccando il link nella posta il telefono riapre l'app su
 * `legul://accedi#access_token=…`, e qualcuno deve leggere quei token e
 * consegnarli a Supabase. Sul web lo fa Supabase da sé, leggendo la barra
 * degli indirizzi; su iPhone e Android non lo faceva nessuno, e l'accesso
 * via email finiva con l'app aperta e l'utente ancora ospite.
 *
 * Restituisce `'ok'` se ha aperto una sessione, il messaggio d'errore se
 * il link non era più valido, `null` se l'indirizzo non era un ritorno di
 * accesso. Lo stesso link può arrivare due volte — all'avvio e come
 * evento — e la seconda viene ignorata.
 *
 * Anche un ritorno con token validi viene ignorato se da questa app non è
 * partito un accesso nelle ultime ventiquattro ore: vedi in cima al file.
 */
export async function accettaLinkDiAccesso(url: string): Promise<'ok' | string | null> {
  if (!supabase || !eRitornoDiAccesso(url)) return null;
  const token = estraiToken(url);
  if (!token) return estraiErrore(url);
  if (!(await accessoAvviatoDiRecente())) return null;
  const accettato = await consegnaToken(token);
  if (accettato) await chiudiAccessoAvviato();
  return accettato ? 'ok' : null;
}

/**
 * Accesso via email senza password: Supabase manda un link, toccandolo si
 * torna nell'app già autenticati. Una password in meno da dimenticare.
 */
export async function inviaLinkEmail(email: string): Promise<void> {
  if (!supabase) throw new Error('Supabase non configurato.');
  await segnaAccessoAvviato();
  const { error } = await supabase.auth.signInWithOtp({
    email: email.trim(),
    options: { emailRedirectTo: Linking.createURL('accedi') },
  });
  if (error) throw error;
}
