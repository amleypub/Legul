import { supabase } from '../auth/supabase';
import { PROFILO_VUOTO, type ProfiloEsame } from '../data/scelte';
import { unisciMazzi, type CartaRipasso } from './ripasso';

/**
 * Progressi sincronizzati sul cloud.
 * Volutamente un sottoinsieme dello stato locale: `audioAttivo` è una
 * preferenza del singolo dispositivo e non va portata in giro.
 */
export interface ProgressiRemoti {
  punti: number;
  risposteCorrette: number;
  risposteErrate: number;
  quizCompletati: number;
  lezioni: Record<string, number>;
  premium: boolean;
  tracceLette: string[];
  badges: string[];
  streak: number;
  ultimoGiornoAttivita: string | null;
  /**
   * Che cosa il candidato porta all'esame.
   *
   * Non è un progresso ma segue l'account, non il dispositivo: chi ha
   * risposto alle domande d'apertura sul telefono e poi accede dal
   * tablet non deve rispondere di nuovo, e soprattutto non deve
   * ritrovarsi un percorso tarato su scelte diverse da quelle che ha
   * fatto. È opzionale perché i dati salvati prima di questa versione
   * non lo contengono.
   */
  esame?: ProfiloEsame;
  aperturaFatta?: boolean;
  /**
   * Punti del giorno `ultimoGiornoAttivita`. Viaggia con la data perché
   * da sola non vuol dire nulla: sono i punti di *quel* giorno, non di
   * oggi.
   */
  puntiOggi?: number;
  /**
   * Il mazzo del ripasso e i conteggi per materia.
   *
   * Prima restavano sul telefono, mentre il Profilo prometteva i
   * progressi «su ogni dispositivo»: chi passava al tablet ritrovava le
   * stelle ma non gli errori da ripassare né la diagnosi delle materie.
   * Opzionali per la stessa ragione delle scelte d'esame.
   */
  mazzoRipasso?: CartaRipasso[];
  perMateria?: Record<string, { corrette: number; errate: number }>;
}

const TABELLA = 'progressi';

/** Unisce due liste senza duplicati, preservando l'ordine di comparsa. */
function unisciListe(a: string[], b: string[]): string[] {
  return Array.from(new Set([...a, ...b]));
}

/**
 * Streak, data e punti del giorno vengono dalla stessa parte.
 *
 * Prima la streak era il massimo delle due e la data la più recente,
 * prese ciascuna dove capitava: una streak di dodici giorni ferma a
 * marzo, fusa con un'attività di ieri da un altro dispositivo, diventava
 * dodici giorni di fila fino a ieri. I tre valori descrivono insieme la
 * stessa serie, e insieme vanno presi: dalla parte con l'attività più
 * recente, e a parità di giorno con il massimo di ciascuno.
 */
function serieRecente(
  locale: ProgressiRemoti,
  remoto: ProgressiRemoti
): Pick<ProgressiRemoti, 'streak' | 'ultimoGiornoAttivita' | 'puntiOggi'> {
  const a = locale.ultimoGiornoAttivita;
  const b = remoto.ultimoGiornoAttivita;
  if (a === b) {
    return {
      streak: Math.max(locale.streak, remoto.streak),
      ultimoGiornoAttivita: a,
      puntiOggi: Math.max(locale.puntiOggi ?? 0, remoto.puntiOggi ?? 0),
    };
  }
  const vince = !b || (a !== null && a > b) ? locale : remoto;
  return {
    streak: vince.streak,
    ultimoGiornoAttivita: vince.ultimoGiornoAttivita,
    puntiOggi: vince.puntiOggi ?? 0,
  };
}

/** Per ogni materia, il valore più alto di ciascun contatore. */
function unisciPerMateria(
  a: Record<string, { corrette: number; errate: number }> = {},
  b: Record<string, { corrette: number; errate: number }> = {}
): Record<string, { corrette: number; errate: number }> {
  const esito: Record<string, { corrette: number; errate: number }> = { ...b };
  for (const [materia, conti] of Object.entries(a)) {
    const altro = esito[materia] ?? { corrette: 0, errate: 0 };
    esito[materia] = {
      corrette: Math.max(conti.corrette, altro.corrette),
      errate: Math.max(conti.errate, altro.errate),
    };
  }
  return esito;
}

/**
 * Fonde i progressi locali con quelli sul cloud.
 *
 * La regola è «non si perde mai niente»: per ogni contatore vince il
 * valore più alto, per ogni lezione il miglior numero di stelle, e le
 * liste si uniscono. Così chi studia offline sul treno e poi apre l'app
 * sul tablet ritrova tutto, e un dispositivo rimasto indietro non può
 * cancellare i progressi fatti altrove.
 */
