// Qui si verifica il testo degli errori, non il pannello: niente animazioni né sessione.
jest.mock('react-native-reanimated', () => ({
  __esModule: true,
  default: { View: 'View' },
  useAnimatedStyle: () => ({}),
  useSharedValue: (v: unknown) => ({ value: v }),
  withSpring: (v: unknown) => v,
}));
jest.mock('../Entrata', () => ({ Entrata: 'View' }));
jest.mock('../../auth/AuthContext', () => ({ useAuth: () => ({}) }));

import { messaggioErrore } from '../PannelloAccesso';

/** Un errore come quelli di Supabase: messaggio inglese, codice e stato. */
function erroreSupabase(message: string, extra: Record<string, unknown> = {}) {
  return Object.assign(new Error(message), extra);
}

/*
  Supabase risponde in inglese, e quelle frasi arrivavano tali e quali
  nell'avviso di accesso.
*/
describe('errori di accesso', () => {
  it('traduce il limite di tentativi', () => {
    for (const e of [
      erroreSupabase('For security purposes, you can only request this after 60 seconds.'),
      erroreSupabase('Email rate limit exceeded', { status: 429 }),
      erroreSupabase('qualunque', { code: 'over_email_send_rate_limit' }),
    ]) {
      expect(messaggioErrore(e)).toMatch(/Troppi tentativi/);
    }
  });

  it('traduce l’indirizzo non valido', () => {
    for (const e of [
      erroreSupabase('Unable to validate email address: invalid format'),
      erroreSupabase('Email address "pippo@x" is invalid', { code: 'email_address_invalid' }),
    ]) {
      expect(messaggioErrore(e)).toMatch(/non risulta valido/);
    }
  });

  it('riconosce la rete assente', () => {
    for (const e of [
      new TypeError('Network request failed'),
      erroreSupabase('Failed to fetch', { name: 'AuthRetryableFetchError' }),
    ]) {
      expect(messaggioErrore(e)).toMatch(/Connessione assente/);
    }
  });

  it('traduce l’accesso con email disattivato', () => {
    expect(messaggioErrore(erroreSupabase('Signups not allowed for otp'))).toMatch(
      /non è disponibile/
    );
  });

  it('lascia passare gli errori rari e non esplode sul vuoto', () => {
    expect(messaggioErrore(new Error('Qualcosa di raro'))).toBe('Qualcosa di raro');
    expect(messaggioErrore(new Error(''))).toBe('Riprova tra qualche istante.');
    expect(messaggioErrore(undefined)).toBe('Riprova tra qualche istante.');
  });
});
