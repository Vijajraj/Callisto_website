/**
 * =====================================================================
 * CALLISTO DEEP SPACE OBSERVATORY & ASTRODYNAMICS ENGINE
 * =====================================================================
 * Architect & Developer: vijayraj.s
 * GitHub Profile: https://github.com/Vijajraj
 * Repository: https://github.com/Vijajraj/Callisto_website
 * =====================================================================
 */

/**
 * =====================================================================
 * CALLISTO DEEP SPACE OBSERVATORY & ASTRODYNAMICS ENGINE
 * =====================================================================
 * Architect & Developer: vijayraj.s
 * GitHub Profile: https://github.com/Vijajraj
 * Repository: https://github.com/Vijajraj/Callisto_website
 * =====================================================================
 */

/**
 * =====================================================================
 * CALLISTO DEEP SPACE OBSERVATORY & ASTRODYNAMICS ENGINE
 * =====================================================================
 * Architect & Developer: vijayraj.s
 * GitHub Profile: https://github.com/Vijajraj
 * Repository: https://github.com/Vijajraj/Callisto_website
 * =====================================================================
 */

/**
 * =====================================================================
 * CALLISTO DEEP SPACE OBSERVATORY & ASTRODYNAMICS ENGINE
 * =====================================================================
 * Architect & Developer: vijayraj.s
 * GitHub Profile: https://github.com/Vijajraj
 * Repository: https://github.com/Vijajraj/Callisto_website
 * =====================================================================
 */

export interface CallistoEvent {
  slug: string;
  title: string;
  date: string; // ISO date string
  endDate?: string;
  description: string;
  longDescription: string;
  location: string;
  type: 'observation' | 'talk' | 'workshop' | 'hackathon' | 'social' | 'expedition';
  image?: string;
  speakers?: string[];
  capacity?: number;
  registrationOpen: boolean;
  registrationUrl?: string;
  audience?: string;
  cost?: string;
  joiningInstructions?: string;
  accessibility?: string;
}

export const events: CallistoEvent[] = [
  {
    slug: 'beyond-orbit-space-law-ai-governance',
    title: 'Beyond Orbit: Space Law & AI Governance',
    date: '2026-12-03T19:00:00+05:30',
    endDate: '2026-12-03T20:30:00+05:30',
    description:
      'An insightful Callisto Club webinar exploring Space Law & AI Governance with speaker Ms. Laura Roschelle (Federal University of Rio Grande do Norte).',
    longDescription:
      'Join Callisto Club at Chennai Institute of Technology for "Beyond Orbit: Space Law & AI Governance" on 3rd December 2026 from 7:00 PM to 8:30 PM IST in Online Mode. Guest speaker Ms. Laura Roschelle from the Federal University of Rio Grande do Norte will examine international space law frameworks, orbital governance, and the role of artificial intelligence in modern space operations.',
    location: 'Online Mode',
    type: 'talk',
    image: '/beyond-orbit-webinar.jpg',
    speakers: ['Ms. Laura Roschelle (Federal University of Rio Grande do Norte)'],
    registrationOpen: true,
    registrationUrl: 'https://qrfy.io/ouEUAsHFor',
    audience: 'Open to all students, faculty, and beginners interested in space policy or AI',
    cost: 'Free (Registration required)',
    joiningInstructions: 'Register using the Register Now link; online session link is shared after registration.',
    accessibility: 'Live online format accessible from any phone or laptop with internet access.',
  },
];

export function getUpcomingEvents(): CallistoEvent[] {
  return events.filter((e) => new Date(e.date).getTime() >= Date.now());
}

export function getPastEvents(): CallistoEvent[] {
  return events.filter((e) => new Date(e.date).getTime() < Date.now());
}

export function getEventBySlug(slug: string): CallistoEvent | undefined {
  return events.find((e) => e.slug === slug);
}
