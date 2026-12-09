import { siteUrl } from './site';

export const personId = `${siteUrl}/#person`;
export const websiteId = `${siteUrl}/#website`;

export const profileRole = 'Senior Product Engineer';
export const profileTitle = 'Sheraz Zafar | Senior Product Engineer';
export const profileDescription = 'Sheraz Zafar is a senior product engineer based in Pakistan. He builds SaaS workflows, backend APIs, real-time systems, and applied AI features for remote teams.';

export const profileStructuredData = { '@context': 'https://schema.org', '@graph': [
  { '@type': 'Person', '@id': personId, name: 'Sheraz Zafar', url: `${siteUrl}/`, image: `${siteUrl}/assets/sheraz-portrait.png`, jobTitle: profileRole, description: profileDescription, sameAs: ['https://github.com/sheraz-zafar', 'https://www.linkedin.com/in/sheraz-zafar-3a166321b/'], knowsAbout: ['SaaS product engineering', 'Full-stack engineering', 'Workflow design', 'Backend systems', 'Applied AI', 'Real-time systems', 'Production reliability'] },
  { '@type': 'WebSite', '@id': websiteId, url: `${siteUrl}/`, name: 'Sheraz Zafar', inLanguage: 'en', publisher: { '@id': personId } },
  { '@type': 'ProfilePage', '@id': `${siteUrl}/#profile`, url: `${siteUrl}/`, name: profileTitle, mainEntity: { '@id': personId }, isPartOf: { '@id': websiteId } },
] };
