import { useRef, useState, type KeyboardEvent } from 'react';
import { CLINIC_INFO, SERVICE_CATEGORIES, SERVICES } from '../data/clinicData';

type CategoryId = (typeof SERVICE_CATEGORIES)[number]['id'];

export function ServicesSection() {
  const [activeCategory, setActiveCategory] = useState<CategoryId>('odontoiatria');
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const visibleServices = SERVICES.filter((service) => service.category === activeCategory);

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const count = SERVICE_CATEGORIES.length;
    let nextIndex: number | null = null;

    if (event.key === 'ArrowRight') nextIndex = (index + 1) % count;
    else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + count) % count;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = count - 1;

    if (nextIndex === null) return;
    event.preventDefault();
    setActiveCategory(SERVICE_CATEGORIES[nextIndex].id);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <section id="trattamenti" className="section section--stone" aria-labelledby="trattamenti-title">
      <div className="container">
        <div className="section-header section-header--split">
          <div>
            <span className="kicker">Terapie e Prestazioni</span>
            <h2 id="trattamenti-title" className="heading-section">
              Aree cliniche e listino orientativo
            </h2>
            <p className="lead">
              Dalla prevenzione quotidiana all’implantologia a carico immediato, fino alla
              gnatologia posturale e alla medicina estetica del volto.
            </p>
          </div>
          <a
            href={CLINIC_INFO.miodottoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-cta"
          >
            Tutte le prestazioni su MioDottore ↗
          </a>
        </div>

        <div className="tabs-nav" role="tablist" aria-label="Categorie di trattamenti">
          {SERVICE_CATEGORIES.map((category, index) => {
            const isSelected = category.id === activeCategory;
            return (
              <button
                key={category.id}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                type="button"
                role="tab"
                id={`tab-${category.id}`}
                aria-selected={isSelected}
                aria-controls={`panel-${category.id}`}
                tabIndex={isSelected ? 0 : -1}
                className="tab-item"
                onClick={() => setActiveCategory(category.id)}
                onKeyDown={(e) => handleTabKeyDown(e, index)}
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
          className="services-directory"
        >
          {visibleServices.map((service) => (
            <article key={service.name} className="service-row">
              <div className="service-row__head">
                <h3 className="service-row__title">{service.name}</h3>
                <span className="service-row__price">{service.price}</span>
              </div>
              <p className="service-row__desc">{service.description}</p>
              <div className="service-row__meta">
                <span className="service-row__tag">{service.tag}</span>
                <a
                  href={CLINIC_INFO.miodottoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="service-row__book"
                >
                  Prenota ↗
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="pricing-note">
          <span>
            Tariffe indicative tratte dal profilo MioDottore della clinica e sempre confermate con
            preventivo trasparente in sede di visita diagnostica.
          </span>
          <a
            href={CLINIC_INFO.miodottoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="service-row__book"
          >
            Verifica disponibilità online ↗
          </a>
        </div>
      </div>
    </section>
  );
}
