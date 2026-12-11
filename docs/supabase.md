# Configurare l'accesso e la sincronizzazione (Supabase)

L'app funziona anche senza Supabase: resta in modalità ospite e salva i
progressi solo sul dispositivo. Questi passaggi servono ad attivare
l'accesso con Apple, Google ed email e il salvataggio sul cloud.

Serve farli **una volta sola**, dal pannello di Supabase.

---

## 1. Creare il progetto

1. Vai su [supabase.com](https://supabase.com) e crea un progetto (il piano
   gratuito è più che sufficiente per iniziare).
2. Scegli una regione europea — i dati degli utenti restano nell'UE, cosa
   che semplifica gli adempimenti GDPR.
3. Da **Project Settings → API** copia:
   - **Project URL**
   - **anon public** (la chiave anonima)

Crea poi un file `.env` nella cartella del progetto, copiando `.env.example`:

```
EXPO_PUBLIC_SUPABASE_URL=https://xxxxxxxx.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOi...
```

Riavvia il bundler **svuotando la cache**:

```
npx expo start --clear
```

> Il `--clear` non è un dettaglio. Metro tiene in cache i file già
> trasformati, e i valori del `.env` vengono incollati dentro il codice
> proprio in quel passaggio. Senza svuotare la cache l'app continua a
> usare i valori vecchi (cioè nessuno) e la schermata di accesso mostra
> ancora «server non configurato», anche se il `.env` è corretto.
> Vale la stessa cosa per `npx expo export --clear`.

---

## 2. Creare la tabella dei progressi

Apri **SQL Editor** in Supabase e incolla:

```sql
create table public.progressi (
  utente_id     uuid primary key references auth.users on delete cascade,
  dati          jsonb not null default '{}'::jsonb,
  aggiornato_il timestamptz not null default now()
);

alter table public.progressi enable row level security;

-- Ogni utente vede e scrive solo la propria riga.
create policy "legge i propri progressi"
  on public.progressi for select
  using (auth.uid() = utente_id);

create policy "crea i propri progressi"
  on public.progressi for insert
  with check (auth.uid() = utente_id);

create policy "aggiorna i propri progressi"
  on public.progressi for update
  using (auth.uid() = utente_id)
  with check (auth.uid() = utente_id);
```

Le tre policy sono la parte importante: senza `enable row level security`
chiunque abbia la chiave anonima potrebbe leggere i progressi di tutti.
Con le policy attive, il database rifiuta ogni riga che non appartenga
all'utente autenticato — la chiave nell'app non basta a vedere altro.

---

## 2-bis. Attivare la discussione

La discussione sulle tracce (commenti, soluzioni proposte, voti, risposte)
vive su un secondo gruppo di tabelle. Apri di nuovo **SQL Editor**,
incolla l'intero contenuto di
[`supabase/sql/discussione.sql`](../supabase/sql/discussione.sql) ed esegui.
Lo script è idempotente: rilanciarlo dopo un aggiornamento non rompe nulla
e non cancella i messaggi già scritti.

### Aggiornare un progetto già avviato

Non ci sono file di migrazione separati: **si rilancia per intero la
versione nuova** di `discussione.sql` nell'SQL Editor, come la prima volta.
Ogni istruzione è scritta per poter girare su un database che ha già le
tabelle (`create … if not exists`, `create or replace function`,
`drop policy if exists`, `drop constraint if exists` seguito da `add
constraint`). Se una riga fallisce, l'editor si ferma con l'errore: si
corregge e si rilancia il file intero.

Sui progetti creati con la prima versione dello script, il rilancio:

- rende facoltativo l'autore di un messaggio e porta a `on delete set null`
  le chiavi esterne `autore_id` e `padre_id`, che prima erano `on delete
  cascade` (cancellare un account portava via anche le risposte altrui);
- aggiunge il vincolo `commenti_senza_autore_eliminati`: un messaggio senza
  autore può essere solo una lapide;
- crea il trigger `congeda_autore` su `auth.users` (vedi sotto, «Account
  eliminati»);
- toglie le policy di scrittura diretta su `voti` e riallinea i contatori
  `voti_su`/`voti_giu` ai voti che esistono davvero, nel caso qualcuno
  avesse sfruttato le policy vecchie per gonfiarli;
- rifà i permessi sulle funzioni (vedi sotto, «Permessi»).

Il rilancio riscrive le chiavi esterne di `commenti` e le rivalida: su
tabelle di queste dimensioni è questione di un attimo, ma conviene farlo
in un momento di traffico basso.

Che cosa crea:

| Tabella | A che serve |
| --- | --- |
| `profili_pubblici` | lo pseudonimo con cui si compare (`Andrea M.`) |
| `commenti` | i messaggi, raggruppati per «argomento» |
| `voti` | un voto per persona per messaggio |
| `segnalazioni` | chi ha segnalato che cosa |
| `blocchi` | chi hai bloccato |
| `parole_vietate` | filtro minimo sul linguaggio |

