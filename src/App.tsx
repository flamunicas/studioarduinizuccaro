import { useMemo, useState } from 'react';
import {
  Accessibility,
  ArrowUpRight,
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  CreditCard,
  ExternalLink,
  HeartHandshake,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Star,
} from 'lucide-react';
import {
  CLINIC_INFO,
  DOCTORS,
  OPENING_HOURS,
  REVIEWS,
  TECHNOLOGIES,
} from './data/clinicData';
import { getClinicLiveStatus } from './utils/openingStatus';
import { Header } from './components/Header';
import { ServicesSection } from './components/ServicesSection';
import { FaqSection } from './components/FaqSection';
import { BookingModal } from './components/BookingModal';
import { BrandMark } from './components/BrandMark';
import { MapConsentEmbed } from './components/MapConsentEmbed';
import { ConsentBanner } from './components/ConsentBanner';
import { CookiePreferencesModal } from './components/CookiePreferencesModal';
import { LegalModal, type LegalTab } from './components/LegalModal';
import { loadConsent, saveConsent, type GdprConsentRecord } from './utils/consent';

export function App() {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [consent, setConsent] = useState<GdprConsentRecord | null>(() => loadConsent());
  const [cookiePrefsOpen, setCookiePrefsOpen] = useState(false);
  const [legalTab, setLegalTab] = useState<LegalTab | null>(null);
  const liveStatus = useMemo(() => getClinicLiveStatus(), []);

  const hasMapsConsent = Boolean(consent?.maps);
  const showBanner = consent === null && !cookiePrefsOpen && legalTab === null;

  const handleSaveConsent = (maps: boolean) => {
    const updated = saveConsent(maps);
    setConsent(updated);
    setCookiePrefsOpen(false);
  };

  return (
    <div id="top">
      <a href="#main-content" className="skip-link">
        Salta al contenuto principale
      </a>

      <Header liveStatus={liveStatus} onOpenBooking={() => setBookingModalOpen(true)} />

      <main id="main-content">
        {/* ================================================================
            HERO SECTION
           ================================================================ */}
        <section className="hero" aria-labelledby="hero-title">
          <div className="container hero__grid">
            <div>
              <span className="eyebrow">
                Frosinone · Clinica Odontoiatrica &amp; Medicina Estetica
              </span>
              <h1 id="hero-title" className="heading-hero">
                Odontoiatria d’eccellenza e <em>armonia del sorriso</em>, senza paura.
              </h1>
              <p className="lead">
                Lo <strong>Studio Associato Arduini e Zuccaro</strong> unisce tecnologia digitale,
                chirurgia minimamente invasiva, sedazione cosciente e medicina estetica in una
                clinica moderna di 500 mq a Frosinone, dedicata a tutta la famiglia.
              </p>

              <div className="hero__actions">
                <a
                  href={CLINIC_INFO.miodottoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--primary btn--lg"
                >
                  <Calendar size={18} aria-hidden="true" />
                  Prenota su MioDottore
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
                <button
                  type="button"
                  className="btn btn--secondary btn--lg"
                  onClick={() => setBookingModalOpen(true)}
                >
                  Scegli lo specialista
                </button>
              </div>

              <div className="hero__trust" aria-label="Indicatori di fiducia della clinica">
                <div className="hero__trust-item">
                  <span className="hero__trust-value">
                    <Star size={18} fill="#d97706" color="#d97706" aria-hidden="true" />
                    {CLINIC_INFO.miodottoreRating} / 5
                  </span>
                  <span className="hero__trust-label">
                    {CLINIC_INFO.miodottoreReviews} recensioni verificate su MioDottore
                  </span>
                </div>
                <div className="hero__trust-item">
                  <span className="hero__trust-value">{CLINIC_INFO.surfaceArea}</span>
                  <span className="hero__trust-label">
                    Clinica moderna, accessibile e con parcheggio
                  </span>
                </div>
                <div className="hero__trust-item">
                  <span className="hero__trust-value">Laser &amp; Sedazione</span>
                  <span className="hero__trust-label">
                    Cure indolori per bambini e pazienti ansiosi
                  </span>
                </div>
              </div>
            </div>

            <div className="hero__visual">
              <div className="hero__frame">
                <img
                  src="/images/maps-reception.jpg"
                  alt="Reception e sala d'accoglienza della Clinica Odontoiatrica Arduini Zuccaro a Frosinone"
                  width={1500}
                  height={1162}
                />
              </div>

              <div className="hero__badge-card">
                <div className="hero__badge-meta">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                    <span
                      className={`status-pill ${
                        liveStatus.isOpen ? 'status-pill--open' : 'status-pill--closed'
                      }`}
                    >
                      <span className="status-dot" aria-hidden="true" />
                      {liveStatus.label}
                    </span>
                    <span className="hero__badge-sub">{liveStatus.detail}</span>
                  </div>
                  <span className="hero__badge-title">{CLINIC_INFO.fullAddress}</span>
                </div>
                <a
                  href={CLINIC_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--secondary btn--sm"
                >
                  Indicazioni
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            PILLARS STRIP
           ================================================================ */}
        <section className="metrics-band" aria-label="Punti di forza della clinica">
          <div className="container metrics-grid">
            <div className="metric-card">
              <span className="metric-card__icon" aria-hidden="true">
                <ShieldCheck size={19} />
              </span>
              <div>
                <h2 className="metric-card__title">Esperienza dal 1997</h2>
                <p className="metric-card__desc">
                  Studio associato familiare guidato da tre odontoiatri con formazione d’eccellenza.
                </p>
              </div>
            </div>

            <div className="metric-card">
              <span className="metric-card__icon" aria-hidden="true">
                <HeartHandshake size={19} />
              </span>
              <div>
                <h2 className="metric-card__title">Approccio senza dolore</h2>
                <p className="metric-card__desc">
                  Sedazione cosciente al protossido d’azoto e laser terapia senza anestesia.
                </p>
              </div>
            </div>

            <div className="metric-card">
              <span className="metric-card__icon" aria-hidden="true">
                <Sparkles size={19} />
              </span>
              <div>
                <h2 className="metric-card__title">Odontoiatria &amp; Estetica</h2>
                <p className="metric-card__desc">
                  Salute del cavo orale, gnatologia posturale e medicina estetica del volto.
                </p>
              </div>
            </div>

            <div className="metric-card">
              <span className="metric-card__icon" aria-hidden="true">
                <Building2 size={19} />
              </span>
              <div>
                <h2 className="metric-card__title">Struttura di 500 mq</h2>
                <p className="metric-card__desc">
                  Ambienti luminosi, reparti dedicati e piena accessibilità in sedia a rotelle.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            ABOUT / LO STUDIO
           ================================================================ */}
        <section id="studio" className="section" aria-labelledby="studio-title">
          <div className="container">
            <div className="about-grid">
              <div className="editorial-photo">
                <img
                  src="/images/maps-esterno.jpg"
                  alt="Ingresso esterno dello Studio Dentistico Arduini Zuccaro in Via Fratelli De Filippo 17 a Frosinone"
                  width={1600}
                  height={900}
                  loading="lazy"
                />
              </div>

              <div className="about-copy">
                <span className="eyebrow">Lo Studio Associato</span>
                <h2 id="studio-title" className="heading-section">
                  Una clinica di famiglia dove rigore clinico e accoglienza convivono
                </h2>
                <p>
                  Situata a Frosinone in <strong>Via Fratelli De Filippo 17</strong>, la Clinica
                  Odontoiatrica Arduini Zuccaro si sviluppa su circa <strong>500 mq</strong> dedicati
                  alla prevenzione, alla chirurgia implantare avanzata, all’ortodonzia per adulti e
                  bambini e alla medicina estetica.
                </p>
                <p>
                  Guidata dal <strong>Dr. Luca Arduini</strong>, dalla{' '}
                  <strong>Dott.ssa Daiana Zuccaro</strong> e dalla{' '}
                  <strong>Dott.ssa Tanya Arduini</strong>, la struttura nasce con una filosofia
                  precisa: ascoltare ogni paziente con chiarezza, eliminare l’ansia da poltrona grazie
                  a protocolli moderni e costruire risultati naturali e duraturi nel tempo.
                </p>

                <ul className="feature-list">
                  <li>
                    <CheckCircle2 size={16} aria-hidden="true" />
                    <span>Ingresso, parcheggio e bagno accessibili</span>
                  </li>
                  <li>
                    <CheckCircle2 size={16} aria-hidden="true" />
                    <span>Pedodonzia delicata e sedazione cosciente</span>
                  </li>
                  <li>
                    <CheckCircle2 size={16} aria-hidden="true" />
                    <span>Implantologia mini-invasiva Magnetic Mallet</span>
                  </li>
                  <li>
                    <CheckCircle2 size={16} aria-hidden="true" />
                    <span>Pagamenti con carte, bancomat e NFC</span>
                  </li>
                </ul>

                <div style={{ marginTop: 12 }}>
                  <button type="button" className="btn btn--primary" onClick={() => setBookingModalOpen(true)}>
                    <Calendar size={16} aria-hidden="true" />
                    Prenota una prima visita
                  </button>
                </div>
              </div>
            </div>

            <div className="studio-gallery" aria-label="Galleria fotografica reale della clinica">
              <figure className="gallery-card">
                <div className="gallery-card__media">
                  <img
                    src="/images/maps-attesa.jpg"
                    alt="Sala d'attesa luminosa dello Studio Associato Arduini e Zuccaro"
                    width={1600}
                    height={1067}
                    loading="lazy"
                  />
                </div>
                <figcaption className="gallery-card__caption">
                  <span>Sala d’attesa luminosa</span>
                  <span className="gallery-card__source">Google Maps</span>
                </figcaption>
              </figure>

              <figure className="gallery-card">
                <div className="gallery-card__media">
                  <img
                    src="/images/maps-ufficio.jpg"
                    alt="Sala consulenze e pianificazione dei trattamenti odontoiatrici"
                    width={1600}
                    height={900}
                    loading="lazy"
                  />
                </div>
                <figcaption className="gallery-card__caption">
                  <span>Studio consulenze</span>
                  <span className="gallery-card__source">Google Maps</span>
                </figcaption>
              </figure>

              <figure className="gallery-card">
                <div className="gallery-card__media">
                  <img
                    src="/images/fb-formazione.jpg"
                    alt="Corso di aggiornamento clinico tenuto dal Dr. Luca Arduini nella sala formazione dello studio"
                    width={2048}
                    height={1536}
                    loading="lazy"
                  />
                </div>
                <figcaption className="gallery-card__caption">
                  <span>Sala corsi &amp; formazione clinica</span>
                  <span className="gallery-card__source">Facebook</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* ================================================================
            SERVICES & INDICATIVE PRICING
           ================================================================ */}
        <ServicesSection />

        {/* ================================================================
            TECHNOLOGIES & SIGNATURE PROTOCOLS
           ================================================================ */}
        <section id="tecnologie" className="section section--dark" aria-labelledby="tech-title">
          <div className="container tech-layout">
            <div className="tech-sticky">
              <div>
                <span className="eyebrow eyebrow--light">Tecnologie &amp; Protocolli</span>
                <h2 id="tech-title" className="heading-section">
                  Strumentazione d’avanguardia per interventi più rapidi, precisi e gentili
                </h2>
                <p className="lead">
                  Ogni investimento tecnologico della clinica ha un obiettivo concreto: ridurre
                  invasività, tempi di recupero e fastidio per il paziente.
                </p>
              </div>

              <div className="tech-photo">
                <img
                  src="/images/maps-sala-chirurgica.jpg"
                  alt="Sala chirurgica odontoiatrica della Clinica Arduini Zuccaro con lampada scialitica, microscopio e monitor diagnostico"
                  width={1200}
                  height={1600}
                  loading="lazy"
                />
              </div>

              <div>
                <a
                  href={CLINIC_INFO.miodottoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--ghost-light"
                >
                  Richiedi una valutazione tecnologica su MioDottore
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="tech-grid">
              {TECHNOLOGIES.map((tech) => (
                <article key={tech.number} className="tech-card">
                  <span className="tech-card__num">{tech.number}</span>
                  <h3 className="tech-card__title">{tech.title}</h3>
                  <p className="tech-card__desc">{tech.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================
            TEAM MEDICO
           ================================================================ */}
        <section id="team" className="section" aria-labelledby="team-title">
          <div className="container">
            <div className="team-intro-grid">
              <div>
                <span className="eyebrow">L’Équipe Medica</span>
                <h2 id="team-title" className="heading-section">
                  Tre specialisti, un unico percorso integrato
                </h2>
                <p className="lead">
                  Ogni medico coordina la propria area specialistica in sinergia con il resto dello
                  studio. Puoi prenotare direttamente sul profilo MioDottore del professionista che
                  preferisci.
                </p>
              </div>

              <figure className="team-portrait-card">
                <div className="team-portrait-card__media">
                  <img
                    src="/images/maps-dottori.jpg"
                    alt="Dott.ssa Daiana Zuccaro e Dr. Luca Arduini nello studio di Frosinone"
                    width={1067}
                    height={1600}
                    loading="lazy"
                  />
                </div>
                <figcaption className="team-portrait-card__caption">
                  <span>Dott.ssa Daiana Zuccaro &amp; Dr. Luca Arduini</span>
                  <span className="gallery-card__source">Google Maps</span>
                </figcaption>
              </figure>
            </div>

            <div className="team-grid">
              {DOCTORS.map((doctor) => (
                <article key={doctor.id} className="doctor-card">
                  <div>
                    <div className="doctor-card__header">
                      <span className="doctor-monogram" aria-hidden="true">
                        {doctor.initials}
                      </span>
                      <span className="doctor-rating" aria-label={`Valutazione ${doctor.rating} su 5 basata su ${doctor.reviewCount} recensioni`}>
                        <Star size={13} fill="#d97706" color="#d97706" aria-hidden="true" />
                        {doctor.rating}/5 · {doctor.reviewCount} rec.
                      </span>
                    </div>

                    <h3 className="doctor-card__name">{doctor.name}</h3>
                    <p className="doctor-card__role">{doctor.role}</p>
                    <div className="doctor-card__edu">{doctor.education}</div>
                    <p className="doctor-card__bio">{doctor.bio}</p>

                    <div className="tag-row" aria-label={`Specializzazioni di ${doctor.name}`}>
                      {doctor.specialties.map((spec) => (
                        <span key={spec} className="tag">
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>

                  <a
                    href={doctor.miodottoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--primary"
                    style={{ width: '100%' }}
                  >
                    <Calendar size={15} aria-hidden="true" />
                    Prenota su MioDottore
                    <ExternalLink size={14} aria-hidden="true" />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================
            VERIFIED PATIENT REVIEWS
           ================================================================ */}
        <section id="recensioni" className="section section--subtle" aria-labelledby="recensioni-title">
          <div className="container">
            <div className="section-header section-header--split">
              <div>
                <span className="eyebrow">Recensioni Verificate</span>
                <h2 id="recensioni-title" className="heading-section">
                  La fiducia dei pazienti, raccontata con le loro parole
                </h2>
                <p className="lead">
                  Estratti autentici dalle recensioni pubblicate sulla pagina ufficiale MioDottore
                  della Clinica Odontoiatrica Arduini Zuccaro.
                </p>
              </div>

              <div className="reviews-summary">
                <a
                  href={CLINIC_INFO.miodottoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rating-box"
                >
                  <span className="rating-box__score">{CLINIC_INFO.miodottoreRating}</span>
                  <span className="rating-box__meta">
                    <strong style={{ color: 'var(--color-ink)' }}>MioDottore.it</strong>
                    <span>{CLINIC_INFO.miodottoreReviews} recensioni</span>
                  </span>
                </a>
                <a
                  href={CLINIC_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rating-box"
                >
                  <span className="rating-box__score">{CLINIC_INFO.googleRating}</span>
                  <span className="rating-box__meta">
                    <strong style={{ color: 'var(--color-ink)' }}>Google Maps</strong>
                    <span>{CLINIC_INFO.googleReviews} recensioni</span>
                  </span>
                </a>
              </div>
            </div>

            <div className="reviews-grid">
              {REVIEWS.map((review) => (
                <article key={`${review.author}-${review.date}`} className="review-card">
                  <div>
                    <div className="review-card__stars" aria-label="5 stelle su 5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} size={15} fill="#d97706" color="#d97706" aria-hidden="true" />
                      ))}
                    </div>
                    <blockquote className="review-card__quote">“{review.quote}”</blockquote>
                  </div>

                  <footer className="review-card__footer">
                    <div>
                      <div className="review-card__author">{review.author}</div>
                      <div className="review-card__doctor">{review.doctor}</div>
                    </div>
                    <span className="review-card__date">{review.date}</span>
                  </footer>
                </article>
              ))}

              <article
                className="review-card"
                style={{
                  backgroundColor: 'var(--color-ink)',
                  borderColor: 'var(--color-ink)',
                  color: 'var(--color-surface)',
                }}
              >
                <div>
                  <span className="eyebrow eyebrow--light" style={{ marginBottom: 12 }}>
                    MioDottore Verificato
                  </span>
                  <h3
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.5rem',
                      margin: '0 0 12px',
                      lineHeight: 1.25,
                    }}
                  >
                    Leggi tutte le {CLINIC_INFO.miodottoreReviews} recensioni verificate
                  </h3>
                  <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--color-text-on-dark-muted)' }}>
                    Valutazione media di {CLINIC_INFO.miodottoreRating}/5 su accoglienza,
                    puntualità, delicatezza clinica e approccio con i bambini.
                  </p>
                </div>
                <a
                  href={CLINIC_INFO.miodottoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--primary"
                  style={{ width: '100%' }}
                >
                  Vai su MioDottore
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </article>
            </div>
          </div>
        </section>

        {/* ================================================================
            FAQ ACCORDION
           ================================================================ */}
        <FaqSection />

        {/* ================================================================
            CONTACTS, HOURS & MAP
           ================================================================ */}
        <section id="contatti" className="section section--subtle" aria-labelledby="contatti-title">
          <div className="container">
            <div className="section-header">
              <span className="eyebrow">Dove Siamo &amp; Orari</span>
              <h2 id="contatti-title" className="heading-section">
                Contatti, orari di apertura e prenotazioni
              </h2>
              <p className="lead">
                Si consiglia la prenotazione tramite MioDottore o telefono per garantirti la massima
                puntualità e un tempo dedicato alla tua visita.
              </p>
            </div>

            <div className="contact-grid">
              <div className="contact-panel">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
                  <h3
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.35rem',
                      margin: 0,
                      color: 'var(--color-ink)',
                    }}
                  >
                    Recapiti dello Studio
                  </h3>
                  <span
                    className={`status-pill ${
                      liveStatus.isOpen ? 'status-pill--open' : 'status-pill--closed'
                    }`}
                  >
                    <span className="status-dot" aria-hidden="true" />
                    {liveStatus.label}
                  </span>
                </div>

                <div className="contact-rows">
                  <div className="contact-row">
                    <span className="contact-row__icon" aria-hidden="true">
                      <MapPin size={18} />
                    </span>
                    <div>
                      <div className="contact-row__label">Indirizzo</div>
                      <div className="contact-row__value">
                        <a
                          href={CLINIC_INFO.googleMapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {CLINIC_INFO.fullAddress}
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="contact-row">
                    <span className="contact-row__icon" aria-hidden="true">
                      <Phone size={18} />
                    </span>
                    <div>
                      <div className="contact-row__label">Telefono fisso</div>
                      <div className="contact-row__value">
                        <a href={CLINIC_INFO.phoneHref}>{CLINIC_INFO.phoneDisplay}</a>
                      </div>
                    </div>
                  </div>

                  <div className="contact-row">
                    <span className="contact-row__icon" aria-hidden="true">
                      <Smartphone size={18} />
                    </span>
                    <div>
                      <div className="contact-row__label">Cellulare segreteria</div>
                      <div className="contact-row__value">
                        <a href={CLINIC_INFO.mobileHref}>{CLINIC_INFO.mobileDisplay}</a>
                      </div>
                    </div>
                  </div>

                  <div className="contact-row">
                    <span className="contact-row__icon" aria-hidden="true">
                      <Mail size={18} />
                    </span>
                    <div>
                      <div className="contact-row__label">Email</div>
                      <div className="contact-row__value">
                        <a href={`mailto:${CLINIC_INFO.email}`}>{CLINIC_INFO.email}</a>
                      </div>
                    </div>
                  </div>
                </div>

                <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: 20 }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      marginBottom: 12,
                      fontWeight: 600,
                      color: 'var(--color-ink)',
                      fontSize: '0.92rem',
                    }}
                  >
                    <Clock size={16} color="var(--color-primary-accessible)" aria-hidden="true" />
                    <span>Orari di apertura settimanali</span>
                  </div>

                  <table className="hours-table" aria-label="Orari di apertura dello studio">
                    <tbody>
                      {OPENING_HOURS.map((row) => {
                        const isToday = row.dayIndex === liveStatus.todayIndex;
                        return (
                          <tr key={row.day} className={isToday ? 'is-today' : undefined}>
                            <th scope="row">
                              {row.day} {isToday ? '(Oggi)' : ''}
                            </th>
                            <td>{row.hours}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  <a
                    href={CLINIC_INFO.miodottoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--primary"
                    style={{ flex: 1 }}
                  >
                    <Calendar size={16} aria-hidden="true" />
                    Prenota su MioDottore
                  </a>
                  <a href={CLINIC_INFO.phoneHref} className="btn btn--secondary">
                    <Phone size={16} aria-hidden="true" />
                    Chiama ora
                  </a>
                </div>
              </div>

              <div className="map-card">
                <MapConsentEmbed
                  hasMapsConsent={hasMapsConsent}
                  onAcceptMaps={() => handleSaveConsent(true)}
                  onRevokeMaps={() => handleSaveConsent(false)}
                  onOpenCookiePolicy={() => setLegalTab('cookies')}
                />
                <div className="map-card__footer">
                  <div className="amenities-row" aria-label="Servizi e accessibilità della struttura">
                    <span className="amenity-chip">
                      <Accessibility size={14} aria-hidden="true" />
                      Ingresso, parcheggio e bagno accessibili
                    </span>
                    <span className="amenity-chip">
                      <CreditCard size={14} aria-hidden="true" />
                      Carte, Bancomat &amp; NFC
                    </span>
                  </div>
                  <a
                    href={CLINIC_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--secondary btn--sm"
                  >
                    Apri su Google Maps
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            FINAL BOOKING CTA BANNER
           ================================================================ */}
        <section className="section" aria-label="Prenota il tuo appuntamento">
          <div className="container">
            <div className="cta-banner">
              <div>
                <span className="eyebrow eyebrow--light" style={{ marginBottom: 10 }}>
                  Prenotazione Immediata
                </span>
                <h2 className="cta-banner__title">
                  Prenota la tua visita online in pochi istanti
                </h2>
                <p className="cta-banner__sub">
                  Accedi direttamente al calendario verificato su MioDottore per scegliere la
                  prestazione o lo specialista più adatto alle tue esigenze.
                </p>
              </div>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <a
                  href={CLINIC_INFO.miodottoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--primary btn--lg"
                >
                  <Calendar size={18} aria-hidden="true" />
                  Prenota su MioDottore
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
                <a href={CLINIC_INFO.phoneHref} className="btn btn--ghost-light btn--lg">
                  <Phone size={17} aria-hidden="true" />
                  {CLINIC_INFO.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ================================================================
          FOOTER
         ================================================================ */}
      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <a href="#top" className="brand" style={{ marginBottom: 14 }}>
                <BrandMark />
                <span className="brand__text">
                  <span className="brand__kicker">Studio Associato · Frosinone</span>
                  <span className="brand__name">Arduini &amp; Zuccaro</span>
                </span>
              </a>
              <p style={{ margin: '0 0 12px', fontSize: '0.875rem', color: 'var(--color-text-muted)', maxWidth: '34ch' }}>
                Clinica odontoiatrica multidisciplinare e medicina estetica a Frosinone.
                Implantologia, ortodonzia, pedodonzia, gnatologia e sedazione cosciente.
              </p>
              <div className="social-row" aria-label="Canali ufficiali dello studio">
                <a
                  href={CLINIC_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                  aria-label="Instagram @arduinizuccaro"
                  title="Instagram"
                >
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                </a>
                <a
                  href={CLINIC_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                  aria-label="Facebook Studio Arduini - Zuccaro"
                  title="Facebook"
                >
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                </a>
                <a
                  href={CLINIC_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                  aria-label="Google Maps Studio Associato Arduini e Zuccaro"
                  title="Google Maps"
                >
                  <MapPin size={17} aria-hidden="true" />
                </a>
                <a
                  href={CLINIC_INFO.miodottoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                  aria-label="Prenota su MioDottore"
                  title="MioDottore"
                >
                  <Calendar size={17} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div>
              <h3 className="footer-heading">Esplora</h3>
              <ul className="footer-links">
                <li><a href="#studio">Lo Studio</a></li>
                <li><a href="#trattamenti">Trattamenti</a></li>
                <li><a href="#tecnologie">Tecnologie</a></li>
                <li><a href="#team">Il Team Medico</a></li>
                <li><a href="#recensioni">Recensioni</a></li>
                <li><a href="#faq">Domande Frequenti</a></li>
              </ul>
            </div>

            <div>
              <h3 className="footer-heading">Prenota su MioDottore</h3>
              <ul className="footer-links">
                <li>
                  <a href={CLINIC_INFO.miodottoreUrl} target="_blank" rel="noopener noreferrer">
                    Clinica Arduini Zuccaro
                  </a>
                </li>
                {DOCTORS.map((doc) => (
                  <li key={doc.id}>
                    <a href={doc.miodottoreUrl} target="_blank" rel="noopener noreferrer">
                      {doc.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="footer-heading">Sede &amp; Contatti</h3>
              <ul className="footer-links">
                <li>{CLINIC_INFO.address}</li>
                <li>{CLINIC_INFO.cityZip}</li>
                <li>
                  <a href={CLINIC_INFO.phoneHref}>Tel: {CLINIC_INFO.phoneDisplay}</a>
                </li>
                <li>
                  <a href={CLINIC_INFO.mobileHref}>Cell: {CLINIC_INFO.mobileDisplay}</a>
                </li>
                <li>
                  <a href={`mailto:${CLINIC_INFO.email}`}>{CLINIC_INFO.email}</a>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <span>
              © {new Date().getFullYear()} {CLINIC_INFO.legalName} — P.IVA / C.F.{' '}
              {CLINIC_INFO.vatNumber} · {CLINIC_INFO.fullAddress}.
            </span>
            <nav className="footer-legal-links" aria-label="Documenti legali e privacy">
              <button type="button" className="footer-legal-btn" onClick={() => setLegalTab('privacy')}>
                Privacy Policy
              </button>
              <button type="button" className="footer-legal-btn" onClick={() => setLegalTab('cookies')}>
                Cookie Policy
              </button>
              <button type="button" className="footer-legal-btn" onClick={() => setLegalTab('legal')}>
                Note Legali
              </button>
              <button type="button" className="footer-legal-btn" onClick={() => setCookiePrefsOpen(true)}>
                Preferenze Cookie
              </button>
            </nav>
          </div>
        </div>
      </footer>

      <BookingModal isOpen={bookingModalOpen} onClose={() => setBookingModalOpen(false)} />

      <ConsentBanner
        visible={showBanner}
        onAcceptAll={() => handleSaveConsent(true)}
        onRejectOptional={() => handleSaveConsent(false)}
        onOpenPreferences={() => setCookiePrefsOpen(true)}
        onOpenPrivacy={() => setLegalTab('privacy')}
        onOpenCookiePolicy={() => setLegalTab('cookies')}
      />

      <CookiePreferencesModal
        isOpen={cookiePrefsOpen}
        consent={consent}
        onClose={() => setCookiePrefsOpen(false)}
        onSave={handleSaveConsent}
        onOpenCookiePolicy={() => {
          setCookiePrefsOpen(false);
          setLegalTab('cookies');
        }}
      />

      <LegalModal
        activeTab={legalTab}
        onChangeTab={(tab) => setLegalTab(tab)}
        onClose={() => setLegalTab(null)}
        onOpenCookiePreferences={() => {
          setLegalTab(null);
          setCookiePrefsOpen(true);
        }}
      />
    </div>
  );
}

export default App;
