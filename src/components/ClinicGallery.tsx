import { useCallback, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface GallerySlide {
  id: string;
  webp: string;
  jpg: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

const STUDIO_SLIDES: GallerySlide[] = [
  {
    id: 'attesa',
    webp: '/images/maps-attesa.webp',
    jpg: '/images/maps-attesa.jpg',
    alt: "Sala d'attesa luminosa dello Studio Associato Arduini e Zuccaro",
    caption: 'Sala d’attesa',
    width: 1600,
    height: 1067,
  },
  {
    id: 'ufficio',
    webp: '/images/maps-ufficio.webp',
    jpg: '/images/maps-ufficio.jpg',
    alt: 'Studio consulenze e pianificazione dei trattamenti',
    caption: 'Studio consulenze',
    width: 1600,
    height: 900,
  },
  {
    id: 'formazione',
    webp: '/images/fb-formazione.webp',
    jpg: '/images/fb-formazione.jpg',
    alt: 'Corso di aggiornamento clinico nella sala formazione dello studio',
    caption: 'Sala corsi e formazione clinica',
    width: 2048,
    height: 1536,
  },
  {
    id: 'chirurgica',
    webp: '/images/maps-sala-chirurgica.webp',
    jpg: '/images/maps-sala-chirurgica.jpg',
    alt: 'Sala chirurgica odontoiatrica della Clinica Arduini Zuccaro',
    caption: 'Sala chirurgica e diagnostica',
    width: 1200,
    height: 1600,
  },
  {
    id: 'reception',
    webp: '/images/maps-reception.webp',
    jpg: '/images/maps-reception.jpg',
    alt: 'Reception e sala accoglienza della Clinica Odontoiatrica Arduini Zuccaro',
    caption: 'Reception e accoglienza',
    width: 1500,
    height: 1162,
  },
];

export function ClinicGallery() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToSlide = useCallback((index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const bounded = (index + STUDIO_SLIDES.length) % STUDIO_SLIDES.length;
    const target = track.children[bounded] as HTMLElement | undefined;
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
    setActiveIndex(bounded);
  }, []);

  const handleScroll = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const slideWidth = track.clientWidth;
    if (slideWidth <= 0) return;
    const idx = Math.round(track.scrollLeft / slideWidth);
    const clamped = Math.max(0, Math.min(STUDIO_SLIDES.length - 1, idx));
    setActiveIndex(clamped);
  }, []);

  const activeSlide = STUDIO_SLIDES[activeIndex];

  return (
    <div className="fs-gallery" aria-label="Ambienti della clinica">
      <div className="fs-gallery__overlay-top">
        <div className="container fs-gallery__header">
          <div>
            <span className="kicker kicker--light">Ambienti della clinica</span>
            <p className="fs-gallery__subtitle">
              Scorri lateralmente per esplorare gli spazi dello studio.
            </p>
          </div>

          <div className="fs-gallery__controls">
            <span className="fs-gallery__counter" aria-live="polite">
              {String(activeIndex + 1).padStart(2, '0')} /{' '}
              {String(STUDIO_SLIDES.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              className="fs-gallery__btn"
              onClick={() => scrollToSlide(activeIndex - 1)}
              aria-label="Immagine precedente"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              className="fs-gallery__btn"
              onClick={() => scrollToSlide(activeIndex + 1)}
              aria-label="Immagine successiva"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>

      <div
        ref={trackRef}
        className="fs-gallery__track"
        role="region"
        aria-roledescription="carousel"
        aria-label="Galleria fotografica degli ambienti della clinica"
        tabIndex={0}
        onScroll={handleScroll}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') {
            e.preventDefault();
            scrollToSlide(activeIndex + 1);
          } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            scrollToSlide(activeIndex - 1);
          }
        }}
      >
        {STUDIO_SLIDES.map((slide) => (
          <figure key={slide.id} className="fs-gallery__slide">
            <div className="fs-gallery__slide-frame">
              <picture>
                <source srcSet={slide.webp} type="image/webp" />
                <img
                  src={slide.jpg}
                  alt={slide.alt}
                  width={slide.width}
                  height={slide.height}
                  loading="lazy"
                  decoding="async"
                />
              </picture>
              <span className="fs-gallery__scrim" aria-hidden="true" />
            </div>
          </figure>
        ))}
      </div>

      <div className="fs-gallery__overlay-bottom">
        <div className="container fs-gallery__bottom-bar">
          <div className="fs-gallery__caption">
            <span className="fs-gallery__caption-index">
              {String(activeIndex + 1).padStart(2, '0')}
            </span>
            <span className="fs-gallery__caption-text">{activeSlide.caption}</span>
          </div>

          <div className="fs-gallery__dots" role="tablist" aria-label="Seleziona immagine">
            {STUDIO_SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                aria-label={slide.caption}
                className={`fs-gallery__dot ${idx === activeIndex ? 'is-active' : ''}`}
                onClick={() => scrollToSlide(idx)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
