import { useEffect, useRef } from 'react';
import { CalendarCheck2, ExternalLink, Phone, X } from 'lucide-react';
import { CLINIC_INFO, DOCTORS } from '../data/clinicData';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function BookingModal({ isOpen, onClose }: BookingModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    closeBtnRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className="modal-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-modal-title"
        aria-describedby="booking-modal-desc"
      >
        <div className="modal-header">
          <div>
            <span className="eyebrow" style={{ marginBottom: 8 }}>
              Prenotazione Online · MioDottore
            </span>
            <h2
              id="booking-modal-title"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.6rem',
                margin: 0,
                color: 'var(--color-ink)',
                lineHeight: 1.2,
              }}
            >
              Scegli come prenotare la tua visita
            </h2>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Chiudi finestra prenotazione"
          >
            <X size={18} />
          </button>
        </div>

        <p
          id="booking-modal-desc"
          style={{
            margin: '0 0 20px',
            fontSize: '0.9rem',
            color: 'var(--color-text-muted)',
          }}
        >
          Verrai reindirizzato alla pagina ufficiale verificata su <strong>MioDottore.it</strong>{' '}
          (piattaforma esterna con propria informativa privacy) per scegliere la prestazione e la
          fascia oraria disponibile. Questo sito non raccoglie né memorizza tuoi dati sanitari.
        </p>

        <div className="booking-options">
          <a
            href={CLINIC_INFO.miodottoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="booking-option booking-option--featured"
          >
            <div>
              <div className="booking-option__title">
                Clinica Odontoiatrica Arduini Zuccaro (Tutte le prestazioni)
              </div>
              <div className="booking-option__sub">
                Prima visita, igiene, implantologia, ortodonzia, gnatologia e medicina estetica
              </div>
            </div>
            <ExternalLink size={18} color="var(--color-primary-accessible)" aria-hidden="true" />
          </a>

          {DOCTORS.map((doctor) => (
            <a
              key={doctor.id}
              href={doctor.miodottoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="booking-option"
            >
              <div>
                <div className="booking-option__title">{doctor.name}</div>
                <div className="booking-option__sub">
                  {doctor.role} · {doctor.rating}/5 ({doctor.reviewCount} recensioni)
                </div>
              </div>
              <CalendarCheck2 size={18} color="var(--color-ink)" aria-hidden="true" />
            </a>
          ))}
        </div>

        <div
          style={{
            marginTop: 24,
            paddingTop: 18,
            borderTop: '1px solid var(--color-border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
            flexWrap: 'wrap',
          }}
        >
          <span style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)' }}>
            Preferisci prenotare telefonicamente con la segreteria?
          </span>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <a href={CLINIC_INFO.phoneHref} className="btn btn--secondary btn--sm">
              <Phone size={14} aria-hidden="true" />
              {CLINIC_INFO.phoneDisplay}
            </a>
            <a href={CLINIC_INFO.mobileHref} className="btn btn--secondary btn--sm">
              <Phone size={14} aria-hidden="true" />
              {CLINIC_INFO.mobileDisplay}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
