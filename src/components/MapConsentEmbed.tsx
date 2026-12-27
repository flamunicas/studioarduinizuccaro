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
      <span className="map-placeholder__kicker">
        Mappa bloccata · Tutela della privacy (GDPR)
      </span>
      <h3 className="map-placeholder__title">{CLINIC_INFO.shortName}</h3>
      <p className="map-placeholder__address">{CLINIC_INFO.fullAddress}</p>

      <p className="map-placeholder__notice">
        Per evitare la trasmissione automatica di dati verso Google prima del consenso, la mappa
        interattiva è disattivata. Scegliendo <strong>“Carica mappa Google Maps”</strong> acconsenti
        alla connessione verso Google Ireland Ltd. / Google LLC (
        <button type="button" className="link-btn" onClick={onOpenCookiePolicy}>
          Cookie Policy
        </button>
        ).
      </p>

      <div className="map-placeholder__actions">
        <button type="button" className="btn btn--primary btn--sm" onClick={onAcceptMaps}>
          Carica mappa Google Maps
        </button>
        <a
          href={CLINIC_INFO.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn--outline btn--sm"
        >
          Apri su Google Maps ↗
        </a>
      </div>
    </div>
  );
}
