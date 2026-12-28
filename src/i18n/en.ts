import type { Dict } from './types';
import { REPOS } from './shared';

export const en: Dict = {
  meta: {
    title: 'Alain Tolentino – Software & Web Engineering · Internship from March 2027',
    description:
      'Portfolio of Alain Josué Tolentino Ibarra: DAAD-KOSPIE scholar at TU Dresden, B.Sc. Software Technology Engineering (German grade 1.3). Available for a 5–6 month mandatory internship starting late March 2027.',
    ogLocale: 'en_US',
    ogAlt: 'Alain Josué Tolentino Ibarra – DAAD-KOSPIE Scholar @ TU Dresden | Web & Software Engineering',
  },
  sections: { projects: 'projects', about: 'about', journey: 'journey', stack: 'skills', contact: 'contact' },
  nav: {
    skip: 'Skip to content',
    labels: { projects: 'Projects', about: 'About', journey: 'Background', stack: 'Skills', contact: 'Contact' },
    toDark: 'Dark',
    toLight: 'Light',
    themeHint: 'switch theme',
    switchTo: 'Deutsch',
    home: 'Home',
    primary: 'Main navigation',
  },
  hero: {
    name: ['Alain Josué', 'Tolentino Ibarra'],
    lead:
      'I study Software Technology Engineering at UANL in Monterrey (GPA 94.9 / 100, German grade 1.3) and am a DAAD-KOSPIE scholar at the Faculty of Computer Science, TU Dresden.',
    cvDe: 'Lebenslauf (DE, PDF)',
    cvEn: 'Resume (EN, PDF)',
    photoAlt: 'Portrait photo of Alain Josué Tolentino Ibarra',
  },
  copyEmail: { copy: 'Copy email', copied: 'Copied!', srCopied: 'Email address copied!' },
  projects: {
    title: 'Projects',
    intro:
      'Five case studies, six live demos: from full-stack development to quality assurance and cybersecurity. The diagrams are simplified architecture schematics of the actual code.',
    archiveTitle: 'More work',
    listTitle: 'Other university projects',
    figure: 'Fig.',
    labels: { period: 'Period', place: 'Place', type: 'Type', stack: 'Built with', links: 'See it', architecture: 'Architecture and technical details', note: 'Note' },
    cases: [
      {
        id: 'ajschool',
        title: 'The AJ School: Commercial School Web Portal in Production',
        period: '04/2021 – 06/2026, Web release 2026',
        place: 'Reynosa, Mexico',
        badge: 'Client project, in production',
        margin: 'I taught English at this school myself, at B2 and C1 level.',
        caption: 'Home page of The AJ School in December 2026.',
        role: 'Sole developer: responsible for concept, UI/UX design, development and production deployment of the language institute’s commercial web portal – alongside my role as English instructor (B2/C1).',
        architecture:
          'Evolved from an earlier WordPress version to a statically generated, instant-loading Astro architecture with Tailwind CSS; mobile-first information hierarchy for courses and levels, persistence via Firebase (NoSQL) and form capture via Formspree.',
        outcome:
          'Less friction when checking course schedules and levels on a phone: online course inquiries and projected enrollments increased by an estimated 15%.',
        metric: 'Estimated growth in online course inquiries and projected enrollments: +15%.',
        stack: ['Astro', 'Tailwind CSS', 'HTML5', 'CSS3', 'JavaScript', 'Firebase (NoSQL)', 'Formspree', 'Mobile-first UI/UX'],
        links: [{ kind: 'site', label: 'Live website', href: REPOS.ajschool }],
        note: 'Private repository – production portal of a real institute',
        specsTitle: 'Technical details (publicly visible)',
        specs: [
          'Page structure: Home, About, Courses, Contact, Privacy',
          'Astro with View Transitions (ClientRouter) and bundled /_astro assets',
          'Slider, gallery and event images served from Firebase Storage',
          'Inquiry forms via Formspree – no own server required',
        ],
        shot: 'ajschool',
        shotAlt: 'Home page of The AJ School website with its navigation and a banner announcing open enrolment.',
      },
      {
        id: 'shop',
        title: 'Full-Stack E-Commerce Web Application & Admin CRUD Dashboard',
        period: '11/2024 – 08/2025',
        place: 'UANL, Mexico, Team project',
        badge: 'University project',
        margin: 'A purchase runs in a single transaction: if a price or stock level changes, nothing is booked and the cart stays intact.',
        caption: 'Three layers: client, REST API and persistence.',
        role: 'Designed and built a multi-tier web application for an online videogame store that clearly separates the public storefront from a protected admin CRUD dashboard.',
        architecture:
          'React 18 frontend with 13 independent state providers (Context API, e.g. for authentication, cart, wishlist and catalog), combined multi-criteria filtering (min/max price, platform, genre, search) and admin tables built with @tanstack/react-table v8 (column sorting, global filter, pagination) and react-hook-form. RESTful backend in Node.js/Express.js connected to MySQL through a connection pool, JWT authentication in HTTP cookies, bcryptjs password hashing, server-side schema validation with Zod for account and checkout data, and image storage in Cloudinary. The simulated checkout writes order, line items and shipping in one transaction.',
        outcome:
          'Data integrity across 17 relational MySQL tables: Zod validates account and checkout data in the API, and Express middleware trims leading and trailing spaces from all text fields except passwords. Tests cover roles, rollback and stock conflicts and run in CI. Cart and wishlist are stored per user in the database.',
        stack: ['React 18', 'Vite', 'Tailwind CSS', 'TanStack Table v8', 'React Hook Form', 'Node.js', 'Express.js', 'MySQL', 'REST API', 'JWT', 'bcryptjs', 'Zod', 'Cloudinary'],
        links: [
          { kind: 'demo', label: 'Live demo', href: REPOS.shopDemo },
          { kind: 'repo', label: 'Repository on GitHub', href: REPOS.shop },
        ],
        note: 'The live demo is a fictitious store in Spanish: no sign-up, no real payment, and fictitious customer data. Its admin area is read-only.',
        specsTitle: 'Technical details from the code',
        specs: [
          'client/src/context/: 13 providers (AuthContext, CarritoContext, WishlistContext, ProductosContext …)',
          'client/src/pages/crud/: getSortedRowModel, getFilteredRowModel, getPaginationRowModel, globalFilter',
          'server/middlewares/validateToken.js: authRequired guards private routes; requireRole.js reads the role from MySQL on every request',
          'server/setup.js: creates the 17 tables and adds sample data if the store is empty',
          'Live demo: Vercel Functions and TiDB Cloud (MySQL-compatible) over TLS; the server refuses every change except cart, wishlist and test purchases',
          'Secrets via environment variables (.env.example), never in the repository',
        ],
        diagram: 'shop',
        diagramLabels: { store: 'Storefront', storeSub: 'filters, cart, wishlist', admin: 'Admin dashboard', adminSub: 'CRUD, protected', api: 'REST API', apiSub: 'JWT, Zod, bcryptjs', db: 'MySQL', dbSub: '17 tables', img: 'Cloudinary', imgSub: 'product images' },
        diagramTitle: 'Architecture: React client, Express REST API, MySQL and Cloudinary',
        diagramDesc:
          'Three layers: React 18 client with storefront, multi-filter and admin CRUD (TanStack Table, 13 contexts); Express REST API with JWT cookie auth, Zod validation and bcryptjs; persistence in MySQL (17 tables) and media in Cloudinary.',
      },
      {
        id: 'tud',
        title: 'Interactive Web Data Visualization & System Modeling',
        period: 'since 10/2026',
        place: 'Technische Universität Dresden',
        badge: 'University project, in progress',
        margin: 'How a coloured Petri net works: tokens move through transitions from place to place, and their colour carries the data.',
        caption: 'Coloured Petri net with two places and two transitions, simplified.',
        role: 'Hands-on engineering work across my three specialization modules in the winter semester 2026/2027 as a DAAD-KOSPIE scholar at the Faculty of Computer Science, TU Dresden.',
        architecture:
          '(1) UI/UX design and frontend implementation of an interactive, data-driven web infographic in the 60-hour practical portfolio of Web and Multimedia Engineering (INF-25-Ba-PMI-WME); (2) formal modeling and behavioral analysis of concurrent queue systems with Colored Petri Nets (CPN IDE) in Softwaretechnologie II; (3) practical exercises on lexical and syntactic analysis (NFA/DFA, LL/LR parsers, AST) in Compiler Construction.',
        outcome:
          'Turning structured data sets (XML/JSON) and formal concurrency models into clear, accessible representations that can be manipulated directly in the browser – using native web standards (HTML5, CSS3, SVG, JavaScript).',
        stack: ['HTML5', 'CSS3', 'SVG', 'JavaScript (ES6+)', 'XML', 'Colored Petri Nets (CPN IDE)', 'Compiler Construction (AST / Parser)'],
        links: [],
        specsTitle: 'Modules in the winter semester 2026/2027',
        specs: [
          'Web and Multimedia Engineering – 60 h practical portfolio: interactive web infographic',
          'Softwaretechnologie II – Colored Petri Nets: places, transitions, tokens, behavioral analysis',
          'Compiler Construction – scanner/parser: NFA → DFA, LL/LR, abstract syntax trees',
        ],
        diagram: 'tud',
        diagramLabels: { queue: 'queue', a: 'colour A', b: 'colour B' },
        diagramTitle: 'Coloured Petri net',
        diagramDesc:
          'The places P1 and P2 are connected in a loop through the transitions T1 and T2. P1 holds three tokens in two colours, P2 holds one.',
      },
      {
        id: 'soc',
        title: 'Automated Security Operations Center (SOC) for a medical SaaS',
        period: '08/2025 – 11/2025',
        place: 'UANL, Mexico, Team project',
        badge: 'Academic project',
        margin: 'Intended flow: running mimikatz.exe ends in a case file with no manual steps in between.',
        caption: 'Detection and response chain. The company is fictitious.',
        role: 'Design of an end-to-end network security architecture for MedCare, a fictitious medical SaaS company about to launch its web application for remote consultation, diagnosis and prescription. Protection goals: confidentiality, integrity and availability of clinical and administrative data.',
        architecture:
          'A five-component detection and response chain: Sysmon for endpoint telemetry, Wazuh as the SIEM with agents and custom detection rules, Shuffle as the SOAR layer for automated workflows, TheHive for structured case management, and VirusTotal to enrich indicators of compromise. Complemented by network intrusion detection with Snort and Suricata.',
        outcome:
          'Designed as a chain with no manual steps in between: a Wazuh rule triggers a Shuffle workflow that checks the indicator against VirusTotal and opens an enriched case in TheHive. A re-examination in December 2026 showed that the 14 rules of the first version detected none of the test cases. They have been corrected and tested with synthetic events in Wazuh 4.12; the live demo shows both versions.',
        stack: ['Wazuh (SIEM)', 'Shuffle (SOAR)', 'TheHive', 'VirusTotal', 'Sysmon', 'Snort', 'Suricata', 'MITRE ATT&CK', 'NIST', 'SQL Server'],
        links: [{ kind: 'demo', label: 'Live demo', href: '/en/demos/soc-rules/' }],
        specsTitle: 'Documentation produced',
        specs: [
          'Technical SOC documentation: role, behaviour and interaction of every component',
          'Implementation plan for the corporate environment, including protection goals',
          'Detection rules and automated response workflows',
        ],
        note: 'Academic project with a fictitious company; the report contains third-party data and is therefore not published.',
        diagram: 'soc',
        diagramLabels: { sysmon: 'endpoint telemetry', wazuh: 'SIEM, custom rules', shuffle: 'workflow', thehive: 'documented case', ioc: 'indicator is checked' },
        diagramTitle: 'SOC detection and response chain',
        diagramDesc:
          'Sysmon reports to Wazuh, Wazuh triggers a workflow in Shuffle, Shuffle opens the case in TheHive. In between, Shuffle queries VirusTotal and receives an answer.',
      },
      {
        id: 'qa',
        title: 'Quality assurance: unit testing, coverage, static analysis & API verification',
        period: '2025 – 2026',
        place: 'TU Dresden & UANL',
        badge: 'Academic project',
        margin: 'All 9 tests pass, and every line and branch of the list is covered.',
        caption: 'Test volume, drawn to scale, and the quality chain in the Maven project.',
        role: 'Two complementary pieces of work on software quality: finding and fixing the defects of a broken data structure at TU Dresden, and the systematic verification of a mobile application with its own REST API at UANL.',
        architecture:
          'At TU Dresden (Softwaretechnologie II), a provided, faulty linked list in Java, repaired using Maven and a four-stage quality chain: JUnit Jupiter for unit tests, AssertJ for readable assertions, JaCoCo for code coverage and SpotBugs for static defect analysis. At UANL (Software Verification and Validation), test design and execution for an Android application with its own REST API, verified with Postman.',
        outcome:
          'More test code than implementation: 107 lines of tests against 81 lines of production code, a ratio of roughly 1.3 to 1. All 9 tests pass; JaCoCo reports 100% line and branch coverage for the list. For the mobile application, the deliverables included a technical manual and a user manual alongside the test cases.',
        stack: ['Java', 'Maven', 'JUnit Jupiter', 'AssertJ', 'JaCoCo', 'SpotBugs', 'Playwright', 'Postman', 'REST API', 'Android'],
        links: [
          { kind: 'repo', label: 'Test suite of this site', href: REPOS.portfolioTests },
          { kind: 'demo', label: 'Engineering note: CLS 0.502 → 0', href: '/en/notes/layout-shift/' },
        ],
        specsTitle: 'Verification techniques applied',
        specs: [
          'Unit tests covering edge cases and failure paths (JUnit Jupiter, AssertJ)',
          'Coverage measured inside the Maven build (JaCoCo) and static analysis on demand (SpotBugs)',
          'Functional, load and compatibility testing, plus API verification with Postman',
          'This site: 79 end-to-end tests (Playwright), each on desktop and mobile, covering language parity, keyboard access, theming, SEO, privacy and no-JavaScript operation – executed in CI on every push',
        ],
        note: 'The UANL project report contains personal data of team members and is therefore not published.',
        diagram: 'qa',
        diagramLabels: { tests: '107 lines of tests', impl: '81 lines of implementation', unit: 'unit tests', assert: 'assertions', coverage: 'coverage', static: 'static analysis' },
        diagramTitle: 'Quality chain in the Maven project and test volume',
        diagramDesc:
          'Two bars at the same scale: 107 lines of tests and 81 lines of implementation. Below them the four steps of the quality chain: JUnit, AssertJ, JaCoCo and SpotBugs.',
      },
    ],
    privacyNote:
      'Security & privacy note (GDPR): the public demos and repositories were audited in November 2026 – credentials moved to environment variables, third-party personal data removed and an anonymized showcase demo published.',
    archive: [
      {
        id: 'boardgame',
        title: 'Agile Educational Board Game Web App & Software Quality Assurance',
        period: '10/2024 – 08/2025',
        place: 'UANL, Mexico, Scrum team',
        summary:
          'Frontend architecture and responsive UI/UX design of an interactive educational board game web app built in agile sprints (Scrum). In a team project for a 3D virtual campus tour my role was Software QA: functional, performance and hardware compatibility testing, including bug documentation.',
        facts: ['Dice, player tokens and quiz questions', 'Board drawn with Canvas 2D', 'Sound effects via the Web Audio API', 'Game state in localStorage'],
        stack: ['JavaScript (ES6+)', 'HTML5', 'CSS3', 'Responsive UI/UX', 'Scrum', 'Software testing (QA)'],
        links: [
          { kind: 'demo', label: 'Live demo', href: REPOS.boardGameDemo },
          { kind: 'repo', label: 'GitHub', href: REPOS.boardGame },
        ],
        shot: 'boardgame',
        shotAlt: 'Screenshot of the educational board game Pensamiento Fimeño',
      },
      {
        id: 'sisdon',
        title: 'SISDON: Database-Backed Sales, Inventory & POS System',
        period: '02/2024 – 08/2024',
        place: 'UANL, Mexico, Team project',
        summary:
          'Desktop system for the digital management of inventory, customers, employees and point of sale (POS) for a local business. Selected for presentation at FIME’s 25th Institutional Projects Colloquium.',
        facts: [
          'CRUD via OleDb on MS Access',
          'Real-time input validation with lambda delegates and regular expressions (Regex)',
          'POS module with stage-based state control of the form sections',
          'Automatic stock deduction and invoice/ticket printing (PrintDocument)',
        ],
        stack: ['C# (.NET Framework 4.7.2)', 'Windows Forms', 'ADO.NET (OleDb)', 'SQL / MS Access', 'PrintDocument'],
        links: [{ kind: 'repo', label: 'GitHub', href: REPOS.sisdon }],
      },
      {
        id: 'sustainability',
        title: 'Modular Sustainability Web Platform & 1st Place “TigreHacks 2023” Hackathon',
        period: '10/2023, 03/2024',
        place: 'Monterrey, Mexico',
        summary:
          'Multi-page study platform on sustainable development with 8 chapters, dynamic dropdown menus and consistent navigation. Plus 1st place at the TigreHacks 2023 hackathon: a working prototype for dynamic traffic-light phase optimisation using camera-based object detection in Python with OpenCV (Haar cascades), plus a separate web view of the traffic light – I contributed to the system concept, the control logic and the final pitch.',
        facts: ['10/2023: TigreHacks 2023 – 1st place (team project)', '03/2024: platform with 8 chapters in 2 units'],
        stack: ['HTML5', 'Tailwind CSS', 'JavaScript (DOM)', 'System concept & prototyping'],
        links: [
          { kind: 'demo', label: 'Live demo', href: REPOS.sustainabilityDemo },
          { kind: 'repo', label: 'GitHub', href: REPOS.sustainability },
        ],
        shot: 'sustainability',
        shotAlt: 'Screenshot of the study platform Ambiente y Sustentabilidad',
      },
      {
        id: 'lstm',
        title: 'Spam detection with an LSTM network',
        period: '2025, retrained 12/2026',
        place: 'UANL, Mexico, Artificial Neural Networks, Team project',
        summary:
          'A bidirectional LSTM network that detects spam in English text messages. It began as a team project and was retrained and re-evaluated on cleaned data in 2026. The live demo runs directly in the browser, without external libraries and without sending the text anywhere.',
        facts: ['Nearly identical messages removed before splitting; tested on 737 unseen messages', 'Mean F1 of 0.929; TF-IDF with logistic regression reaches 0.944', 'Inference in hand-written JavaScript, matching Keras'],
        stack: ['Python', 'TensorFlow / Keras', 'scikit-learn', 'NumPy', 'Jupyter', 'JavaScript'],
        links: [{ kind: 'demo', label: 'Live demo', href: '/en/demos/spam-detection/' }],
      },
      {
        id: 'wme',
        title: 'Interactive web infographic "Europe\u2019s hidden natural wonders"',
        period: '10/2026 – 12/2026',
        place: 'TU Dresden, Web and Multimedia Engineering',
        summary:
          'Ongoing 60-hour practical portfolio at the Faculty of Computer Science: from requirements analysis and layout design to a hand-written, data-driven infographic built on native web standards, with no framework. Alongside it, exercises on SVG layouts, DOM scripting and transforming XML user data into HTML output.',
        facts: ['Requirements specification and design written in German', 'Category-based content navigation with media integration', 'XML processing into structured HTML output'],
        stack: ['HTML5', 'CSS3', 'SVG', 'JavaScript (ES6+)', 'XML'],
        links: [],
        shot: 'wme',
        shotAlt:
          'Screenshot of the infographic “Europe’s hidden natural wonders”: tourism density index as a bar chart and a geographic overview map with seven locations.',
      },
    ],
  },
  about: {
    title: 'About',
    paragraphs: [
      'I build modern web applications, turning functional requirements into clean, responsive interfaces (React, Astro, JavaScript ES6+, Tailwind CSS, HTML5/CSS3, SVG) connected to structured backend services (Node.js, Express.js, REST APIs, MySQL, Firebase).',
      'I enjoy the moment an empty file turns into something that solves a real problem. I like breaking requirements down into small, verifiable steps – and caring about both: a clean data structure and an interface that is right down to the last pixel.',
      'I built the foundations in Mexico – as a bilingual programming technician at IIES and now in my 9th semester of Software Technology Engineering at UANL (94.9 / 100, equivalent to 1.3). Since 2026 I continue as a DAAD-KOSPIE scholar at TU Dresden.',
      'Teaching English at B2/C1 level (Cambridge TKT Module 2, Band 3) taught me to plan content in a structured way and explain it clearly. The intensive German B2 course at interDaF (Universität Leipzig) adds to that.',
      'It helps me document code, work in Scrum sprints and communicate in international teams – in English and German.',
    ],
    benchTitle: 'This semester at TU Dresden',
    modules: [
      { code: 'WME', name: 'Web and Multimedia Engineering', focus: 'Interactive web infographic, 60 h practical portfolio' },
      { code: 'SWT II', name: 'Softwaretechnologie II', focus: 'Colored Petri Nets (CPN IDE), concurrent systems' },
      { code: 'CB', name: 'Compiler Construction', focus: 'Lexical & syntactic analysis, parsers, AST' },
    ],
    interestsTitle: 'Also',
    interests: ['Web design & modern frontend technologies', 'Language learning & cultural exchange', 'Analytical strategy games'],
  },
  journey: {
    title: 'Background',
    eduTitle: 'Education',
    workTitle: 'Work',
    education: [
      {
        period: '10/2026 – exp. 09/2027',
        place: 'Dresden, Germany',
        title: 'Academic Exchange in Computer Science (Informatik)',
        org: 'Technische Universität Dresden, Faculty of Computer Science',
        details: [
          'DAAD-KOSPIE Full Scholarship Fellow: Combined Study and Practice Stays for Engineers (merit-based full scholarship awarded by the DAAD).',
          'Enrolled modules (WS 2026/2027): Web and Multimedia Engineering, Softwaretechnologie II, Compiler Construction.',
        ],
      },
      {
        period: '08/2022 – exp. 12/2027',
        place: 'Monterrey, Mexico',
        title: 'Bachelor of Science in Software Technology Engineering',
        org: 'Universidad Autónoma de Nuevo León (UANL), FIME',
        details: ['GPA: 94.9 / 100 (German grade 1.3 – “sehr gut” / very good).', '9th semester (standard duration: 10 semesters).'],
      },
      {
        period: '07/2026 – 09/2026',
        place: 'Leipzig, Germany',
        title: 'Intensive German Language Course (Certified Level B2 CEFR)',
        org: 'interDaF e. V. at the Herder-Institut of Universität Leipzig',
        details: ['Three-month full-time intensive preparation program for university studies in Germany (funded by the DAAD).'],
      },
      {
        period: '08/2019 – 07/2022',
        place: 'Reynosa, Mexico',
        title: 'Technical High School Diploma & Bilingual Programming Technician',
        org: 'Instituto Internacional de Estudios Superiores (IIES)',
        details: ['Certified Bilingual Programming Technician: software development, OOP, relational databases.'],
      },
    ],
    experience: [
      {
        period: '04/2021 – 06/2026',
        place: 'Reynosa, Mexico',
        title: 'Web Platform Developer & English Instructor (CEFR B2/C1)',
        org: 'The AJ School (Language Institute)',
        details: [
          'Independently designed, built and deployed the school’s responsive web portal with Astro, Tailwind CSS, HTML5/CSS3, Firebase (NoSQL) and Formspree; an estimated +15% online course inquiries and projected enrollments.',
          'Planned and delivered structured English courses at B2 and C1 level.',
        ],
      },
      {
        period: '12/2025 – 05/2026',
        place: 'Monterrey, Mexico',
        title: 'IT & Systems Assistant (University Social Service)',
        org: 'General Coordination of Administration & Systems – FIME, UANL',
        details: ['Structured troubleshooting of workstations and networks, maintenance of internal administrative databases and technical documentation.'],
      },
      {
        period: '03/2022 – 06/2022',
        place: 'Reynosa, Mexico',
        title: 'Projects Administration Assistant (Intern)',
        org: 'Petróleos Mexicanos (PEMEX)',
        details: ['Recorded, validated and analyzed procedural records in a legal database (MS Excel) and compiled standardized progress reports.'],
      },
      {
        period: '07/2021 – 08/2021',
        place: 'Reynosa, Mexico',
        title: 'Project Engineering Assistant (Intern)',
        org: 'Secretaría de Agricultura y Desarrollo Rural (SAGARPA)',
        details: ['Reviewed technical project documentation, tracked approval workflows and updated cost estimates.'],
      },
    ],
  },
  stack: {
    title: 'Skills',
    blocks: [
      {
        title: 'Core focus & good proficiency',
        note: 'Modern web development',
        items: ['HTML5', 'CSS3', 'Tailwind CSS', 'JavaScript (ES6+)', 'React', 'Astro', 'Node.js', 'Express.js', 'RESTful APIs', 'SQL (MySQL)', 'NoSQL (Firebase)', 'Responsive UI/UX design', 'SVG'],
      },
      {
        title: 'Foundational knowledge',
        note: 'Coursework & academic projects',
        items: ['TypeScript', 'C# (.NET)', 'Java', 'C', 'C++', 'Python (basics)', 'XML', 'MS Access', 'Petri Nets (CPN IDE)'],
      },
      {
        title: 'Tools & practices',
        note: 'Way of working',
        items: ['Git', 'GitHub', 'Visual Studio Code', 'Linux basics (WSL2, VirtualBox)', 'OOP', 'Scrum', 'Software quality assurance (testing)'],
      },
    ],
    pillarsTitle: 'Way of working',
    pillars: [
      { title: 'Structured execution & fast ramp-up', text: 'GPA 94.9 / 100 (German grade 1.3) and quick adaptation to new frameworks and modules at TU Dresden.' },
      { title: 'Initiative & reliability', text: 'Independently built and deployed the production web portal for The AJ School.' },
      { title: 'Intercultural teamwork & communication', text: 'Agile Scrum projects, TigreHacks 2023 (1st place) and teaching B2/C1 English courses.' },
    ],
    languagesTitle: 'Languages',
    languages: [
      { name: 'Spanish', level: 'Native', detail: '' },
      { name: 'English', level: 'C1', detail: 'Full professional proficiency' },
      { name: 'German', level: 'B2', detail: 'Good working proficiency, spoken and written' },
    ],
    certsTitle: 'Certifications',
    certs: [
      { name: 'Meta Front-End Developer Professional Certificate', date: '08/2024', issuer: 'Coursera – React, JavaScript, HTML5/CSS3, Git, UI/UX' },
      { name: 'interDaF German Language Certificate – Level B2 CEFR', date: '09/2026', issuer: 'Herder-Institut of Universität Leipzig' },
      { name: 'Cambridge TKT – Module 2, Band 3', date: '10/2024', issuer: 'Cambridge University Press & Assessment' },
    ],
    awardsTitle: 'Honors & awards',
    awards: [
      'DAAD-KOSPIE Full Scholarship (2026/2027)',
      '1st place at the TigreHacks 2023 hackathon',
      'Presenter at FIME’s 25th Institutional Projects Colloquium (UANL)',
    ],
  },
  contact: {
    title: 'Contact',
    lead: 'Open to a mandatory internship from late March 2027.',
    text: 'I would be glad to hear from you – and to discuss my background in a personal or virtual interview. I reply in English or German.',
    cvTitle: 'CV',
    cvNote: 'Public, GDPR-optimized versions: without street address, phone number or date of birth.',
    profilesLabel: 'Profiles',
    factsTitle: 'Key facts for HR',
    facts: [
      {
        term: 'Period & scope',
        value:
          'Late March / early April to August/September 2027 – five to six months full-time (40 hrs/week), with no parallel coursework. The exact start date follows your job posting.',
      },
      {
        term: 'Minimum wage',
        value:
          'Exempt from the statutory minimum wage under § 22 (1) sentence 2 no. 1 MiLoG: UANL officially certifies a six-month internship prescribed by the study regulations, which I have not yet completed.',
      },
      {
        term: 'Work permit',
        value:
          'German national visa under § 16b AufenthG with supplementary sheet: up to 140 full working days per calendar year, with no additional approval from the Federal Employment Agency.',
      },
      {
        term: 'Funding & insurance',
        value:
          'DAAD-KOSPIE scholarship from 1 October 2026 to 31 July 2027, including health, long-term care, accident and liability insurance.',
      },
    ],
    factsNote:
      'I am happy to provide the supporting documents on request: the UANL MiLoG confirmation, the supplementary sheet to my visa and the DAAD funding confirmation.',
  },
  footer: { rights: 'Alain Josué Tolentino Ibarra', built: 'Astro, no cookies or tracking', privacy: 'Privacy', top: 'Back to top' },
  note: {
    linkLabel: 'Note on layout shift',
    title: 'A Cumulative Layout Shift of 0.502: diagnosis and fix on this site',
    metaDescription:
      'How I brought this site’s Cumulative Layout Shift from 0.502 down to 0: diagnosis through the Lighthouse audit, a failed preload attempt, and hand-written @font-face rules with font-display: optional.',
    lead:
      'This site loaded fast and still scored only 79 on performance. The cause was not load time but font metrics. A debugging session in three steps.',
    back: 'Back to home',
    update:
      'Update: this note describes the site before the redesign in late December 2026. Since then it has used a single typeface (Archivo), embedded in the stylesheet. That way it is there from the first paint, even on a slow connection.',
    meta: [
      { term: 'Stack', value: 'Astro 7, Tailwind 4, TypeScript' },
      { term: 'Measured with', value: 'Lighthouse 13' },
      { term: 'Updated', value: 'December 2026' },
    ],
    sections: [
      {
        heading: 'Starting point and measurements',
        paragraphs: [
          'This portfolio is a static site built with Astro 7 and Tailwind 4. For GDPR reasons it uses no external font services; all three typefaces – Plus Jakarta Sans, Inter Variable and JetBrains Mono – are self-hosted.',
          'A Lighthouse run on the desktop profile exposed a clear problem despite consistently short load times. FCP and LCP were both 0.5 s and TBT was 0 ms. Even so the page scored only 79 on performance, caused by a Cumulative Layout Shift of 0.502. The mobile profile told a different story: a CLS of 0.059 and a performance score of 98.',
          'To rule out a one-off measurement outlier I repeated the desktop run three times. At 0.502, 0.503 and 0.499 the finding reproduced reliably.',
        ],
      },
      {
        heading: 'Diagnosis',
        paragraphs: [
          'The Lighthouse “layout-shifts” audit attributed the shift unambiguously to a single entry: “Web font loaded”. Looking at the CSS showed why: the site shipped 13 @font-face declarations, every one of them with font-display: swap and without any preloading.',
          'The effect was strongest on the main heading. It uses Plus Jakarta Sans at font-weight 800 with a font-size that grows via clamp() up to 4.4 rem. As soon as the web font loaded and replaced the system fallback, the heading’s footprint changed and moved the layout substantially. On the desktop, where the heading reaches its full size, that jump was severe; on mobile the shift stayed correspondingly small.',
        ],
      },
      {
        heading: 'First attempt: preloading had no effect',
        paragraphs: [
          'My first approach targeted arrival time: I preloaded the three WOFF2 files visible on initial render so they would be available earlier.',
          'It changed the measurement almost not at all – desktop CLS stayed at 0.498. That narrowed the cause considerably. What mattered was not when the font files arrive but the difference in font metrics between the system fallback and the loaded web font. As long as font-display: swap schedules a later exchange, that metric difference inevitably propagates into the layout.',
        ],
      },
      {
        heading: 'Hand-written @font-face rules with font-display: optional',
        paragraphs: [
          'The actual fix was to stop importing the ready-made @fontsource stylesheets and declare the @font-face rules by hand. That exposed two levers: unicode-range now limits every rule to the latin subset, and font-display is set to optional instead of swap. The preloading of the three visible WOFF2 files was kept.',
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
        codeCaption: 'The final declaration for the main heading typeface.',
      },
      {
        heading: 'Result and a deliberate trade-off',
        paragraphs: [
          'Restricting the rules to the latin subset reduced the payload from 13 subsets to 7 files. In the follow-up measurements against production, CLS dropped to 0 on both desktop and mobile, and the performance score reached 100 in both profiles.',
          'font-display: optional comes with a clear limitation: on very slow connections the system font stays in place for that visit and no later exchange happens. I accept that trade-off in favour of a stable layout. Thanks to preloading, the case almost never occurs.',
        ],
      },
    ],
    table: {
      caption: 'Measurements before and after (Lighthouse, desktop profile)',
      head: ['Metric', 'Before', 'After'],
      rows: [
        ['Performance', '79', '100'],
        ['Cumulative Layout Shift', '0.502', '0'],
        ['Font files served', '13', '7'],
        ['First Contentful Paint', '0.5 s', '0.5 s'],
      ],
    },
    footnote:
      'All figures come from my own Lighthouse runs against the published site, not against the development server. The desktop measurement was repeated three times.',
  },
  spamDemo: {
    back: 'Alain Tolentino’s portfolio',
    title: 'Spam detection with an LSTM network, live in your browser',
    metaDescription: 'Live demo: a bidirectional LSTM network detects spam in English text messages directly in the browser, with an honest evaluation and clear limits.',
    heading: 'Is this spam?',
    lead: 'Write an English text message. A small neural network decides whether it sounds like spam. It runs on your device: your text is not sent anywhere.',
    noScript: 'The demo needs JavaScript because the network runs in your browser. The evaluation and the limits of the model are described below.',
    inputLabel: 'English message',
    keyHint: 'Enter checks, Shift + Enter starts a new line.',
    inputHint: 'Up to 480 characters; the network reads the first 120 words and punctuation marks.',
    placeholder: 'Write a message in English',
    contact: 'Unknown number',
    thread: 'Conversation',
    submit: 'Check',
    examplesTitle: 'Examples',
    examples: [
      { label: 'Prize win', text: 'Congratulations! You have won a £500 gift voucher. Call 0909 879 0123 now to claim your prize.' },
      { label: 'Lunch plans', text: 'Hey, are you still coming to lunch today? I\'ll be there at 12:30.' },
      { label: 'Lecture notes', text: 'Can you send me the lecture notes from Tuesday? I missed the second half.' },
      { label: 'Parcel fee', text: 'Your parcel could not be delivered. Please pay the customs fee here: https://parcel-fee.example.com', note: 'This is a typical present-day scam, and the network misses it: messages like this do not occur in the old training data.' },
      { label: '“Hi mum”', text: 'Hi mum, I lost my phone, this is my new number. Can you send me some money?', note: 'This is another scam the network misses: it reads like an ordinary private message, and that is what the network was trained to accept.' },
    ],
    result: {
      spam: 'Sounds like spam',
      ham: 'Does not sound like spam',
      score: 'Score {score} out of 1, spam at {threshold} or above. Not a probability.',
      towards: 'points to spam',
      away: 'points away from spam',
      threshold: 'Threshold',
      unknown: 'The network does not know {unknown} of {total} words and punctuation marks. It was trained on English texts only, so this result is unreliable.',
      empty: 'Please enter a message first.',
      unreadable: 'The network finds no word it can read in this message. It reads Latin letters only.',
      failed: 'The network could not be loaded. Please try again.',
    },
    sections: [
      {
        heading: 'Why it was retrained',
        paragraphs: [
          'The first version, a team project from 2025, reported 97.3% accuracy. A later check showed why: the data files overlapped, and 96.5% of the test messages had also been used for training. That figure measures recognition of known messages, not detection. This model is therefore not shown.',
        ],
      },
      {
        heading: 'How it is measured now',
        paragraphs: [
          'Only one public dataset with a clear origin and licence is used: 5,574 English text messages. Nearly identical messages were reduced to one before splitting. This leaves 4,908, of which 446 are spam.',
          'The vocabulary comes from the training data only, the threshold from the validation data only. Results are measured on 737 messages the network has never seen.',
          'The data contained a trap: 240 legitimate messages, but not a single spam message, included a placeholder left by anonymisation. It would have given the answer away and was replaced by an ordinary number.',
        ],
      },
      {
        heading: 'What the network cannot do',
        paragraphs: [
          'The messages date from 2011 or earlier and come mainly from the United Kingdom and Singapore. The network recognises classic prize draws and premium-rate numbers well. It misses the two present-day scams among the examples. It is a demonstration, not protection against fraud.',
        ],
      },
      {
        heading: 'How it runs in the browser',
        paragraphs: [
          'The computation is written in JavaScript without external libraries, and the weights take up 155 KB. Across all 737 test messages the result differs from the Keras original by less than 0.000001. To find the words that matter, each distinct word is removed from the text once and the score is computed again.',
        ],
      },
    ],
    figure: { title: 'All 737 test messages', text: 'Each small speech bubble is one message the network had never seen before.', caught: 'spam caught', missed: 'spam missed', falseAlarm: 'false alarms', passed: 'correctly let through' },
    table: {
      title: 'Compared with a simpler method',
      caption: 'Results on 737 unseen messages, 67 of them spam',
      head: ['', 'LSTM', 'TF-IDF + logistic regression'],
      precision: 'Precision',
      recall: 'Recall',
      falseAlarms: 'False alarms',
      missed: 'Missed spam',
      f1: 'F1',
      f1Mean: 'F1, mean of five splits',
    },
    tableNote: 'The simpler method does at least as well here: with so few short texts, the LSTM brings no measurable advantage. ± is the standard deviation. For every split, the network was retrained and the threshold chosen again.',
    source: 'Data: SMS Spam Collection by Tiago A. Almeida and José María Gómez Hidalgo, UCI Machine Learning Repository, licence CC BY 4.0, https://doi.org/10.24432/C5CC84. Duplicates were removed and placeholders replaced. No messages from the dataset are published here.',
    privacyLink: 'Privacy',
    meta: [
      { term: 'Period', value: '2025 (team project), retrained 12/2026' },
      { term: 'Network', value: 'Embedding (32), bidirectional LSTM (2 × 32), sigmoid output' },
      { term: 'Size', value: '77,473 parameters in half precision (float16)' },
      { term: 'Built with', value: 'Python, TensorFlow / Keras, scikit-learn, JavaScript' },
    ],
  },
  socDemo: {
    back: 'Alain Tolentino’s portfolio',
    title: 'Testing SOC rules, an interactive simulation',
    metaDescription: 'Interactive simulation: 14 Wazuh rules from a SOC project check Windows events in the browser, with an explanation of why the first version detected nothing.',
    simulation: 'Interactive simulation · synthetic events · no real infrastructure',
    heading: 'Attack or routine?',
    lead: 'Fourteen Wazuh rules check events from a fictitious clinic network. Pick an event, change its values and see which rule fires and why.',
    noScript: 'The simulation needs JavaScript because the rules are checked in your browser. What was wrong with the rules and how they read now is described below.',
    ruleset: { legend: 'Version of the rules', original: '2025', corrected: 'corrected' },
    list: 'Events',
    count: '{hits} of {total} events trigger a rule',
    events: {
      mimikatz: 'Renamed tool for reading out passwords',
      'shadow-delete': 'All shadow copies are deleted',
      'shadow-list': 'Shadow copies are listed',
      'records-copy': 'Patient record read with robocopy',
      'records-app': 'Patient record opened in the clinic application',
      'bcp-export': 'Patient table exported to a file',
      'sql-sa': 'Failed login as “sa”',
      'sql-salazar': 'Failed login as “salazar”',
      'service-disable': 'Web server service is disabled',
      'service-query': 'Status of the web server queried',
      'psexec-remote': 'PsExec runs a command on SQL01',
      'psexec-local': 'PsExec starts Notepad locally',
      'ps-remoting': 'PowerShell command on another server',
      'task-create': 'New scheduled task at logon',
      'run-key': 'Program adds itself to autostart',
      'explorer-key': 'File extensions shown in Explorer',
      'web-script': 'Web server stores a script file',
      'web-photo': 'Web server saves an uploaded photo',
      'web-union': 'SQL command in the website address',
      'web-search': 'Site search for “credit union”',
      nmap: 'Network searched with Nmap',
      'net-domain': 'List of domain administrators requested',
      'net-use': 'Network drive connected',
    },
    sources: {
      sysmon1: 'Sysmon, event 1: process started',
      sysmon11: 'Sysmon, event 11: file created',
      sysmon13: 'Sysmon, event 13: registry changed',
      security4663: 'Windows security log, event 4663: file accessed',
      mssql18456: 'SQL Server, event 18456: login failed',
      iis: 'IIS access log',
    },
    event: 'Event',
    editHint: 'Every value can be changed. The rules are checked again at once.',
    reset: 'Reset values',
    verdict: {
      fires: 'Rule {id} fires',
      none: 'No rule fires',
      level: 'Level {level}, {severity}',
      medium: 'medium',
      high: 'high',
      critical: 'critical',
      original: 'In the 2025 version all 14 rules depend on rule 657. It reports that Wazuh itself has carried out a countermeasure. No Windows event ever gets there, so not a single condition is checked.',
      closest: 'Rule {id} comes closest: {name}',
      nothingClose: 'Of the rules for this kind of event, not a single condition is met.',
    },
    condition: {
      met: 'met',
      unmet: 'not met',
      exception: 'exception does not apply',
      exceptionUnmet: 'exception applies',
      parent: 'Wazuh base rule {id}',
      empty: 'empty',
    },
    chain: {
      title: 'What would happen next',
      none: 'No alert, so no workflow and no case.',
      wazuh: 'Reports rule {id} with level {level} to Shuffle.',
      shuffle: 'The workflow takes the details from the alert.',
      file: 'Shuffle asks about the hash of {file}. Nothing is sent here, and no answer is made up.',
      noFile: 'Skipped: the event does not name a program that was started.',
      thehive: 'A case with these details is opened:',
      caseTitle: 'Title',
      severity: 'Severity',
      tags: 'Tags',
    },
    versions: {
      title: 'The first version detected nothing',
      text: 'Each box is one rule. It is light if the rule reports at least one of its test cases. This was tested with {events} synthetic events in the real rule engine of Wazuh {wazuh}, not in the browser.',
      original: '2025 version',
      renumbered: 'only the base rule replaced',
      corrected: 'corrected version',
      hit: 'detects',
      miss: 'does not detect',
    },
    rules: {
      title: 'What was wrong with each rule',
      text: 'All 14 rules lacked the right base rule. Their descriptions also lacked brackets, so Wazuh showed the name of the field instead of its value. On top of that came these mistakes:',
      before: '2025',
      now: 'Corrected',
      show: 'Full text of rule {id}',
      items: {
        '100010': { name: 'Tools for reading out passwords', before: 'Looked for ProcDump and PsExec with the ending “.exe”. In their program details they are called “procdump” and “psexec.c”.', now: 'Compares the exact internal name. Renaming the file does not help.' },
        '100011': { name: 'Preparation of ransomware', before: 'Looked for file names such as “ryuk.exe”. Real malware can be given any name.', now: 'Watches for deleted backups, a typical step before encryption.' },
        '100020': { name: 'Access to patient data', before: 'Used a field that only exists when a file is created. Records being read would never have shown up.', now: 'Uses the file auditing built into Windows. The clinic application itself is exempt.' },
        '100021': { name: 'Patient data through the command line', before: 'Always expected the export command before the table name. “bcp … out” was missing.', now: 'The order does not matter, and bcp and redirection to a file are covered.' },
        '100030': { name: 'Login with commonly tried SQL account names', before: 'Looked for the SQL account in the start of the database program, where it never appears. “sa” also matched “salazar”.', now: 'Reads failed logins from the SQL Server log and compares the whole name.' },
        '100031': { name: 'Important services stopped', before: 'Looked for “IIS”, but the service is called W3SVC. Starting it would have raised an alarm too.', now: 'Knows the real service names and only reports stopping, deleting and disabling.' },
        '100040': { name: 'PsExec on another computer', before: 'Missed PsExec64. Wazuh doubles backslashes, so any local path would have counted as remote access.', now: 'Recognises both variants and looks for a computer name written like \\\\SQL01.' },
        '100041': { name: 'PowerShell on other computers', before: 'Only knew the old powershell.exe.', now: 'Also covers PowerShell 7 and New-PSSession.' },
        '100050': { name: 'New scheduled task', before: 'Correct except for the base rule.', now: 'Only the switch “create” counts, not a word that starts the same way.' },
        '100051': { name: 'Entry in autostart', before: 'Only saw entries made with reg.exe.', now: 'Watches the change in the registry, whichever program makes it.' },
        '100060': { name: 'Web server writes scripts', before: 'Only watched for configuration and backup files. Scripts placed on the server were missing.', now: 'Also detects scripts such as .aspx and checks the end of the file name.' },
        '100061': { name: 'SQL injection', before: 'Looked for SQL commands in the command line of the web server. Requests from the network do not appear there.', now: 'Reads the addresses in the access log.' },
        '100070': { name: 'Network scanners', before: 'Only compared the end of the name: “WinMap.exe” would have counted as Nmap.', now: 'Compares the whole file name and also knows ncat.' },
        '100071': { name: 'Domain accounts listed', before: 'Expected the switch “/domain” for PowerShell too, where it does not exist.', now: 'Also knows the PowerShell commands for Active Directory.' },
      },
    },
    sections: [
      {
        heading: 'What is real and what is simulated',
        paragraphs: [
          'The rules and their test are real: all {events} test events went through the analysis program of Wazuh {wazuh}. The browser only reproduces these 14 rules and reaches the same result for every test event.',
          'The events, Shuffle, VirusTotal and TheHive are simulated. The page sends nothing and queries no service. MedCare is a fictitious company.',
        ],
      },
      {
        heading: 'What the rules cannot do',
        paragraphs: [
          'An alert is a hint, not proof: a command line shows what was attempted, not whether it worked. Administrators use PsExec too, and anyone who forges the internal details of a program gets past the name check.',
          'The rules only see what is logged: Sysmon has to be installed, and auditing has to be switched on for the patient folders. What a form sends by POST does not appear in the access log.',
          'Wazuh comes with thousands of rules of its own. One of them may fire first with a higher level; the simulation does not cover this. The test events were written for this project and say nothing about a detection rate in operation.',
        ],
      },
    ],
    privacyLink: 'Privacy',
    meta: [
      { term: 'Period', value: '08/2025 – 11/2025 (team project, UANL), rules corrected 12/2026' },
      { term: 'Rules', value: '14 rules for Wazuh 4.12, mapped to MITRE ATT&CK' },
      { term: 'Logs', value: 'Sysmon, Windows security, SQL Server, IIS' },
      { term: 'Built with', value: 'Wazuh, Python, JavaScript' },
    ],
  },
  privacy: {
    title: 'Privacy policy',
    metaDescription:
      'Privacy policy for Alain Tolentino’s application portfolio: no cookies, no tracking, no analytics – hosted on Vercel, contact by e-mail only.',
    updated: 'Last updated: December 2026',
    back: 'Back to home',
    sections: [
      {
        heading: '1. Controller',
        paragraphs: [
          'The controller responsible for data processing on this website within the meaning of the General Data Protection Regulation (GDPR) is: Alain Josué Tolentino Ibarra, email: alain.tolentino@outlook.com.',
          'This website is a private, non-commercial application portfolio.',
        ],
      },
      {
        heading: '2. Hosting and server log files',
        paragraphs: [
          'This website is hosted by Vercel Inc. (USA). When you access the pages, the hosting provider processes technically necessary data in server log files: IP address, date and time of access, requested page, referrer URL, and browser and operating system information.',
          'Processing is based on Art. 6(1)(f) GDPR. The legitimate interest lies in delivering the website securely and reliably. This data is not combined with other data sources.',
          'For transfers to third countries, Vercel relies on the safeguards provided for in the GDPR. More information: https://vercel.com/legal/privacy-policy',
        ],
      },
      {
        heading: '3. No cookies, no tracking, no external fonts',
        paragraphs: [
          'This website sets no cookies, uses no analytics or tracking tools and embeds no third-party content. All fonts are served locally from this website’s own server; no connection to Google Fonts or other CDNs is made.',
          'Your choice of light or dark theme is stored exclusively in your browser’s local storage (localStorage) and is never transmitted. This storage is strictly necessary for the function you explicitly requested (Section 25(2) No. 2 TDDDG) and can be deleted at any time in your browser settings.',
          'In the spam detection and SOC rules demos, the text you enter is processed only in your browser. It is neither transmitted nor stored.',
        ],
      },
      {
        heading: '4. Contact by email',
        paragraphs: [
          'If you contact me by email, the data you provide (email address, name and message content) is used solely to process your inquiry (Art. 6(1)(b) or (f) GDPR). The data is deleted as soon as it is no longer required for this purpose, unless statutory retention obligations apply.',
        ],
      },
      {
        heading: '5. External links',
        paragraphs: [
          'This website contains links to external services (e.g. GitHub, LinkedIn, Netlify). Data is only transferred when you click such a link. The respective providers are responsible for their own data processing.',
          'The linked store demo (tienda-videojuegos-demo.vercel.app) is run by me, also on Vercel. When you enter it, it sets one strictly necessary session cookie (24 hours). When you enter as a customer, a randomly generated, fictitious visitor and its cart, wishlist and test orders are stored in a TiDB Cloud database (Frankfurt region). A daily clean-up removes all visitors older than 24 hours together with this data. No personal details are needed.',
        ],
      },
      {
        heading: '6. Your rights',
        paragraphs: [
          'You have the right of access (Art. 15 GDPR), rectification (Art. 16), erasure (Art. 17), restriction of processing (Art. 18), data portability (Art. 20) and objection (Art. 21). To exercise these rights, simply contact the email address above.',
          'You also have the right to lodge a complaint with a data protection supervisory authority (Art. 77 GDPR).',
        ],
      },
    ],
  },
  notFound: {
    title: 'Page not found',
    text: 'The requested page does not exist or has been moved.',
    back: 'Back to home',
  },
};