export function unisciProgressi(
  locale: ProgressiRemoti,
  remoto: ProgressiRemoti
): ProgressiRemoti {
  const lezioni: Record<string, number> = { ...remoto.lezioni };
  for (const [id, stelle] of Object.entries(locale.lezioni)) {
    lezioni[id] = Math.max(stelle, lezioni[id] ?? 0);
  }

  return {
    punti: Math.max(locale.punti, remoto.punti),
    risposteCorrette: Math.max(locale.risposteCorrette, remoto.risposteCorrette),
    risposteErrate: Math.max(locale.risposteErrate, remoto.risposteErrate),
    quizCompletati: Math.max(locale.quizCompletati, remoto.quizCompletati),
    lezioni,
    premium: locale.premium || remoto.premium,
    tracceLette: unisciListe(locale.tracceLette, remoto.tracceLette),
    badges: unisciListe(locale.badges, remoto.badges),
    ...serieRecente(locale, remoto),
    esame: unisciEsame(locale.esame, remoto.esame),
    // Basta averle fatte da una parte: le domande non si ripropongono.
    aperturaFatta: Boolean(locale.aperturaFatta || remoto.aperturaFatta),
    mazzoRipasso: unisciMazzi(locale.mazzoRipasso ?? [], remoto.mazzoRipasso ?? []),
    perMateria: unisciPerMateria(locale.perMateria, remoto.perMateria),
  };
}

/**
 * Che cosa scrivere sul cloud, dato ciò che c'è già.
 *
 * Il salvataggio sovrascrive la riga intera: scriverci soltanto lo stato
 * locale voleva dire che il telefono rimasto indietro, alla prima
 * risposta, cancellava le lezioni fatte nel frattempo sul tablet. Qui si
 * scrive la fusione, così da quella riga non si toglie mai niente.
 *
 * Le scelte d'esame sono l'eccezione: lì vale il dispositivo su cui
 * l'utente sta agendo, anche quando toglie una scelta. Fuse come al
 * primo accesso, una scelta cancellata dal Profilo tornerebbe dal cloud.
 */
export function daCaricare(
  locale: ProgressiRemoti,
  remoto: ProgressiRemoti | null
): ProgressiRemoti {
  if (!remoto) return locale;
  return { ...unisciProgressi(locale, remoto), esame: locale.esame ?? remoto.esame };
}

/**
 * Fonde le scelte d'esame campo per campo.
 *
 * Qui la regola «non si perde mai niente» va applicata con attenzione: il
 * dispositivo locale è quello su cui l'utente sta agendo adesso, quindi
 * una scelta espressa localmente vince su quella remota. Il valore remoto
 * subentra solo dove in locale non c'è nulla, che è il caso del telefono
 * nuovo appena installato.
 */
function unisciEsame(locale?: ProfiloEsame, remoto?: ProfiloEsame): ProfiloEsame {
  const a = locale ?? PROFILO_VUOTO;
  const b = remoto ?? PROFILO_VUOTO;
  return {
    dataEsame: a.dataEsame ?? b.dataEsame,
    scritti: a.scritti ?? b.scritti,
    procedura: a.procedura ?? b.procedura,
    materiaScelta: a.materiaScelta ?? b.materiaScelta,
  };
}

/** Legge i progressi dell'utente. `null` se non ne ha ancora salvati. */
export async function scaricaProgressi(utenteId: string): Promise<ProgressiRemoti | null> {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from(TABELLA)
    .select('dati')
    .eq('utente_id', utenteId)
    .maybeSingle();
  if (error) throw error;
  return (data?.dati as ProgressiRemoti | undefined) ?? null;
}

/**
 * Salva i progressi leggendo prima quelli sul cloud: leggi, fondi,
 * scrivi.
 *
 * Due dispositivi che salvano nello stesso istante possono ancora
 * scavalcarsi — la fusione sicura andrebbe fatta dal database, in una
 * funzione sola — ma la finestra si riduce a pochi millisecondi, invece
 * di durare quanto la sessione di studio.
 */
export async function sincronizzaProgressi(
  utenteId: string,
  locale: ProgressiRemoti
): Promise<void> {
  const remoto = await scaricaProgressi(utenteId);
  await caricaProgressi(utenteId, daCaricare(locale, remoto));
}

/**
 * Salva (o sovrascrive) i progressi dell'utente così come sono.
 *
 * Da usare da sola soltanto quando sovrascrivere è proprio ciò che si
 * vuole, come dopo l'azzeramento dal Profilo; altrimenti
 * `sincronizzaProgressi`.
 */
export async function caricaProgressi(
  utenteId: string,
  progressi: ProgressiRemoti
): Promise<void> {
  if (!supabase) return;
  const { error } = await supabase
    .from(TABELLA)
    .upsert(
      { utente_id: utenteId, dati: progressi, aggiornato_il: new Date().toISOString() },
      { onConflict: 'utente_id' }
    );
  if (error) throw error;
}
