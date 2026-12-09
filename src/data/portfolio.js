export const assetUrl = (path) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

export const PROFILE = {
  name: 'Umang Raval',
  fullName: 'Umang Arvindbhai Raval',
  location: 'Paderborn, Germany',
  timezone: 'Europe/Berlin',
  email: 'umangaraval@gmail.com',
  phone: '+49 1551 0572164',
  github: 'https://github.com/DepresseDeeZ',
  githubHandle: 'DepresseDeeZ',
  linkedin: 'https://linkedin.com/in/umangraval365',
  linkedinHandle: 'in/umangraval365',
  portfolio: 'https://umangraval.me',
};

export const UI_COPY = {
  en: {
    skipLink: 'Skip to content',
    nav: [
      { id: 'work', idx: '01', label: 'Work' },
      { id: 'experience', idx: '02', label: 'Experience' },
      { id: 'about', idx: '03', label: 'About' },
      { id: 'contact', idx: '04', label: 'Contact' },
    ],
    role: 'M.Sc. Computer Science Student · Software Engineering & AI Applications',
    status: 'Open to Software Engineering & Werkstudent roles',
    location: 'Paderborn, Germany',
    heroLine1: ['Engineering', 'software'],
    heroLine2Prefix: ['shaped', 'with'],
    heroCycleWords: ['precision', 'clarity', 'resilience', 'structure'],
    heroLine3: ['where', 'APIs', 'meet', 'AI.'],
    heroHoverHint: 'Hover headline for dev lore',
    heroHoverQuotes: [
      "works on my machine, shipping it in Docker anyway.",
      "no thoughts, just vibes and 47 open Stack Overflow tabs.",
      "deploying to prod on Friday? lowkey main character behavior.",
      "console.log('here 1') remains peak debugging ergonomics.",
      "TypeScript saved my runtime, CSS tested my patience.",
      "it's not a bug, it's an undocumented side quest.",
      "localhost:3000 is my comfort zone, production builds character.",
      "coffee, git push, and trusting CI on the first run.",
    ],
    heroIntro:
      "I am Umang Raval, a Computer Science Master's student at Paderborn University and former Web Developer Intern at Myriad Solutionz. I build backend APIs, automated data pipelines, and AI-assisted applications with TypeScript, Python, and PostgreSQL.",
    ctaWork: 'Selected Work',
    ctaContact: 'Get in Touch',
    heroIndexLabel: 'Featured Projects [01–04]',
    heroIndexItems: [
      { id: 'spurframe', index: '01', title: 'SPURFRAME', tag: '523-Tool Studio' },
      { id: 'arbeitslos', index: '02', title: 'Arbeitslos', tag: 'Full-Stack' },
      { id: 'neuranews', index: '03', title: 'NeuraNews', tag: 'AI News' },
      { id: 'invoiceguard', index: '04', title: 'InvoiceGuard AI', tag: 'Document AI' },
    ],
    workKicker: '01 / Selected Projects',
    workTitlePrefix: 'Systems built, tested, ',
    workTitleAccent: '& shipped',
    xrayHintPointer: 'Hover plate for X-Ray Blueprint Lens',
    xrayHintTouch: 'Toggle Blueprint View to inspect architecture',
    btnBlueprint: 'Inspect Blueprint',
    btnSurface: 'Surface View',
    archNotesPrefix: 'Architecture Notes',
    contributionLabel: 'My Contribution',
    stackLabel: 'Technology Stack',
    stripActive: 'Active',
    stripInspect: 'Inspect',
    pauseMotion: 'Pause',
    resumeMotion: 'Resume',
    expKicker: '02 / Career & Studies',
    expTitlePrefix: 'Production systems ',
    expTitleAccent: '& academic path',
    expHeading: '02A / Experience',
    eduHeading: '02B / Education',
    aboutKicker: '03 / Practice & Background',
    aboutTitlePrefix: 'Engineering with ',
    aboutTitleAccent: 'measured constraints',
    aboutPortraitAlt: 'Editorial monochrome portrait of Umang Raval with glasses',
    aboutLanguages: 'Languages: English (C1) · German (B1) · Hindi & Gujarati (Native)',
    aboutLead:
      'From relational database schemas in production payroll systems to full-stack web applications and AI-assisted document workflows.',
    aboutP1:
      'After earning a B.Tech. in Computer Engineering at Ganpat University (1.4 German equivalent grade) with a thesis on performance tuning for data-intensive web application tiers, I spent six months as a Web Developer Intern at Myriad Solutionz in a 20-person agile team. There I built REST APIs, role-based access control, and PostgreSQL schemas for Stars HRMS and Track & Trace, reducing manual processing effort by 60%.',
    aboutP2:
      'Since April 2026 I have been pursuing my M.Sc. in Computer Science at Paderborn University, focusing on Web Security, Software Engineering, and AI & Machine Learning. Across my projects I combine TypeScript, Python, SQL, and LLM APIs with explicit validation, authentication, and testing.',
    skillsHeading: 'Technical Skills & Tooling',
    contactKicker: '04 / Get in Touch',
    contactTitlePrefix: "Let's build something ",
    contactTitleAccent: 'dependable.',
    contactCopy:
      'Available for software engineering, backend, and applied AI Werkstudent or full-time opportunities in Germany and remote across Europe.',
    copyBtn: 'Copy Address',
    copiedBtn: 'Copied Email',
    copyError: 'Clipboard blocked, use email link',
    contactLabels: { github: 'GitHub', linkedin: 'LinkedIn', email: 'Email', location: 'Location' },
    menuLabel: 'Menu',
    closeLabel: 'Close',
  },
  de: {
    skipLink: 'Zum Inhalt springen',
    nav: [
      { id: 'work', idx: '01', label: 'Projekte' },
      { id: 'experience', idx: '02', label: 'Werdegang' },
      { id: 'about', idx: '03', label: 'Profil' },
      { id: 'contact', idx: '04', label: 'Kontakt' },
    ],
    role: 'M.Sc.-Informatikstudent · Softwareentwicklung & KI-Anwendungen',
    status: 'Offen für Werkstudenten- & Softwareentwicklungsrollen',
    location: 'Paderborn, Deutschland',
    heroLine1: ['Softwaresysteme'],
    heroLine2Prefix: ['geformt', 'mit'],
    heroCycleWords: ['Präzision', 'Klarheit', 'Struktur', 'Stabilität'],
    heroLine3: ['wo', 'APIs', 'auf', 'KI', 'treffen.'],
    heroHoverHint: 'Über Headline fahren für Dev-Realität',
    heroHoverQuotes: [
      "auf localhost läufts, also packen wir es in Docker.",
      "keine Gedanken, nur Vibes und 47 offene Stack-Overflow-Tabs.",
      "freitags in Produktion deployen? reiner Main-Character-Move.",
      "console.log('hier 1') bleibt unironisch Peak-Debugging.",
      "TypeScript rettet die Laufzeit, CSS testet die Geduld.",
      "kein Bug, sondern eine undokumentierte Side-Quest.",
      "localhost:3000 ist meine Komfortzone, Produktion formt den Charakter.",
      "Kaffee, git push und Vertrauensvorschuss für die CI-Pipeline.",
    ],
    heroIntro:
      'Masterstudent der Informatik an der Universität Paderborn mit praktischer Erfahrung als Praktikant in der Webentwicklung bei Myriad Solutionz. Ich entwickle Backend-APIs, automatisierte Datenpipelines und KI-gestützte Webanwendungen mit TypeScript, Python und PostgreSQL.',
    ctaWork: 'Ausgewählte Projekte',
    ctaContact: 'Kontakt aufnehmen',
    heroIndexLabel: 'Projektindex [01–04]',
    heroIndexItems: [
      { id: 'spurframe', index: '01', title: 'SPURFRAME', tag: '523-Tool-Studio' },
      { id: 'arbeitslos', index: '02', title: 'Arbeitslos', tag: 'Full-Stack' },
      { id: 'neuranews', index: '03', title: 'NeuraNews', tag: 'KI-News' },
      { id: 'invoiceguard', index: '04', title: 'InvoiceGuard AI', tag: 'Dokumenten-KI' },
    ],
    workKicker: '01 / Ausgewählte Projekte',
    workTitlePrefix: 'Entwickelt, getestet ',
    workTitleAccent: '& produktiv',
    xrayHintPointer: 'Über Vorschau fahren für Architektur-Röntgenblick',
    xrayHintTouch: 'Blueprint-Ansicht für Systemarchitektur umschalten',
    btnBlueprint: 'Blueprint öffnen',
    btnSurface: 'Oberfläche zeigen',
    archNotesPrefix: 'Architekturhinweise',
    contributionLabel: 'Mein Beitrag',
    stackLabel: 'Technologien',
    stripActive: 'Aktiv',
    stripInspect: 'Ansehen',
    pauseMotion: 'Pause',
    resumeMotion: 'Fortsetzen',
    expKicker: '02 / Berufserfahrung & Ausbildung',
    expTitlePrefix: 'Praxiserfahrung ',
    expTitleAccent: '& akademischer Weg',
    expHeading: '02A / Berufserfahrung',
    eduHeading: '02B / Ausbildung',
    aboutKicker: '03 / Profil & Schwerpunkte',
    aboutTitlePrefix: 'Softwareentwicklung mit ',
    aboutTitleAccent: 'klarem Fokus',
    aboutPortraitAlt: 'Schwarz-Weiß-Studio-Porträt von Umang Raval mit Brille',
    aboutLanguages: 'Sprachen: Englisch (C1) · Deutsch (B1) · Hindi & Gujarati (Muttersprache)',
    aboutLead:
      'Von relationalen Datenbankschemas in produktiven Personal- und Logistiksystemen bis hin zu KI-gestützter Dokumentenverarbeitung.',
    aboutP1:
      'Nach meinem Bachelorabschluss in Computer Engineering an der Ganpat University (Note: 1.4) mit einer Abschlussarbeit über Performance Tuning datenintensiver Web-Application-Tiers arbeitete ich sechs Monate als Praktikant in der Webentwicklung bei Myriad Solutionz in einem 20-köpfigen agilen Team. Dort entwickelte ich REST-APIs, RBAC und PostgreSQL-Schemas für Stars HRMS sowie Track & Trace und reduzierte den manuellen Aufwand um 60%.',
    aboutP2:
      'Seit April 2026 studiere ich im Master Informatik an der Universität Paderborn mit den Schwerpunkten Websicherheit, Software Engineering und Künstliche Intelligenz. In meinen Projekten verbinde ich TypeScript, Python und SQL mit Validierung, Authentifizierung und Tests.',
    skillsHeading: 'Kenntnisse & Werkzeuge',
    contactKicker: '04 / Kontakt',
    contactTitlePrefix: 'Lassen Sie uns ',
    contactTitleAccent: 'zusammenarbeiten.',
    contactCopy:
      'Verfügbar für Positionen in der Softwareentwicklung, im Backend oder bei angewandten KI-Systemen in Deutschland und remote.',
    copyBtn: 'E-Mail kopieren',
    copiedBtn: 'Kopiert',
    copyError: 'Zwischenablage blockiert',
    contactLabels: { github: 'GitHub', linkedin: 'LinkedIn', email: 'E-Mail', location: 'Standort' },
    menuLabel: 'Menü',
    closeLabel: 'Schließen',
  },
};

