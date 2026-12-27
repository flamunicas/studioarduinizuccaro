import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import type { ClinicLiveStatus } from '../utils/openingStatus';
import { BrandMark } from './BrandMark';

interface HeaderProps {
  liveStatus: ClinicLiveStatus;
  onOpenBooking: () => void;
}

const NAV_ITEMS = [
  { href: '#studio', label: 'Lo Studio' },
  { href: '#trattamenti', label: 'Terapie' },
  { href: '#tecnologie', label: 'Tecnologie' },
  { href: '#team', label: 'Équipe' },
  { href: '#recensioni', label: 'Recensioni' },
  { href: '#contatti', label: 'Contatti' },
];

export function Header({ liveStatus, onOpenBooking }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <div className="top-strip">
        <div className="container top-strip__inner">
          <div className="top-strip__group">
            <a
              href={CLINIC_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="top-strip__item"
            >
              {CLINIC_INFO.address} · {CLINIC_INFO.cityZip}
            </a>
            <span className="top-strip__item">
              <span
                className={`live-dot ${liveStatus.isOpen ? 'live-dot--open' : 'live-dot--closed'}`}
                aria-hidden="true"
              />
              {liveStatus.label} · {liveStatus.detail}
            </span>
          </div>

          <div className="top-strip__group">
            <a href={CLINIC_INFO.phoneHref} className="top-strip__item">
              Tel. {CLINIC_INFO.phoneDisplay}
            </a>
            <a href={CLINIC_INFO.mobileHref} className="top-strip__item">
              Cell. {CLINIC_INFO.mobileDisplay}
            </a>
          </div>
        </div>
      </div>

      <header className="site-header">
        <div className="container site-header__inner">
          <a href="#top" className="brand" aria-label="Clinica Odontoiatrica Arduini Zuccaro — Home">
            <BrandMark />
            <span className="brand__text">
              <span className="brand__name">Arduini Zuccaro</span>
              <span className="brand__sub">Clinica Odontoiatrica</span>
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
            <button type="button" className="btn btn--primary btn--sm" onClick={onOpenBooking}>
              Prenota una visita
            </button>
            <button
              type="button"
              className="mobile-menu-btn"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileMenuOpen ? 'Chiudi menu' : 'Apri menu'}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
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
              Prenota su MioDottore
            </a>
            <a href={CLINIC_INFO.phoneHref} className="btn btn--outline">
              Chiama {CLINIC_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      </header>
    </>
  );
}
