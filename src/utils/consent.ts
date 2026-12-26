export interface GdprConsentRecord {
  version: number;
  necessary: true;
  maps: boolean;
  updatedAt: string;
  expiresAt: string;
}

const CONSENT_STORAGE_KEY = 'az_gdpr_consent_v1';
const CONSENT_VERSION = 1;
const SIX_MONTHS_MS = 180 * 24 * 60 * 60 * 1000; // Linee Guida Garante Privacy 10/06/2021

export function loadConsent(): GdprConsentRecord | null {
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<GdprConsentRecord>;
    if (
      parsed.version !== CONSENT_VERSION ||
      parsed.necessary !== true ||
      typeof parsed.maps !== 'boolean' ||
      typeof parsed.expiresAt !== 'string' ||
      typeof parsed.updatedAt !== 'string'
    ) {
      return null;
    }

    if (Date.now() > new Date(parsed.expiresAt).getTime()) {
      window.localStorage.removeItem(CONSENT_STORAGE_KEY);
      return null;
    }

    return parsed as GdprConsentRecord;
  } catch {
    return null;
  }
}

export function saveConsent(maps: boolean): GdprConsentRecord {
  const now = new Date();
  const expires = new Date(now.getTime() + SIX_MONTHS_MS);
  const record: GdprConsentRecord = {
    version: CONSENT_VERSION,
    necessary: true,
    maps,
    updatedAt: now.toISOString(),
    expiresAt: expires.toISOString(),
  };

  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(record));
  } catch {
    // Fallback if storage is disabled by browser privacy mode
  }

  return record;
}

export function formatConsentDate(isoDate: string): string {
  try {
    return new Intl.DateTimeFormat('it-IT', {
      dateStyle: 'medium',
      timeStyle: 'short',
      timeZone: 'Europe/Rome',
    }).format(new Date(isoDate));
  } catch {
    return isoDate;
  }
}
