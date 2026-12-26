import { ArrowUpRight, MapPin, ShieldCheck, SlidersHorizontal } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

interface MapConsentEmbedProps {
  hasMapsConsent: boolean;
  onAcceptMaps: () => void;
  onRevokeMaps: () => void;
  onOpenCookiePolicy: () => void;
}

export function MapConsentEmbed({
  hasMapsConsent,
  onAcceptMaps,
  onRevokeMaps,
  onOpenCookiePolicy,
}: MapConsentEmbedProps) {
  if (hasMapsConsent) {
    return (
      <div className="map-embed-wrap">
        <iframe
          title="Mappa Studio Associato Arduini e Zuccaro — Via Fratelli De Filippo 17, Frosinone"
          className="map-card__frame"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          src={`https://maps.google.com/maps?q=${CLINIC_INFO.coordinates.lat},${CLINIC_INFO.coordinates.lng}&z=16&output=embed`}
        />
        <div className="map-consent-strip">
          <span>Mappa interattiva Google Maps attiva con il tuo consenso.</span>
          <button type="button" className="link-btn" onClick={onRevokeMaps}>
            Revoca consenso mappa
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="map-placeholder" role="region" aria-label="Consenso mappa Google Maps">
      <div className="map-placeholder__badge">
        <ShieldCheck size={15} aria-hidden="true" />
        <span>Blocco preventivo GDPR · Nessun dato inviato a Google</span>
      </div>

      <div className="map-placeholder__pin" aria-hidden="true">
        <MapPin size={26} />
      </div>

      <h3 className="map-placeholder__title">{CLINIC_INFO.shortName}</h3>
      <p className="map-placeholder__address">
        {CLINIC_INFO.fullAddress} · Lat {CLINIC_INFO.coordinates.lat.toFixed(4)}, Lng{' '}
        {CLINIC_INFO.coordinates.lng.toFixed(4)}
      </p>

      <p className="map-placeholder__notice">
        Per proteggere la tua privacy, la mappa interattiva di Google Maps non viene caricata
        automaticamente. Cliccando su <strong>“Carica mappa Google Maps”</strong> acconsenti al
        trasferimento dell’indirizzo IP e all’eventuale utilizzo di cookie da parte di Google
        Ireland Ltd. / Google LLC (
        <button type="button" className="link-btn" onClick={onOpenCookiePolicy}>
          Cookie Policy
        </button>
        ).
      </p>

      <div className="map-placeholder__actions">
        <button type="button" className="btn btn--primary btn--sm" onClick={onAcceptMaps}>
          <SlidersHorizontal size={15} aria-hidden="true" />
          Carica mappa Google Maps
        </button>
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
  );
}
