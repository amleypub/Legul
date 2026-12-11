import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import * as api from './api';
import {
  costruisciFilo,
  prossimoVoto,
  punteggioDopoVoto,
  type Filo,
  type GenereMessaggio,
  type Messaggio,
} from './modello';

interface Stato {
  filo: Filo;
  messaggi: Messaggio[];
  caricamento: boolean;
  errore: string | null;
  invioInCorso: boolean;
  /** Id dei messaggi che questo utente ha appena segnalato, per non rifarlo. */
  segnalati: Set<string>;
  ricarica: () => void;
  pubblica: (opzioni: {
    genere: GenereMessaggio;
    testo: string;
    padreId?: string | null;
  }) => Promise<boolean>;
  vota: (id: string, direzione: 1 | -1) => void;
  elimina: (id: string) => Promise<void>;
  segnala: (id: string) => Promise<void>;
  blocca: (autoreId: string) => Promise<void>;
}

const FILO_VUOTO: Filo = { soluzioni: [], commenti: [] };

/**
 * Carica e governa il filo di un argomento.
 *
 * Il voto è ottimistico: si aggiorna subito sullo schermo e si annulla se
 * il server rifiuta. Un secondo di attesa su un gesto che si ripete decine
 * di volte renderebbe l'interfaccia sgradevole, e il caso di errore è
 * raro abbastanza da poterlo pagare con un ripristino.
 */
export function useDiscussione(argomento: string): Stato {
  const [messaggi, setMessaggi] = useState<Messaggio[]>([]);
  const [caricamento, setCaricamento] = useState(api.discussioneDisponibile);
  const [errore, setErrore] = useState<string | null>(null);
  const [invioInCorso, setInvioInCorso] = useState(false);
  const [segnalati, setSegnalati] = useState<Set<string>>(new Set());
  const vivo = useRef(true);

  // Copia sempre aggiornata dei messaggi, da cui il voto ricava che cosa
  // mandare al server. Lo stato di React non basta: il valore nuovo arriva
  // solo al render successivo, e l'updater passato a `setMessaggi` non gira
  // subito — dopo il primo render React lo rimanda — quindi tutto quello
  // che vi si calcola dentro non è ancora pronto quando serve.
  const ultimi = useRef<Messaggio[]>([]);
  const aggiornaMessaggi = useCallback((cambia: (attuali: Messaggio[]) => Messaggio[]) => {
    ultimi.current = cambia(ultimi.current);
    setMessaggi(ultimi.current);
  }, []);

  useEffect(() => {
    vivo.current = true;
    return () => {
      vivo.current = false;
    };
  }, []);

  const carica = useCallback(async () => {
    if (!api.discussioneDisponibile) {
      setCaricamento(false);
      return;
    }
    setCaricamento(true);
    try {
      const righe = await api.leggiDiscussione(argomento);
      if (!vivo.current) return;
      aggiornaMessaggi(() => righe);
      setErrore(null);
    } catch (e) {
      if (!vivo.current) return;
      setErrore(api.messaggioErrore(e));
    } finally {
      if (vivo.current) setCaricamento(false);
    }
  }, [argomento, aggiornaMessaggi]);

  useEffect(() => {
    void carica();
  }, [carica]);

  const pubblica = useCallback<Stato['pubblica']>(
    async ({ genere, testo, padreId }) => {
      setInvioInCorso(true);
      try {
        await api.pubblica({ argomento, genere, testo, padreId });
        await carica();
        return true;
      } catch (e) {
        if (vivo.current) setErrore(api.messaggioErrore(e));
        return false;
      } finally {
        if (vivo.current) setInvioInCorso(false);
      }
    },
    [argomento, carica]
  );

  const vota = useCallback<Stato['vota']>(
    (id, direzione) => {
      const precedente = ultimi.current.find((m) => m.id === id);
      if (!precedente) return;
      const prima = precedente.mioVoto;
      const nuovo = prossimoVoto(prima, direzione);
      const cambiaVoto = (m: Messaggio, da: 1 | -1 | 0, a: 1 | -1 | 0): Messaggio => ({
        ...m,
        mioVoto: a,
        punteggio: punteggioDopoVoto(m.punteggio, da, a),
      });

      aggiornaMessaggi((attuali) =>
        attuali.map((m) => (m.id === id ? cambiaVoto(m, m.mioVoto, nuovo) : m))
      );

      api.vota(id, nuovo).catch((e) => {
        if (!vivo.current) return;
        // Si torna indietro solo se sullo schermo c'è ancora questo voto:
        // se nel frattempo ne è partito un altro, fa fede quello.
        aggiornaMessaggi((attuali) =>
          attuali.map((m) => (m.id === id && m.mioVoto === nuovo ? cambiaVoto(m, nuovo, prima) : m))
        );
        setErrore(api.messaggioErrore(e));
      });
    },
    [aggiornaMessaggi]
  );

  const elimina = useCallback(
    async (id: string) => {
      try {
        await api.elimina(id);
        await carica();
      } catch (e) {
        if (vivo.current) setErrore(api.messaggioErrore(e));
      }
    },
    [carica]
  );

  const segnala = useCallback(async (id: string) => {
    // La segnalazione si mostra come presa in carico subito: se il server
    // rifiuta, l'utente non ha nulla da rifare e insistere lo confonderebbe.
    setSegnalati((attuali) => new Set(attuali).add(id));
    try {
      await api.segnala(id);
    } catch (e) {
      if (vivo.current) setErrore(api.messaggioErrore(e));
    }
  }, []);

  const blocca = useCallback(
    async (autoreId: string) => {
      try {
        await api.blocca(autoreId);
        if (vivo.current) aggiornaMessaggi((attuali) => attuali.filter((m) => m.autoreId !== autoreId));
      } catch (e) {
        if (vivo.current) setErrore(api.messaggioErrore(e));
      }
    },
    [aggiornaMessaggi]
  );

  const filo = useMemo(
    () => (messaggi.length ? costruisciFilo(messaggi) : FILO_VUOTO),
    [messaggi]
  );

  return {
    filo,
    messaggi,
    caricamento,
    errore,
    invioInCorso,
    segnalati,
    ricarica: () => void carica(),
    pubblica,
    vota,
    elimina,
    segnala,
    blocca,
  };
}