Le cose da sapere:

- **Nessuno scrive direttamente sui messaggi e sui voti.** I limiti di
  lunghezza, il filtro sul linguaggio, il tetto di quindici messaggi l'ora,
  la profondità massima del filo e il voto unico per persona stanno dentro
  funzioni `security definer`. La chiave anonima è dentro l'app e quindi in
  mano a chiunque: se il client potesse fare `insert` o `update`, basterebbe
  una chiamata HTTP scritta a mano per aggirare ogni regola. Le sole
  scritture dirette ammesse, ciascuno sulle proprie righe, sono i blocchi
  e le segnalazioni.
- **Il filtro sul linguaggio è una tabella, non codice.** Puoi allungare
  `parole_vietate` dal pannello di Supabase senza ripubblicare l'app. Le
  voci sono espressioni regolari, quindi `stronz[oiae]` copre tutte le
  desinenze. La tabella non è leggibile dal client: un elenco a
  disposizione di tutti sarebbe il manuale per aggirarlo.
- **Oltre tre segnalazioni un messaggio si nasconde da solo.** È una
  misura cautelare, non una cancellazione: il testo resta nel database e
  si rimette in chiaro con `update commenti set nascosto = false where
  id = '…'`. La soglia si cambia riscrivendo `soglia_segnalazioni()`.

- **Account eliminati.** Prima che un utente sparisca da `auth.users`, il
  trigger `congeda_autore` cancella i suoi messaggi senza risposte e
  trasforma in lapide (niente testo, niente autore) quelli a cui altri
  hanno risposto, come promette l'informativa privacy (§ 11). Succede
  nella stessa transazione della cancellazione dell'utente: se fallisce,
  l'account resta intero. Il trigger sta su una tabella dello schema
  `auth`, che Supabase gestisce da sé ma su cui permette i trigger; se un
  giorno non ci fosse, il vincolo `commenti_senza_autore_eliminati` fa
  fallire la cancellazione invece di lasciare testi senza autore.

Per vedere che cosa è in attesa di controllo:

```sql
select c.id, c.creato_il, c.segnalazioni, c.testo,
       (select string_agg(coalesce(s.motivo, '—'), ' | ')
          from segnalazioni s where s.commento_id = c.id) as motivi
  from commenti c
 where c.nascosto
 order by c.segnalazioni desc, c.creato_il desc;
```

### Permessi

Postgres concede `EXECUTE` a `PUBLIC` su ogni funzione nuova, e Supabase
in più lo concede per nome ai ruoli `anon` e `authenticated` (sono i
privilegi di default dello schema `public`). Per questo un `revoke … from
public` non basta: l'ultima sezione dello script toglie il permesso a
`public`, `anon` e `authenticated` su **tutte** le funzioni della
discussione e poi lo ridà solo a quelle che l'app chiama:

| Funzione | `anon` | `authenticated` |
| --- | --- | --- |
| `discussione`, `conteggio_discussione` | sì | sì |
| `pubblica_commento`, `vota_commento`, `elimina_commento`, `segnala_commento` | — | sì |
| `imposta_pseudonimo`, `mio_pseudonimo`, `utenti_bloccati` | — | sì |
| `abbrevia_nome`, `assicura_profilo_pubblico`, `linguaggio_vietato`, `soglia_segnalazioni`, `tetto_orario`, funzioni dei trigger | — | — |

Le funzioni interne restano usabili da quelle `security definer`, che
girano con i permessi di chi le ha create; `service_role` non è toccato.
Se aggiungi una funzione allo script, aggiungila anche al `revoke` e, se
l'app la chiama, al `grant` giusto. Per controllare a chi è concessa
ciascuna:

```sql
select p.proname, array_to_string(p.proacl, ', ') as permessi
  from pg_proc p join pg_namespace n on n.oid = p.pronamespace
 where n.nspname = 'public'
 order by 1;
```

Nelle funzioni interne non devono comparire `anon=X` né `authenticated=X`
né una voce che inizia con `=X` (è `PUBLIC`).

> **App Store, linea guida 1.2.** Un'app che ospita contenuti scritti
> dagli utenti deve avere quattro cose: un filtro sui contenuti
> offensivi, un modo per segnalarli, un modo per bloccare chi li scrive e
> un recapito pubblico. Le prime tre sono nell'app e in questo schema; la
> quarta è l'indirizzo email in `src/data/legale.ts`, che va compilato
> prima di inviare la build in revisione.

---

## 3. Attivare i provider di accesso

In **Authentication → Providers**:

### Email (il più semplice, attivo di default)
Nessuna configurazione necessaria. L'app usa il link magico: l'utente
riceve un'email, la tocca ed è dentro, senza password.

