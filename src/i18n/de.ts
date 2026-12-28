import type { Dict } from './types';
import { REPOS } from './shared';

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
    labels: { projects: 'Projekte', about: 'Über mich', journey: 'Werdegang', stack: 'Kenntnisse', contact: 'Kontakt' },
    toDark: 'Dunkel',
    toLight: 'Hell',
    themeHint: 'Design wechseln',
    switchTo: 'English',
    home: 'Startseite',
    primary: 'Hauptnavigation',
  },
  hero: {
    name: ['Alain Josué', 'Tolentino Ibarra'],
    lead:
      'Ich studiere Software Technology Engineering an der UANL in Monterrey (94,9 / 100, deutsche Note 1,3) und bin als DAAD-KOSPIE-Stipendiat an der Fakultät Informatik der TU Dresden.',
    cvDe: 'Lebenslauf (DE, PDF)',
    cvEn: 'Resume (EN, PDF)',
    photoAlt: 'Porträtfoto von Alain Josué Tolentino Ibarra',
  },
  copyEmail: { copy: 'E-Mail kopieren', copied: 'Kopiert!', srCopied: 'E-Mail-Adresse kopiert!' },
  projects: {
    title: 'Projekte',
    intro:
      'Fünf Fallstudien, sechs Live-Demos: von Full-Stack-Entwicklung über Qualitätssicherung bis Cybersicherheit. Die Diagramme sind vereinfachte Architekturschemata des tatsächlichen Codes.',
    archiveTitle: 'Weitere Arbeiten',
    listTitle: 'Weitere Studienprojekte',
    figure: 'Abb.',
    labels: { period: 'Zeitraum', place: 'Ort', type: 'Art', stack: 'Technik', links: 'Ansehen', architecture: 'Architektur und technische Details', note: 'Hinweis' },
    cases: [
      {
        id: 'ajschool',
        title: 'The AJ School: Kommerzielles Schul-Webportal in Produktion',
        period: '04/2021 – 06/2026, Web-Release 2026',
        place: 'Reynosa, Mexiko',
        badge: 'Kundenprojekt, produktiv',
        margin: 'An dieser Schule habe ich selbst Englisch unterrichtet, auf den Niveaus B2 und C1.',
        caption: 'Startseite von The AJ School im Dezember 2026.',
        role: 'Eigenständige Gesamtentwicklung (Sole Developer): Konzeption, UI/UX-Design, Entwicklung und Produktivbetrieb des kommerziellen Webportals des Sprachinstituts – parallel zu meiner Tätigkeit als Englischdozent (B2/C1).',
        architecture:
          'Weiterentwicklung von einer früheren WordPress-Version zu einer statisch generierten, sofort ladenden Astro-Architektur mit Tailwind CSS; mobile-first optimierte Informationshierarchie für Kurse und Niveaustufen, Persistenz über Firebase (NoSQL) und Formularerfassung über Formspree.',
        outcome:
          'Weniger Reibung bei der Abfrage von Kurszeiten und Niveaustufen am Smartphone: Steigerung der digitalen Kursanfragen und prognostizierten Einschreibungen um geschätzt 15 %.',
        metric: 'Geschätzter Zuwachs an digitalen Kursanfragen und prognostizierten Einschreibungen: +15 %.',
        stack: ['Astro', 'Tailwind CSS', 'HTML5', 'CSS3', 'JavaScript', 'Firebase (NoSQL)', 'Formspree', 'Mobile-First UI/UX'],
        links: [{ kind: 'site', label: 'Live-Website', href: REPOS.ajschool }],
        note: 'Repository privat – produktives Portal eines realen Instituts',
        specsTitle: 'Technische Details (öffentlich sichtbar)',
        specs: [
          'Seitenstruktur: Start, Über uns, Kurse, Kontakt, Datenschutz',
          'Astro mit View Transitions (ClientRouter) und gebündelten /_astro-Assets',
          'Slider-, Galerie- und Eventbilder aus Firebase Storage',
          'Anfrageformulare über Formspree – kein eigener Server nötig',
        ],
        shot: 'ajschool',
        shotAlt: 'Startseite der Website von The AJ School mit Navigation und dem Hinweis auf offene Einschreibungen.',
      },
      {
        id: 'shop',
        title: 'Full-Stack E-Commerce-Webanwendung & Admin-CRUD-Dashboard',
        period: '11/2024 – 08/2025',
        place: 'UANL, Mexiko, Teamprojekt',
        badge: 'Studienprojekt',
        margin: 'Der Kauf läuft in einer einzigen Transaktion: Ändern sich Preis oder Bestand, wird nichts gebucht und der Warenkorb bleibt erhalten.',
        caption: 'Drei Schichten: Client, REST-API und Persistenz.',
        role: 'Konzeption und Umsetzung einer mehrschichtigen Webanwendung für einen Online-Videospielshop, die das öffentliche Storefront klar von einem geschützten Admin-CRUD-Dashboard trennt.',
        architecture:
          'React-18-Frontend mit 13 unabhängigen State-Providern (Context API, u. a. für Authentifizierung, Warenkorb, Wishlist und Katalog), kombinierter Mehrfachfilterung (Preis min./max., Plattform, Genre, Suche) sowie Admin-Tabellen mit @tanstack/react-table v8 (Spaltensortierung, globaler Filter, Paginierung) und react-hook-form. RESTful Backend in Node.js/Express.js über einen Connection-Pool an MySQL, JWT-Authentifizierung in HTTP-Cookies, Passwort-Hashing mit bcryptjs, serverseitige Schemavalidierung mit Zod für Konto und Kasse sowie Bildspeicherung in Cloudinary. Der simulierte Checkout schreibt Bestellung, Positionen und Versand in einer Transaktion.',
        outcome:
          'Datenintegrität in 17 relationalen MySQL-Tabellen: Zod prüft Konto- und Kassendaten in der API, eine Express-Middleware entfernt Leerzeichen am Anfang und Ende aller Textfelder außer Passwörtern. Tests decken Rollen, Rollback und Bestandskonflikte ab und laufen in der CI. Warenkorb und Wishlist werden pro Nutzer in der Datenbank gespeichert.',
        stack: ['React 18', 'Vite', 'Tailwind CSS', 'TanStack Table v8', 'React Hook Form', 'Node.js', 'Express.js', 'MySQL', 'REST API', 'JWT', 'bcryptjs', 'Zod', 'Cloudinary'],
        links: [
          { kind: 'demo', label: 'Live-Demo', href: REPOS.shopDemo },
          { kind: 'repo', label: 'Repository auf GitHub', href: REPOS.shop },
        ],
        note: 'Die Live-Demo ist ein fiktiver Shop auf Spanisch: ohne Registrierung, ohne echte Zahlung, mit fiktiven Kundendaten. Der Admin-Bereich ist dort schreibgeschützt.',
        specsTitle: 'Technische Details aus dem Code',
        specs: [
          'client/src/context/: 13 Provider (AuthContext, CarritoContext, WishlistContext, ProductosContext …)',
          'client/src/pages/crud/: getSortedRowModel, getFilteredRowModel, getPaginationRowModel, globalFilter',
          'server/middlewares/validateToken.js: authRequired schützt private Routen; requireRole.js liest die Rolle bei jeder Anfrage aus MySQL',
          'server/setup.js: legt die 17 Tabellen an und ergänzt Beispieldaten, wenn der Shop leer ist',
          'Live-Demo: Vercel Functions und TiDB Cloud (MySQL-kompatibel), Verbindung per TLS; der Server lehnt alle Änderungen außer Warenkorb, Wishlist und Testkauf ab',
          'Secrets über Umgebungsvariablen (.env.example), nicht im Repository',
        ],
        diagram: 'shop',
        diagramLabels: { store: 'Storefront', storeSub: 'Filter, Warenkorb, Wishlist', admin: 'Admin-Dashboard', adminSub: 'CRUD, geschützt', api: 'REST-API', apiSub: 'JWT, Zod, bcryptjs', db: 'MySQL', dbSub: '17 Tabellen', img: 'Cloudinary', imgSub: 'Produktbilder' },
        diagramTitle: 'Architektur: React-Client, Express-REST-API, MySQL und Cloudinary',
        diagramDesc:
          'Drei Schichten: React-18-Client mit Storefront, Mehrfachfilter und Admin-CRUD (TanStack Table, 13 Contexts); Express-REST-API mit JWT-Cookie-Auth, Zod-Validierung und bcryptjs; Persistenz in MySQL (17 Tabellen) und Medien in Cloudinary.',
      },
      {
        id: 'tud',
        title: 'Interaktive Web-Datenvisualisierung & Systemmodellierung',
        period: 'seit 10/2026',
        place: 'Technische Universität Dresden',
        badge: 'Studienprojekt, laufend',
        margin: 'So arbeitet ein gefärbtes Petri-Netz: Marken wandern durch Transitionen von Stelle zu Stelle, ihre Farbe trägt die Daten.',
        caption: 'Gefärbtes Petri-Netz mit zwei Stellen und zwei Transitionen, vereinfacht.',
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
        diagramLabels: { queue: 'Warteschlange', a: 'Farbe A', b: 'Farbe B' },
        diagramTitle: 'Gefärbtes Petri-Netz',
        diagramDesc:
          'Die Stellen P1 und P2 sind über die Transitionen T1 und T2 zu einem Kreislauf verbunden. In P1 liegen drei Marken in zwei Farben, in P2 liegt eine.',
      },
      {
        id: 'soc',
        title: 'Automatisiertes Security Operations Center (SOC) für eine Medizin-SaaS',
        period: '08/2025 – 11/2025',
        place: 'UANL, Mexiko, Teamprojekt',
        badge: 'Studienprojekt',
        margin: 'Vorgesehener Ablauf: Die Ausführung von mimikatz.exe endet ohne manuelle Zwischenschritte in einer Fallakte.',
        caption: 'Detektions- und Reaktionskette. Das Unternehmen ist fiktiv.',
        role: 'Entwurf einer durchgängigen Netzwerksicherheitsarchitektur für MedCare, ein fiktives Unternehmen für medizinische SaaS-Lösungen, kurz vor dem öffentlichen Start seiner Webanwendung für Ferndiagnose und Rezeptausstellung. Schutzziel: Vertraulichkeit, Integrität und Verfügbarkeit klinischer und administrativer Daten.',
        architecture:
          'Detektions- und Reaktionskette aus fünf Komponenten: Sysmon als Endpoint-Sensorik, Wazuh als SIEM mit Agenten und eigenen Erkennungsregeln, Shuffle als SOAR-Schicht für automatisierte Workflows, TheHive für strukturiertes Case Management und VirusTotal zur Anreicherung von Indicators of Compromise. Ergänzt um netzbasierte Intrusion Detection mit Snort und Suricata.',
        outcome:
          'Entworfen als Kette ohne manuelle Zwischenschritte: Eine Wazuh-Regel löst einen Shuffle-Workflow aus, der den Indikator bei VirusTotal prüft und einen angereicherten Fall in TheHive anlegt. Eine Nachprüfung im Dezember 2026 zeigte, dass die 14 Regeln der ersten Fassung keinen der Testfälle erkannten. Sie sind korrigiert und mit synthetischen Ereignissen in Wazuh 4.12 geprüft; die Live-Demo zeigt beide Fassungen.',
        stack: ['Wazuh (SIEM)', 'Shuffle (SOAR)', 'TheHive', 'VirusTotal', 'Sysmon', 'Snort', 'Suricata', 'MITRE ATT&CK', 'NIST', 'SQL Server'],
        links: [{ kind: 'demo', label: 'Live-Demo', href: '/demos/soc-regeln/' }],
        specsTitle: 'Bestandteile der Dokumentation',
        specs: [
          'Technische SOC-Dokumentation: Rolle, Funktionsweise und Zusammenspiel aller Komponenten',
          'Implementierungsplan für die Unternehmensumgebung inklusive Schutzzielen',
          'Erkennungsregeln und automatisierte Reaktions-Workflows',
        ],
        note: 'Akademisches Projekt mit fiktivem Unternehmen; der Projektbericht enthält Daten Dritter und wird daher nicht veröffentlicht.',
        diagram: 'soc',
        diagramLabels: { sysmon: 'Endpoint-Sensorik', wazuh: 'SIEM, eigene Regeln', shuffle: 'Workflow', thehive: 'dokumentierter Fall', ioc: 'Indikator wird geprüft' },
        diagramTitle: 'Detektions- und Reaktionskette des SOC',
        diagramDesc:
          'Sysmon meldet an Wazuh, Wazuh löst einen Workflow in Shuffle aus, Shuffle legt den Fall in TheHive an. Dazwischen fragt Shuffle VirusTotal ab und erhält eine Antwort zurück.',
      },
      {
        id: 'qa',
        title: 'Qualitätssicherung: Unit-Tests, Coverage, statische Analyse & API-Verifikation',
        period: '2025 – 2026',
        place: 'TU Dresden & UANL',
        badge: 'Studienprojekt',
        margin: 'Alle 9 Tests bestehen, jede Zeile und jeder Zweig der Liste ist abgedeckt.',
        caption: 'Testumfang, maßstäblich, und Prüfkette im Maven-Projekt.',
        role: 'Zwei aufeinander aufbauende Arbeiten zur Softwarequalität: die Fehlersuche und Reparatur einer defekten Datenstruktur an der TU Dresden und die systematische Verifikation einer mobilen Anwendung samt eigener REST-API an der UANL.',
        architecture:
          'An der TU Dresden (Softwaretechnologie II) eine vorgegebene, fehlerhafte verkettete Liste in Java, repariert mit Maven und vierstufiger Qualitätskette: JUnit Jupiter für Unit-Tests, AssertJ für lesbare Assertions, JaCoCo für Code-Coverage und SpotBugs für statische Fehleranalyse. An der UANL (Verifikation und Validierung von Software) Testentwurf und -durchführung für eine Android-Anwendung mit eigener REST-API, verifiziert mit Postman.',
        outcome:
          'Mehr Testcode als Implementierung: 107 Zeilen Tests auf 81 Zeilen Produktivcode, also ein Verhältnis von rund 1,3 zu 1. Alle 9 Tests bestehen; JaCoCo misst für die Liste 100 % Zeilen- und Zweigabdeckung. Für die mobile Anwendung entstanden neben den Testfällen ein Technisches Handbuch und ein Benutzerhandbuch.',
        stack: ['Java', 'Maven', 'JUnit Jupiter', 'AssertJ', 'JaCoCo', 'SpotBugs', 'Playwright', 'Postman', 'REST-API', 'Android'],
        links: [
          { kind: 'repo', label: 'Testsuite dieser Website', href: REPOS.portfolioTests },
          { kind: 'demo', label: 'Engineering-Notiz: CLS 0,502 → 0', href: '/notizen/layout-shift/' },
        ],
        specsTitle: 'Eingesetzte Prüfverfahren',
        specs: [
          'Unit-Tests mit Grenzfall- und Fehlerpfadabdeckung (JUnit Jupiter, AssertJ)',
          'Coverage-Messung im Maven-Build (JaCoCo) und statische Analyse auf Abruf (SpotBugs)',
          'Funktions-, Last- und Kompatibilitätstests sowie API-Verifikation mit Postman',
          'Diese Website: 79 End-to-End-Tests (Playwright), je auf Desktop und Mobilgerät, für Sprachparität, Tastaturbedienung, Theme, SEO, Datenschutz und Betrieb ohne JavaScript – in der CI bei jedem Push ausgeführt',
        ],
        note: 'Der UANL-Projektbericht enthält personenbezogene Daten von Teammitgliedern und wird daher nicht veröffentlicht.',
        diagram: 'qa',
        diagramLabels: { tests: '107 Zeilen Tests', impl: '81 Zeilen Implementierung', unit: 'Unit-Tests', assert: 'Assertions', coverage: 'Coverage', static: 'statische Analyse' },
        diagramTitle: 'Qualitätskette im Maven-Projekt und Testumfang',
        diagramDesc:
          'Zwei Balken im gleichen Maßstab: 107 Zeilen Tests und 81 Zeilen Implementierung. Darunter die vier Stufen der Prüfkette: JUnit, AssertJ, JaCoCo und SpotBugs.',
      },
    ],
    privacyNote:
      'Sicherheits- & Datenschutzhinweis (DSGVO): Die öffentlichen Demos und Repositories wurden im November 2026 geprüft – Zugangsdaten in Umgebungsvariablen ausgelagert, personenbezogene Daten Dritter entfernt und eine anonymisierte Showcase-Demo veröffentlicht.',
    archive: [
      {
        id: 'boardgame',
        title: 'Agile Lern-Brettspiel-Webanwendung & Software-Qualitätssicherung',
        period: '10/2024 – 08/2025',
        place: 'UANL, Mexiko, Scrum-Team',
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
        title: 'SISDON: Datenbankgestütztes Verkaufs-, Bestands- und POS-System',
        period: '02/2024 – 08/2024',
        place: 'UANL, Mexiko, Teamprojekt',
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
      },
      {
        id: 'sustainability',
        title: 'Modulare Nachhaltigkeits-Webplattform & 1. Platz Hackathon „TigreHacks 2023“',
        period: '10/2023, 03/2024',
        place: 'Monterrey, Mexiko',
        summary:
          'Mehrseitige Lernplattform zu nachhaltiger Entwicklung mit 8 Kapiteln, dynamischen Dropdown-Menüs und durchgängiger Navigation. Dazu der 1. Platz beim Hackathon TigreHacks 2023: ein lauffähiger Prototyp zur dynamischen Ampelphasen-Optimierung mit kamerabasierter Objekterkennung in Python und OpenCV (Haar-Kaskaden), dazu eine separate Webansicht der Ampel – mein Beitrag lag in Systemkonzept, Steuerungslogik und Abschlusspräsentation.',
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
        title: 'Spam-Erkennung mit einem LSTM-Netz',
        period: '2025, neu trainiert 12/2026',
        place: 'UANL, Mexiko, Künstliche Neuronale Netze, Teamprojekt',
        summary:
          'Bidirektionales LSTM-Netz, das Spam in englischen Kurznachrichten erkennt. Entstanden als Teamprojekt, 2026 mit bereinigten Daten neu trainiert und ausgewertet. Die Live-Demo rechnet direkt im Browser, ohne externe Bibliotheken und ohne den Text zu übertragen.',
        facts: ['Nahezu gleiche Nachrichten vor der Aufteilung entfernt; Test mit 737 ungesehenen Nachrichten', 'F1 im Mittel 0,929; TF-IDF mit logistischer Regression erreicht 0,944', 'Inferenz in selbst geschriebenem JavaScript, deckungsgleich mit Keras'],
        stack: ['Python', 'TensorFlow / Keras', 'scikit-learn', 'NumPy', 'Jupyter', 'JavaScript'],
        links: [{ kind: 'demo', label: 'Live-Demo', href: '/demos/spam-erkennung/' }],
      },
      {
        id: 'wme',
        title: 'Interaktive Web-Infografik „Verborgene Naturwunder Europas“',
        period: '10/2026 – 12/2026',
        place: 'TU Dresden, Web- und Multimedia-Engineering',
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
    title: 'Über mich',
    paragraphs: [
      'Ich entwickle moderne Webanwendungen und übersetze fachliche Anforderungen in klare, responsive Oberflächen (React, Astro, JavaScript ES6+, Tailwind CSS, HTML5/CSS3, SVG), angebunden an strukturierte Backend-Dienste (Node.js, Express.js, REST-APIs, MySQL, Firebase).',
      'Mich reizt der Moment, in dem eine leere Datei zu etwas wird, das ein echtes Problem löst. Ich zerlege Anforderungen gern in kleine, überprüfbare Schritte und achte dabei auf beides: eine saubere Datenstruktur und eine Oberfläche, die bis zum letzten Pixel stimmt.',
      'Die Grundlagen dafür habe ich in Mexiko gelegt – als zweisprachiger Programmiertechniker am IIES und heute im 9. Fachsemester Software Technology Engineering an der UANL (94,9 / 100, entspricht 1,3). Seit 2026 setze ich das als DAAD-KOSPIE-Stipendiat an der TU Dresden fort.',
      'Als Englischdozent auf B2/C1-Niveau (Cambridge TKT Module 2, Band 3) habe ich gelernt, Inhalte strukturiert zu planen und verständlich zu erklären. Der Intensivkurs Deutsch B2 bei interDaF (Universität Leipzig) ergänzt das.',
      'Das hilft mir beim Dokumentieren von Code, in Scrum-Sprints und in internationalen Teams – auf Englisch und Deutsch.',
    ],
    benchTitle: 'Dieses Semester an der TU Dresden',
    modules: [
      { code: 'WME', name: 'Web- und Multimedia-Engineering', focus: 'Interaktive Web-Infografik, 60-h-Praxisportfolio' },
      { code: 'SWT II', name: 'Softwaretechnologie II', focus: 'Gefärbte Petri-Netze (CPN IDE), nebenläufige Systeme' },
      { code: 'CB', name: 'Compilerbau', focus: 'Lexikalische & syntaktische Analyse, Parser, AST' },
    ],
    interestsTitle: 'Außerdem',
    interests: ['Web-Design & moderne Frontend-Technologien', 'Sprachenlernen & Kulturaustausch', 'Analytische Strategiespiele'],
  },
  journey: {
    title: 'Werdegang',
    eduTitle: 'Studium und Ausbildung',
    workTitle: 'Praxis',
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
          'Notendurchschnitt: 94,9 / 100 Punkte (deutsche Note 1,3 – „sehr gut“).',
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
          'Eigenständige Konzeption, Entwicklung und Bereitstellung des responsiven Schul-Webportals mit Astro, Tailwind CSS, HTML5/CSS3, Firebase (NoSQL) und Formspree; geschätzt +15 % digitale Kursanfragen und prognostizierte Einschreibungen.',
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
    title: 'Kenntnisse',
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
    pillarsTitle: 'Arbeitsweise',
    pillars: [
      { title: 'Strukturierte Arbeitsweise & Lernbereitschaft', text: 'Notendurchschnitt 94,9 / 100 (Note 1,3) und schnelle Einarbeitung in neue Frameworks und Fachmodule an der TU Dresden.' },
      { title: 'Eigeninitiative & Zuverlässigkeit', text: 'Eigenständige Umsetzung und Veröffentlichung des produktiven Webportals für The AJ School.' },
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
    title: 'Kontakt',
    lead: 'Offen für ein Pflichtpraktikum ab Ende März 2027.',
    text: 'Über eine Nachricht oder die Einladung zu einem persönlichen oder virtuellen Vorstellungsgespräch freue ich mich sehr. Ich antworte auf Deutsch oder Englisch.',
    cvTitle: 'Lebenslauf',
    cvNote: 'Öffentliche, DSGVO-optimierte Fassungen: ohne Anschrift, Telefonnummer und Geburtsdatum.',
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
  footer: { rights: 'Alain Josué Tolentino Ibarra', built: 'Astro, ohne Cookies und Tracking', privacy: 'Datenschutz', top: 'Nach oben' },
  note: {
    linkLabel: 'Notiz zu Layout-Verschiebungen',
    title: 'Cumulative Layout Shift von 0,502: Diagnose und Behebung auf dieser Seite',
    metaDescription:
      'Wie ich den Cumulative Layout Shift dieser Website von 0,502 auf 0 gesenkt habe: Diagnose über das Lighthouse-Audit, ein gescheiterter Preload-Versuch und manuelle @font-face-Regeln mit font-display: optional.',
    lead:
      'Diese Seite lud schnell und erreichte trotzdem nur einen Performance-Wert von 79. Die Ursache lag nicht in der Ladezeit, sondern in den Schriftmetriken. Eine Fehlersuche in drei Schritten.',
    back: 'Zurück zur Startseite',
    update:
      'Nachtrag: Die Notiz beschreibt den Stand vor dem Redesign Ende Dezember 2026. Seitdem nutzt die Seite nur noch eine einzige Schrift (Archivo), die direkt im Stylesheet steckt. Damit ist sie schon beim ersten Anzeigen da, auch bei langsamer Verbindung.',
    meta: [
      { term: 'Stack', value: 'Astro 7, Tailwind 4, TypeScript' },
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
  spamDemo: {
    back: 'Portfolio von Alain Tolentino',
    title: 'Spam-Erkennung mit einem LSTM-Netz, live im Browser',
    metaDescription: 'Live-Demo: Ein bidirektionales LSTM-Netz erkennt Spam in englischen Kurznachrichten direkt im Browser – mit ehrlicher Auswertung und klaren Grenzen.',
    heading: 'Ist das Spam?',
    lead: 'Schreiben Sie eine englische Kurznachricht. Ein kleines neuronales Netz beurteilt, ob sie nach Spam klingt. Es läuft auf Ihrem Gerät: Ihr Text wird nicht übertragen.',
    noScript: 'Die Demo braucht JavaScript, weil das Netz in Ihrem Browser rechnet. Auswertung und Grenzen des Modells stehen weiter unten.',
    inputLabel: 'Englische Nachricht',
    keyHint: 'Enter prüft, Umschalt + Enter beginnt eine neue Zeile.',
    inputHint: 'Höchstens 480 Zeichen; das Netz liest die ersten 120 Wörter und Satzzeichen.',
    placeholder: 'Englische Nachricht schreiben',
    contact: 'Unbekannte Nummer',
    thread: 'Unterhaltung',
    submit: 'Prüfen',
    examplesTitle: 'Beispiele',
    examples: [
      { label: 'Gewinn', text: 'Congratulations! You have won a £500 gift voucher. Call 0909 879 0123 now to claim your prize.' },
      { label: 'Mittagessen', text: 'Hey, are you still coming to lunch today? I\'ll be there at 12:30.' },
      { label: 'Mitschriften', text: 'Can you send me the lecture notes from Tuesday? I missed the second half.' },
      { label: 'Paketgebühr', text: 'Your parcel could not be delivered. Please pay the customs fee here: https://parcel-fee.example.com', note: 'Das ist eine typische Betrugsnachricht von heute, und das Netz übersieht sie: Solche Texte kommen in den alten Trainingsdaten nicht vor.' },
      { label: '„Hallo Mama“', text: 'Hi mum, I lost my phone, this is my new number. Can you send me some money?', note: 'Auch das ist eine Betrugsmasche, die das Netz übersieht: Der Text klingt wie eine normale private Nachricht, und genau solche Nachrichten hat es als harmlos gelernt.' },
    ],
    result: {
      spam: 'Klingt nach Spam',
      ham: 'Klingt nicht nach Spam',
      score: 'Wert {score} von 1, Spam ab {threshold}. Keine Wahrscheinlichkeit.',
      towards: 'spricht für Spam',
      away: 'spricht gegen Spam',
      threshold: 'Schwelle',
      unknown: '{unknown} von {total} Wörtern und Satzzeichen kennt das Netz nicht. Es wurde nur mit englischen Texten trainiert; das Ergebnis ist hier unzuverlässig.',
      empty: 'Bitte zuerst eine Nachricht eingeben.',
      unreadable: 'In dieser Nachricht erkennt das Netz kein Wort. Es liest nur lateinische Buchstaben.',
      failed: 'Das Netz konnte nicht geladen werden. Bitte erneut versuchen.',
    },
    sections: [
      {
        heading: 'Warum neu trainiert wurde',
        paragraphs: [
          'Die erste Fassung, ein Teamprojekt von 2025, erreichte 97,3 % Genauigkeit. Eine spätere Prüfung zeigte den Grund: Die Datendateien überschnitten sich, und 96,5 % der Testnachrichten waren auch im Training vorgekommen. Der Wert misst also Wiedererkennen und nicht Erkennen. Dieses Modell wird deshalb nicht gezeigt.',
        ],
      },
      {
        heading: 'Wie jetzt gemessen wird',
        paragraphs: [
          'Verwendet wird nur noch ein öffentlicher Datensatz mit klarer Herkunft und Lizenz: 5.574 englische Kurznachrichten. Nahezu gleiche Nachrichten wurden vor der Aufteilung auf eine reduziert. Übrig bleiben 4.908, davon 446 Spam.',
          'Der Wortschatz stammt nur aus den Trainingsdaten, die Schwelle nur aus den Validierungsdaten. Gemessen wird an 737 Nachrichten, die das Netz nie gesehen hat.',
          'Eine Falle steckte in den Daten: 240 erwünschte Nachrichten enthielten einen Platzhalter aus der Anonymisierung, aber keine einzige Spam-Nachricht. Er hätte die Antwort verraten und wurde durch eine gewöhnliche Zahl ersetzt.',
        ],
      },
      {
        heading: 'Was das Netz nicht kann',
        paragraphs: [
          'Die Nachrichten sind von 2011 oder älter und stammen vor allem aus Großbritannien und Singapur. Klassische Gewinnspiele und teure Rufnummern erkennt das Netz gut. Die beiden heutigen Betrugsmaschen in den Beispielen übersieht es. Es ist eine Demonstration und kein Schutz vor Betrug.',
        ],
      },
      {
        heading: 'Wie es im Browser läuft',
        paragraphs: [
          'Die Berechnung ist in JavaScript ohne externe Bibliotheken geschrieben, die Gewichte sind 155 KB groß. Bei allen 737 Testnachrichten weicht das Ergebnis um weniger als 0,000001 vom Original in Keras ab. Welche Wörter den Ausschlag geben, wird ermittelt, indem jedes vorkommende Wort einmal aus dem Text entfernt und der Wert neu berechnet wird.',
        ],
      },
    ],
    figure: { title: 'Alle 737 Testnachrichten', text: 'Jede kleine Sprechblase ist eine Nachricht, die das Netz vorher nie gesehen hat.', caught: 'Spam erkannt', missed: 'Spam übersehen', falseAlarm: 'Fehlalarme', passed: 'richtig durchgelassen' },
    table: {
      title: 'Vergleich mit einem einfacheren Verfahren',
      caption: 'Ergebnis für 737 ungesehene Nachrichten, davon 67 Spam',
      head: ['', 'LSTM', 'TF-IDF + logistische Regression'],
      precision: 'Precision',
      recall: 'Recall',
      falseAlarms: 'Fehlalarme',
      missed: 'Übersehener Spam',
      f1: 'F1',
      f1Mean: 'F1, Mittel aus fünf Aufteilungen',
    },
    tableNote: 'Das einfachere Verfahren schneidet hier mindestens gleich gut ab: Bei so wenigen kurzen Texten bringt das LSTM keinen messbaren Vorteil. ± gibt die Standardabweichung an. Für jede Aufteilung wurde das Netz neu trainiert und die Schwelle neu bestimmt.',
    source: 'Daten: SMS Spam Collection von Tiago A. Almeida und José María Gómez Hidalgo, UCI Machine Learning Repository, Lizenz CC BY 4.0, https://doi.org/10.24432/C5CC84. Duplikate wurden entfernt und Platzhalter ersetzt. Nachrichten aus dem Datensatz werden hier nicht veröffentlicht.',
    privacyLink: 'Datenschutz',
    meta: [
      { term: 'Zeitraum', value: '2025 (Teamprojekt), neu trainiert 12/2026' },
      { term: 'Netz', value: 'Embedding (32), bidirektionales LSTM (2 × 32), Sigmoid-Ausgabe' },
      { term: 'Größe', value: '77.473 Parameter in halber Genauigkeit (float16)' },
      { term: 'Technik', value: 'Python, TensorFlow / Keras, scikit-learn, JavaScript' },
    ],
  },
  socDemo: {
    back: 'Portfolio von Alain Tolentino',
    title: 'SOC-Regeln prüfen, interaktive Simulation',
    metaDescription: 'Interaktive Simulation: 14 Wazuh-Regeln eines SOC-Projekts prüfen Windows-Ereignisse im Browser, mit Erklärung, warum die erste Fassung nichts erkannte.',
    simulation: 'Interaktive Simulation · synthetische Ereignisse · keine echte Infrastruktur',
    heading: 'Angriff oder Alltag?',
    lead: 'Vierzehn Wazuh-Regeln prüfen Ereignisse aus einem erfundenen Klinik-Netz. Wählen Sie ein Ereignis, ändern Sie seine Werte und sehen Sie, welche Regel anschlägt und warum.',
    noScript: 'Die Simulation braucht JavaScript, weil die Regeln in Ihrem Browser geprüft werden. Was an den Regeln falsch war und wie sie jetzt lauten, steht weiter unten.',
    ruleset: { legend: 'Fassung der Regeln', original: '2025', corrected: 'korrigiert' },
    list: 'Ereignisse',
    count: '{hits} von {total} Ereignissen lösen eine Regel aus',
    events: {
      mimikatz: 'Umbenanntes Werkzeug zum Auslesen von Passwörtern',
      'shadow-delete': 'Alle Schattenkopien werden gelöscht',
      'shadow-list': 'Schattenkopien werden aufgelistet',
      'records-copy': 'Patientenakte mit robocopy gelesen',
      'records-app': 'Patientenakte in der Klinik-Anwendung geöffnet',
      'bcp-export': 'Patiententabelle in eine Datei exportiert',
      'sql-sa': 'Fehlgeschlagene Anmeldung als „sa“',
      'sql-salazar': 'Fehlgeschlagene Anmeldung als „salazar“',
      'service-disable': 'Webserver-Dienst wird deaktiviert',
      'service-query': 'Status des Webservers abgefragt',
      'psexec-remote': 'PsExec führt einen Befehl auf SQL01 aus',
      'psexec-local': 'PsExec startet lokal den Editor',
      'ps-remoting': 'PowerShell-Befehl auf einem anderen Server',
      'task-create': 'Neue geplante Aufgabe beim Anmelden',
      'run-key': 'Programm trägt sich in den Autostart ein',
      'explorer-key': 'Dateiendungen im Explorer eingeblendet',
      'web-script': 'Webserver legt eine Skriptdatei ab',
      'web-photo': 'Webserver speichert ein hochgeladenes Foto',
      'web-union': 'SQL-Befehl in der Adresse der Website',
      'web-search': 'Websuche nach „credit union“',
      nmap: 'Netzwerk mit Nmap durchsucht',
      'net-domain': 'Liste der Domänen-Administratoren abgefragt',
      'net-use': 'Netzlaufwerk verbunden',
    },
    sources: {
      sysmon1: 'Sysmon, Ereignis 1: Prozess gestartet',
      sysmon11: 'Sysmon, Ereignis 11: Datei angelegt',
      sysmon13: 'Sysmon, Ereignis 13: Registrierung geändert',
      security4663: 'Windows-Sicherheitsprotokoll, Ereignis 4663: Zugriff auf Datei',
      mssql18456: 'SQL Server, Ereignis 18456: Anmeldung fehlgeschlagen',
      iis: 'IIS-Zugriffsprotokoll',
    },
    event: 'Ereignis',
    editHint: 'Alle Werte lassen sich ändern. Die Regeln werden sofort neu geprüft.',
    reset: 'Werte zurücksetzen',
    verdict: {
      fires: 'Regel {id} schlägt an',
      none: 'Keine Regel schlägt an',
      level: 'Stufe {level}, {severity}',
      medium: 'mittel',
      high: 'hoch',
      critical: 'kritisch',
      original: 'In der Fassung von 2025 hängen alle 14 Regeln an Regel 657. Sie meldet, dass Wazuh selbst eine Gegenmaßnahme ausgeführt hat. Ein Windows-Ereignis kommt dort nie an, deshalb wird keine Bedingung überhaupt geprüft.',
      closest: 'Am nächsten kommt Regel {id}: {name}',
      nothingClose: 'Von den Regeln für diese Art von Ereignis trifft keine einzige Bedingung zu.',
    },
    condition: {
      met: 'trifft zu',
      unmet: 'trifft nicht zu',
      exception: 'Ausnahme greift nicht',
      exceptionUnmet: 'Ausnahme greift',
      parent: 'Grundregel {id} von Wazuh',
      empty: 'leer',
    },
    chain: {
      title: 'Was danach geschähe',
      none: 'Keine Meldung, also auch kein Workflow und kein Fall.',
      wazuh: 'Meldet Regel {id} mit Stufe {level} an Shuffle.',
      shuffle: 'Der Workflow übernimmt die Angaben aus der Meldung.',
      file: 'Shuffle fragt nach dem Hash von {file}. Hier wird nichts gesendet und keine Antwort erfunden.',
      noFile: 'Entfällt: Das Ereignis nennt kein gestartetes Programm.',
      thehive: 'Ein Fall mit diesen Angaben wird angelegt:',
      caseTitle: 'Titel',
      severity: 'Schweregrad',
      tags: 'Schlagwörter',
    },
    versions: {
      title: 'Die erste Fassung erkannte nichts',
      text: 'Jedes Feld steht für eine Regel. Hell ist es, wenn die Regel mindestens einen ihrer Testfälle meldet. Geprüft wurde mit {events} synthetischen Ereignissen im echten Regelwerk von Wazuh {wazuh}, nicht im Browser.',
      original: 'Fassung 2025',
      renumbered: 'nur die Grundregel getauscht',
      corrected: 'korrigierte Fassung',
      hit: 'erkennt',
      miss: 'erkennt nicht',
    },
    rules: {
      title: 'Was an jeder Regel falsch war',
      text: 'Bei allen 14 Regeln fehlte die richtige Grundregel. Außerdem fehlten in den Beschreibungen Klammern, sodass Wazuh statt des Werts nur den Feldnamen anzeigte. Dazu kommen diese Fehler:',
      before: '2025',
      now: 'Korrigiert',
      show: 'Regel {id} im Wortlaut',
      items: {
        '100010': { name: 'Werkzeuge zum Auslesen von Passwörtern', before: 'Suchte ProcDump und PsExec mit der Endung „.exe“. In den Programmdaten heißen sie „procdump“ und „psexec.c“.', now: 'Vergleicht den genauen internen Namen. Eine Umbenennung der Datei hilft nicht.' },
        '100011': { name: 'Vorbereitung von Ransomware', before: 'Suchte Dateinamen wie „ryuk.exe“. Echte Schadsoftware lässt sich beliebig umbenennen.', now: 'Achtet auf das Löschen von Sicherungen, einen typischen Schritt vor der Verschlüsselung.' },
        '100020': { name: 'Zugriff auf Patientendaten', before: 'Nutzte ein Feld, das es nur gibt, wenn eine Datei angelegt wird. Gelesene Akten wären nie aufgefallen.', now: 'Nutzt die Dateiüberwachung von Windows. Die Klinik-Anwendung selbst ist ausgenommen.' },
        '100021': { name: 'Patientendaten über die Befehlszeile', before: 'Erwartete den Exportbefehl immer vor dem Tabellennamen. „bcp … out“ fehlte.', now: 'Die Reihenfolge ist egal, bcp und Umleitungen in Dateien sind dabei.' },
        '100030': { name: 'Anmeldung mit oft probierten SQL-Kontonamen', before: 'Suchte das SQL-Konto beim Start des Datenbankprogramms, wo es nie steht. „sa“ traf auch auf „salazar“ zu.', now: 'Liest fehlgeschlagene Anmeldungen aus dem SQL-Server-Protokoll und vergleicht den ganzen Namen.' },
        '100031': { name: 'Wichtige Dienste angehalten', before: 'Suchte „IIS“, der Dienst heißt aber W3SVC. Auch das Starten hätte Alarm ausgelöst.', now: 'Kennt die echten Dienstnamen und meldet nur Anhalten, Löschen und Deaktivieren.' },
        '100040': { name: 'PsExec auf einem anderen Rechner', before: 'Übersah PsExec64. Wazuh verdoppelt umgekehrte Schrägstriche, deshalb hätte jeder lokale Pfad als Fernzugriff gegolten.', now: 'Erkennt beide Varianten und sucht eine Rechnerangabe wie \\\\SQL01.' },
        '100041': { name: 'PowerShell auf anderen Rechnern', before: 'Kannte nur die alte powershell.exe.', now: 'Berücksichtigt auch PowerShell 7 und New-PSSession.' },
        '100050': { name: 'Neue geplante Aufgabe', before: 'Bis auf die Grundregel richtig.', now: 'Nur der Schalter „create“ zählt, nicht ein Wort, das so beginnt.' },
        '100051': { name: 'Eintrag im Autostart', before: 'Sah nur Einträge, die mit reg.exe gemacht werden.', now: 'Achtet auf die Änderung in der Registrierung, egal welches Programm sie macht.' },
        '100060': { name: 'Webserver schreibt Skripte', before: 'Achtete nur auf Konfigurations- und Sicherungsdateien. Abgelegte Skripte fehlten.', now: 'Erkennt auch Skripte wie .aspx und prüft das Ende des Dateinamens.' },
        '100061': { name: 'SQL-Injection', before: 'Suchte SQL-Befehle in der Befehlszeile des Webservers. Anfragen aus dem Netz stehen dort nicht.', now: 'Liest die Adressen aus dem Zugriffsprotokoll.' },
        '100070': { name: 'Netzwerk-Scanner', before: 'Verglich nur das Ende des Namens: „WinMap.exe“ hätte als Nmap gegolten.', now: 'Vergleicht den ganzen Dateinamen und kennt auch ncat.' },
        '100071': { name: 'Konten der Domäne aufgelistet', before: 'Erwartete auch bei PowerShell den Schalter „/domain“, den es dort nicht gibt.', now: 'Kennt zusätzlich die PowerShell-Befehle für Active Directory.' },
      },
    },
    sections: [
      {
        heading: 'Was echt ist und was simuliert',
        paragraphs: [
          'Echt sind die Regeln und ihre Prüfung: Alle {events} Testereignisse liefen durch das Auswertungsprogramm von Wazuh {wazuh}. Der Browser bildet nur diese 14 Regeln nach und kommt bei jedem Testereignis zum selben Ergebnis.',
          'Simuliert sind die Ereignisse, Shuffle, VirusTotal und TheHive. Die Seite sendet nichts und fragt keinen Dienst ab. MedCare ist ein erfundenes Unternehmen.',
        ],
      },
      {
        heading: 'Was die Regeln nicht leisten',
        paragraphs: [
          'Eine Meldung ist ein Hinweis und kein Beweis: Eine Befehlszeile zeigt, was versucht wurde, nicht ob es gelang. Auch Administratoren nutzen PsExec, und wer die internen Angaben eines Programms fälscht, umgeht den Namensvergleich.',
          'Die Regeln sehen nur, was protokolliert wird: Sysmon muss installiert und die Überwachung der Patientenordner eingeschaltet sein. Was ein Formular per POST sendet, steht nicht im Zugriffsprotokoll.',
          'Wazuh bringt selbst Tausende Regeln mit. Eine davon kann mit höherer Stufe zuerst anschlagen; das bildet die Simulation nicht ab. Die Testereignisse sind selbst geschrieben und sagen nichts über eine Erkennungsrate im Betrieb.',
        ],
      },
    ],
    privacyLink: 'Datenschutz',
    meta: [
      { term: 'Zeitraum', value: '08/2025 – 11/2025 (Teamprojekt, UANL), Regeln korrigiert 12/2026' },
      { term: 'Regelwerk', value: '14 Regeln für Wazuh 4.12, zugeordnet zu MITRE ATT&CK' },
      { term: 'Protokolle', value: 'Sysmon, Windows-Sicherheit, SQL Server, IIS' },
      { term: 'Technik', value: 'Wazuh, Python, JavaScript' },
    ],
  },
  privacy: {
    title: 'Datenschutzerklärung',
    metaDescription:
      'Datenschutzerklärung: keine Cookies, kein Tracking, keine Analyse-Dienste – Hosting über Vercel, Kontakt ausschließlich per E-Mail.',
    updated: 'Stand: Dezember 2026',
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
          'In den Demos zur Spam-Erkennung und zu den SOC-Regeln wird der eingegebene Text ausschließlich in Ihrem Browser verarbeitet. Er wird weder übertragen noch gespeichert.',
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
          'Die verlinkte Shop-Demo (tienda-videojuegos-demo.vercel.app) betreibe ich selbst, ebenfalls bei Vercel. Beim Einstieg setzt sie ein technisch notwendiges Sitzungs-Cookie (24 Stunden). Beim Einstieg als Kunde werden ein zufällig erzeugter, fiktiver Besucher sowie Warenkorb, Wishlist und Testbestellungen in einer Datenbank bei TiDB Cloud (Region Frankfurt) gespeichert. Ein täglicher Löschlauf entfernt alle Besucher, die älter als 24 Stunden sind, samt diesen Daten. Persönliche Angaben sind nicht nötig.',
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
