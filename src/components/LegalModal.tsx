import { useEffect, useRef } from 'react';
import { SlidersHorizontal, X } from 'lucide-react';
import { CLINIC_INFO, DOCTORS } from '../data/clinicData';

export type LegalTab = 'privacy' | 'cookies' | 'legal';

interface LegalModalProps {
  activeTab: LegalTab | null;
  onChangeTab: (tab: LegalTab) => void;
  onClose: () => void;
  onOpenCookiePreferences: () => void;
}

const LAST_UPDATED = '26 dicembre 2026';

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
            <span className="eyebrow" style={{ marginBottom: 8 }}>
              Trasparenza &amp; Conformità GDPR
            </span>
            <h2
              id="legal-modal-title"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.55rem',
                margin: 0,
                color: 'var(--color-ink)',
                lineHeight: 1.2,
              }}
            >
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
            <X size={18} />
          </button>
        </div>

        <div className="legal-tabs" role="tablist" aria-label="Documenti legali">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'privacy'}
            className="tab-btn"
            onClick={() => onChangeTab('privacy')}
          >
            Privacy Policy
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'cookies'}
            className="tab-btn"
            onClick={() => onChangeTab('cookies')}
          >
            Cookie Policy
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'legal'}
            className="tab-btn"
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
                <strong>{CLINIC_INFO.legalName}</strong> ({CLINIC_INFO.name})<br />
                Sede: {CLINIC_INFO.fullAddress}<br />
                Partita IVA / Codice Fiscale: <strong>{CLINIC_INFO.vatNumber}</strong><br />
                Telefono: {CLINIC_INFO.phoneDisplay} · Cellulare: {CLINIC_INFO.mobileDisplay}<br />
                Email: <a href={`mailto:${CLINIC_INFO.email}`}>{CLINIC_INFO.email}</a>
              </p>

              <h3>2. Tipologie di dati trattati su questo sito web</h3>
              <ul>
                <li>
                  <strong>Dati tecnici di navigazione:</strong> i sistemi informatici e le
                  procedure software preposte al funzionamento del sito acquisiscono, nel corso del
                  normale esercizio, alcuni dati tecnici la cui trasmissione è implicita nell’uso
                  dei protocolli Internet (es. indirizzo IP, data/ora richiesta, codice di stato
                  HTTP, user-agent). Tali dati sono trattati in forma aggregata/tecnica per
                  sicurezza informatica e stabilità del servizio.
                </li>
                <li>
                  <strong>Dati comunicati volontariamente dall’utente:</strong> questo sito vetrina{' '}
                  <strong>non contiene moduli di raccolta dati</strong> né raccoglie dati relativi
                  alla salute (art. 9 GDPR). L’invio facoltativo di email all’indirizzo dello
                  studio o il contatto telefonico comportano l’acquisizione dei recapiti e dei dati
                  forniti esclusivamente per rispondere alla richiesta. Si raccomanda di non
                  inviare referti o documentazione sanitaria sensibile via email ordinaria.
                </li>
                <li>
                  <strong>Prenotazioni online tramite MioDottore:</strong> i pulsanti “Prenota”
                  rimandano tramite link esterno alla piattaforma <strong>MioDottore.it</strong>{' '}
                  (gestita da DocPlanner Italy S.r.l.), che opera secondo la propria informativa sul
                  trattamento dei dati personali consultabile direttamente sul portale prima di
                  confermare la prenotazione.
                </li>
                <li>
                  <strong>Contenuti incorporati di terze parti (Google Maps):</strong> la mappa
                  interattiva nella sezione Contatti è bloccata preventivamente e viene caricata
                  solo previo tuo consenso esplicito.
                </li>
              </ul>

              <h3>3. Finalità e basi giuridiche del trattamento</h3>
              <ul>
                <li>
                  <strong>Funzionamento tecnico e sicurezza del sito:</strong> legittimo interesse
                  del Titolare (art. 6, par. 1, lett. f GDPR).
                </li>
                <li>
                  <strong>Riscontro a richieste di contatto o informazioni:</strong> esecuzione di
                  misure precontrattuali adottate su richiesta dell’interessato (art. 6, par. 1,
                  lett. b GDPR).
                </li>
                <li>
                  <strong>Adempimento di obblighi di legge:</strong> obbligo legale cui è soggetto
                  il Titolare (art. 6, par. 1, lett. c GDPR).
                </li>
                <li>
                  <strong>Visualizzazione della mappa interattiva Google Maps:</strong> consenso
                  esplicito e facoltativo dell’interessato (art. 6, par. 1, lett. a GDPR),
                  revocabile in qualsiasi momento.
                </li>
              </ul>
              <p>
                <em>Nota sui dati particolari (art. 9 GDPR):</em> i dati relativi alla salute
                necessari per le prestazioni odontoiatriche o di medicina estetica vengono raccolti
                esclusivamente presso la clinica previa consegna e sottoscrizione dell’apposita
                informativa sanitaria in sede.
              </p>

              <h3>4. Destinatari e trasferimento dei dati extra-UE</h3>
              <p>
                I dati tecnici di navigazione possono essere trattati dal fornitore di hosting
                nominato Responsabile del Trattamento (art. 28 GDPR). Non vengono utilizzati
                servizi esterni di font (i caratteri tipografici sono ospitati localmente) né
                strumenti di profilazione o analytics. Solo qualora l’utente attivi volontariamente
                la mappa Google Maps, i dati tecnici di connessione (es. indirizzo IP) saranno
                trasmessi a Google Ireland Ltd. / Google LLC, che aderisce all’EU-U.S. Data Privacy
                Framework (decisione di adeguatezza della Commissione Europea) e alle Clausole
                Contrattuali Standard (SCC). I link esterni a MioDottore, Google Maps, Facebook e
                Instagram conducono a servizi di terze parti autonomi titolari.
              </p>

              <h3>5. Periodo di conservazione</h3>
              <ul>
                <li>
                  Log tecnici di sicurezza del server: per il tempo strettamente necessario alla
                  sicurezza informatica secondo le policy dell’hosting (di norma max 7–30 giorni).
                </li>
                <li>
                  Preferenza di consenso cookie (<code>az_gdpr_consent_v1</code>): 6 mesi (180
                  giorni) sul dispositivo dell’utente.
                </li>
                <li>
                  Richieste ricevute via email/telefono: per il tempo necessario a evadere la
                  richiesta e adempiere eventuali obblighi di legge.
                </li>
              </ul>

              <h3>6. Diritti dell’interessato e reclamo al Garante</h3>
              <p>
                In ogni momento puoi esercitare i diritti previsti dagli artt. 15–22 del GDPR
                (accesso, rettifica, cancellazione, limitazione, portabilità, opposizione e revoca
                del consenso senza pregiudicare la liceità del trattamento precedente) scrivendo a{' '}
                <a href={`mailto:${CLINIC_INFO.email}`}>{CLINIC_INFO.email}</a> o presso la sede di{' '}
                {CLINIC_INFO.fullAddress}. Hai inoltre diritto di proporre reclamo all’Autorità
                Garante per la protezione dei dati personali (Piazza Venezia 11, 00187 Roma —{' '}
                <a
                  href="https://www.garanteprivacy.it"
                  target="_blank"
                  rel="noopener noreferrer"
                >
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
                altri strumenti di tracciamento del Garante per la protezione dei dati personali
                (Provvedimento del 10 giugno 2021).
              </p>

              <h3>1. Approccio Privacy-by-Design di questo sito</h3>
              <p>
                Questo sito è progettato per ridurre al minimo assoluto il trattamento dei dati
                durante la navigazione:
              </p>
              <ul>
                <li>
                  <strong>Nessun cookie di profilazione, marketing o remarketing</strong> (nessun
                  Meta Pixel, Google Ads o tracker pubblicitario).
                </li>
                <li>
                  <strong>Nessun cookie di statistica/analytics di terze parti</strong> (nessun
                  Google Analytics).
                </li>
                <li>
                  <strong>Font tipografici e immagini ospitati localmente:</strong> il browser non
                  effettua alcuna connessione verso server esterni (come Google Fonts) al caricamento
                  della pagina.
                </li>
                <li>
                  <strong>Blocco preventivo di Google Maps:</strong> la mappa interattiva è
                  disattivata di default e viene caricata solo dopo il tuo consenso esplicito.
                </li>
              </ul>

              <h3>2. Tabella degli strumenti utilizzati</h3>
              <div className="legal-table-wrap">
                <table className="legal-table">
                  <thead>
                    <tr>
                      <th>Nome / Servizio</th>
                      <th>Tipologia</th>
                      <th>Finalità</th>
                      <th>Durata</th>
                      <th>Consenso</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <code>az_gdpr_consent_v1</code> (localStorage)
                      </td>
                      <td>Tecnico (Prima parte)</td>
                      <td>Memorizza la scelta espressa dall’utente nel banner privacy</td>
                      <td>6 mesi (180 giorni)</td>
                      <td>Non richiesto (art. 122 Codice Privacy)</td>
                    </tr>
                    <tr>
                      <td>Google Maps Embed (Google Ireland Ltd. / Google LLC)</td>
                      <td>Terze parti (Contenuto incorporato)</td>
                      <td>Visualizzazione della mappa interattiva della clinica</td>
                      <td>Secondo policy Google</td>
                      <td>Obbligatorio (bloccato di default)</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3>3. Gestione e revoca del consenso</h3>
              <p>
                Puoi modificare o revocare in qualunque momento il consenso relativo a Google Maps
                cliccando sul pulsante qui sotto oppure sul link <strong>“Preferenze Cookie”</strong>{' '}
                sempre presente nel footer del sito. Puoi inoltre gestire o cancellare cookie e dati
                di archiviazione locale direttamente dalle impostazioni del tuo browser (Chrome,
                Safari, Firefox, Edge).
              </p>

              <div style={{ marginTop: 16 }}>
                <button
                  type="button"
                  className="btn btn--primary btn--sm"
                  onClick={onOpenCookiePreferences}
                >
                  <SlidersHorizontal size={15} aria-hidden="true" />
                  Apri centro Preferenze Cookie
                </button>
              </div>
            </>
          )}

          {activeTab === 'legal' && (
            <>
              <p className="legal-meta">
                Informazioni legali ai sensi dell’art. 35 DPR 633/1972 e della normativa vigente
                sull’informazione sanitaria trasparente.
              </p>

              <h3>Dati identificativi dello Studio</h3>
              <ul>
                <li>
                  <strong>Denominazione:</strong> {CLINIC_INFO.legalName}
                </li>
                <li>
                  <strong>Nome struttura:</strong> {CLINIC_INFO.name}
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

              <h3>Professionisti e titoli abilitanti</h3>
              <ul>
                {DOCTORS.map((doc) => (
                  <li key={doc.id}>
                    <strong>{doc.name}</strong> — {doc.role}. {doc.education}.
                  </li>
                ))}
              </ul>

              <h3>Natura informativa dei contenuti e tariffe</h3>
              <p>
                I contenuti pubblicati su questo sito hanno esclusivamente finalità informativa e
                divulgativa sulle attività dello studio e non sostituiscono in alcun modo la visita
                medica specialistica o il parere personalizzato dell’odontoiatra. Le tariffe
                riportate nella sezione Trattamenti riflettono gli importi orientativi pubblici
                presenti sul profilo MioDottore della clinica e sono sempre confermate con
                preventivo trasparente a seguito della visita diagnostica.
              </p>

              <h3>Recensioni e marchi citati</h3>
              <p>
                Le recensioni mostrate sono estratti autentici pubblicati dai pazienti sulla pagina
                verificata MioDottore della clinica. Tutti i marchi citati (es. MioDottore, Google
                Maps, Facebook, Instagram, Magnetic Mallet, Taopatch) appartengono ai rispettivi
                proprietari.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
