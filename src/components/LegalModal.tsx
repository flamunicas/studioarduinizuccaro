import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { CLINIC_INFO, DOCTORS } from '../data/clinicData';

export type LegalTab = 'privacy' | 'cookies' | 'legal';

interface LegalModalProps {
  activeTab: LegalTab | null;
  onChangeTab: (tab: LegalTab) => void;
  onClose: () => void;
  onOpenCookiePreferences: () => void;
}

const LAST_UPDATED = '27 dicembre 2026';

export function LegalModal({
  activeTab,
  onChangeTab,
  onClose,
  onOpenCookiePreferences,
}: LegalModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!activeTab) return;
    closeBtnRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeTab, onClose]);

  if (!activeTab) return null;

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="modal-dialog modal-dialog--wide"
        role="dialog"
        aria-modal="true"
        aria-labelledby="legal-modal-title"
      >
        <div className="modal-header">
          <div>
            <span className="kicker" style={{ marginBottom: 6 }}>
              Trasparenza e Conformità GDPR
            </span>
            <h2 id="legal-modal-title" className="modal-title">
              {activeTab === 'privacy' && 'Informativa sulla Privacy (Art. 13 GDPR)'}
              {activeTab === 'cookies' && 'Cookie Policy (Provv. Garante 10/06/2021)'}
              {activeTab === 'legal' && 'Note Legali e Informazioni Societarie'}
            </h2>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Chiudi documento legale"
          >
            <X size={17} />
          </button>
        </div>

        <div className="legal-tabs" role="tablist" aria-label="Documenti legali">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'privacy'}
            className="tab-item"
            onClick={() => onChangeTab('privacy')}
          >
            Privacy Policy
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'cookies'}
            className="tab-item"
            onClick={() => onChangeTab('cookies')}
          >
            Cookie Policy
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'legal'}
            className="tab-item"
            onClick={() => onChangeTab('legal')}
          >
            Note Legali
          </button>
        </div>

        <div className="legal-body">
          {activeTab === 'privacy' && (
            <>
              <p className="legal-meta">
                Ultimo aggiornamento: {LAST_UPDATED} · Regolamento (UE) 2016/679 (GDPR) e D.Lgs.
                196/2003 (Codice Privacy) come modificato dal D.Lgs. 101/2018.
              </p>

              <h3>1. Titolare del Trattamento</h3>
              <p>
                <strong>{CLINIC_INFO.legalName}</strong> ({CLINIC_INFO.name})
                <br />
                Sede: {CLINIC_INFO.fullAddress}
                <br />
                Partita IVA / Codice Fiscale: <strong>{CLINIC_INFO.vatNumber}</strong>
                <br />
                Telefono: {CLINIC_INFO.phoneDisplay} · Cellulare: {CLINIC_INFO.mobileDisplay}
                <br />
                Email: <a href={`mailto:${CLINIC_INFO.email}`}>{CLINIC_INFO.email}</a>
              </p>

              <h3>2. Tipologie di dati trattati su questo sito web</h3>
              <ul>
                <li>
                  <strong>Dati tecnici di navigazione:</strong> i sistemi informatici preposti al
                  funzionamento del sito acquisiscono alcuni dati tecnici impliciti nei protocolli
                  Internet (es. indirizzo IP, data/ora richiesta, stato HTTP, user-agent), trattati
                  esclusivamente per sicurezza informatica e stabilità del servizio.
                </li>
                <li>
                  <strong>Dati comunicati volontariamente:</strong> questo sito vetrina non
                  contiene moduli di raccolta dati né raccoglie dati relativi alla salute (art. 9
                  GDPR). Il contatto spontaneo via telefono o email comporta il trattamento dei
                  recapiti solo per evadere la richiesta. Si raccomanda di non inviare referti o
                  documentazione clinica sensibile tramite email ordinaria.
                </li>
                <li>
                  <strong>Prenotazioni online tramite MioDottore:</strong> i collegamenti di
                  prenotazione indirizzano al portale esterno <strong>MioDottore.it</strong>{' '}
                  (DocPlanner Italy S.r.l.), che tratta i dati di prenotazione secondo la propria
                  informativa privacy.
                </li>
                <li>
                  <strong>Contenuti incorporati (Google Maps):</strong> la mappa interattiva nella
                  sezione Contatti è bloccata preventivamente e caricata solo su consenso esplicito.
                </li>
              </ul>

              <h3>3. Finalità e basi giuridiche</h3>
              <ul>
                <li>
                  <strong>Funzionamento tecnico e sicurezza:</strong> legittimo interesse del
                  Titolare (art. 6, par. 1, lett. f GDPR).
                </li>
                <li>
                  <strong>Riscontro a richieste di contatto:</strong> misure precontrattuali su
                  richiesta dell’interessato (art. 6, par. 1, lett. b GDPR).
                </li>
                <li>
                  <strong>Obblighi di legge:</strong> art. 6, par. 1, lett. c GDPR.
                </li>
                <li>
                  <strong>Mappa interattiva Google Maps:</strong> consenso esplicito e revocabile in
                  ogni momento (art. 6, par. 1, lett. a GDPR).
                </li>
              </ul>
              <p>
                I dati relativi alla salute (art. 9 GDPR) necessari alle prestazioni odontoiatriche
                o di medicina estetica vengono raccolti esclusivamente presso la clinica previa
                informativa sanitaria dedicata in sede.
              </p>

              <h3>4. Destinatari, conservazione e trasferimenti extra-UE</h3>
              <p>
                I dati tecnici possono essere trattati dal fornitore di hosting designato
                Responsabile del Trattamento (art. 28 GDPR). Font tipografici e immagini sono
                ospitati localmente senza chiamate a CDN esterne. Solo in caso di attivazione
                volontaria di Google Maps i dati tecnici di connessione sono trasmessi a Google
                Ireland Ltd. / Google LLC nel quadro dell’EU-U.S. Data Privacy Framework e delle
                Clausole Contrattuali Standard. La preferenza di consenso è conservata localmente
                per 6 mesi; i log tecnici secondo le policy di sicurezza dell’hosting.
              </p>

              <h3>5. Diritti dell’interessato e reclamo</h3>
              <p>
                Puoi esercitare in ogni momento i diritti di cui agli artt. 15–22 GDPR (accesso,
                rettifica, cancellazione, limitazione, portabilità, opposizione e revoca del
                consenso) scrivendo a{' '}
                <a href={`mailto:${CLINIC_INFO.email}`}>{CLINIC_INFO.email}</a> o presso la sede di{' '}
                {CLINIC_INFO.fullAddress}. È sempre garantito il diritto di reclamo al Garante per
                la protezione dei dati personali (Piazza Venezia 11, 00187 Roma —{' '}
                <a href="https://www.garanteprivacy.it" target="_blank" rel="noopener noreferrer">
                  www.garanteprivacy.it
                </a>
                ).
              </p>
            </>
          )}

          {activeTab === 'cookies' && (
            <>
              <p className="legal-meta">
                Ultimo aggiornamento: {LAST_UPDATED} · Redatta ai sensi delle Linee guida cookie e
                altri strumenti di tracciamento del Garante Privacy (Provvedimento 10 giugno 2021).
              </p>

              <h3>1. Approccio Privacy-by-Design</h3>
              <ul>
                <li>
                  Nessun cookie di profilazione, pubblicità o statistica di terze parti (nessun
                  Google Analytics, Meta Pixel o tracker marketing).
                </li>
                <li>
                  Font tipografici e immagini ospitati localmente: nessuna connessione automatica a
                  server esterni al caricamento del sito.
                </li>
                <li>
                  Blocco preventivo di Google Maps fino al consenso esplicito dell’utente.
                </li>
              </ul>

              <h3>2. Strumenti utilizzati</h3>
              <div className="legal-table-wrap">
                <table className="legal-table">
                  <thead>
                    <tr>
                      <th>Servizio</th>
                      <th>Tipologia</th>
                      <th>Finalità</th>
                      <th>Durata</th>
                      <th>Consenso</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>az_gdpr_consent_v1 (localStorage)</td>
                      <td>Tecnico (Prima parte)</td>
                      <td>Memorizza la scelta privacy dell’utente</td>
                      <td>6 mesi (180 giorni)</td>
                      <td>Non richiesto (art. 122 Codice Privacy)</td>
                    </tr>
                    <tr>
                      <td>Google Maps Embed (Google Ireland Ltd. / Google LLC)</td>
                      <td>Terze parti</td>
                      <td>Mappa interattiva della clinica</td>
                      <td>Secondo policy Google</td>
                      <td>Obbligatorio (bloccato di default)</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3>3. Modifica o revoca del consenso</h3>
              <p>
                Puoi modificare o revocare in qualunque momento la tua scelta tramite il centro
                Preferenze Cookie, accessibile anche dal footer di ogni sezione, oppure dalle
                impostazioni del tuo browser.
              </p>

              <div style={{ marginTop: 16 }}>
                <button
                  type="button"
                  className="btn btn--primary btn--sm"
                  onClick={onOpenCookiePreferences}
                >
                  Apri Preferenze Cookie
                </button>
              </div>
            </>
          )}

          {activeTab === 'legal' && (
            <>
              <p className="legal-meta">
                Informazioni societarie e professionali ai sensi dell’art. 35 DPR 633/1972 e della
                normativa vigente sull’informazione sanitaria trasparente.
              </p>

              <h3>Dati identificativi dello Studio</h3>
              <ul>
                <li>
                  <strong>Denominazione:</strong> {CLINIC_INFO.legalName}
                </li>
                <li>
                  <strong>Struttura:</strong> {CLINIC_INFO.name}
                </li>
                <li>
                  <strong>Partita IVA / Codice Fiscale:</strong> {CLINIC_INFO.vatNumber}
                </li>
                <li>
                  <strong>Sede:</strong> {CLINIC_INFO.fullAddress}
                </li>
                <li>
                  <strong>Recapiti:</strong> Tel. {CLINIC_INFO.phoneDisplay} · Cell.{' '}
                  {CLINIC_INFO.mobileDisplay} · Email {CLINIC_INFO.email}
                </li>
              </ul>

              <h3>Équipe clinica e titoli</h3>
              <ul>
                {DOCTORS.map((doc) => (
                  <li key={doc.id}>
                    <strong>{doc.name}</strong> — {doc.role}. {doc.education}.
                  </li>
                ))}
              </ul>

              <h3>Finalità informativa</h3>
              <p>
                I contenuti del sito hanno scopo informativo sulle attività dello studio e non
                sostituiscono la visita medica specialistica. Le tariffe orientative sono riferite
                al profilo pubblico MioDottore e vengono sempre confermate con preventivo chiaro a
                seguito della diagnosi clinica.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
