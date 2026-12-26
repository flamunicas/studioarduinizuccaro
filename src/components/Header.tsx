import { useState } from 'react';
import { Calendar, MapPin, Menu, Phone, Star, X } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import type { ClinicLiveStatus } from '../utils/openingStatus';
import { BrandMark } from './BrandMark';

interface HeaderProps {
  liveStatus: ClinicLiveStatus;
  onOpenBooking: () => void;
}

const NAV_ITEMS = [
  { href: '#studio', label: 'Lo Studio' },
  { href: '#trattamenti', label: 'Trattamenti' },
  { href: '#tecnologie', label: 'Tecnologie' },
  { href: '#team', label: 'Il Team' },
  { href: '#recensioni', label: 'Recensioni' },
  { href: '#contatti', label: 'Contatti & Orari' },
];

export function Header({ liveStatus, onOpenBooking }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <div className="top-bar">
        <div className="container top-bar__inner">
          <div className="top-bar__group">
            <a
              href={CLINIC_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="top-bar__item"
            >
              <MapPin size={14} aria-hidden="true" />
              <span>
                {CLINIC_INFO.address}, {CLINIC_INFO.cityZip}
              </span>
            </a>
            <span className="top-bar__item">
              <span
                className="status-dot"
                style={{
                  color: liveStatus.isOpen ? '#4ade80' : '#94a3b8',
                }}
                aria-hidden="true"
              />
              <span>
                {liveStatus.label} · {liveStatus.detail}
              </span>
            </span>
          </div>

          <div className="top-bar__group">
            <a href={CLINIC_INFO.phoneHref} className="top-bar__item">
              <Phone size={14} aria-hidden="true" />
              <span>{CLINIC_INFO.phoneDisplay}</span>
            </a>
            <a
              href={CLINIC_INFO.miodottoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="top-bar__item"
            >
              <Star size={14} fill="#fbbf24" color="#fbbf24" aria-hidden="true" />
              <span>
                {CLINIC_INFO.miodottoreRating}/5 su MioDottore ({CLINIC_INFO.miodottoreReviews}{' '}
                recensioni)
              </span>
            </a>
          </div>
        </div>
      </div>

      <header className="site-header">
        <div className="container site-header__inner">
          <a href="#top" className="brand" aria-label="Clinica Odontoiatrica Arduini Zuccaro — Home">
            <BrandMark />
            <span className="brand__text">
              <span className="brand__kicker">Studio Associato · Frosinone</span>
              <span className="brand__name">Arduini &amp; Zuccaro</span>
            </span>
          </a>

          <nav aria-label="Navigazione principale">
            <ul className="nav-links">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="header-actions">
            <a href={CLINIC_INFO.phoneHref} className="btn btn--secondary btn--sm">
              <Phone size={14} aria-hidden="true" />
              <span>{CLINIC_INFO.phoneDisplay}</span>
            </a>
            <button type="button" className="btn btn--primary btn--sm" onClick={onOpenBooking}>
              <Calendar size={15} aria-hidden="true" />
              <span>Prenota Visita</span>
            </button>
            <button
              type="button"
              className="mobile-menu-btn"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileMenuOpen ? 'Chiudi menu' : 'Apri menu'}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        <div id="mobile-navigation" className={`mobile-drawer ${mobileMenuOpen ? 'is-open' : ''}`}>
          <nav className="mobile-drawer__nav" aria-label="Navigazione mobile">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <a
              href={CLINIC_INFO.miodottoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary"
            >
              <Calendar size={16} aria-hidden="true" />
              Prenota online su MioDottore
            </a>
            <a href={CLINIC_INFO.phoneHref} className="btn btn--secondary">
              <Phone size={16} aria-hidden="true" />
              Chiama {CLINIC_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      </header>
    </>
  );
}