export const PROJECTS_DATA = {
  en: [
    {
      id: 'spurframe',
      index: '01',
      year: '12/2026',
      category: 'Client-Side Studio & Toolbox',
      title: 'SPURFRAME',
      subtitle: 'Privacy-first 523-tool browser studio with local 4K video pipeline',
      summary:
        'Statically exported Next.js creative suite running 523 image, PDF, CSV/JSON/SQL, developer, design, cryptography, audio DSP, and media utilities 100% locally in browser memory, paired with a local FastAPI + yt-dlp Link Studio companion.',
      contribution:
        'Built a unified single-source tool registry (549 static pages), PDF.js/pdf-lib document engine, Web Crypto AES-256-GCM/TOTP/RSA workbench, Web Audio DSP synthesizer, GSAP ScrollSmoother motion system, and local-only FastAPI media engine.',
      stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'GSAP', 'PDF-lib', 'FastAPI'],
      link: { label: 'Live Studio', url: 'https://spurframe.umangraval.me/' },
      preview: {
        src: '/images/spurframe-preview.jpg',
        alt: 'SPURFRAME creative browser studio hero interface with interactive tool deck',
        width: 1280,
        height: 800,
        domain: 'spurframe.umangraval.me',
      },
      blueprint: {
        heading: 'Zero-Upload Browser & Local Engine Split',
        nodes: [
          { label: '01 / Tool Registry', detail: 'Single typed registry drives 523 static routes, Fuse.js search, and IndexedDB file routing.' },
          { label: '02 / Client Memory', detail: 'Canvas 2D, pdfjs-dist, @cantoo/pdf-lib, JSZip, and Web Audio process files strictly offline.' },
          { label: '03 / Web Crypto', detail: 'Local AES-256-GCM encryption, HS256 JWT signing, RSA PEM keys, and RFC 6238 TOTP codes.' },
          { label: '04 / Link Studio', detail: 'Optional localhost FastAPI + yt-dlp companion handles 480p-4K media without public proxying.' },
        ],
        contract: 'Typed Registry -> Client Canvas / PDF / WebCrypto -> Optional Localhost FastAPI',
      },
    },
    {
      id: 'arbeitslos',
      index: '02',
      year: '11/2026',
      category: 'Job Discovery & Data Pipeline',
      title: 'Arbeitslos',
      subtitle: 'German job discovery and application management platform',
      summary:
        'Responsive job-discovery platform helping people find employment opportunities across Germany with filters for keywords, location, category, employment type, language, and visa criteria.',
      contribution:
        'Built an automated 12-hour data pipeline publishing validated, compressed snapshots to Supabase Storage, paired with Supabase Authentication (Google sign-in), PostgreSQL Row-Level Security, pagination, caching, and fallback handling.',
      stack: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'GitHub Actions'],
      link: { label: 'Live App', url: 'https://arbeitslos.netlify.app/' },
      preview: {
        src: '/images/arbeitslos-preview.png',
        alt: 'Arbeitslos live web interface showing German job listings and search filters',
        width: 1440,
        height: 900,
        domain: 'arbeitslos.netlify.app',
      },
      blueprint: {
        heading: 'Automated Snapshot & RLS Architecture',
        nodes: [
          { label: '01 / 12h Pipeline', detail: 'Refreshes public job feed every 12 hours, validates output, and stores compressed snapshots in Supabase Storage.' },
          { label: '02 / Normalization', detail: 'Applies keyword, location, category, employment type, language, and visa filters with pagination.' },
          { label: '03 / Resilience', detail: 'Uses API caching and fallback to existing snapshot data if a refresh fails.' },
          { label: '04 / Private State', detail: 'Google sign-in via Supabase Auth isolates saved jobs and application statuses with PostgreSQL RLS.' },
        ],
        contract: '12h Snapshot -> Normalize & Cache -> PostgreSQL Row-Level Security',
      },
    },
    {
      id: 'neuranews',
      index: '03',
      year: '09/2026',
      category: 'Automated News Platform',
      title: 'NeuraNews',
      subtitle: 'AI news ingestion, curation, and broadsheet web reader',
      summary:
        'AI-supported news intelligence platform aggregating OpenAI News RSS, Anthropic Engineering/Research feeds, and YouTube channels into a ranked broadsheet web reader and daily email digest.',
      contribution:
        'Built the Python/FastAPI backend with feedparser, Docling/BeautifulSoup markdown extraction, OpenAI Digest & Curator agents, SQLAlchemy persistence (PostgreSQL/SQLite), and an interactive React/TypeScript reader with profile-driven ranking.',
      stack: ['Python', 'FastAPI', 'React', 'TypeScript', 'OpenAI API', 'PostgreSQL'],
      link: { label: 'Live Demo', url: 'https://umangraval.me/neuranews/' },
      preview: {
        src: '/images/neuranews-preview.jpg',
        alt: 'NeuraNews editorial news intelligence web application interface preview',
        width: 1280,
        height: 800,
        domain: 'umangraval.me/neuranews',
      },
      blueprint: {
        heading: 'Structured News Ingestion & Curation Flow',
        nodes: [
          { label: '01 / RSS & Video', detail: 'Ingests OpenAI RSS, Anthropic feeds (Docling/HTML markdown), and YouTube video transcripts.' },
          { label: '02 / AI Agents', detail: 'DigestAgent summarizes dispatches and CuratorAgent scores relevance against reader profile interests.' },
          { label: '03 / FastAPI + DB', detail: 'FastAPI REST API and SQLAlchemy store digests, bookmarks, read state, and pipeline run logs.' },
          { label: '04 / Web Reader', detail: 'React and TypeScript broadsheet UI provides search, article reader, profile studio, and digest preview.' },
        ],
        contract: 'RSS & YouTube -> OpenAI Digest & Curator -> FastAPI + SQL -> React Reader',
      },
    },
    {
      id: 'invoiceguard',
      index: '04',
      year: '09/2026',
      category: 'Hybrid Document AI',
      title: 'InvoiceGuard AI',
      subtitle: 'Intelligent invoice and receipt verification with policy rules',
      summary:
        'Hybrid AI application for reviewing multilingual EU invoices and receipts that combines Azure AI Document Intelligence OCR, Azure OpenAI fallback, offline EU VAT checks, and human finance oversight.',
      contribution:
        'Built the FastAPI + SQLite backend and split-screen React/TypeScript workbench integrating Azure Document Intelligence, Azure OpenAI, python-stdnum VAT validation, fixed GL assignment, and supplier correction email drafting.',
      stack: ['Azure Document Intelligence', 'Azure OpenAI', 'FastAPI', 'React', 'SQLite'],
      link: { label: 'Live Demo', url: 'https://umangraval.me/invoiceguard/' },
      preview: {
        src: '/images/invoiceguard-preview.jpg',
        alt: 'InvoiceGuard AI document review interface showing VAT extraction and approval controls',
        width: 1280,
        height: 800,
        domain: 'umangraval.me/invoiceguard',
      },
      blueprint: {
        heading: 'Hybrid Extraction & Rule Validation',
        nodes: [
          { label: '01 / OCR Extraction', detail: 'Azure AI Document Intelligence parses structured fields from uploaded invoices and receipts.' },
          { label: '02 / LLM Interpretation', detail: 'Azure OpenAI assists with document interpretation and context analysis.' },
          { label: '03 / Policy Checks', detail: 'Deterministic company rules validate records before any decision is surfaced.' },
          { label: '04 / Human Approval', detail: 'Finance reviewers approve, reject, or request supplier corrections; ready for Azure Container Apps.' },
        ],
        contract: 'Document Upload -> Azure DI + OpenAI -> Business Rules -> Human Approval',
      },
    },
    {
      id: 'resuscan',
      index: '05',
      year: '10/2025',
      category: 'LLM Document Processing',
      title: 'ResuScan',
      subtitle: 'Structured JSON extraction from unstructured documents',
      summary:
        'LLM-supported document processing pipeline designed to extract validated, structured information from unstructured input documents.',
      contribution:
        'Built asynchronous backend workflows and structured JSON extraction using prompt engineering and backend validation, paired with reusable modular components, functional testing, and error analysis.',
      stack: ['React.js', 'Node.js', 'TypeScript', 'OpenAI API'],
      link: { label: 'Live App', url: 'https://resuscan-nine.vercel.app/' },
      preview: {
        src: '/images/resuscan-preview.jpg',
        alt: 'ResuScan interface showing document upload alongside structured JSON extraction',
        width: 1280,
        height: 800,
        domain: 'resuscan-nine.vercel.app',
      },
      blueprint: {
        heading: 'Async Extraction & Schema Validation',
        nodes: [
          { label: '01 / Async Queue', detail: 'Node.js backend processes uploaded documents asynchronously without blocking client requests.' },
          { label: '02 / JSON Extraction', detail: 'Prompt engineering maps unstructured text into predictable structured JSON outputs.' },
          { label: '03 / Backend Checks', detail: 'Validation layers verify structure and completeness before returning results to React.' },
          { label: '04 / Testability', detail: 'Modular TypeScript components support functional testing, debugging, and defect analysis.' },
        ],
        contract: 'Unstructured Document -> Async OpenAI Pipeline -> JSON Validation -> UI',
      },
    },
    {
      id: 'virtuconnect',
      index: '06',
      year: '05/2025',
      category: 'Real-Time Communication',
      title: 'VirtuConnect',
      subtitle: 'Encrypted peer-to-peer real-time collaboration platform',
      summary:
        'Real-time peer-to-peer communication platform built for collaborative sessions with encrypted media channels and synchronization mechanisms.',
      contribution:
        'Implemented WebRTC peer-to-peer connections and Socket.io signaling, analyzed system behavior under packet loss and unstable networks, and documented test procedures to improve reliability.',
      stack: ['Next.js', 'TypeScript', 'WebRTC', 'Socket.io', 'Node.js'],
      link: { label: 'Live App', url: 'https://virtu-connect-ivory.vercel.app/' },
      preview: {
        src: '/images/virtuconnect-preview.jpg',
        alt: 'VirtuConnect real-time peer-to-peer video collaboration web application preview',
        width: 1280,
        height: 800,
        domain: 'virtu-connect-ivory.vercel.app',
      },
      blueprint: {
        heading: 'Peer Signaling & Network Resilience',
        nodes: [
          { label: '01 / Signaling Server', detail: 'Node.js and Socket.io coordinate room presence and peer connection negotiation.' },
          { label: '02 / Encrypted P2P', detail: 'WebRTC establishes encrypted peer-to-peer streams for low-latency collaboration.' },
          { label: '03 / Sync Mechanics', detail: 'Synchronization logic keeps real-time room interactions consistent across clients.' },
          { label: '04 / Packet-Loss Audit', detail: 'Tested and documented network behavior under packet loss and unstable conditions.' },
        ],
        contract: 'Next.js Client <-> Socket.io Signaling <-> Encrypted WebRTC Peer',
      },
    },
    {
      id: 'estatehub',
      index: '07',
      year: '07/2024 – 09/2024',
      category: 'Secure Full-Stack Web App',
      title: 'Estate Hub',
      subtitle: 'Property management platform with HTTP-only JWT security',
      summary:
        'Full-stack real estate management platform built around RESTful APIs, role-based authorization, and optimized database access.',
      contribution:
        'Designed modular Express.js backend services, implemented JWT authentication with HTTP-only cookies and backend input validation, tuned MongoDB queries, and ran functional testing and debugging.',
      stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'HTTP-only Cookies'],
      link: { label: 'Live App', url: 'https://real-estate-omega-five-23.vercel.app/' },
      preview: {
        src: '/images/estatehub-preview.jpg',
        alt: 'Estate Hub real estate listing platform interface preview',
        width: 1280,
        height: 800,
        domain: 'real-estate-omega-five-23.vercel.app',
      },
      blueprint: {
        heading: 'Authenticated API & Query Layer',
        nodes: [
          { label: '01 / Cookie Auth', detail: 'JWT tokens stored in HTTP-only cookies mitigate client-side token theft via XSS.' },
          { label: '02 / RBAC & Validation', detail: 'Role-based authorization and strict backend input validation guard protected routes.' },
          { label: '03 / MongoDB Tuning', detail: 'Optimized database access paths and queries to improve backend response times.' },
          { label: '04 / Modular API', detail: 'Clean Express.js service modules paired with functional tests and error handling.' },
        ],
        contract: 'React -> HTTP-only Cookie JWT -> Express RBAC -> Tuned MongoDB',
      },
    },
  ],
  de: [
    {
      id: 'spurframe',
      index: '01',
      year: '12/2026',
      category: 'Clientseitiges Kreativstudio',
      title: 'SPURFRAME',
      subtitle: 'Datenschutzorientiertes 523-Tool-Browserstudio & lokale 4K-Pipeline',
      summary:
        'Statisch exportierte Next.js-Suite mit 523 lokalen Browser-Werkzeugen für Bilder, PDF, Daten, Entwicklung, Design, Kryptografie, Audio-DSP und Medien sowie einer lokalen FastAPI- + yt-dlp-Erweiterung.',
      contribution:
        'Entwickelte ein zentrales Tool-Register (549 statische Seiten), PDF.js/pdf-lib-Engine, Web-Crypto-AES-256-GCM/TOTP/RSA-Suite, Web-Audio-Synthesizer, GSAP-ScrollSmoother-Choreografie und ein rein lokales FastAPI-Backend.',
      stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'GSAP', 'PDF-lib', 'FastAPI'],
      link: { label: 'Live-Studio', url: 'https://spurframe.umangraval.me/' },
      preview: {
        src: '/images/spurframe-preview.jpg',
        alt: 'Vorschau der SPURFRAME-Oberfläche mit interaktivem Werkzeug-Deck',
        width: 1280,
        height: 800,
        domain: 'spurframe.umangraval.me',
      },
      blueprint: {
        heading: 'Zero-Upload-Browser- & Lokal-Engine-Architektur',
        nodes: [
          { label: '01 / Tool-Register', detail: 'Typisiertes Register steuert 523 Routen, Fuse.js-Suche und IndexedDB-Routing.' },
          { label: '02 / Browser-RAM', detail: 'Canvas 2D, pdfjs-dist, @cantoo/pdf-lib, JSZip und Web Audio verarbeiten lokal.' },
          { label: '03 / Web Crypto', detail: 'Lokale AES-256-GCM-Verschlüsselung, HS256-JWTs, RSA-Keys und TOTP-Codes.' },
          { label: '04 / Link Studio', detail: 'Optionale lokale FastAPI + yt-dlp-App lädt 480p-4K Medien ohne öffentlichen Proxy.' },
        ],
        contract: 'Typisiertes Register -> Canvas / PDF / WebCrypto -> Optionale lokale FastAPI',
      },
    },
    {
      id: 'arbeitslos',
      index: '02',
      year: '11/2026',
      category: 'Jobsuche & Datenpipeline',
      title: 'Arbeitslos',
      subtitle: 'Jobsuche und Bewerbungsverwaltung für Deutschland',
      summary:
        'Responsive Plattform zur Jobsuche in Deutschland mit Filtern für Suchbegriffe, Standort, Kategorie, Beschäftigungsart, Sprache und Visum-Kriterien.',
      contribution:
        'Automatisierte 12-Stunden-Datenpipeline mit validierten, komprimierten Snapshots in Supabase Storage, Google-Anmeldung über Supabase Auth, PostgreSQL Row-Level Security sowie Normalisierung, Paginierung, Caching und Daten-Fallback.',
      stack: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'GitHub Actions'],
      link: { label: 'Live-App', url: 'https://arbeitslos.netlify.app/' },
      preview: {
        src: '/images/arbeitslos-preview.png',
        alt: 'Live-Oberfläche von Arbeitslos mit deutschen Stellenangeboten und Suchfiltern',
        width: 1440,
        height: 900,
        domain: 'arbeitslos.netlify.app',
      },
      blueprint: {
        heading: 'Automatisierte Snapshot- & RLS-Architektur',
        nodes: [
          { label: '01 / 12h-Pipeline', detail: 'Aktualisiert Stellenangebote alle 12 Stunden, prüft Ergebnisse und speichert Snapshots in Supabase Storage.' },
          { label: '02 / Normalisierung', detail: 'Filtert nach Stichwort, Standort, Kategorie, Vertragsart, Sprache und Visum mit Paginierung.' },
          { label: '03 / Ausfallsicherheit', detail: 'Caching und Rückgriff auf vorhandene Datenstände bei fehlerhaften Aktualisierungen.' },
          { label: '04 / Datenschutz', detail: 'Gespeicherte Stellen und Bewerbungsstände sind privat über PostgreSQL Row-Level Security geschützt.' },
        ],
        contract: '12h Snapshot -> Normalisierung & Cache -> PostgreSQL Row-Level Security',
      },
    },
    {
      id: 'neuranews',
      index: '03',
      year: '09/2026',
      category: 'KI-gestützte Nachrichtenplattform',
      title: 'NeuraNews',
      subtitle: 'KI-Nachrichtenaggregation, Kuration und Web-Reader',
      summary:
        'KI-gestützte Nachrichtenplattform, die OpenAI-RSS, Anthropic-Feeds und YouTube-Kanäle automatisiert ausliest, bewertet und in einem strukturierten Web-Reader sowie E-Mail-Digest aufbereitet.',
      contribution:
        'Python-/FastAPI-Backend mit feedparser, Docling/BeautifulSoup-Extraktion, OpenAI Digest- & Curator-Agents, SQLAlchemy (PostgreSQL/SQLite) sowie interaktivem React-/TypeScript-Reader und Profil-Studio.',
      stack: ['Python', 'FastAPI', 'React', 'TypeScript', 'OpenAI API', 'PostgreSQL'],
      link: { label: 'Live-Demo', url: 'https://umangraval.me/neuranews/' },
      preview: {
        src: '/images/neuranews-preview.jpg',
        alt: 'Vorschau der NeuraNews-Webanwendung mit strukturierten KI-Zusammenfassungen',
        width: 1280,
        height: 800,
        domain: 'umangraval.me/neuranews',
      },
      blueprint: {
        heading: 'Strukturierter Nachrichten-Workflow',
        nodes: [
          { label: '01 / RSS & Video', detail: 'Liest OpenAI-RSS, Anthropic-Feeds (Docling/HTML) sowie YouTube-Transkripte ein.' },
          { label: '02 / KI-Agenten', detail: 'DigestAgent fasst zusammen und CuratorAgent bewertet Relevanz nach Leserprofil.' },
          { label: '03 / FastAPI + DB', detail: 'FastAPI-API und SQLAlchemy speichern Digests, Lesezeichen und Pipeline-Läufe.' },
          { label: '04 / Web-Reader', detail: 'React-Oberfläche für Suche, Artikel-Reader, Profil-Studio und Digest-Vorschau.' },
        ],
        contract: 'RSS & YouTube -> OpenAI Digest & Curator -> FastAPI + SQL -> React UI',
      },
    },
    {
      id: 'invoiceguard',
      index: '04',
      year: '09/2026',
      category: 'Hybride Dokumenten-KI',
      title: 'InvoiceGuard AI',
      subtitle: 'Intelligente Prüfung von Rechnungen und Belegen mit Regelwerk',
      summary:
        'Hybride KI-Anwendung zur Rechnungsprüfung, die Azure Document Intelligence OCR, Azure OpenAI, Offline-EU-USt-IdNr.-Prüfung und menschliche Freigabe verbindet.',
      contribution:
        'FastAPI-Backend und Split-Screen-React-Workbench mit Azure AI Document Intelligence, Azure OpenAI, python-stdnum USt-Prüfung, GL-Kontierung und Korrektur-E-Mail-Entwürfen.',
      stack: ['Azure Document Intelligence', 'Azure OpenAI', 'FastAPI', 'React', 'SQLite'],
      link: { label: 'Live-Demo', url: 'https://umangraval.me/invoiceguard/' },
      preview: {
        src: '/images/invoiceguard-preview.jpg',
        alt: 'Vorschau von InvoiceGuard AI mit Belegansicht und Mehrwertsteuerprüfung',
        width: 1280,
        height: 800,
        domain: 'umangraval.me/invoiceguard',
      },
      blueprint: {
        heading: 'Hybride Extraktion & Regelprüfung',
        nodes: [
          { label: '01 / OCR-Extraktion', detail: 'Azure AI Document Intelligence liest strukturierte Felder aus Rechnungen und Belegen aus.' },
          { label: '02 / KI-Interpretation', detail: 'Azure OpenAI unterstützt bei der Interpretation komplexer Dokumentinhalte.' },
          { label: '03 / Richtlinienprüfung', detail: 'Deterministische Geschäftsregeln prüfen Beträge und Vorgaben unabhängig vom Sprachmodell.' },
          { label: '04 / Freigabe-Workflow', detail: 'Mitarbeitende prüfen, genehmigen oder fordern Korrekturen an; vorbereitet für Azure Container Apps.' },
        ],
        contract: 'Upload -> Azure DI + OpenAI -> Geschäftsregeln -> Menschliche Freigabe',
      },
    },
    {
      id: 'resuscan',
      index: '05',
      year: '10/2025',
      category: 'LLM-Dokumentenverarbeitung',
      title: 'ResuScan',
      subtitle: 'Strukturierte JSON-Extraktion aus unstrukturierten Dokumenten',
      summary:
        'LLM-gestützte Pipeline zur Dokumentenverarbeitung, die strukturierte Informationen zuverlässig aus unstrukturierten Dokumenten extrahiert.',
      contribution:
        'Asynchrone Backend-Prozesse, strukturierte JSON-Extraktion mit Prompt Engineering und Backend-Validierung sowie modulare Komponenten und Funktionstests.',
      stack: ['React.js', 'Node.js', 'TypeScript', 'OpenAI API'],
      link: { label: 'Live-App', url: 'https://resuscan-nine.vercel.app/' },
      preview: {
        src: '/images/resuscan-preview.jpg',
        alt: 'Vorschau von ResuScan mit Dokumentenansicht und extrahiertem JSON',
        width: 1280,
        height: 800,
        domain: 'resuscan-nine.vercel.app',
      },
      blueprint: {
        heading: 'Asynchrone Extraktion & Validierung',
        nodes: [
          { label: '01 / Asynchrone API', detail: 'Node.js verarbeitet hochgeladene Dokumente asynchron im Hintergrund.' },
          { label: '02 / JSON-Extraktion', detail: 'Prompt Engineering erzeugt konsistente, strukturierte JSON-Ausgaben.' },
          { label: '03 / Schema-Prüfung', detail: 'Backend-Validierungen sichern Datentypen und Pflichtfelder vor der Auslieferung.' },
          { label: '04 / Testbarkeit', detail: 'Wiederverwendbare TypeScript-Module für Funktionstests und Fehleranalyse.' },
        ],
        contract: 'Dokument -> Asynchrone OpenAI-Pipeline -> JSON-Validierung -> UI',
      },
    },
    {
      id: 'virtuconnect',
      index: '06',
      year: '05/2025',
      category: 'Echtzeitkommunikation',
      title: 'VirtuConnect',
      subtitle: 'Sichere Peer-to-Peer-Echtzeit-Kommunikationsplattform',
      summary:
        'Echtzeit-Kommunikationsplattform für Peer-to-Peer-Zusammenarbeit mit verschlüsselten Medienkanälen und zuverlässiger Synchronisierung.',
      contribution:
        'Umsetzung von WebRTC und Socket.io-Signaling, Analyse des Systemverhaltens bei Paketverlusten und instabilen Netzen sowie Dokumentation der Testverfahren.',
      stack: ['Next.js', 'TypeScript', 'WebRTC', 'Socket.io', 'Node.js'],
      link: { label: 'Live-App', url: 'https://virtu-connect-ivory.vercel.app/' },
      preview: {
        src: '/images/virtuconnect-preview.jpg',
        alt: 'Vorschau der Echtzeit-Videoplattform VirtuConnect',
        width: 1280,
        height: 800,
        domain: 'virtu-connect-ivory.vercel.app',
      },
      blueprint: {
        heading: 'Signaling & Netzwerkstabilität',
        nodes: [
          { label: '01 / Signaling', detail: 'Node.js und Socket.io koordinieren Räume und Peer-Verbindungsaufbau.' },
          { label: '02 / Verschlüsseltes P2P', detail: 'WebRTC überträgt Audio, Video und Daten direkt und verschlüsselt.' },
          { label: '03 / Synchronisierung', detail: 'Zuverlässige Zustandsabgleiche für reibungslose Echtzeit-Interaktion.' },
          { label: '04 / Netzwerkanalyse', detail: 'Systemverhalten bei Paketverlusten und instabilen Verbindungen getestet.' },
        ],
        contract: 'Next.js Client <-> Socket.io Signaling <-> Verschlüsseltes WebRTC',
      },
    },
    {
      id: 'estatehub',
      index: '07',
      year: '07/2024 – 09/2024',
      category: 'Sichere Full-Stack-Webapp',
      title: 'Estate Hub',
      subtitle: 'Immobilienplattform mit HTTP-only-JWT-Authentifizierung',
      summary:
        'Full-Stack-Plattform zur Immobilienverwaltung mit RESTful-APIs, rollenbasierter Autorisierung und optimierten Datenbankabfragen.',
      contribution:
        'Modulare Express.js-Backend-Dienste, JWT-Authentifizierung mit HTTP-only-Cookies und Eingabevalidierung, Optimierung von MongoDB-Zugriffen sowie Funktionstests und Debugging.',
      stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'HTTP-only Cookies'],
      link: { label: 'Live-App', url: 'https://real-estate-omega-five-23.vercel.app/' },
      preview: {
        src: '/images/estatehub-preview.jpg',
        alt: 'Vorschau der Immobilienplattform Estate Hub',
        width: 1280,
        height: 800,
        domain: 'real-estate-omega-five-23.vercel.app',
      },
      blueprint: {
        heading: 'Authentifizierte API & Query-Schicht',
        nodes: [
          { label: '01 / Cookie-Auth', detail: 'JWTs in HTTP-only-Cookies schützen Sitzungen gegen clientseitigen XSS-Zugriff.' },
          { label: '02 / RBAC & Validierung', detail: 'Rollenbasierte Autorisierung und strikte Eingabeprüfung im Backend.' },
          { label: '03 / MongoDB-Tuning', detail: 'Optimierte Abfragen und Zugriffsstrukturen verbessern die Antwortzeiten.' },
          { label: '04 / Modularität', detail: 'Saubere Express-Dienste mit Funktionstests und Fehlerbehandlung.' },
        ],
        contract: 'React -> HTTP-only Cookie JWT -> Express RBAC -> Optimiertes MongoDB',
      },
    },
  ],
};

