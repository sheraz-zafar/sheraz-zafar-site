import { siteUrl } from './site';
import { education, faqs, journey } from './content';

export const personId = `${siteUrl}/#person`;
export const websiteId = `${siteUrl}/#website`;

export const profileRole = 'Senior Full-Stack & Systems Engineer';
export const contactEmail = 'sherazzafar148@gmail.com';
export const contactPhone = { href: 'tel:+923080298369', label: '+92 308 0298369' };
export const profileLinks = {
  github: 'https://github.com/sheraz-zafar',
  linkedin: 'https://www.linkedin.com/in/sheraz-zafar-3a166321b/',
  fiverr: 'https://www.fiverr.com/sherazzafar176',
} as const;
export const profileTitle = 'Sheraz Zafar | Senior Full-Stack & Systems Engineer | Pakistan';
export const profileDescription = 'Sheraz Zafar is a senior full-stack engineer and team lead in Pakistan. Web, mobile, backend, AI, voice and cloud. Open to remote jobs and contracts worldwide.';

// Repeated in full wherever a page is about Sheraz, so a crawler that reads one
// page still gets a complete, consistent identity.
export const person = {
  '@type': 'Person', '@id': personId, name: 'Sheraz Zafar', givenName: 'Sheraz', familyName: 'Zafar',
  url: `${siteUrl}/`, mainEntityOfPage: `${siteUrl}/about/`,
  image: { '@type': 'ImageObject', '@id': `${siteUrl}/#portrait`, url: `${siteUrl}/assets/sheraz-portrait.png`, width: 1254, height: 1254, caption: 'Sheraz Zafar' }, jobTitle: profileRole, description: profileDescription,
  email: `mailto:${contactEmail}`,
  address: { '@type': 'PostalAddress', addressCountry: 'PK' },
  disambiguatingDescription: 'Software engineer and team lead from Pakistan, sherazdevsolutions.com',
  worksFor: { '@type': 'Organization', name: journey[0].company },
  alumniOf: { '@type': 'CollegeOrUniversity', name: education[0].school },
  sameAs: Object.values(profileLinks),
  hasOccupation: { '@type': 'Occupation', name: 'Software Engineer', skills: 'React, Next.js, TypeScript, Node.js, NestJS, Express, Python, Django, FastAPI, Laravel, PostgreSQL, Redis, Docker, AWS, LangChain, RAG' },
  knowsAbout: ['SaaS product engineering', 'Full-stack engineering', 'Next.js', 'React', 'TypeScript', 'Node.js', 'Python', 'Laravel', 'PostgreSQL', 'Backend architecture', 'Applied AI', 'Retrieval-augmented generation', 'Real-time systems', 'Production reliability', 'AI voice assistants', 'Computer vision', 'Mobile app development', 'Cloud and DevOps', 'API development', 'WebRTC', 'PHP', 'Go', 'Rust', 'Kotlin', 'Flutter', 'React Native', 'Engineering team leadership'],
};

export const website = { '@type': 'WebSite', '@id': websiteId, url: `${siteUrl}/`, name: 'Sheraz Zafar', description: profileDescription, inLanguage: 'en', publisher: { '@id': personId } };

export const profileStructuredData = { '@context': 'https://schema.org', '@graph': [
  person,
  website,
  { '@type': 'ProfilePage', '@id': `${siteUrl}/#profile`, url: `${siteUrl}/`, name: profileTitle, description: profileDescription, dateModified: '2026-12-26T00:00:00+05:00', primaryImageOfPage: { '@id': `${siteUrl}/#portrait` }, mainEntity: { '@id': personId }, isPartOf: { '@id': websiteId } },
  { '@type': 'FAQPage', '@id': `${siteUrl}/#questions`, isPartOf: { '@id': websiteId }, about: { '@id': personId },
    mainEntity: faqs.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
] };
