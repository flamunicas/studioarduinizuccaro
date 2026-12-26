import { useEffect, useRef, useState } from 'react';
import { ShieldCheck, X } from 'lucide-react';
import { formatConsentDate, type GdprConsentRecord } from '../utils/consent';

interface CookiePreferencesModalProps {
  isOpen: boolean;
  consent: GdprConsentRecord | null;
  onClose: () => void;
  onSave: (maps: boolean) => void;
  onOpenCookiePolicy: () => void;
}

export function CookiePreferencesModal({
  isOpen,
  consent,
  onClose,
  onSave,
  onOpenCookiePolicy,
}: CookiePreferencesModalProps) {
  const [mapsEnabled, setMapsEnabled] = useState(Boolean(consent?.maps));
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    setMapsEnabled(Boolean(consent?.maps));
    closeBtnRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, consent, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="modal-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cookie-prefs-title"
      >
        <div className="modal-header">
          <div>
            <span className="eyebrow" style={{ marginBottom: 8 }}>
              Centro Preferenze · GDPR
            </span>
            <h2
              id="cookie-prefs-title"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.55rem',
                margin: 0,
                color: 'var(--color-ink)',
                lineHeight: 1.2,
              }}
            >
              Gestione preferenze cookie e terze parti
            </h2>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Chiudi preferenze cookie"
          >
            <X size={18} />
          </button>
        </div>

        <p style={{ margin: '0 0 18px', fontSize: '0.88rem', color: 'var(--color-text-muted)' }}>
          Puoi modificare o revocare il tuo consenso in qualsiasi momento. La scelta viene conservata
          localmente per 6 mesi (Linee Guida Garante Privacy 10/06/2021). Maggiori dettagli nella{' '}
          <button type="button" className="link-btn" onClick={onOpenCookiePolicy}>
            Cookie Policy
          </button>
          .
        </p>

        {consent && (
          <div className="consent-status-bar">
            <ShieldCheck size={15} aria-hidden="true" />
            <span>
              Preferenza salvata il {formatConsentDate(consent.updatedAt)} · Google Maps:{' '}
              <strong>{consent.maps ? 'Attivo' : 'Disattivato'}</strong>
            </span>
          </div>
        )}

        <div className="pref-list">
          <div className="pref-item">
            <div className="pref-item__head">
              <div>
                <h3 className="pref-item__title">Strumenti tecnici strettamente necessari</h3>
                <span className="pref-item__badge pref-item__badge--locked">Sempre attivi</span>
              </div>
              <input
                type="checkbox"
                checked
                disabled
                aria-label="Strumenti tecnici strettamente necessari sempre attivi"
                className="pref-switch"
              />
            </div>
            <p className="pref-item__desc">
              Utilizziamo esclusivamente una voce tecnica in <code>localStorage</code> (
              <code>az_gdpr_consent_v1</code>) per ricordare le tue preferenze privacy per 6 mesi.
              Nessun cookie di profilazione, analytics o marketing è presente su questo sito.
            </p>
          </div>

          <div className="pref-item">
            <div className="pref-item__head">
              <div>
                <label htmlFor="toggle-maps-consent" className="pref-item__title">
                  Contenuti di terze parti — Google Maps
                </label>
                <span className="pref-item__badge">Facoltativo</span>
              </div>
              <input
                id="toggle-maps-consent"
                type="checkbox"
                role="switch"
                checked={mapsEnabled}
                onChange={(e) => setMapsEnabled(e.target.checked)}
                className="pref-switch"
              />
            </div>
            <p className="pref-item__desc">
              Consente di incorporare la mappa interattiva di Google Maps (Google Ireland Ltd. /
              Google LLC) nella sezione Contatti. Se disattivato, nessuna richiesta viene inviata ai
              server di Google e potrai comunque aprire le indicazioni stradali tramite link diretto.
            </p>
          </div>
        </div>

        <div className="pref-actions">
          <button
            type="button"
            className="btn btn--secondary btn--sm"
            onClick={() => onSave(false)}
          >
            Solo necessari
          </button>
          <button
            type="button"
            className="btn btn--primary btn--sm"
            onClick={() => onSave(mapsEnabled)}
          >
            Salva preferenze
          </button>
          <button
            type="button"
            className="btn btn--ink btn--sm"
            onClick={() => onSave(true)}
          >
            Accetta tutti
          </button>
        </div>
      </div>
    </div>
  );
}
