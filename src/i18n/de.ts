import type { Dict } from './types';
import { CV, REPOS } from './shared';

export const de: Dict = {
  meta: {
    title: 'Alain Tolentino – Software & Web Engineering · Pflichtpraktikum ab März 2027',
    description:
      'Portfolio von Alain Josué Tolentino Ibarra: DAAD-KOSPIE-Stipendiat an der TU Dresden, B.Sc. Software Technology Engineering (Note 1,3). Verfügbar für ein 5–6-monatiges Pflichtpraktikum ab Ende März 2027.',
    ogLocale: 'de_DE',
    ogAlt: 'Alain Josué Tolentino Ibarra – DAAD-KOSPIE Scholar @ TU Dresden | Web & Software Engineering',
  },
  sections: { projects: 'projekte', about: 'ueber-mich', journey: 'werdegang', stack: 'stack', contact: 'kontakt' },
  nav: {
    skip: 'Zum Inhalt springen',
    labels: { projects: 'Projekte', about: 'Werkbank', journey: 'Werdegang', stack: 'Stack', contact: 'Kontakt' },
    brandSub: 'TU Dresden · DAAD-KOSPIE',
    openMenu: 'Menü öffnen',
    closeMenu: 'Menü schließen',
    lang: 'Sprache wählen',
    themeToLight: 'Zum hellen Design wechseln',
    themeToDark: 'Zum dunklen Design wechseln',
    home: 'Startseite',
    primary: 'Hauptnavigation',
    primaryMobile: 'Hauptnavigation (mobiles Menü)',
  },
  hero: {
    eyebrow: 'Dresden, Deutschland · Informatik (TU Dresden) & Software Technology Engineering (B.Sc.)',
    name: 'Alain Josué Tolentino Ibarra',
    lead:
      'Student der Software Technology Engineering an der UANL (Notendurchschnitt 94,9 / 100 – deutsche Note 1,3) und DAAD-KOSPIE-Stipendiat an der Fakultät Informatik der TU Dresden. Ich entwickle moderne Webanwendungen und übersetze fachliche Anforderungen in klare, responsive Oberflächen (React, Astro, JavaScript ES6+, Tailwind CSS, HTML5/CSS3, SVG), angebunden an strukturierte Backend-Dienste (Node.js, Express.js, REST-APIs, MySQL, Firebase).',
    ctaProjects: 'Ausgewählte Projekte ansehen',
    cvDe: 'Lebenslauf (DE · PDF)',
    cvEn: 'CV / Resume (EN · PDF)',
    photoAlt: 'Porträtfoto von Alain Josué Tolentino Ibarra',
    photoCaption: 'Abb. 00 — Porträt',
    telemetryTitle: 'Kennzahlen',
    metrics: [
      { value: '1,3', label: 'Deutscher Notenschnitt', sub: '94,9 / 100 Punkte an der UANL · 9. Fachsemester' },
      { value: 'DE B2 · EN C1 · ES', label: 'Sprachkompetenz', sub: 'Deutsch B2 (interDaF Leipzig, zertifiziert) · Englisch C1 · Spanisch Muttersprache' },
      { value: '+15 %', label: 'Produktiv-Impact', sub: 'Geschätzter Zuwachs an digitalen Kursanfragen und Einschreibungen durch das Webportal für The AJ School' },
    ],
  },
  copyEmail: { copy: 'E-Mail kopieren', copied: 'Kopiert!', srCopied: 'E-Mail-Adresse kopiert!' },
  projects: {
    eyebrow: '01 // Ausgewählte Projekte',
    title: 'Fünf Fallstudien, drei Live-Demos.',
    intro:
      'Nach Relevanz sortiert – von Full-Stack-Entwicklung über Qualitätssicherung bis Cybersicherheit. Jede Fallstudie trennt Kontext, Architektur und Ergebnis; die Diagramme sind vereinfachte Architekturschemata des tatsächlichen Codes.',
    tier1: 'Ebene 1 · Fallstudien',
    tier2: 'Ebene 2 · Live-Demos & Engineering-Archiv',
    labels: {
      role: 'Kontext & Rolle',
      architecture: 'Architektur & technische Entscheidungen',
      outcome: 'Herausforderung & Ergebnis',
      stack: 'Technologien',
      artifact: 'Artefakt · Architekturschema',
    },
    cases: [
      {
        id: 'shop',
        index: 'Case 01',
        title: 'Full-Stack E-Commerce-Webanwendung & Admin-CRUD-Dashboard',
        period: '11/2024 – 08/2025',
        place: 'UANL, Mexiko',
        badge: 'Studienprojekt',
        badgeTone: 'study',
        role: 'Konzeption und Umsetzung einer mehrschichtigen Webanwendung für einen Online-Videospielshop, die das öffentliche Storefront klar von einem geschützten Admin-CRUD-Dashboard trennt.',
        architecture:
          'React-18-Frontend mit 13 unabhängigen State-Providern (Context API, u. a. für Authentifizierung, Warenkorb, Wishlist und Katalog), kombinierter Mehrfachfilterung (Preis min./max., Plattform, Genre, Suche) sowie Admin-Tabellen mit @tanstack/react-table v8 (Spaltensortierung, globaler Filter, Paginierung) und react-hook-form. RESTful Backend in Node.js/Express.js über einen Connection-Pool an MySQL, JWT-Authentifizierung in HTTP-Cookies, Passwort-Hashing mit bcryptjs, serverseitige Schemavalidierung mit Zod und Bildspeicherung in Cloudinary.',
        outcome:
          'Datenintegrität vor der Persistenz in 15 relationalen MySQL-Tabellen: Zod-Validierung in der API-Schicht kombiniert mit 18 SQL-Triggern (BEFORE INSERT), die Eingaben automatisch per TRIM bereinigen. Warenkorb und Wishlist werden pro Nutzer in der Datenbank gespeichert.',
        stack: ['React 18', 'Vite', 'Tailwind CSS', 'TanStack Table v8', 'React Hook Form', 'Node.js', 'Express.js', 'MySQL', 'REST API', 'JWT', 'bcryptjs', 'Zod', 'Cloudinary'],
        links: [{ kind: 'repo', label: 'Repository auf GitHub', href: REPOS.shop }],
        specsTitle: 'Technische Details aus dem Code',
        specs: [
          'client/src/context/: 13 Provider (AuthContext, CarritoContext, WishlistContext, ProductosContext …)',
          'Tablas.jsx: getSortedRowModel · getFilteredRowModel · getPaginationRowModel · globalFilter',
          'server/middlewares/validateToken.js: authRequired schützt private Routen; Rolle (id_rol) im JWT-Payload',
          'server/sql/BDD.sql: 15 Tabellen, 18 Trigger „BEFORE INSERT … TRIM()“',
          'Secrets über Umgebungsvariablen (.env.example), nicht im Repository',
        ],
        diagram: 'shop',
        diagramTitle: 'Architektur: React-Client, Express-REST-API, MySQL und Cloudinary',
        diagramDesc:
          'Drei Schichten: React-18-Client mit Storefront, Mehrfachfilter und Admin-CRUD (TanStack Table, 13 Contexts); Express-REST-API mit JWT-Cookie-Auth, Zod-Validierung und bcryptjs; Persistenz in MySQL (15 Tabellen, 18 Trigger) und Medien in Cloudinary.',
      },
      {
        id: 'ajschool',
        index: 'Case 02',
        title: 'The AJ School — Kommerzielles Schul-Webportal in Produktion',
        period: '04/2021 – 06/2026 · Web-Release 2026',
        place: 'Reynosa, Mexiko',
        badge: 'Kundenprojekt · produktiv',
        badgeTone: 'client',
        role: 'Eigenständige Gesamtentwicklung (Sole Developer): Konzeption, UI/UX-Design, Entwicklung und Produktivbetrieb des kommerziellen Webportals des Sprachinstituts – parallel zu meiner Tätigkeit als Englischdozent (B2/C1).',
        architecture:
          'Weiterentwicklung von einer früheren WordPress-Version zu einer statisch generierten, sofort ladenden Astro-Architektur mit Tailwind CSS; mobile-first optimierte Informationshierarchie für Kurse und Niveaustufen, Persistenz über Firebase (NoSQL) und Formularerfassung über Formspree.',
        outcome:
          'Weniger Reibung bei der Abfrage von Kurszeiten und Niveaustufen am Smartphone: Steigerung der digitalen Kursanfragen und prognostizierten Einschreibungen um geschätzt 15 %.',
        metric: { value: '+15 %', label: 'Kursanfragen & prognostizierte Einschreibungen (Schätzung)' },
        stack: ['Astro', 'Tailwind CSS', 'HTML5', 'CSS3', 'JavaScript', 'Firebase (NoSQL)', 'Formspree', 'Mobile-First UI/UX'],
        links: [{ kind: 'site', label: 'Live-Website', href: REPOS.ajschool }],
        note: 'Repository privat – produktives Portal eines realen Instituts',
        specsTitle: 'Technische Details (öffentlich sichtbar)',
        specs: [
          'Seitenstruktur: Start · Über uns · Kurse · Kontakt · Datenschutz',
          'Astro mit View Transitions (ClientRouter) und gebündelten /_astro-Assets',
          'Slider-, Galerie- und Eventbilder aus Firebase Storage',
          'Anfrageformulare über Formspree – kein eigener Server nötig',
        ],
        diagram: 'ajschool',
        diagramTitle: 'Architektur und Conversion-Fluss des Webportals The AJ School',
        diagramDesc:
          'Astro Static Generation mit Tailwind CSS (mobile-first) führt zu Kursniveau-Routing und Lead-Erfassung, angebunden an Formspree und Firebase (NoSQL); Ergebnis: geschätzt plus 15 Prozent digitale Kursanfragen und prognostizierte Einschreibungen.',
      },
      {
        id: 'tud',
        index: 'Case 03',
        title: 'Interaktive Web-Datenvisualisierung & Systemmodellierung',
        period: 'seit 10/2026',
        place: 'Technische Universität Dresden',
        badge: 'Studienprojekt · laufend',
        badgeTone: 'ongoing',
        role: 'Praktische Ingenieursarbeit in meinen drei Fachmodulen des Wintersemesters 2026/2027 als DAAD-KOSPIE-Stipendiat an der Fakultät Informatik der TU Dresden.',
        architecture:
          '(1) UI/UX-Entwurf und Frontend-Implementierung einer interaktiven, datengestützten Web-Infografik im 60-Stunden-Praxisportfolio von Web- und Multimedia-Engineering (INF-25-Ba-PMI-WME); (2) formale Modellierung und Analyse von Verhaltenseigenschaften nebenläufiger Warteschlangensysteme mit gefärbten Petri-Netzen (CPN IDE) in Softwaretechnologie II; (3) praktische Übungen zur lexikalischen und syntaktischen Analyse (NFA/DFA, LL-/LR-Parser, AST) im Compilerbau.',
        outcome:
          'Strukturierte Datensätze (XML/JSON) und formale Nebenläufigkeitsmodelle in klare, zugängliche und direkt im Browser bedienbare Darstellungen übersetzen – mit nativen Webstandards (HTML5, CSS3, SVG, JavaScript).',
        stack: ['HTML5', 'CSS3', 'SVG', 'JavaScript (ES6+)', 'XML', 'Colored Petri Nets (CPN IDE)', 'Compilerbau (AST / Parser)'],
        links: [],
        specsTitle: 'Module im Wintersemester 2026/2027',
        specs: [
          'Web- und Multimedia-Engineering – 60-h-Praxisportfolio: interaktive Web-Infografik',
          'Softwaretechnologie II – Colored Petri Nets: Stellen, Transitionen, Marken, Verhaltensanalyse',
          'Compilerbau – Scanner/Parser: NFA → DFA, LL/LR, abstrakte Syntaxbäume',
        ],
        diagram: 'tud',
        diagramTitle: 'Doppelpanel: interaktive SVG-Datenvisualisierung und gefärbtes Petri-Netz',
        diagramDesc:
          'Links ein interaktives SVG-Balkendiagramm aus XML-Daten (WME, 60 Stunden); rechts ein gefärbtes Petri-Netz mit den Stellen P1 und P2, den Transitionen T1 und T2, gerichteten Kanten und Marken (Softwaretechnologie II).',
      },
      {
        id: 'soc',
        index: 'Case 04',
        title: 'Automatisiertes Security Operations Center (SOC) für eine Medizin-SaaS',
        period: '08/2025 – 11/2025',
        place: 'UANL, Mexiko · Teamprojekt',
        badge: 'Studienprojekt',
        badgeTone: 'study',
        role: 'Entwurf einer durchgängigen Netzwerksicherheitsarchitektur für MedCare, ein fiktives Unternehmen für medizinische SaaS-Lösungen, kurz vor dem öffentlichen Start seiner Webanwendung für Ferndiagnose und Rezeptausstellung. Schutzziel: Vertraulichkeit, Integrität und Verfügbarkeit klinischer und administrativer Daten.',
        architecture:
          'Detektions- und Reaktionskette aus fünf Komponenten: Sysmon als Endpoint-Sensorik, Wazuh als SIEM mit Agenten und eigenen Erkennungsregeln, Shuffle als SOAR-Schicht für automatisierte Workflows, TheHive für strukturiertes Case Management und VirusTotal zur Anreicherung von Indicators of Compromise. Ergänzt um netzbasierte Intrusion Detection mit Snort und Suricata.',
        outcome:
          'Von der Alarmierung bis zur dokumentierten Fallakte ohne manuelle Zwischenschritte: Eine Wazuh-Regel (Beispiel: Ausführung von mimikatz.exe) löst einen Shuffle-Workflow aus, der den Indikator bei VirusTotal prüft und automatisch einen angereicherten Fall in TheHive anlegt. Erkennungslogik und Gegenmaßnahmen sind an MITRE ATT&CK und NIST ausgerichtet.',
        stack: ['Wazuh (SIEM)', 'Shuffle (SOAR)', 'TheHive', 'VirusTotal', 'Sysmon', 'Snort', 'Suricata', 'MITRE ATT&CK', 'NIST', 'SQL Server'],
        links: [],
        specsTitle: 'Bestandteile der Dokumentation',
        specs: [
          'Technische SOC-Dokumentation: Rolle, Funktionsweise und Zusammenspiel aller Komponenten',
          'Implementierungsplan für die Unternehmensumgebung inklusive Schutzzielen',
          'Erkennungsregeln und automatisierte Reaktions-Workflows',
        ],
        note: 'Akademisches Projekt mit fiktivem Unternehmen; der Projektbericht enthält Daten Dritter und wird daher nicht veröffentlicht.',
        diagram: 'soc',
        diagramLabels: {
          chain: 'DETEKTIONS- & REAKTIONSKETTE',
          sysmon: 'Endpoint-Sensoren',
          wazuh: 'SIEM · Regeln',
          shuffle: 'SOAR · Workflow',
          thehive: 'Case Management',
          ioc: 'IoC-Anreicherung',
          rule: 'BEISPIELREGEL',
          frameworks: 'RAHMENWERKE',
        },
        diagramTitle: 'Detektions- und Reaktionskette des SOC',
        diagramDesc:
          'Ablaufdiagramm von Sysmon über Wazuh und Shuffle zu TheHive, mit VirusTotal als seitlichem Anreicherungsschritt, einer Beispielregel für mimikatz.exe sowie den Rahmenwerken MITRE ATT&CK, NIST und IDS/IPS.',
      },
      {
        id: 'qa',
        index: 'Case 05',
        title: 'Qualitätssicherung: Unit-Tests, Coverage, statische Analyse & API-Verifikation',
        period: '2025 – 2026',
        place: 'TU Dresden & UANL',
        badge: 'Studienprojekt',
        badgeTone: 'study',
        role: 'Zwei aufeinander aufbauende Arbeiten zur Softwarequalität: eine testgetriebene Datenstruktur-Implementierung an der TU Dresden und die systematische Verifikation einer mobilen Anwendung samt eigener REST-API an der UANL.',
        architecture:
          'An der TU Dresden (Softwaretechnologie II) eine verkettete Liste in Java mit Maven-Build und vierstufiger Qualitätskette: JUnit Jupiter für Unit-Tests, AssertJ für lesbare Assertions, JaCoCo für Code-Coverage und SpotBugs für statische Fehleranalyse. An der UANL (Verifikation und Validierung von Software) Testentwurf und -durchführung für eine Android-Anwendung mit eigener REST-API, verifiziert mit Postman.',
        outcome:
          'Mehr Testcode als Implementierung: 107 Zeilen Tests auf 81 Zeilen Produktivcode, also ein Verhältnis von rund 1,3 zu 1. Statische Analyse und Coverage laufen als fester Bestandteil des Builds mit, nicht als nachgelagerter Schritt. Für die mobile Anwendung entstanden neben den Testfällen ein Technisches Handbuch und ein Benutzerhandbuch.',
        stack: ['Java', 'Maven', 'JUnit Jupiter', 'AssertJ', 'JaCoCo', 'SpotBugs', 'Playwright', 'Postman', 'REST-API', 'Android'],
        links: [
          { kind: 'repo', label: 'Testsuite dieser Website', href: REPOS.portfolioTests },
          { kind: 'demo', label: 'Engineering-Notiz: CLS 0,502 → 0', href: '/notizen/layout-shift/' },
        ],
        specsTitle: 'Eingesetzte Prüfverfahren',
        specs: [
          'Unit-Tests mit Grenzfall- und Fehlerpfadabdeckung (JUnit Jupiter, AssertJ)',
          'Coverage-Messung im Maven-Build (JaCoCo) und statische Analyse (SpotBugs)',
          'Funktions-, Last- und Kompatibilitätstests sowie API-Verifikation mit Postman',
          'Diese Website: 24 End-to-End-Tests (Playwright) für Sprachparität, Tastaturbedienung, Theme, SEO, Datenschutz und Betrieb ohne JavaScript – in der CI bei jedem Push ausgeführt',
        ],
        note: 'Der UANL-Projektbericht enthält personenbezogene Daten von Teammitgliedern und wird daher nicht veröffentlicht.',
        diagram: 'qa',
        diagramLabels: {
          pipeline: 'A · MAVEN-PIPELINE',
          volume: 'B · TESTUMFANG',
          unit: 'Unit-Tests',
          assert: 'Fluent Assertions',
          coverage: 'Code-Coverage',
          static: 'Statische Analyse',
          tests: 'Tests',
          impl: 'Implementierung',
          ratioNote: 'Zeilen Testcode je Zeile Implementierung: 1,3',
          api: 'API-VERIFIKATION',
          testTypes: 'Funktions-, Last- und Kompatibilitätstests',
        },
        diagramTitle: 'Qualitätskette im Maven-Build und Testumfang',
        diagramDesc:
          'Links die vierstufige Maven-Pipeline von JUnit Jupiter über AssertJ und JaCoCo zu SpotBugs; rechts das Verhältnis von 107 Zeilen Testcode zu 81 Zeilen Implementierung sowie die API-Verifikation mit Postman gegen die REST-API.',
      },
    ],
    privacyNote:
      'Sicherheits- & Datenschutzhinweis (DSGVO): Die öffentlichen Demos und Repositories wurden im November 2026 geprüft – Zugangsdaten in Umgebungsvariablen ausgelagert, personenbezogene Daten Dritter entfernt und eine anonymisierte Showcase-Demo veröffentlicht.',
    archive: [
      {
        id: 'boardgame',
        index: 'A-01',
        title: 'Agile Lern-Brettspiel-Webanwendung & Software-Qualitätssicherung',
        period: '10/2024 – 08/2025',
        place: 'UANL, Mexiko · Scrum-Team',
        summary:
          'Frontend-Architektur und responsives UI/UX-Design einer interaktiven Lern-Brettspiel-Webanwendung in agilen Sprints (Scrum). Im Teamprojekt eines virtuellen 3D-Fakultätsrundgangs war meine Rolle Software-QA: Funktions-, Performance- und Hardware-Kompatibilitätstests inklusive Fehlerdokumentation.',
        facts: ['Würfel, Spielfiguren und Quizfragen', 'Spielbrett per Canvas 2D', 'Soundeffekte über die Web Audio API', 'Spielstand in localStorage'],
        stack: ['JavaScript (ES6+)', 'HTML5', 'CSS3', 'Responsive UI/UX', 'Scrum', 'Software-Testing (QA)'],
        links: [
          { kind: 'demo', label: 'Live-Demo', href: REPOS.boardGameDemo },
          { kind: 'repo', label: 'GitHub', href: REPOS.boardGame },
        ],
        shot: 'boardgame',
        shotAlt: 'Screenshot des Lern-Brettspiels Pensamiento Fimeño',
      },
      {
        id: 'sisdon',
        index: 'A-02',
        title: 'SISDON — Datenbankgestütztes Verkaufs-, Bestands- und POS-System',
        period: '02/2024 – 08/2024',
        place: 'UANL, Mexiko',
        summary:
          'Desktop-System für die digitale Verwaltung von Bestand, Kunden, Mitarbeitenden und Kasse (POS) eines lokalen Betriebs. Ausgewählt zur Präsentation beim 25. Institutionellen Projektkolloquium der Fakultät FIME.',
        facts: [
          'CRUD über OleDb auf MS Access',
          'Echtzeit-Eingabevalidierung mit Lambda-Delegaten und regulären Ausdrücken (Regex)',
          'POS-Modul mit stufenweiser Zustandssteuerung der Formularbereiche',
          'Automatische Bestandsabbuchung und Druck von Rechnungen/Bons (PrintDocument)',
        ],
        stack: ['C# (.NET Framework 4.7.2)', 'Windows Forms', 'ADO.NET (OleDb)', 'SQL / MS Access', 'PrintDocument'],
        links: [{ kind: 'repo', label: 'GitHub', href: REPOS.sisdon }],
        terminal: ['SISDON.exe — WinForms · OleDb · MS Access', 'POS · Inventario · Clientes · Usuarios'],
      },
      {
        id: 'sustainability',
        index: 'A-03',
        title: 'Modulare Nachhaltigkeits-Webplattform & 1. Platz Hackathon „TigreHacks 2023“',
        period: '10/2023 · 03/2024',
        place: 'Monterrey, Mexiko',
        summary:
          'Mehrseitige Lernplattform zu nachhaltiger Entwicklung mit 8 Kapiteln, dynamischen Dropdown-Menüs und durchgängiger Navigation. Dazu der 1. Platz beim Hackathon TigreHacks 2023: ein lauffähiger Prototyp zur dynamischen Ampelphasen-Optimierung mit kamerabasierter Objekterkennung in Python und OpenCV (Haar-Kaskaden) samt Weboberfläche – mein Beitrag lag in Systemkonzept, Steuerungslogik und Abschlusspräsentation.',
        facts: ['10/2023: TigreHacks 2023 – 1. Platz (Teamprojekt)', '03/2024: Plattform mit 8 Kapiteln in 2 Einheiten'],
        stack: ['HTML5', 'Tailwind CSS', 'JavaScript (DOM)', 'Systemkonzeption & Prototyping'],
        links: [
          { kind: 'demo', label: 'Live-Demo', href: REPOS.sustainabilityDemo },
          { kind: 'repo', label: 'GitHub', href: REPOS.sustainability },
        ],
        shot: 'sustainability',
        shotAlt: 'Screenshot der Lernplattform Ambiente y Sustentabilidad',
      },
      {
        id: 'lstm',
        index: 'A-04',
        title: 'Spam-Erkennung mit einem LSTM-Netz',
        period: '2025',
        place: 'UANL, Mexiko · Künstliche Neuronale Netze',
        summary:
          'Rekurrentes neuronales Netz (LSTM) zur Klassifikation von Spam-Nachrichten, umgesetzt in einem dokumentierten Jupyter-Notebook: Tokenisierung und Padding der Texte, Embedding-Schicht, Training mit dem Adam-Optimierer sowie Auswertung über einen Classification Report und Trainingskurven. Modell und Tokenizer werden persistiert und für die Inferenz wieder geladen.',
        facts: ['Sequenzielles Keras-Modell mit Embedding- und LSTM-Schicht', 'Auswertung mit Precision, Recall und F1 (scikit-learn)', 'Persistenz von Modell (.h5) und Tokenizer (.pkl)'],
        stack: ['Python', 'TensorFlow / Keras', 'scikit-learn', 'NumPy', 'Matplotlib', 'Jupyter'],
        links: [],
        terminal: ['LSTM — Tokenizer · Embedding · Keras', 'Precision · Recall · F1'],
      },
      {
        id: 'wme',
        index: 'A-05',
        title: 'Interaktive Web-Infografik „Verborgene Naturwunder Europas“',
        period: '10/2026 – 12/2026',
        place: 'TU Dresden · Web- und Multimedia-Engineering',
        summary:
          'Laufendes 60-Stunden-Praxisportfolio an der Fakultät Informatik: von der Anforderungsanalyse über den Layout-Entwurf bis zur handgeschriebenen Umsetzung einer datengestützten Infografik mit nativen Webstandards – ohne Framework. Dazu Übungen zu SVG-Layouts, DOM-Skripting und der Transformation von XML-Nutzerdaten in HTML-Ausgaben.',
        facts: ['Anforderungsspezifikation und Entwurf auf Deutsch verfasst', 'Kategorienbasierte Inhaltsnavigation mit Medienintegration', 'XML-Verarbeitung zu strukturierter HTML-Ausgabe'],
        stack: ['HTML5', 'CSS3', 'SVG', 'JavaScript (ES6+)', 'XML'],
        links: [],
        shot: 'wme',
        shotAlt:
          'Screenshot der Infografik „Verborgene Naturwunder Europas“: Tourismus-Dichte-Index als Balkendiagramm und geografische Übersichtskarte mit sieben Standorten.',
      },
    ],
  },
  about: {
    eyebrow: '02 // Über mich & Digitale Werkbank',
    title: 'Vom leeren Editor zum letzten Pixel.',
    story: {
      label: 'Warum ich programmiere',
      paragraphs: [
        'Mich reizt der Moment, in dem eine leere Datei zu etwas wird, das ein echtes Problem löst. Ich zerlege Anforderungen gern in kleine, überprüfbare Schritte und achte dabei auf beides: eine saubere Datenstruktur und eine Oberfläche, die bis zum letzten Pixel stimmt.',
        'Die Grundlagen dafür habe ich in Mexiko gelegt – als zweisprachiger Programmiertechniker am IIES und heute im 9. Fachsemester Software Technology Engineering an der UANL (94,9 / 100, entspricht 1,3). Seit 2026 setze ich das als DAAD-KOSPIE-Stipendiat an der TU Dresden fort.',
      ],
    },
    bench: {
      label: 'Aktuell auf der Werkbank',
      term: 'TU Dresden · WS 26/27',
      modules: [
        { code: 'WME', name: 'Web- und Multimedia-Engineering', focus: 'Interaktive Web-Infografik · 60-h-Praxisportfolio' },
        { code: 'SWT II', name: 'Softwaretechnologie II', focus: 'Gefärbte Petri-Netze (CPN IDE) · nebenläufige Systeme' },
        { code: 'CB', name: 'Compilerbau', focus: 'Lexikalische & syntaktische Analyse · Parser · AST' },
      ],
    },
    comms: {
      label: 'Engineering + klare Kommunikation',
      paragraphs: [
        'Als Englischdozent auf B2/C1-Niveau (Cambridge TKT Module 2, Band 3) habe ich gelernt, Inhalte strukturiert zu planen und verständlich zu erklären. Der Intensivkurs Deutsch B2 bei interDaF (Universität Leipzig) ergänzt das.',
        'Das hilft mir beim Dokumentieren von Code, in Scrum-Sprints und in internationalen Teams – auf Englisch und Deutsch.',
      ],
      interestsLabel: 'Jenseits des Terminals',
      interests: ['Web-Design & moderne Frontend-Technologien', 'Sprachenlernen & Kulturaustausch', 'Analytische Strategiespiele'],
    },
  },
  journey: {
    eyebrow: '03 // Akademischer & beruflicher Werdegang',
    title: 'Werdegang in der Reihenfolge des Lebenslaufs.',
    intro: 'Vier akademische Stationen und vier praktische Erfahrungen – Zeile für Zeile wie im Lebenslauf.',
    eduTitle: 'Akademischer Werdegang & Stipendien',
    workTitle: 'Berufspraktische Erfahrungen',
    education: [
      {
        period: '10/2026 – vorauss. 09/2027',
        place: 'Dresden, Deutschland',
        title: 'Austauschstudium im Studiengang Informatik (Computer Science)',
        org: 'Technische Universität Dresden, Fakultät Informatik',
        details: [
          'DAAD-KOSPIE-Vollstipendiat: Kombinierte Studien- und Praxisaufenthalte für Ingenieure aus Entwicklungsländern (einjähriges Leistungsstipendium des DAAD).',
          'Belegte Fachmodule (WS 2026/2027): Web- und Multimedia-Engineering, Softwaretechnologie II, Compilerbau.',
        ],
      },
      {
        period: '08/2022 – vorauss. 12/2027',
        place: 'Monterrey, Mexiko',
        title: 'Bachelor of Science in Software Technology Engineering',
        org: 'Universidad Autónoma de Nuevo León (UANL), FIME',
        details: [
          'Notendurchschnitt: 94,9 / 100 Punkte (deutsche Note 1,3 – „sehr gut“).',
          '9. Fachsemester (Regelstudienzeit: 10 Semester).',
        ],
      },
      {
        period: '07/2026 – 09/2026',
        place: 'Leipzig, Deutschland',
        title: 'Intensivsprachkurs Deutsch (Abschlusszertifikat Niveau B2 GER)',
        org: 'interDaF e. V. am Herder-Institut der Universität Leipzig',
        details: ['Dreimonatiger Vollzeit-Intensivkurs zur Vorbereitung auf das Fachstudium in Deutschland (gefördert durch den DAAD).'],
      },
      {
        period: '08/2019 – 07/2022',
        place: 'Reynosa, Mexiko',
        title: 'Bachillerato Tecnológico & Zweisprachiger Programmiertechniker',
        org: 'Instituto Internacional de Estudios Superiores (IIES)',
        details: ['Certified Bilingual Programming Technician: Softwareentwicklung, OOP, relationale Datenbanken.'],
      },
    ],
    experience: [
      {
        period: '04/2021 – 06/2026',
        place: 'Reynosa, Mexiko',
        title: 'Web-Entwickler & Englischdozent (Niveau B2/C1 GER)',
        org: 'The AJ School (Sprachinstitut)',
        details: [
          'Eigenständige Konzeption, Entwicklung und Bereitstellung des responsiven Schul-Webportals mit Astro, Tailwind CSS, HTML5/CSS3, Firebase (NoSQL) und Formspree; +15 % digitale Kursanfragen und prognostizierte Einschreibungen.',
          'Strukturierte Planung und Durchführung von Englischkursen auf B2- und C1-Niveau.',
        ],
      },
      {
        period: '12/2025 – 05/2026',
        place: 'Monterrey, Mexiko',
        title: 'Studentischer IT- und Systemassistent (Akademischer Sozialdienst)',
        org: 'Coordinación General de Administración y Sistemas – Fakultät FIME, UANL',
        details: ['Systematische Fehlerdiagnosen an Arbeitsplatzsystemen und Netzwerken, Pflege interner Verwaltungsdatenbanken und technischer Dokumentation.'],
      },
      {
        period: '03/2022 – 06/2022',
        place: 'Reynosa, Mexiko',
        title: 'Praktikant in der Projektadministration (Projects Administration Assistant)',
        org: 'Petróleos Mexicanos (PEMEX)',
        details: ['Erfassung, Bereinigung und Auswertung von Verfahrensdaten in einer juristischen Datenbank (MS Excel) sowie standardisierte Fortschrittsberichte.'],
      },
      {
        period: '07/2021 – 08/2021',
        place: 'Reynosa, Mexiko',
        title: 'Studentische Hilfskraft im Projektingenieurwesen (Project Engineering Assistant)',
        org: 'Secretaría de Agricultura y Desarrollo Rural (SAGARPA)',
        details: ['Prüfung technischer Projektunterlagen, Nachverfolgung von Genehmigungen und Aktualisierung von Kostenkalkulationen.'],
      },
    ],
  },
  stack: {
    eyebrow: '04 // Technologie-Stack & Zertifikate',
    title: 'Technologie-Stack mit Kontext.',
    intro: 'Gruppiert nach tatsächlicher Nutzung in Projekten und Studium.',
    blocks: [
      {
        title: 'Schwerpunkt & gute Kenntnisse',
        note: 'Moderne Web-Entwicklung',
        items: ['HTML5', 'CSS3', 'Tailwind CSS', 'JavaScript (ES6+)', 'React', 'Astro', 'Node.js', 'Express.js', 'RESTful APIs', 'SQL (MySQL)', 'NoSQL (Firebase)', 'Responsive UI/UX-Design', 'SVG'],
      },
      {
        title: 'Grundkenntnisse',
        note: 'Studium & akademische Projekte',
        items: ['TypeScript', 'C# (.NET)', 'Java', 'C', 'C++', 'Python (Grundlagen)', 'XML', 'MS Access', 'Petri-Netze (CPN IDE)'],
      },
      {
        title: 'Werkzeuge & Methoden',
        note: 'Arbeitsweise',
        items: ['Git', 'GitHub', 'Visual Studio Code', 'Linux-Grundlagen (WSL2, VirtualBox)', 'OOP', 'Scrum', 'Qualitätssicherung (Software-Testing)'],
      },
    ],
    pillarsTitle: 'Arbeitsweise · belegt',
    pillars: [
      { title: 'Strukturierte Arbeitsweise & Lernbereitschaft', text: 'Notendurchschnitt 94,9 / 100 (Note 1,3) und schnelle Einarbeitung in neue Frameworks und Fachmodule an der TU Dresden.' },
      { title: 'Eigeninitiative & Zuverlässigkeit', text: 'Eigenständige Umsetzung und Veröffentlichung des produktiven Webportals für The AJ School sowie des Systems SISDON.' },
      { title: 'Interkulturelle Team- & Kommunikationsfähigkeit', text: 'Agile Studienprojekte (Scrum), TigreHacks 2023 (1. Platz) und Lehrtätigkeit als Englischdozent (B2/C1).' },
    ],
    languagesTitle: 'Sprachen',
    languages: [
      { name: 'Spanisch', level: 'Muttersprache', detail: '' },
      { name: 'Englisch', level: 'C1', detail: 'Verhandlungssicher in Wort und Schrift' },
      { name: 'Deutsch', level: 'B2', detail: 'Gute Kenntnisse in Wort und Schrift' },
    ],
    certsTitle: 'Zertifikate',
    certs: [
      { name: 'Meta Front-End Developer Professional Certificate', date: '08/2024', issuer: 'Coursera – React, JavaScript, HTML5/CSS3, Git, UI/UX' },
      { name: 'interDaF-Sprachzertifikat Deutsch – Niveau B2 GER', date: '09/2026', issuer: 'Herder-Institut der Universität Leipzig' },
      { name: 'Cambridge TKT – Module 2, Band 3', date: '10/2024', issuer: 'Cambridge University Press & Assessment' },
    ],
    awardsTitle: 'Auszeichnungen',
    awards: [
      'DAAD-KOSPIE-Vollstipendium (2026/2027)',
      '1. Platz beim Hackathon TigreHacks 2023',
      'Aussteller beim 25. Institutionellen Projektkolloquium der FIME (UANL)',
    ],
  },
  contact: {
    eyebrow: '05 // Lebenslauf & Kontakt',
    title: 'Offen für ein Pflichtpraktikum ab Ende März 2027.',
    text: 'Über eine Nachricht oder die Einladung zu einem persönlichen oder virtuellen Vorstellungsgespräch freue ich mich sehr. Ich antworte auf Deutsch oder Englisch.',
    emailLabel: 'E-Mail',
    send: 'E-Mail senden',
    cvTitle: 'Lebenslauf herunterladen',
    cvNote: 'Öffentliche, DSGVO-optimierte Fassungen: ohne Anschrift, Telefonnummer und Geburtsdatum.',
    cvCards: [
      { lang: 'Deutsch · PDF', title: 'Lebenslauf', href: CV.de.href, file: CV.de.file, open: 'Öffnen', download: 'Herunterladen' },
      { lang: 'English · PDF', title: 'CV / Resume', href: CV.en.href, file: CV.en.file, open: 'Öffnen', download: 'Herunterladen' },
    ],
    profilesLabel: 'Profile',
    factsTitle: 'Eckdaten für die Personalabteilung',
    facts: [
      {
        term: 'Zeitraum & Umfang',
        value:
          'Ende März / Anfang April bis August/September 2027 – 5 bis 6 Monate in Vollzeit (40 Std./Woche), ohne parallele Lehrveranstaltungen. Der genaue Beginn richtet sich nach Ihrer Ausschreibung.',
      },
      {
        term: 'Mindestlohn',
        value:
          'Vom Mindestlohn ausgenommen nach § 22 Abs. 1 Satz 2 Nr. 1 MiLoG: Die UANL bescheinigt offiziell ein in der Studienordnung vorgeschriebenes Pflichtpraktikum von sechs Monaten, das ich bisher noch nicht absolviert habe.',
      },
      {
        term: 'Arbeitserlaubnis',
        value:
          'Nationales Visum nach § 16b AufenthG mit Zusatzblatt: bis zu 140 volle Arbeitstage pro Kalenderjahr, ohne zusätzliche Zustimmung der Bundesagentur für Arbeit.',
      },
      {
        term: 'Förderung & Versicherung',
        value:
          'DAAD-KOSPIE-Stipendium vom 01.10.2026 bis 31.07.2027, inklusive Kranken-, Pflege-, Unfall- und Haftpflichtversicherung.',
      },
    ],
    factsNote:
      'Die entsprechenden Nachweise – MiLoG-Bestätigung der UANL, Zusatzblatt zum Visum und DAAD-Förderzusage – reiche ich auf Anfrage gerne ein.',
  },
  footer: {
    rights: 'Alain Josué Tolentino Ibarra',
    built: 'Astro · Tailwind CSS · ohne Cookies & Tracking',
    privacy: 'Datenschutz',
    top: 'Nach oben',
    tagline: 'Code & Curiosity',
    coordinates: 'Von Monterrey (25,68° N) nach Dresden (51,05° N).',
  },
  note: {
    eyebrow: 'Engineering-Notiz',
    title: 'Cumulative Layout Shift von 0,502: Diagnose und Behebung auf dieser Seite',
    metaDescription:
      'Wie ich den Cumulative Layout Shift dieser Website von 0,502 auf 0 gesenkt habe: Diagnose über das Lighthouse-Audit, ein gescheiterter Preload-Versuch und manuelle @font-face-Regeln mit font-display: optional.',
    lead:
      'Diese Seite lud schnell und erreichte trotzdem nur einen Performance-Wert von 79. Die Ursache lag nicht in der Ladezeit, sondern in den Schriftmetriken. Eine Fehlersuche in drei Schritten.',
    back: 'Zurück zur Startseite',
    meta: [
      { term: 'Stack', value: 'Astro 7 · Tailwind 4 · TypeScript' },
      { term: 'Messwerkzeug', value: 'Lighthouse 13' },
      { term: 'Stand', value: 'Dezember 2026' },
    ],
    sections: [
      {
        heading: 'Ausgangslage und Messwerte',
        paragraphs: [
          'Dieses Portfolio ist als statische Website mit Astro 7 und Tailwind 4 umgesetzt. Aus DSGVO-Gründen verzichtet die Seite auf externe Schriftdienste; alle drei eingesetzten Webfonts – Plus Jakarta Sans, Inter Variable und JetBrains Mono – hoste ich selbst.',
          'Bei einer Lighthouse-Prüfung auf dem Desktop fiel trotz durchweg kurzer Ladezeiten ein deutliches Problem auf. FCP und LCP lagen jeweils bei 0,5 s, TBT bei 0 ms. Dennoch erreichte die Seite nur einen Performance-Wert von 79 – verursacht durch einen Cumulative Layout Shift von 0,502. In der mobilen Messung zeigte sich ein anderes Bild: dort lagen der CLS bei 0,059 und der Performance-Wert bei 98.',
          'Um einen einmaligen Messausreißer auszuschließen, habe ich den Desktop-Durchlauf dreimal wiederholt. Mit 0,502, 0,503 und 0,499 ließ sich der Befund zuverlässig reproduzieren.',
        ],
      },
      {
        heading: 'Diagnose',
        paragraphs: [
          'Das Lighthouse-Audit „layout-shifts“ führte die Verschiebung eindeutig auf den Eintrag „Web font loaded“ zurück. Ein Blick in das CSS zeigte den Ausgangszustand: die Seite enthielt 13 @font-face-Deklarationen, allesamt mit font-display: swap und ohne jegliches Preloading.',
          'Besonders stark wirkte sich das auf die Hauptüberschrift aus. Sie nutzt Plus Jakarta Sans mit font-weight 800 und einer font-size, die über clamp() bis auf 4,4 rem anwächst. Sobald die Webfont geladen war und die zuvor angezeigte Systemschrift ablöste, veränderte sich der Platzbedarf der Überschrift und verschob das Layout erheblich. Auf dem Desktop, wo die Überschrift ihre volle Größe erreicht, fiel dieser Sprung gravierend aus; mobil blieb die Verschiebung entsprechend gering.',
        ],
      },
      {
        heading: 'Erster Versuch: Preload ohne Wirkung',
        paragraphs: [
          'Mein erster Lösungsansatz zielte auf den Ladezeitpunkt ab: ich habe die drei beim initialen Laden sichtbaren WOFF2-Dateien per Preload vorab angefordert, damit sie früher zur Verfügung stehen.',
          'Am Messwert änderte das jedoch praktisch nichts – der CLS blieb auf dem Desktop bei 0,498. Damit ließ sich die Ursache klarer eingrenzen. Entscheidend war nicht, wann die Schriftdateien eintreffen, sondern der Unterschied in den Schriftmetriken zwischen Systemschrift und geladener Webfont. Solange font-display: swap einen nachträglichen Tausch vorsieht, schlägt diese Metrikdifferenz zwangsläufig auf das Layout durch.',
        ],
      },
      {
        heading: 'Manuelle @font-face-Regeln mit font-display: optional',
        paragraphs: [
          'Die eigentliche Lösung bestand darin, die fertigen CSS-Dateien von @fontsource nicht mehr direkt zu importieren, sondern die @font-face-Regeln manuell zu deklarieren. Dadurch konnte ich zwei Stellschrauben gezielt anpassen: über unicode-range deckt jede Regel nur noch den lateinischen Zeichensatz ab, und font-display steht nun auf optional statt auf swap. Das Preloading der drei sichtbaren WOFF2-Dateien habe ich beibehalten.',
        ],
        code: `@font-face {
  font-family: 'Plus Jakarta Sans';
  font-style: normal;
  font-display: optional;
  font-weight: 800;
  src: url('…/plus-jakarta-sans-latin-800-normal.woff2') format('woff2');
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC,
    U+2000-206F, U+2074, U+20AC, U+2122, U+2212, U+FEFF, U+FFFD;
}`,
        codeCaption: 'Die finale Deklaration für die Schrift der Hauptüberschrift.',
      },
      {
        heading: 'Ergebnis und bewusster Kompromiss',
        paragraphs: [
          'Durch die Beschränkung auf den lateinischen Zeichensatz reduzierte sich der Umfang von 13 Subsets auf 7 Dateien. In den anschließenden Messungen in Produktion fiel der CLS sowohl auf dem Desktop als auch mobil auf 0; der Performance-Wert erreichte in beiden Profilen 100.',
          'Gleichzeitig ist font-display: optional mit einer klaren Einschränkung verbunden: bei sehr langsamen Verbindungen bleibt für diesen Besuch die Systemschrift aktiv, ein nachträglicher Austausch findet nicht statt. Diesen Kompromiss nehme ich zugunsten eines stabilen Layouts bewusst in Kauf. Dank des Preloadings tritt dieser Fall allerdings fast nie ein.',
        ],
      },
    ],
    table: {
      caption: 'Messwerte vorher und nachher (Lighthouse, Desktop-Profil)',
      head: ['Messwert', 'Vorher', 'Nachher'],
      rows: [
        ['Performance', '79', '100'],
        ['Cumulative Layout Shift', '0,502', '0'],
        ['Ausgelieferte Schriftdateien', '13', '7'],
        ['First Contentful Paint', '0,5 s', '0,5 s'],
      ],
    },
    footnote:
      'Alle Werte stammen aus eigenen Lighthouse-Messungen gegen die veröffentlichte Seite, nicht aus dem Entwicklungsserver. Die Desktop-Messung wurde dreimal wiederholt.',
  },
  privacy: {
    title: 'Datenschutzerklärung',
    metaDescription:
      'Datenschutzerklärung: keine Cookies, kein Tracking, keine Analyse-Dienste – Hosting über Vercel, Kontakt ausschließlich per E-Mail.',
    updated: 'Stand: November 2026',
    back: 'Zurück zur Startseite',
    sections: [
      {
        heading: '1. Verantwortlicher',
        paragraphs: [
          'Verantwortlich für die Datenverarbeitung auf dieser Website im Sinne der Datenschutz-Grundverordnung (DSGVO) ist: Alain Josué Tolentino Ibarra, E-Mail: alain.tolentino@outlook.com.',
          'Diese Website ist ein privates, nicht-kommerzielles Bewerbungsportfolio.',
        ],
      },
      {
        heading: '2. Hosting und Server-Logfiles',
        paragraphs: [
          'Diese Website wird bei Vercel Inc. (USA) gehostet. Beim Aufruf der Seiten verarbeitet der Hosting-Anbieter technisch notwendige Daten in sogenannten Server-Logfiles: IP-Adresse, Datum und Uhrzeit des Zugriffs, aufgerufene Seite, Referrer-URL sowie Browser- und Betriebssysteminformationen.',
          'Die Verarbeitung erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO. Das berechtigte Interesse liegt in der sicheren und stabilen Auslieferung der Website. Eine Zusammenführung mit anderen Datenquellen findet nicht statt.',
          'Für Übermittlungen in Drittländer stützt sich Vercel auf die in der DSGVO vorgesehenen Garantien. Weitere Informationen: https://vercel.com/legal/privacy-policy',
        ],
      },
      {
        heading: '3. Keine Cookies, kein Tracking, keine externen Schriftarten',
        paragraphs: [
          'Diese Website setzt keine Cookies, verwendet keine Analyse- oder Tracking-Werkzeuge und bindet keine Inhalte von Drittanbietern ein. Alle Schriftarten werden lokal vom eigenen Server ausgeliefert; es findet keine Verbindung zu Google Fonts oder anderen CDNs statt.',
          'Ihre Auswahl für das helle oder dunkle Design wird ausschließlich im lokalen Speicher (localStorage) Ihres Browsers abgelegt und nicht übertragen. Diese Speicherung ist für die von Ihnen ausdrücklich gewünschte Funktion unbedingt erforderlich (§ 25 Abs. 2 Nr. 2 TDDDG) und kann jederzeit über die Browsereinstellungen gelöscht werden.',
        ],
      },
      {
        heading: '4. Kontakt per E-Mail',
        paragraphs: [
          'Wenn Sie mich per E-Mail kontaktieren, werden Ihre Angaben (E-Mail-Adresse, Name und Inhalt der Nachricht) ausschließlich zur Bearbeitung Ihrer Anfrage verwendet (Art. 6 Abs. 1 lit. b bzw. lit. f DSGVO). Die Daten werden gelöscht, sobald sie für diesen Zweck nicht mehr erforderlich sind und keine gesetzlichen Aufbewahrungspflichten entgegenstehen.',
        ],
      },
      {
        heading: '5. Externe Links',
        paragraphs: [
          'Diese Website enthält Links zu externen Angeboten (z. B. GitHub, LinkedIn, Netlify). Daten werden erst übertragen, wenn Sie einen solchen Link anklicken. Für die dortige Datenverarbeitung sind die jeweiligen Anbieter verantwortlich.',
        ],
      },
      {
        heading: '6. Ihre Rechte',
        paragraphs: [
          'Sie haben das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung der Verarbeitung (Art. 18), Datenübertragbarkeit (Art. 20) und Widerspruch (Art. 21). Wenden Sie sich dazu formlos an die oben genannte E-Mail-Adresse.',
          'Zudem haben Sie das Recht, sich bei einer Datenschutz-Aufsichtsbehörde zu beschweren (Art. 77 DSGVO).',
        ],
      },
    ],
  },
  notFound: {
    title: 'Seite nicht gefunden',
    text: 'Die angeforderte Seite existiert nicht oder wurde verschoben.',
    back: 'Zur Startseite',
  },
};
