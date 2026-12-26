import { ShieldCheck, X } from 'lucide-react';

interface ConsentBannerProps {
  visible: boolean;
  onAcceptAll: () => void;
  onRejectOptional: () => void;
  onOpenPreferences: () => void;
  onOpenPrivacy: () => void;
  onOpenCookiePolicy: () => void;
}

export function ConsentBanner({
  visible,
  onAcceptAll,
  onRejectOptional,
  onOpenPreferences,
  onOpenPrivacy,
  onOpenCookiePolicy,
}: ConsentBannerProps) {
  if (!visible) return null;

  return (
    <aside
      className="consent-banner"
      role="region"
      aria-label="Informativa breve cookie e preferenze privacy"
    >
      <div className="consent-banner__card">
        <div className="consent-banner__header">
          <div className="consent-banner__title-wrap">
            <ShieldCheck size={18} color="var(--color-primary-accessible)" aria-hidden="true" />
            <h2 className="consent-banner__title">La tua privacy su questo sito</h2>
          </div>
          <button
            type="button"
            className="consent-banner__close"
            onClick={onRejectOptional}
            aria-label="Chiudi banner e mantieni solo gli strumenti tecnici necessari"
            title="Chiudi senza prestare consenso facoltativo"
          >
            <X size={17} />
          </button>
        </div>

        <p className="consent-banner__text">
          Questo sito utilizza esclusivamente strumenti tecnici necessari al salvataggio delle tue
          scelte e <strong>non usa cookie di profilazione, pubblicità o analytics</strong> (anche i
          font sono ospitati localmente). Solo con il tuo consenso facoltativo viene caricata la
          mappa interattiva di <strong>Google Maps</strong> nella sezione Contatti. Chiudendo
          questo banner con la <strong>×</strong> o cliccando <em>“Solo necessari”</em> continuerai
          senza servizi di terze parti. Consulta la{' '}
          <button type="button" className="link-btn" onClick={onOpenPrivacy}>
            Privacy Policy
          </button>{' '}
          e la{' '}
          <button type="button" className="link-btn" onClick={onOpenCookiePolicy}>
            Cookie Policy
          </button>
          .
        </p>

        <div className="consent-banner__actions">
          <button type="button" className="btn btn--secondary btn--sm" onClick={onRejectOptional}>
            Solo necessari
          </button>
          <button type="button" className="btn btn--secondary btn--sm" onClick={onOpenPreferences}>
            Personalizza
          </button>
          <button type="button" className="btn btn--ink btn--sm" onClick={onAcceptAll}>
            Accetta Google Maps
          </button>
        </div>
      </div>
    </aside>
  );
}
