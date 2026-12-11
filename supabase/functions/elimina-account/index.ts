// Cancellazione definitiva dell'account, richiesta da App Store e Play Store
// a ogni app che permette di registrarsi.
//
// Deve girare qui e non nell'app: eliminare un utente richiede la chiave
// `service_role`, che ha pieni poteri sul database. Se finisse dentro il
// bundle, chiunque potrebbe estrarla e cancellare gli account altrui.
//
// La funzione accetta solo il token dell'utente che chiama e cancella
// esclusivamente sé stesso: non riceve mai un id da fuori, così non è
// possibile passarle l'identificativo di qualcun altro.

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

function risposta(corpo: unknown, stato: number): Response {
  return new Response(JSON.stringify(corpo), {
    status: stato,
    headers: { ...CORS, 'Content-Type': 'application/json' },
  });
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS });
  if (req.method !== 'POST') return risposta({ errore: 'Metodo non consentito.' }, 405);

  const autorizzazione = req.headers.get('Authorization') ?? '';
  const token = autorizzazione.replace(/^Bearer\s+/i, '').trim();
  if (!token) return risposta({ errore: 'Accesso richiesto.' }, 401);

  const admin = createClient(
    Deno.env.get('SUPABASE_URL')!,
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
    { auth: { persistSession: false, autoRefreshToken: false } }
  );

  // Il token viene verificato da Supabase: se è scaduto o contraffatto
  // non si ottiene alcun utente e non si cancella nulla.
  const { data, error } = await admin.auth.getUser(token);
  if (error || !data.user) return risposta({ errore: 'Sessione non valida.' }, 401);

  // Una sola operazione, e nessuna prima. Progressi, pseudonimo, voti e
  // blocchi hanno una foreign key con ON DELETE CASCADE su auth.users; i
  // messaggi della discussione li sistema il trigger `congeda_autore()`
  // (supabase/sql/discussione.sql). Tutto avviene nella stessa
  // transazione della cancellazione dell'utente: o va a buon fine per
  // intero, o non cambia nulla. È questo che rende vero il messaggio
  // «il tuo account non è stato toccato» che l'app mostra quando qui
  // qualcosa fallisce. Cancellare i progressi a parte, prima, lo
  // smentiva: se poi falliva `deleteUser`, l'account restava ma i
  // progressi sul cloud erano già spariti.
  //
  // TODO(Apple): per la linea guida 5.1.1(v) chi offre Sign in with Apple,
  // alla cancellazione dell'account, deve anche revocare il token di Apple
  // (endpoint https://appleid.apple.com/auth/revoke). Per farlo serve il
  // refresh token o l'authorization code rilasciati da Apple, e con
  // l'accesso web OAuth di Supabase che usiamo oggi non arrivano mai né
  // all'app né al server. Si potrà fare solo passando all'accesso nativo
  // (expo-apple-authentication + signInWithIdToken): l'app manderà qui
  // l'authorization code, la funzione lo scambierà con un refresh token
  // usando la chiave .p8 e lo revocherà prima di `deleteUser`.
  const { error: erroreCancellazione } = await admin.auth.admin.deleteUser(data.user.id);
  if (erroreCancellazione) {
    // Il dettaglio resta nei log della funzione: è in inglese e nel gergo
    // del database, e all'utente non direbbe niente.
    console.error('deleteUser non riuscito', erroreCancellazione);
    return risposta({ errore: 'Non è stato possibile eliminare l’account. Riprova più tardi.' }, 500);
  }

  return risposta({ eliminato: true }, 200);
});
