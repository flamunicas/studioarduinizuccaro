export interface Doctor {
  id: string;
  initials: string;
  name: string;
  role: string;
  education: string;
  rating: string;
  reviewCount: number;
  bio: string;
  specialties: string[];
  miodottoreUrl: string;
}

export interface ServiceItem {
  name: string;
  category: 'odontoiatria' | 'implantologia' | 'ortodonzia' | 'estetica';
  tag: string;
  description: string;
  price: string;
}

export interface TechnologyItem {
  number: string;
  title: string;
  description: string;
}

export interface ReviewItem {
  author: string;
  date: string;
  doctor: string;
  quote: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface OpeningHour {
  dayIndex: number; // 0 = Sunday, 1 = Monday ... 6 = Saturday
  day: string;
  hours: string;
  openMinutes: number | null;
  closeMinutes: number | null;
}

export const CLINIC_INFO = {
  name: 'Clinica Odontoiatrica Arduini Zuccaro',
  shortName: 'Studio Associato Arduini e Zuccaro',
  legalName: 'Studio Associato di Arduini Luca e Zuccaro Daiana Odontoiatri',
  vatNumber: '02522180609',
  address: 'Via Fratelli De Filippo, 17',
  cityZip: '03100 Frosinone (FR)',
  fullAddress: 'Via Fratelli De Filippo, 17, 03100 Frosinone FR',
  coordinates: { lat: 41.6468889, lng: 13.342535 },
  phoneDisplay: '0775 854519',
  phoneHref: 'tel:+390775854519',
  mobileDisplay: '338 2833092',
  mobileHref: 'tel:+393382833092',
  email: 'arduinizuccaro@hotmail.it',
  miodottoreUrl: 'https://www.miodottore.it/strutture/clinica-odontoiatrica-arduini-zuccaro',
  googleMapsUrl:
    'https://www.google.com/maps/place/Studio+Associato+Arduini+e+Zuccaro/@41.6468889,13.3399601,17z/data=!3m1!4b1!4m6!3m5!1s0x13255a96a0bae849:0x9ba316ddfcf8b057!8m2!3d41.6468889!4d13.342535!16s%2Fg%2F1tcz5k7r',
  facebookUrl: 'https://www.facebook.com/ARDUINIZUCCARO/',
  instagramUrl: 'https://www.instagram.com/arduinizuccaro/',
  miodottoreRating: '5.0',
  miodottoreReviews: 241,
  googleRating: '4.1',
  googleReviews: 22,
  surfaceArea: '500 mq',
};

export const OPENING_HOURS: OpeningHour[] = [
  { dayIndex: 1, day: 'Lunedì', hours: '08:30 – 19:30', openMinutes: 510, closeMinutes: 1170 },
  { dayIndex: 2, day: 'Martedì', hours: '08:30 – 19:30', openMinutes: 510, closeMinutes: 1170 },
  { dayIndex: 3, day: 'Mercoledì', hours: '08:30 – 19:30', openMinutes: 510, closeMinutes: 1170 },
  { dayIndex: 4, day: 'Giovedì', hours: '08:30 – 19:30', openMinutes: 510, closeMinutes: 1170 },
  { dayIndex: 5, day: 'Venerdì', hours: '08:30 – 19:30', openMinutes: 510, closeMinutes: 1170 },
  { dayIndex: 6, day: 'Sabato', hours: '08:30 – 13:00', openMinutes: 510, closeMinutes: 780 },
  { dayIndex: 0, day: 'Domenica', hours: 'Chiuso', openMinutes: null, closeMinutes: null },
];

export const DOCTORS: Doctor[] = [
  {
    id: 'luca-arduini',
    initials: 'LA',
    name: 'Dr. Luca Arduini',
    role: 'Odontoiatra · Chirurgia & Implantologia',
    education: "Laurea in Medicina e Chirurgia — Università degli Studi dell'Aquila (1997)",
    rating: '5.0',
    reviewCount: 61,
    bio: 'Specializzato in implantologia a carico immediato ("Denti in 3 Ore") e chirurgia ossea minimamente invasiva con tecnologia magnetodinamica Magnetic Mallet, endodonzia, parodontologia e gnatologia.',
    specialties: [
      'Implantologia carico immediato',
      'Magnetic Mallet',
      'Endodonzia',
      'Parodontologia',
      'Gnatologia',
    ],
    miodottoreUrl: 'https://www.miodottore.it/profilo/luca-arduini',
  },
  {
    id: 'daiana-zuccaro',
    initials: 'DZ',
    name: 'Dott.ssa Daiana Zuccaro',
    role: 'Odontoiatra · Ortodonzia, Pedodonzia & Posturologia',
    education: 'Laurea in Odontoiatria e Protesi Dentaria — Sapienza Università di Roma (2007)',
    rating: '5.0',
    reviewCount: 89,
    bio: 'Dedita all’ortodonzia fissa ed estetica, odontoiatria pediatrica con approccio empatico e sedazione cosciente, parodontologia, gnatologia (ATM e bruxismo) e posturologia integrata con supporto Taopatch.',
    specialties: [
      'Ortodonzia fissa ed estetica',
      'Pedodonzia',
      'Gnatologia & ATM',
      'Posturologia & Taopatch',
      'Sedazione cosciente',
    ],
    miodottoreUrl: 'https://www.miodottore.it/profilo/daiana-zuccaro',
  },
  {
    id: 'tanya-arduini',
    initials: 'TA',
    name: 'Dott.ssa Tanya Arduini',
    role: 'Odontoiatra · Medico Estetico',
    education:
      'Laurea in Odontoiatria e Protesi Dentaria — Università Vita-Salute San Raffaele, Milano (2022)',
    rating: '5.0',
    reviewCount: 93,
    bio: 'Unisce l’odontoiatria estetica moderna alla medicina estetica del volto per un’armonia naturale del sorriso e dei tessuti periorali, con percorsi personalizzati e massima attenzione al comfort del paziente.',
    specialties: [
      'Estetica dentale',
      'Medicina estetica del volto',
      'Filler labbra & Acido ialuronico',
      'Biostimolazione & Peeling',
      'Odontoiatria conservativa',
    ],
    miodottoreUrl: 'https://www.miodottore.it/profilo/tanya-arduini',
  },
];

export const SERVICE_CATEGORIES = [
  { id: 'odontoiatria', label: 'Odontoiatria & Prevenzione' },
  { id: 'implantologia', label: 'Implantologia & Chirurgia' },
  { id: 'ortodonzia', label: 'Ortodonzia, Bimbi & Gnatologia' },
  { id: 'estetica', label: 'Medicina Estetica' },
] as const;

export const SERVICES: ServiceItem[] = [
  // Odontoiatria & Prevenzione
  {
    name: 'Prima visita dentistica',
    category: 'odontoiatria',
    tag: 'Diagnostica',
    description:
      'Valutazione completa dello stato di salute orale, inquadramento diagnostico digitale e piano di trattamento personalizzato.',
    price: 'Da 100 €',
  },
  {
    name: 'Igiene dentale & Ablazione',
    category: 'odontoiatria',
    tag: 'Prevenzione',
    description:
      'Seduta di igiene professionale delicata per la rimozione di placca e tartaro, prevenzione parodontale e mantenimento.',
    price: '100 €',
  },
  {
    name: 'Sbiancamento dentale professionale',
    category: 'odontoiatria',
    tag: 'Estetica dentale',
    description:
      'Trattamento sbiancante sicuro per illuminare il sorriso in modo naturale. Disponibile anche combinato con ablazione.',
    price: '300 €',
  },
  {
    name: 'Conservativa & Otturazioni',
    category: 'odontoiatria',
    tag: 'Conservativa',
    description:
      'Cura delle carie e ricostruzioni estetiche mini-invasive, eseguibili anche senza anestesia grazie alla laser terapia.',
    price: 'Da 150 €',
  },
  {
    name: 'Endodonzia & Devitalizzazione',
    category: 'odontoiatria',
    tag: 'Endodonzia',
    description:
      'Terapia canalare di precisione con chiusura tridimensionale per preservare i denti naturali compromessi.',
    price: '300 €',
  },
  {
    name: 'Visita di controllo',
    category: 'odontoiatria',
    tag: 'Follow-up',
    description:
      'Monitoraggio periodico dello stato di salute orale, dei restauri protesici e dei trattamenti ortodontici in corso.',
    price: 'Da 0 €',
  },

  // Implantologia & Chirurgia
  {
    name: 'Implantologia & Carico immediato',
    category: 'implantologia',
    tag: 'Denti in 3 Ore',
    description:
      'Riabilitazioni implantari moderne, anche con protocolli "Denti in 3 Ore" e compattazione ossea magnetodinamica Magnetic Mallet.',
    price: 'Da 4.900 €',
  },
  {
    name: 'Impianto di protesi dentaria',
    category: 'implantologia',
    tag: 'Protesi fissa',
    description:
      'Soluzioni protesiche digitali CAD-CAM progettate su misura per stabilità masticatoria ed estetica naturale.',
    price: 'Da 1.600 €',
  },
  {
    name: 'Protesi dentarie & Valutazione',
    category: 'implantologia',
    tag: 'Protesi CAD-CAM',
    description:
      'Protesi fisse e mobili realizzate con impronte digitali ad alta precisione per ridurre i tempi alla poltrona.',
    price: 'Da 800 €',
  },
  {
    name: 'Estrazioni dentarie e radici',
    category: 'implantologia',
    tag: 'Chirurgia orale',
    description:
      'Interventi chirurgici atraumatici con tecniche minimamente invasive per favorire una guarigione rapida e confortevole.',
    price: 'Da 100 €',
  },
  {
    name: 'Gengivectomia & Chirurgia parodontale',
    category: 'implantologia',
    tag: 'Parodontologia',
    description:
      'Rimodellamento gengivale e cura dei tessuti di sostegno del dente con supporto laser per minimo disagio post-operatorio.',
    price: 'Da 150 €',
  },
  {
    name: 'Frenulectomia',
    category: 'implantologia',
    tag: 'Laser chirurgia',
    description:
      'Intervento rapido e delicato sui frenuli labiali o linguali, ideale anche in età pediatrica con tecnologia laser.',
    price: 'Da 400 €',
  },

  // Ortodonzia, Pedodonzia & Gnatologia
  {
    name: 'Ortodonzia fissa ed estetica',
    category: 'ortodonzia',
    tag: 'Allineatori & Apparecchi',
    description:
      'Percorsi ortodontici per adulti, ragazzi e bambini con allineatori trasparenti e apparecchi funzionali personalizzati.',
    price: 'Su valutazione',
  },
  {
    name: 'Odontoiatria pediatrica (Pedodonzia)',
    category: 'ortodonzia',
    tag: 'Bambini senza paura',
    description:
      'Approccio empatico dedicato ai più piccoli, con possibilità di sedazione cosciente al protossido d’azoto per vivere la visita serenamente.',
    price: 'Da 100 €',
  },
  {
    name: 'Visita gnatologica',
    category: 'ortodonzia',
    tag: 'ATM & Bruxismo',
    description:
      'Diagnosi e trattamento dei disturbi dell’articolazione temporo-mandibolare, serramento, bruxismo e malocclusioni.',
    price: 'Da 200 €',
  },
  {
    name: 'Visita posturale & Taopatch',
    category: 'ortodonzia',
    tag: 'Posturologia integrata',
    description:
      'Analisi della relazione tra occlusione dentale e postura corporea, con supporto non invasivo tramite dispositivi Taopatch.',
    price: '200 €',
  },
  {
    name: 'Studio clinico del caso',
    category: 'ortodonzia',
    tag: 'Pianificazione 3D',
    description:
      'Raccolta di impronte digitali, rilievi fotografici e diagnostica radiologica per pianificare terapie ortodontiche o riabilitative.',
    price: 'Da 150 €',
  },
  {
    name: 'Sedazione cosciente',
    category: 'ortodonzia',
    tag: 'Pazienti odontofobici',
    description:
      'Analgesia sedativa sicura con protossido d’azoto per eliminare ansia e paura durante qualsiasi trattamento odontoiatrico.',
    price: 'Su percorso',
  },

  // Medicina Estetica
  {
    name: 'Prima visita di medicina estetica',
    category: 'estetica',
    tag: 'Consulenza viso',
    description:
      'Valutazione medica personalizzata dei volumi e della qualità cutanea per un piano di armonizzazione naturale del volto.',
    price: '100 €',
  },
  {
    name: 'Filler labbra & Acido ialuronico',
    category: 'estetica',
    tag: 'Armonia periorale',
    description:
      'Trattamenti con acido ialuronico di alta qualità per idratazione, definizione naturale delle labbra e armonizzazione dei tratti.',
    price: 'Da 300 €',
  },
  {
    name: 'Trattamento Botox',
    category: 'estetica',
    tag: 'Distensione rughe',
    description:
      'Distensione mirata delle rughe d’espressione del terzo superiore del volto mantenendo la naturale espressività.',
    price: '300 € – 350 €',
  },
  {
    name: 'Biostimolazione cutanea',
    category: 'estetica',
    tag: 'Rigenerazione',
    description:
      'Protocollo biorivitalizzante per migliorare tonicità, luminosità e idratazione profonda della pelle del viso.',
    price: 'Da 100 €',
  },
  {
    name: 'Peeling medicale',
    category: 'estetica',
    tag: 'Rinnovo cellulare',
    description:
      'Esfoliazione controllata per uniformare l’incarnato, affinare la grana cutanea e donare nuova luce al volto.',
    price: 'Da 80 €',
  },
  {
    name: 'Visita di medicina estetica',
    category: 'estetica',
    tag: 'Controllo',
    description:
      'Seduta di controllo e mantenimento dei protocolli estetici eseguiti in clinica con la Dott.ssa Tanya Arduini.',
    price: 'Da 50 €',
  },
];

export const TECHNOLOGIES: TechnologyItem[] = [
  {
    number: '01',
    title: 'Magnetic Mallet (Magnetodinamica)',
    description:
      'Strumentazione chirurgica magnetodinamica per la compattazione ossea e l’implantologia minimamente invasiva, riducendo trauma, gonfiore e tempi di recupero.',
  },
  {
    number: '02',
    title: 'Protocollo "Denti in 3 Ore"',
    description:
      'Implantologia a carico immediato progettata digitalmente per restituire funzione masticatoria ed estetica del sorriso in tempi rapidissimi.',
  },
  {
    number: '03',
    title: 'Laser Terapia senza anestesia',
    description:
      'Cure odontoiatriche conservative, parodontali e piccoli interventi eseguiti con il laser, riducendo drasticamente il bisogno di anestesia e il rumore del trapano.',
  },
  {
    number: '04',
    title: 'Sedazione Cosciente',
    description:
      'Analgesia sedativa con protossido d’azoto per trasformare la seduta in un’esperienza rilassata, ideale per bambini e pazienti con paura del dentista.',
  },
  {
    number: '05',
    title: 'Odontoiatria Digitale CAD-CAM',
    description:
      'Impronte ottiche digitali senza paste fastidiose, dime chirurgiche guidate e realizzazione di protesi di elevatissima precisione.',
  },
  {
    number: '06',
    title: 'Gnatologia & Posturologia Taopatch',
    description:
      'Approccio integrato tra bocca e postura per trattare disturbi dell’ATM, bruxismo e dolori orofacciali anche con supporto non invasivo Taopatch.',
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    author: 'Natascia',
    date: '18 dicembre 2026',
    doctor: 'Dott.ssa Tanya Arduini',
    quote:
      'Mi sono trovata benissimo! La dottoressa Tanya Arduini è una professionista molto preparata, gentile e attenta alle esigenze del paziente. Studio accogliente e puntualità impeccabile. Consiglio assolutamente!',
  },
  {
    author: 'T. P.',
    date: '12 novembre 2026',
    doctor: 'Dott.ssa Daiana Zuccaro',
    quote:
      'La Dottoressa Zuccaro penso sia la migliore che abbia mai incontrato nella mia vita. Mio figlio non ha mai avuto paura o problemi ad andare dal dentista proprio grazie al suo approccio gentile e all’avanguardia!',
  },
  {
    author: 'MS',
    date: '4 dicembre 2026',
    doctor: 'Dr. Luca Arduini',
    quote:
      'Ottima esperienza, alta professionalità dei dottori Arduini e Zuccaro e tutto il loro staff. Struttura all’avanguardia e massima cortesia ed assistenza. Ho eseguito 2 estrazioni con conseguente impianto. Molto soddisfatta.',
  },
  {
    author: 'Valentina',
    date: '9 novembre 2026',
    doctor: 'Dr. Luca Arduini',
    quote:
      'Professionisti eccezionali, il personale di una gentilezza rara, il dentista ha le mani d’oro, competente e molto chiaro nella spiegazione. Riescono a tranquillizzare tutte le paure che un paziente possa avere.',
  },
  {
    author: 'Paul Leahu',
    date: '15 dicembre 2026',
    doctor: 'Dott.ssa Daiana Zuccaro',
    quote: 'Molto professionali nel lavoro! Con i bambini tra i migliori d’Italia! Complimenti!',
  },
  {
    author: 'Ylenia',
    date: '5 novembre 2026',
    doctor: 'Dott.ssa Tanya Arduini',
    quote:
      'Una professionista eccezionale, che unisce grande competenza, sensibilità e attenzione per il paziente. Apprezzo particolarmente il suo gusto estetico, la delicatezza e la naturalezza che ricerca in ogni trattamento. Una Dottoressa alla quale affidarsi con assoluta fiducia.',
  },
];

export const FAQS: FaqItem[] = [
  {
    question: 'Come posso prenotare una visita presso la Clinica Arduini Zuccaro?',
    answer:
      'Puoi prenotare comodamente online in qualsiasi momento tramite la nostra pagina ufficiale su MioDottore (scegliendo la clinica o direttamente il singolo specialista), oppure chiamando la segreteria allo 0775 854519 o al 338 2833092.',
  },
  {
    question: 'Ho paura del dentista: quali soluzioni offrite per affrontare la visita senza ansia?',
    answer:
      'Lo studio è attrezzato con sedazione cosciente mediante protossido d’azoto (analgesia sedativa) e laser terapia che consente di eseguire numerose cure senza anestesia tradizionale. L’ambiente accogliente e le spiegazioni chiare aiutano ogni paziente a sentirsi a proprio agio.',
  },
  {
    question: 'La clinica è adatta anche ai bambini?',
    answer:
      'Sì, la pedodonzia e l’ortodonzia in età evolutiva sono tra i punti di forza dello studio, seguiti con particolare dedizione dalla Dott.ssa Daiana Zuccaro, anche grazie all’impiego della sedazione cosciente e del laser.',
  },
  {
    question: 'La struttura è accessibile e dispone di parcheggio?',
    answer:
      'Sì, la clinica di circa 500 mq in Via Fratelli De Filippo 17 a Frosinone dispone di ingresso, parcheggio e servizi igienici completamente accessibili in sedia a rotelle.',
  },
  {
    question: 'Quali metodi di pagamento sono accettati?',
    answer:
      'Sono accettati pagamenti con carte di credito, carte di debito e pagamenti mobile contactless NFC. Per piani di trattamento articolati la segreteria illustra tutte le opzioni dedicate durante la visita.',
  },
];