export const EXPERIENCE_DATA = {
  en: [
    {
      period: '01/2025 – 06/2025',
      title: 'Web Developer Intern',
      org: 'Myriad Solutionz · Ahmedabad, India · 20-person Agile Team',
      highlights: [
        'Built and maintained backend features for two production systems in HR management and logistics tracking across two-week agile sprints.',
        'Developed REST APIs and role-based access control (RBAC) for the Stars HRMS payroll platform.',
        'Designed PostgreSQL database schemas for employee and attendance records, reducing manual processing effort by 60%.',
        'Implemented features, fixed defects, and optimized SQL queries for the Track & Trace logistics platform alongside functional tests and code reviews.',
      ],
    },
  ],
  de: [
    {
      period: '01/2025 – 06/2025',
      title: 'Praktikant Webentwicklung',
      org: 'Myriad Solutionz · Ahmedabad, Indien · 20-köpfiges agiles Team',
      highlights: [
        'Entwickelte und pflegte Backend-Funktionen für zwei produktive Systeme in der Personalverwaltung und im Logistik-Tracking in zweiwöchigen agilen Sprints.',
        'Entwickelte und implementierte REST-APIs sowie rollenbasierte Zugriffskontrollen (RBAC) für die Gehaltsabrechnungsplattform Stars HRMS.',
        'Entwarf PostgreSQL-Datenbankschemas für Personal- und Anwesenheitsdaten und reduzierte den manuellen Bearbeitungsaufwand um 60%.',
        'Implementierte neue Funktionen, behob Softwarefehler und optimierte SQL-Abfragen für Track & Trace inkl. Funktionstests und Code-Reviews.',
      ],
    },
  ],
};

