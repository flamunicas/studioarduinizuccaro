import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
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
            <span className="kicker" style={{ marginBottom: 6 }}>
              Preferenze Privacy · GDPR
            </span>
            <h2 id="cookie-prefs-title" className="modal-title">
              Gestione cookie e contenuti esterni
            </h2>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Chiudi preferenze cookie"
          >
            <X size={17} />
          </button>
        </div>

        <p style={{ margin: '0 0 18px', fontSize: '0.9rem', color: 'var(--ink-secondary)' }}>
          Puoi modificare o revocare il tuo consenso in qualsiasi momento. La scelta viene conservata
          localmente per 6 mesi (Linee Guida Garante Privacy 10/06/2021). Consulta la{' '}
          <button type="button" className="link-btn" onClick={onOpenCookiePolicy}>
            Cookie Policy
          </button>
          .
        </p>

        {consent && (
          <div className="consent-status-bar">
            Preferenza salvata il {formatConsentDate(consent.updatedAt)} · Google Maps:{' '}
            <strong>{consent.maps ? 'Attivo' : 'Disattivato'}</strong>
          </div>
        )}

        <div className="pref-list">
          <div className="pref-item">
            <div className="pref-item__head">
              <div>
                <h3 className="pref-item__title">Strumenti tecnici strettamente necessari</h3>
                <span className="pref-item__state">Sempre attivi</span>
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
              Utilizziamo esclusivamente una voce tecnica in localStorage (az_gdpr_consent_v1) per
              ricordare la tua scelta privacy per 6 mesi. Nessun cookie di profilazione, analytics o
              marketing è presente su questo sito.
            </p>
          </div>

          <div className="pref-item">
            <div className="pref-item__head">
              <div>
                <label htmlFor="toggle-maps-consent" className="pref-item__title">
                  Contenuti di terze parti — Google Maps
                </label>
                <span className="pref-item__state">Facoltativo</span>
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
            className="btn btn--outline btn--sm"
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
            className="btn btn--dark btn--sm"
            onClick={() => onSave(true)}
          >
            Accetta tutti
          </button>
        </div>
      </div>
    </div>
  );
}
