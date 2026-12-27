import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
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
      if (event.key === 'Escape') onClose();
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
        if (event.target === event.currentTarget) onClose();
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
            <span className="kicker" style={{ marginBottom: 6 }}>
              Prenotazione Online · MioDottore
            </span>
            <h2 id="booking-modal-title" className="modal-title">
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
            <X size={17} />
          </button>
        </div>

        <p
          id="booking-modal-desc"
          style={{ margin: '0 0 20px', fontSize: '0.92rem', color: 'var(--ink-secondary)' }}
        >
          Verrai reindirizzato alla pagina ufficiale verificata su <strong>MioDottore.it</strong>{' '}
          (piattaforma esterna con propria informativa privacy) per selezionare la prestazione e
          l’orario disponibile. Questo sito non raccoglie né memorizza tuoi dati sanitari.
        </p>

        <div className="booking-list">
          <a
            href={CLINIC_INFO.miodottoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="booking-option"
          >
            <div>
              <div className="booking-option__title">
                Clinica Odontoiatrica Arduini Zuccaro (Tutte le prestazioni)
              </div>
              <div className="booking-option__sub">
                Prima visita, igiene, implantologia, ortodonzia, gnatologia e medicina estetica
              </div>
            </div>
            <span className="booking-option__arrow">Prenota ↗</span>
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
              <span className="booking-option__arrow">Profilo ↗</span>
            </a>
          ))}
        </div>

        <div
          style={{
            marginTop: 22,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
            flexWrap: 'wrap',
          }}
        >
          <span style={{ fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
            Preferisci prenotare con la segreteria?
          </span>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <a href={CLINIC_INFO.phoneHref} className="btn btn--outline btn--sm">
              {CLINIC_INFO.phoneDisplay}
            </a>
            <a href={CLINIC_INFO.mobileHref} className="btn btn--outline btn--sm">
              {CLINIC_INFO.mobileDisplay}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