export const EDUCATION_DATA = {
  en: [
    {
      period: '04/2026 – Present',
      title: 'Master of Science in Computer Science',
      org: 'Paderborn University, Germany',
      detail: 'Focus: Web Security, Software Engineering, Artificial Intelligence & Machine Learning.',
    },
    {
      period: '2021 – 2025',
      title: 'Bachelor of Technology in Computer Engineering',
      org: 'Ganpat University, India · Grade: 1.4 (German eq.)',
      detail: 'Thesis: Performance Tuning of Data-Intensive Web Application Tiers.',
    },
  ],
  de: [
    {
      period: '04/2026 – Heute',
      title: 'Master of Science Informatik',
      org: 'Universität Paderborn, Deutschland',
      detail: 'Schwerpunkte: Websicherheit, Software Engineering, Künstliche Intelligenz & Maschinelles Lernen.',
    },
    {
      period: '2021 – 2025',
      title: 'Bachelorabschluss in Computer Engineering',
      org: 'Ganpat University, Indien · Note: 1.4',
      detail: 'Abschlussarbeit: Performance Tuning of Data-Intensive Web Application Tiers.',
    },
  ],
};

export const CAPABILITIES_DATA = {
  en: [
    {
      index: '01',
      title: 'Programming & Backend',
      detail:
        'Designing REST APIs, authentication flows, RBAC, and JWT sessions with modular architecture and testability.',
      tags: ['TypeScript', 'JavaScript', 'Python', 'Java', 'C', 'C++', 'SQL', 'Node.js', 'Express.js', 'FastAPI'],
    },
    {
      index: '02',
      title: 'Frontend & Real-Time',
      detail:
        'Responsive interfaces and encrypted peer-to-peer synchronization engineered for predictable behavior.',
      tags: ['React.js', 'Next.js', 'HTML5', 'CSS3', 'WebRTC', 'Socket.io', 'HTTP'],
    },
    {
      index: '03',
      title: 'Databases & Security',
      detail:
        'Relational and document data modeling, SQL query optimization, TLS, HTTP-only cookies, XSS/CSRF mitigation, and input validation.',
      tags: ['PostgreSQL', 'MongoDB', 'MySQL', 'SQL Query Optimization', 'HTTPS/TLS', 'HTTP-only Cookies', 'XSS/CSRF', 'Burp Suite'],
    },
    {
      index: '04',
      title: 'AI / ML & Engineering',
      detail:
        'LLM applications, prompt engineering, structured document extraction, and agile SDLC practices from design through code review.',
      tags: ['OpenAI API', 'Azure OpenAI', 'Azure Document Intelligence', 'Structured Extraction', 'Git', 'Docker', 'Linux', 'Bash', 'Agile/Scrum'],
    },
  ],
  de: [
    {
      index: '01',
      title: 'Programmierung & Backend',
      detail:
        'Entwicklung modularer REST-APIs, Authentifizierung, RBAC und JWT-Sitzungen mit sauberer Fehlerbehandlung.',
      tags: ['TypeScript', 'JavaScript', 'Python', 'Java', 'C', 'C++', 'SQL', 'Node.js', 'Express.js', 'FastAPI'],
    },
    {
      index: '02',
      title: 'Frontend & Echtzeit',
      detail:
        'Responsive Weboberflächen und verschlüsselte Peer-to-Peer-Kommunikation mit stabiler Synchronisierung.',
      tags: ['React.js', 'Next.js', 'HTML5', 'CSS3', 'WebRTC', 'Socket.io', 'HTTP'],
    },
    {
      index: '03',
      title: 'Datenbanken & IT-Sicherheit',
      detail:
        'Datenmodellierung, SQL-Optimierung, HTTPS/TLS, HTTP-only-Cookies, XSS-/CSRF-Schutz und Eingabevalidierung.',
      tags: ['PostgreSQL', 'MongoDB', 'MySQL', 'SQL-Optimierung', 'HTTPS/TLS', 'HTTP-only Cookies', 'XSS/CSRF', 'Burp Suite'],
    },
    {
      index: '04',
      title: 'KI / ML & Engineering',
      detail:
        'LLM-Anwendungen, Prompt Engineering, strukturierte Dokumentenextraktion sowie agile Softwareentwicklung und Code-Reviews.',
      tags: ['OpenAI API', 'Azure OpenAI', 'Azure Document Intelligence', 'Datenextraktion', 'Git', 'Docker', 'Linux', 'Bash', 'Agile/Scrum'],
    },
  ],
};