### Google
1. Crea credenziali OAuth su
   [Google Cloud Console](https://console.cloud.google.com/apis/credentials)
   (tipo: *Web application*).
2. In **Authorized redirect URIs** metti l'indirizzo che Supabase mostra
   nella pagina del provider Google (`https://<progetto>.supabase.co/auth/v1/callback`).
3. Incolla *Client ID* e *Client Secret* in Supabase e salva.

### Apple
Richiede un **account Apple Developer a pagamento** (99 €/anno), lo stesso
che serve comunque per pubblicare su App Store.
1. Su [developer.apple.com](https://developer.apple.com) crea un
   *Services ID* e abilita *Sign in with Apple*.
2. Come *Return URL* usa lo stesso indirizzo di callback di Supabase.
3. Genera una chiave privata (.p8) e incolla in Supabase i valori
   richiesti (Team ID, Key ID, Services ID, chiave).

> Nota per App Store: se l'app offre l'accesso con Google, Apple **obbliga**
> a offrire anche Sign in with Apple. Sono già entrambi presenti
> nell'interfaccia.

---

## 4. Indirizzi di ritorno

In **Authentication → URL Configuration**, alla voce *Redirect URLs*,
aggiungi:

```
legul://accedi
```

È lo schema dell'app (definito in `app.json`): serve al browser per
restituire il controllo a Legul dopo il consenso. Se in futuro pubblichi
anche una versione web, aggiungi qui pure il suo indirizzo.

---

## 5. Pubblicare la funzione di eliminazione account

Apple e Google impongono che un'app che permette di registrarsi permetta
anche di **cancellare l'account dall'interno dell'app**. Il pulsante c'è
già (Profilo, in fondo), ma ha bisogno di una funzione lato server.

Non può farlo l'app da sola: eliminare un utente richiede la chiave
`service_role`, che ha pieni poteri sul database. Dentro il bundle
sarebbe estraibile da chiunque.

Con la [CLI di Supabase](https://supabase.com/docs/guides/cli) installata:

```bash
supabase login
supabase link --project-ref <id-del-progetto>
supabase functions deploy elimina-account
```

L'id del progetto è la parte iniziale del Project URL
(`https://<id-del-progetto>.supabase.co`).

Non serve impostare nessun segreto: `SUPABASE_URL` e
`SUPABASE_SERVICE_ROLE_KEY` sono già disponibili dentro le Edge Function.

Il codice sta in `supabase/functions/elimina-account/index.ts`. Accetta
solo il token di chi chiama e cancella esclusivamente sé stesso: non
riceve mai un id dall'esterno, quindi non è possibile passarle
l'identificativo di un altro utente.

La funzione fa una cosa sola, `deleteUser`: progressi, pseudonimo, voti e
blocchi spariscono per le chiavi esterne `on delete cascade`, i messaggi
li sistema il trigger della discussione (sezione 2-bis). Tutto sta in
un'unica transazione, quindi se la cancellazione fallisce l'account resta
com'era, ed è vero quello che l'app dice all'utente. Se usi la
discussione, rilancia `discussione.sql` aggiornato **prima** di pubblicare
l'app con questa funzione: con lo script vecchio la cancellazione di un
account si porta via anche le risposte che altri gli avevano dato.

> **Sign in with Apple e revoca del token.** Apple chiede che, quando un
> utente che ha usato Sign in with Apple elimina l'account, l'app revochi
> anche il token rilasciato da Apple. Con l'accesso web OAuth di Supabase
> usato oggi quel token non arriva né all'app né al server, quindi la
> revoca non è ancora fatta: richiede il passaggio all'accesso nativo
> (`expo-apple-authentication`). Il punto è segnato con un `TODO(Apple)`
> nel codice della funzione.

Per provarla senza pubblicarla: `supabase functions serve elimina-account`.

---

## Come funziona la sincronizzazione

- I progressi restano **sempre** salvati sul dispositivo: se la rete manca,
  si continua a studiare senza accorgersi di nulla.
- All'accesso, i progressi locali e quelli sul cloud vengono **fusi**, non
  sovrascritti: per ogni contatore vince il valore più alto, per ogni
  lezione il miglior numero di stelle, e le liste di badge e tracce lette
  si uniscono. Un dispositivo rimasto indietro non può quindi cancellare
  il lavoro fatto altrove.
- Da lì in poi ogni cambiamento viene inviato al cloud, al massimo una
  volta al secondo (durante una lezione lo stato cambia a ogni risposta).
- La preferenza sugli effetti sonori **non** viene sincronizzata: è una
  scelta legata al singolo dispositivo.

Il codice sta in `src/auth/` (sessione e provider) e in
`src/gamification/sync.ts` (fusione e salvataggio).
