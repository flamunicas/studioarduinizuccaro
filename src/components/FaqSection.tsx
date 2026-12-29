import { useState } from 'react';
import { CLINIC_INFO, FAQS } from '../data/clinicData';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="section section--stone" aria-labelledby="faq-title">
      <div className="container faq-split">
        <div className="faq-intro">
          <span className="kicker">Informazioni per i Pazienti</span>
          <h2 id="faq-title" className="heading-section">
            Domande frequenti
          </h2>
          <p className="lead">
            Indicazioni pratiche su prenotazioni, sedazione cosciente, accoglienza dei bambini,
            accessibilità della struttura e modalità di pagamento.
          </p>
          <div style={{ marginTop: 28 }}>
            <a
              href={CLINIC_INFO.miodottoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-cta"
            >
              Prenota o scrivi su MioDottore ↗
            </a>
          </div>
        </div>

        <div className="faq-list">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question} className="faq-item">
                <button
                  type="button"
                  className="faq-trigger"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${idx}`}
                  id={`faq-trigger-${idx}`}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                >
                  <span>{item.question}</span>
                  <span className="faq-symbol" aria-hidden="true">
                    {isOpen ? '−' : '+'}
                  </span>
                </button>
                {isOpen && (
                  <div
                    id={`faq-panel-${idx}`}
                    role="region"
                    aria-labelledby={`faq-trigger-${idx}`}
                    className="faq-panel"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
