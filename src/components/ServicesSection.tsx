import { useState } from 'react';
import { ArrowUpRight, CalendarCheck2 } from 'lucide-react';
import { CLINIC_INFO, SERVICE_CATEGORIES, SERVICES } from '../data/clinicData';

type CategoryId = (typeof SERVICE_CATEGORIES)[number]['id'];

export function ServicesSection() {
  const [activeCategory, setActiveCategory] = useState<CategoryId>('odontoiatria');

  const visibleServices = SERVICES.filter((service) => service.category === activeCategory);

  return (
    <section id="trattamenti" className="section section--subtle" aria-labelledby="trattamenti-title">
      <div className="container">
        <div className="section-header section-header--split">
          <div>
            <span className="eyebrow">Aree Cliniche &amp; Prestazioni</span>
            <h2 id="trattamenti-title" className="heading-section">
              Percorsi su misura per salute orale, postura ed estetica del volto
            </h2>
            <p className="lead">
              Dalla prevenzione quotidiana all’implantologia avanzata a carico immediato, fino alla
              medicina estetica: tutte le prestazioni prenotabili direttamente su MioDottore.
            </p>
          </div>
          <a
            href={CLINIC_INFO.miodottoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--ink"
          >
            <CalendarCheck2 size={16} aria-hidden="true" />
            Listino completo su MioDottore
          </a>
        </div>

        <div className="tabs-bar" role="tablist" aria-label="Categorie di trattamenti">
          {SERVICE_CATEGORIES.map((category) => {
            const isSelected = category.id === activeCategory;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                id={`tab-${category.id}`}
                aria-selected={isSelected}
                aria-controls={`panel-${category.id}`}
                className="tab-btn"
                onClick={() => setActiveCategory(category.id)}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        <div
          id={`panel-${activeCategory}`}
          role="tabpanel"
          aria-labelledby={`tab-${activeCategory}`}
          className="services-grid"
        >
          {visibleServices.map((service) => (
            <article key={service.name} className="service-card">
              <div className="service-card__top">
                <span className="service-card__kicker">{service.tag}</span>
                <h3 className="service-card__title">{service.name}</h3>
                <p className="service-card__desc">{service.description}</p>
              </div>
              <div className="service-card__footer">
                <span className="service-card__price">{service.price}</span>
                <a
                  href={CLINIC_INFO.miodottoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="service-card__link"
                >
                  Prenota
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="pricing-footnote">
          <span>
            Le tariffe indicate sono orientative come pubblicate sul profilo ufficiale MioDottore
            dello studio e vengono sempre confermate in sede di visita diagnostica.
          </span>
          <a
            href={CLINIC_INFO.miodottoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{ fontWeight: 600, color: 'var(--color-primary-accessible)' }}
          >
            Verifica disponibilità su MioDottore →
          </a>
        </div>
      </div>
    </section>
  );
}
