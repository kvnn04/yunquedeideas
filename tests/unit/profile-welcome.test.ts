import { describe, expect, it } from 'vitest';
import {
  PROFILE_WELCOME_NEW_ACCOUNT_MS,
  PROFILE_WELCOME_POSTPONE_MS,
  isNewProfileAccount,
  isProfileWelcomePostponed,
  profileWelcomeStorageKey,
} from '@/lib/profile/welcome';

const DAY_MS = 86_400_000;
const NOW = Date.parse('2026-12-13T12:00:00.000Z');

describe('bienvenida de perfil', () => {
  it('detecta cuentas nuevas dentro de la ventana de 7 días', () => {
    expect(PROFILE_WELCOME_NEW_ACCOUNT_MS).toBe(7 * DAY_MS);
    expect(isNewProfileAccount(new Date(NOW - DAY_MS).toISOString(), NOW)).toBe(true);
    expect(isNewProfileAccount(new Date(NOW - 7 * DAY_MS).toISOString(), NOW)).toBe(false);
    expect(isNewProfileAccount(new Date(NOW - 8 * DAY_MS).toISOString(), NOW)).toBe(false);
  });

  it('no muestra el modal sin una fecha válida', () => {
    expect(isNewProfileAccount(null, NOW)).toBe(false);
    expect(isNewProfileAccount(undefined, NOW)).toBe(false);
    expect(isNewProfileAccount('no-es-fecha', NOW)).toBe(false);
    // Reloj raro (fecha futura): se trata como existente, no como nueva.
    expect(isNewProfileAccount(new Date(NOW + DAY_MS).toISOString(), NOW)).toBe(false);
  });

  it('posterga el aviso 7 días y lo vuelve a mostrar después', () => {
    expect(PROFILE_WELCOME_POSTPONE_MS).toBe(7 * DAY_MS);
    const stored = String(NOW);
    expect(isProfileWelcomePostponed(stored, NOW + DAY_MS)).toBe(true);
    expect(isProfileWelcomePostponed(stored, NOW + 6 * DAY_MS)).toBe(true);
    expect(isProfileWelcomePostponed(stored, NOW + 7 * DAY_MS)).toBe(false);
  });

  it('ignora valores ausentes o viejos', () => {
    expect(isProfileWelcomePostponed(null, NOW)).toBe(false);
    expect(isProfileWelcomePostponed(undefined, NOW)).toBe(false);
    expect(isProfileWelcomePostponed('', NOW)).toBe(false);
    expect(isProfileWelcomePostponed('no-es-numero', NOW)).toBe(false);
    // El `'1'` booleano de la v1 no posterga la v2.
    expect(isProfileWelcomePostponed('1', NOW)).toBe(false);
  });

  it('usa una clave por usuario', () => {
    expect(profileWelcomeStorageKey('user-1')).toBe('yunque:profile-welcome:v2:user-1');
    expect(profileWelcomeStorageKey('user-1')).not.toBe(profileWelcomeStorageKey('user-2'));
  });
});
