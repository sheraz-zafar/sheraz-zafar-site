import { siteUrl } from './site';

export const profileRole = 'Senior Product Engineer';
export const profileTitle = 'Sheraz Zafar | Senior Product Engineer';
export const profileDescription = 'Sheraz Zafar designs and builds SaaS workflows, backend systems, and applied AI features. Pakistan-based, working remotely with teams worldwide.';

export const profileStructuredData = { '@context': 'https://schema.org', '@graph': [
  { '@type': 'Person', '@id': `${siteUrl}/#person`, name: 'Sheraz Zafar', url: `${siteUrl}/`, image: `${siteUrl}/assets/sheraz-portrait.png`, jobTitle: profileRole, description: profileDescription, sameAs: ['https://github.com/sheraz-zafar', 'https://www.linkedin.com/in/sheraz-zafar-3a166321b/'], knowsAbout: ['SaaS product engineering', 'Full-stack engineering', 'Workflow design', 'Backend systems', 'Applied AI', 'Real-time systems', 'Production reliability'] },
  { '@type': 'WebSite', '@id': `${siteUrl}/#website`, url: `${siteUrl}/`, name: 'Sheraz Zafar', inLanguage: 'en', publisher: { '@id': `${siteUrl}/#person` } },
  { '@type': 'ProfilePage', '@id': `${siteUrl}/#profile`, url: `${siteUrl}/`, name: profileTitle, mainEntity: { '@id': `${siteUrl}/#person` }, isPartOf: { '@id': `${siteUrl}/#website` } },
] };
