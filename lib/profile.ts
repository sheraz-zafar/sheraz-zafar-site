import { siteUrl } from './site';

export const personId = `${siteUrl}/#person`;
export const websiteId = `${siteUrl}/#website`;

export const profileRole = 'Senior Software & Systems Engineer';
export const profileLinks = {
  github: 'https://github.com/sheraz-zafar',
  linkedin: 'https://www.linkedin.com/in/sheraz-zafar-3a166321b/',
  fiverr: 'https://www.fiverr.com/sherazzafar176',
} as const;
export const profileTitle = 'Sheraz Zafar | Senior Software & Systems Engineer | Pakistan';
export const profileDescription = 'Sheraz Zafar is an independent senior software and systems engineer based in Pakistan, available for remote contracts worldwide in production SaaS, backend architecture, and applied AI.';

export const profileStructuredData = { '@context': 'https://schema.org', '@graph': [
  { '@type': 'Person', '@id': personId, name: 'Sheraz Zafar', url: `${siteUrl}/`, image: `${siteUrl}/assets/sheraz-portrait.png`, jobTitle: profileRole, description: profileDescription, sameAs: Object.values(profileLinks), knowsAbout: ['SaaS product engineering', 'Full-stack engineering', 'Workflow design', 'Backend systems', 'Applied AI', 'Real-time systems', 'Production reliability'] },
  { '@type': 'WebSite', '@id': websiteId, url: `${siteUrl}/`, name: 'Sheraz Zafar', description: profileDescription, inLanguage: 'en', publisher: { '@id': personId } },
  { '@type': 'ProfilePage', '@id': `${siteUrl}/#profile`, url: `${siteUrl}/`, name: profileTitle, description: profileDescription, mainEntity: { '@id': personId }, isPartOf: { '@id': websiteId } },
] };
