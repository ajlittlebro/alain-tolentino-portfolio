/** Language-independent constants. */
export const PROFILE = {
  email: 'alain.tolentino@outlook.com',
  github: 'https://github.com/ajlittlebro',
  githubHandle: '@ajlittlebro',
  linkedin: 'https://www.linkedin.com/in/alain-tolentinoi/',
  linkedinHandle: 'in/alain-tolentinoi',
} as const;

export const REPOS = {
  shop: 'https://github.com/ajlittlebro/PWEB-APP-TIENDA',
  shopDemo: 'https://tienda-videojuegos-demo.vercel.app/',
  ajschool: 'https://theajschool.web.app/',
  boardGame: 'https://github.com/ajlittlebro/Juego-De-Mesa-Pensamiento-Creativo',
  boardGameDemo: 'https://pensamiento-fimenio.netlify.app/',
  sustainability: 'https://github.com/ajlittlebro/Ambiente-Proyecto',
  sustainabilityDemo: 'https://af1-ambiente-y-sustentabilidad.netlify.app/',
  /* Repository intentionally not linked: its name contains the real names of two
     private individuals. Only the anonymised demo is published (DSGVO). */
  eventDemo: 'https://event-landing-demo.vercel.app/',
  sisdon: 'https://github.com/ajlittlebro/Sistema-SISDON-Proyecto-TPOO',
  portfolioTests: 'https://github.com/ajlittlebro/alain-tolentino-portfolio/blob/main/tests/portfolio.spec.ts',
} as const;

/** Public CV files (generated WITHOUT street, room, phone or date/place of birth). */
export const CV = {
  de: { href: '/cv/Lebenslauf-Alain-Tolentino.pdf', file: 'Lebenslauf-Alain-Tolentino.pdf' },
  en: { href: '/cv/Resume-Alain-Tolentino.pdf', file: 'Resume-Alain-Tolentino.pdf' },
} as const;
