import { useEffect, useState } from 'react';
import {
  CLINIC_INFO,
  DOCTORS,
  OPENING_HOURS,
  REVIEWS,
  TECHNOLOGIES,
} from './data/clinicData';
import { getClinicLiveStatus } from './utils/openingStatus';
import { Header } from './components/Header';
import { ClinicGallery } from './components/ClinicGallery';
import { ServicesSection } from './components/ServicesSection';
import { FaqSection } from './components/FaqSection';
import { BookingModal } from './components/BookingModal';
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
  const [liveStatus, setLiveStatus] = useState(() => getClinicLiveStatus());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setLiveStatus(getClinicLiveStatus());
    }, 60_000);
    return () => window.clearInterval(timer);
  }, []);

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

      <Header onOpenBooking={() => setBookingModalOpen(true)} />

      <main id="main-content">
        {/* ================================================================
            HERO — Calm Editorial Split (Clinica Merli × Apa Aesthetic)
           ================================================================ */}
        <section className="hero" aria-labelledby="hero-title">
          <div className="container hero__grid">
            <div>
              <span className="kicker">Studio Associato · Frosinone</span>
              <h1 id="hero-title" className="heading-hero">
                Odontoiatria clinica, chirurgia minimamente invasiva e medicina estetica.
              </h1>
              <p className="lead">
                Lo <strong>Studio Associato Arduini e Zuccaro</strong> accoglie adulti e bambini in
                una clinica di 500 mq a Frosinone, unendo rigore diagnostico, protocolli indolori
                con sedazione cosciente e attenzione autentica alla persona.
              </p>

              <div className="hero__actions">
                <a
                  href={CLINIC_INFO.miodottoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--primary"
                >
                  Prenota su MioDottore
                </a>
                <button
                  type="button"
                  className="text-cta"
                  onClick={() => setBookingModalOpen(true)}
                >
                  Scegli lo specialista →
                </button>
              </div>

              <div className="hero__meta" aria-label="Indirizzo, orari e recapiti">
                <div className="hero__meta-row">
                  <span>{CLINIC_INFO.fullAddress}</span>
                  <a
                    href={CLINIC_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hero__meta-link"
                  >
                    Indicazioni stradali ↗
                  </a>
                </div>
                <div className="hero__meta-row">
                  <span className="hero__meta-status">
                    <span
                      className={`live-dot ${
                        liveStatus.isOpen ? 'live-dot--open' : 'live-dot--closed'
                      }`}
                      aria-hidden="true"
                    />
                    {liveStatus.label} · {liveStatus.detail}
                  </span>
                  <a href={CLINIC_INFO.phoneHref}>Tel. {CLINIC_INFO.phoneDisplay}</a>
                  <a href={CLINIC_INFO.mobileHref}>Cell. {CLINIC_INFO.mobileDisplay}</a>
                </div>
              </div>

              <div className="hero__facts" aria-label="Dati principali della clinica">
                <div>
                  <span className="hero__fact-value">
                    {CLINIC_INFO.miodottoreRating} / 5.0
                  </span>
                  <span className="hero__fact-label">
                    {CLINIC_INFO.miodottoreReviews} recensioni su MioDottore
                  </span>
                </div>
                <div>
                  <span className="hero__fact-value">{CLINIC_INFO.surfaceArea}</span>
                  <span className="hero__fact-label">
                    Struttura accessibile con parcheggio
                  </span>
                </div>
                <div>
                  <span className="hero__fact-value">Dal 1997</span>
                  <span className="hero__fact-label">
                    Esperienza clinica e formazione continua
                  </span>
                </div>
              </div>
            </div>

            <figure className="hero__media">
              <div className="hero__photo">
                <picture>
                  <source srcSet="/images/maps-reception.webp" type="image/webp" />
                  <img
                    src="/images/maps-reception.jpg"
                    alt="Reception e sala accoglienza della Clinica Odontoiatrica Arduini Zuccaro a Frosinone"
                    width={1500}
                    height={1162}
                    decoding="async"
                  />
                </picture>
              </div>
              <figcaption className="hero__caption">
                <span>Reception e sala accoglienza — {CLINIC_INFO.name}</span>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* ================================================================
            LO STUDIO & GALLERIA FULL-SCREEN (Signature Brand Blue Band)
           ================================================================ */}
        <section id="studio" className="section section--brand section--studio" aria-labelledby="studio-title">
          <div className="container">
            <div className="studio-split">
              <div className="studio-photo">
                <picture>
                  <source srcSet="/images/maps-esterno.webp" type="image/webp" />
                  <img
                    src="/images/maps-esterno.jpg"
                    alt="Facciata esterna dello Studio Dentistico Arduini Zuccaro in Via Fratelli De Filippo 17 a Frosinone"
                    width={1600}
                    height={900}
                    loading="lazy"
                    decoding="async"
                  />
                </picture>
              </div>

              <div className="studio-copy">
                <span className="kicker kicker--light">Lo Studio</span>
                <h2 id="studio-title" className="heading-section">
                  Una storia di famiglia, una cultura della cura
                </h2>
                <p>
                  Situata al piano strada in <strong>Via Fratelli De Filippo 17</strong> a
                  Frosinone, la Clinica Odontoiatrica Arduini Zuccaro si sviluppa su circa{' '}
                  <strong>500 mq</strong> progettati per garantire comfort, igiene rigorosa e
                  reparti dedicati a chirurgia, diagnostica digitale e formazione clinica.
                </p>
                <p>
                  Guidata dal <strong>Dr. Luca Arduini</strong>, dalla{' '}
                  <strong>Dott.ssa Daiana Zuccaro</strong> e dalla{' '}
                  <strong>Dott.ssa Tanya Arduini</strong>, la clinica accompagna ogni paziente con
                  spiegazioni chiare e protocolli moderni pensati per superare la paura del
                  dentista.
                </p>

                <ul className="clinical-checklist">
                  <li>Ingresso, parcheggio e servizi igienici accessibili in sedia a rotelle</li>
                  <li>Sedazione cosciente al protossido d’azoto e laser terapia senza anestesia</li>
                  <li>Implantologia minimamente invasiva e odontoiatria digitale CAD-CAM</li>
                  <li>Pagamenti con carte di credito, bancomat e mobile contactless NFC</li>
                </ul>
              </div>
            </div>
          </div>

          <ClinicGallery />
        </section>

        {/* ================================================================
            TERAPIE E LISTINO ORIENTATIVO
           ================================================================ */}
        <ServicesSection />

        {/* ================================================================
            TECNOLOGIE E PROTOCOLLI (Deep Editorial Charcoal Band)
           ================================================================ */}
        <section id="tecnologie" className="section section--charcoal" aria-labelledby="tech-title">
          <div className="container tech-split">
            <div className="tech-sticky">
              <div>
                <span className="kicker kicker--light">Tecnologie e Protocolli</span>
                <h2 id="tech-title" className="heading-section">
                  Precisione clinica e massima delicatezza
                </h2>
                <p className="lead">
                  Ogni apparecchiatura introdotta in clinica risponde a un criterio concreto:
                  ridurre l’invasività degli interventi, abbreviare i tempi di guarigione e
                  rendere serena l’esperienza alla poltrona.
                </p>
              </div>

              <div className="tech-photo">
                <picture>
                  <source srcSet="/images/maps-sala-chirurgica.webp" type="image/webp" />
                  <img
                    src="/images/maps-sala-chirurgica.jpg"
                    alt="Sala chirurgica odontoiatrica della Clinica Arduini Zuccaro con lampada scialitica, microscopio e monitor diagnostico"
                    width={1200}
                    height={1600}
                    loading="lazy"
                    decoding="async"
                  />
                </picture>
              </div>

              <div>
                <a
                  href={CLINIC_INFO.miodottoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cta text-cta--light"
                >
                  Prenota una valutazione diagnostica su MioDottore ↗
                </a>
              </div>
            </div>

            <div className="tech-list">
              {TECHNOLOGIES.map((tech) => (
                <article key={tech.title} className="tech-row">
                  <h3 className="tech-row__title">{tech.title}</h3>
                  <p className="tech-row__desc">{tech.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================
            ÉQUIPE MEDICA
           ================================================================ */}
        <section id="team" className="section" aria-labelledby="team-title">
          <div className="container">
            <div className="team-intro">
              <div>
                <span className="kicker">L’Équipe Medica</span>
                <h2 id="team-title" className="heading-section">
                  Tre specialisti, un percorso clinico coordinato
                </h2>
                <p className="lead">
                  Chirurgia implantare, ortodonzia, pedodonzia, gnatologia posturale e medicina
                  estetica lavorano in sinergia sotto lo stesso tetto. Puoi prenotare direttamente
                  sul profilo MioDottore di ciascun medico.
                </p>
              </div>

              <figure className="team-portrait">
                <div className="team-portrait__media">
                  <picture>
                    <source srcSet="/images/maps-dottori.webp" type="image/webp" />
                    <img
                      src="/images/maps-dottori.jpg"
                      alt="Dott.ssa Daiana Zuccaro e Dr. Luca Arduini nello studio di Frosinone"
                      width={1067}
                      height={1600}
                      loading="lazy"
                      decoding="async"
                    />
                  </picture>
                </div>
                <figcaption className="team-portrait__caption">
                  Dott.ssa Daiana Zuccaro e Dr. Luca Arduini
                </figcaption>
              </figure>
            </div>

            <div className="team-columns">
              {DOCTORS.map((doctor) => (
                <article key={doctor.id} className="doctor-col">
                  <div>
                    <h3 className="doctor-col__name">{doctor.name}</h3>
                    <p className="doctor-col__role">{doctor.role}</p>
                    <p className="doctor-col__rating">
                      Valutazione MioDottore: <strong>{doctor.rating} / 5.0</strong> ({doctor.reviewCount}{' '}
                      recensioni)
                    </p>
                    <p className="doctor-col__edu">{doctor.education}</p>
                    <p className="doctor-col__bio">{doctor.bio}</p>
                    <p className="doctor-col__specs">{doctor.specialties.join(' · ')}</p>
                  </div>

                  <div>
                    <a
                      href={doctor.miodottoreUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--outline-brand btn--sm"
                    >
                      Prenota su MioDottore ↗
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================
            RECENSIONI VERIFICATE (Signature Brand Blue Band)
           ================================================================ */}
        <section
          id="recensioni"
          className="section section--brand"
          aria-labelledby="recensioni-title"
        >
          <div className="container">
            <div className="section-header section-header--split">
              <div>
                <span className="kicker kicker--light">Recensioni dei Pazienti</span>
                <h2 id="recensioni-title" className="heading-section">
                  Le parole di chi si è affidato allo studio
                </h2>
                <p className="lead">
                  Testimonianze verificate tratte dal profilo ufficiale MioDottore della Clinica
                  Odontoiatrica Arduini Zuccaro.
                </p>
              </div>

              <div className="reviews-meta-bar">
                <a
                  href={CLINIC_INFO.miodottoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="reviews-source"
                >
                  <span className="reviews-source__score">{CLINIC_INFO.miodottoreRating} / 5.0</span>
                  <span className="reviews-source__label">
                    MioDottore · {CLINIC_INFO.miodottoreReviews} recensioni ↗
                  </span>
                </a>
                <a
                  href={CLINIC_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="reviews-source"
                >
                  <span className="reviews-source__score">{CLINIC_INFO.googleRating} / 5.0</span>
                  <span className="reviews-source__label">
                    Google Maps · {CLINIC_INFO.googleReviews} recensioni ↗
                  </span>
                </a>
              </div>
            </div>

            <div className="reviews-grid">
              {REVIEWS.map((review) => (
                <article key={`${review.author}-${review.date}`} className="review-card">
                  <div>
                    <div className="review-stars" aria-label="5 stelle su 5">
                      ★★★★★
                    </div>
                    <blockquote className="review-quote">“{review.quote}”</blockquote>
                  </div>

                  <footer className="review-footer">
                    <div>
                      <div className="review-author">{review.author}</div>
                      <div className="review-doctor">{review.doctor}</div>
                    </div>
                    <span className="review-date">{review.date}</span>
                  </footer>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================
            DOMANDE FREQUENTI
           ================================================================ */}
        <FaqSection />

        {/* ================================================================
            CONTATTI, ORARI E SEDE
           ================================================================ */}
        <section id="contatti" className="section" aria-labelledby="contatti-title">
          <div className="container">
            <div className="section-header">
              <span className="kicker">Sede e Orari</span>
              <h2 id="contatti-title" className="heading-section">
                Contatti e prenotazioni
              </h2>
              <p className="lead">
                Si riceve preferibilmente su appuntamento tramite MioDottore o segreteria telefonica
                per assicurare puntualità e tempo dedicato a ogni visita.
              </p>
            </div>

            <div className="contact-split">
              <div>
                <ul className="contact-list">
                  <li>
                    <span className="contact-list__label">Indirizzo</span>
                    <span className="contact-list__value">
                      <a
                        href={CLINIC_INFO.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {CLINIC_INFO.fullAddress}
                      </a>
                    </span>
                  </li>
                  <li>
                    <span className="contact-list__label">Telefono</span>
                    <span className="contact-list__value">
                      <a href={CLINIC_INFO.phoneHref}>{CLINIC_INFO.phoneDisplay}</a>
                    </span>
                  </li>
                  <li>
                    <span className="contact-list__label">Cellulare</span>
                    <span className="contact-list__value">
                      <a href={CLINIC_INFO.mobileHref}>{CLINIC_INFO.mobileDisplay}</a>
                    </span>
                  </li>
                  <li>
                    <span className="contact-list__label">Email</span>
                    <span className="contact-list__value">
                      <a href={`mailto:${CLINIC_INFO.email}`}>{CLINIC_INFO.email}</a>
                    </span>
                  </li>
                </ul>

                <div className="hours-heading">
                  <h3>Orari di apertura</h3>
                  <span className="hours-status">
                    <span
                      className={`live-dot ${
                        liveStatus.isOpen ? 'live-dot--open' : 'live-dot--closed'
                      }`}
                      aria-hidden="true"
                    />
                    {liveStatus.label} · {liveStatus.detail}
                  </span>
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

                <div className="contact-actions">
                  <a
                    href={CLINIC_INFO.miodottoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--primary"
                  >
                    Prenota su MioDottore
                  </a>
                  <a href={CLINIC_INFO.phoneHref} className="btn btn--outline">
                    Chiama {CLINIC_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="map-panel">
                <MapConsentEmbed
                  hasMapsConsent={hasMapsConsent}
                  onAcceptMaps={() => handleSaveConsent(true)}
                  onRevokeMaps={() => handleSaveConsent(false)}
                  onOpenCookiePolicy={() => setLegalTab('cookies')}
                />
                <div className="map-footer">
                  <span>Accessibile in sedia a rotelle · Parcheggio dedicato · Carte e NFC</span>
                  <a
                    href={CLINIC_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="service-row__book"
                  >
                    Google Maps ↗
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            CLOSING BOOKING BAND (Signature Brand Blue)
           ================================================================ */}
        <section className="closing-cta closing-cta--brand" aria-label="Prenota una visita">
          <div className="container closing-cta__inner">
            <div>
              <span className="kicker kicker--light">Prenotazione Online</span>
              <h2 className="heading-section" style={{ marginBottom: 8 }}>
                Prenota la tua visita su MioDottore
              </h2>
              <p className="lead">
                Scegli la prestazione o il medico direttamente dal calendario verificato dello
                studio.
              </p>
            </div>
            <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'center' }}>
              <a
                href={CLINIC_INFO.miodottoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--on-brand"
              >
                Prenota su MioDottore
              </a>
              <button
                type="button"
                className="text-cta text-cta--light"
                onClick={() => setBookingModalOpen(true)}
              >
                Scegli lo specialista →
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* ================================================================
          FOOTER — Deep Editorial Charcoal (Apa Aesthetic inspired)
         ================================================================ */}
      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <a href="#top" className="footer-brand">
                <picture>
                  <source srcSet="/images/fb-logo.webp" type="image/webp" />
                  <img
                    src="/images/fb-logo.jpg"
                    alt=""
                    width={44}
                    height={44}
                    className="footer-brand__logo"
                    loading="lazy"
                    decoding="async"
                  />
                </picture>
                <span className="footer-brand__name">Arduini Zuccaro</span>
              </a>
              <p className="footer-desc">
                Clinica odontoiatrica multidisciplinare e medicina estetica a Frosinone.
              </p>
              <div className="footer-socials" aria-label="Canali ufficiali dello studio">
                <a href={CLINIC_INFO.instagramUrl} target="_blank" rel="noopener noreferrer">
                  Instagram
                </a>
                <a href={CLINIC_INFO.facebookUrl} target="_blank" rel="noopener noreferrer">
                  Facebook
                </a>
                <a href={CLINIC_INFO.googleMapsUrl} target="_blank" rel="noopener noreferrer">
                  Google Maps
                </a>
                <a href={CLINIC_INFO.miodottoreUrl} target="_blank" rel="noopener noreferrer">
                  MioDottore
                </a>
              </div>
            </div>

            <div>
              <h3 className="footer-heading">Clinica</h3>
              <ul className="footer-links">
                <li><a href="#studio">Lo Studio</a></li>
                <li><a href="#trattamenti">Terapie e Listino</a></li>
                <li><a href="#tecnologie">Tecnologie</a></li>
                <li><a href="#team">Équipe Medica</a></li>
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
              <h3 className="footer-heading">Sede e Contatti</h3>
              <ul className="footer-links">
                <li>{CLINIC_INFO.address}</li>
                <li>{CLINIC_INFO.cityZip}</li>
                <li>
                  <a href={CLINIC_INFO.phoneHref}>Tel. {CLINIC_INFO.phoneDisplay}</a>
                </li>
                <li>
                  <a href={CLINIC_INFO.mobileHref}>Cell. {CLINIC_INFO.mobileDisplay}</a>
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
              <button
                type="button"
                className="footer-legal-btn"
                onClick={() => setLegalTab('privacy')}
              >
                Privacy Policy
              </button>
              <button
                type="button"
                className="footer-legal-btn"
                onClick={() => setLegalTab('cookies')}
              >
                Cookie Policy
              </button>
              <button
                type="button"
                className="footer-legal-btn"
                onClick={() => setLegalTab('legal')}
              >
                Note Legali
              </button>
              <button
                type="button"
                className="footer-legal-btn"
                onClick={() => setCookiePrefsOpen(true)}
              >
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
