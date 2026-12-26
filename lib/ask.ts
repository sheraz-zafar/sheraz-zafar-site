// Extractive answers over the site's own text. No model, no network call:
// rank passages with TF-IDF, highlight the best sentence, and abstain when the
// question's important words are not covered.

export type Passage = { title: string; text: string; href: string };
export type Answer = { passage: Passage; sentences: { text: string; cited: boolean }[] };

const STOP = new Set(('a an and any are as at be been but by can could did do does ever for from get give had has have he her him his how i if in into is it its know many may me much my of on or our she should so some tell than that the their them there they this to us use used using was we were what when where which who whom why will with work worked working works would you your sheraz zafar good experience experienced about').split(' '));

const SYNONYMS: Record<string, string> = {
  nextjs: 'nextjs', node: 'nodejs', postgres: 'postgresql', mongo: 'mongodb', llm: 'ai', gpt: 'openai', chatgpt: 'openai',
  freelance: 'independent', freelancer: 'independent', contractor: 'contract', rate: 'budget', price: 'budget', pricing: 'budget', cost: 'budget', fee: 'budget', charge: 'budget',
  available: 'availability', timezone: 'zone', live: 'based', located: 'based', location: 'based', country: 'based', job: 'job', maintain: 'maintenance', owned: 'own', built: 'build', delivered: 'deliver', hiring: 'hire', mobile: 'mobile', led: 'lead', managed: 'lead', leadership: 'lead', open: 'availability', fulltime: 'full', position: 'role', permanent: 'full', employee: 'full', degree: 'education', university: 'education', qualification: 'education', study: 'education', studied: 'education',
};

export function tokenize(text: string): string[] {
  return text.toLowerCase()
    .replace(/\b(next|node|nest|socket)\.(js|io)\b/g, '$1$2')
    .split(/[^a-z0-9+#]+/)
    .filter((word) => word && !STOP.has(word))
    .map((word) => (word.length > 3 && word.endsWith('s') && !word.endsWith('ss') && !word.endsWith('js') && !word.endsWith('us') ? word.slice(0, -1) : word))
    .map((word) => SYNONYMS[word] ?? word)
    .filter((word) => !STOP.has(word));
}

function splitSentences(text: string) {
  return text.match(/[^.!?]+(?:\.(?=\S)[^.!?]+)*[.!?]*\s*/g)?.map((s) => s.trim()).filter(Boolean) ?? [text];
}

export function ask(question: string, passages: readonly Passage[]): Answer | null {
  const query = [...new Set(tokenize(question))];
  if (!query.length) return null;

  const docs = passages.map((passage) => ({ passage, body: new Set(tokenize(passage.text)), title: new Set(tokenize(passage.title)) }));
  const idf = (term: string) => {
    const count = docs.filter((doc) => doc.body.has(term) || doc.title.has(term)).length;
    return Math.log((docs.length + 1) / (count + 0.5));
  };
  const weights = new Map(query.map((term) => [term, idf(term)]));
  const total = [...weights.values()].reduce((sum, w) => sum + w, 0);

  let best: { score: number; passage: Passage } | null = null;
  for (const doc of docs) {
    let covered = 0;
    let score = 0;
    for (const [term, weight] of weights) {
      const inBody = doc.body.has(term);
      const inTitle = doc.title.has(term);
      if (inBody || inTitle) covered += weight;
      score += weight * ((inBody ? 1 : 0) + (inTitle ? 0.6 : 0));
    }
    if (covered / total < 0.55) continue;
    score /= 1 + Math.log(1 + doc.body.size) / 8;
    if (!best || score > best.score) best = { score, passage: doc.passage };
  }
  if (!best) return null;

  const sentences = splitSentences(best.passage.text);
  const sentenceScores = sentences.map((sentence) => {
    const words = new Set(tokenize(sentence));
    return query.reduce((sum, term) => sum + (words.has(term) ? weights.get(term)! : 0), 0);
  });
  const cited = sentenceScores.indexOf(Math.max(...sentenceScores));
  return { passage: best.passage, sentences: sentences.map((text, i) => ({ text, cited: i === cited })) };
}

type Content = {
  faqs: readonly { q: string; a: string }[];
  projects: readonly { name: string; summary: string; contribution: string; stack: string; href?: string }[];
  journey: readonly { dates: string; company: string; role: string; body: string; points: readonly string[] }[];
  capabilities: readonly { name: string; items: string }[];
  education: readonly { degree: string; school: string; year: string }[];
};

export function buildPassages({ faqs, projects, journey, capabilities, education }: Content): Passage[] {
  return [
    ...faqs.map(({ q, a }) => ({ title: q, text: a, href: '/#questions' })),
    ...projects.map((p) => ({ title: p.name, text: `${p.summary} ${p.contribution} Built with ${p.stack}.`, href: p.href ?? '/case-studies/' })),
    ...journey.map((j) => ({ title: `${j.role}, ${j.company}`, text: `${j.role}, ${j.company}, ${j.dates}. ${[j.body, ...j.points].join(' ')}`, href: '/about/#experience' })),
    ...capabilities.map((c) => ({ title: c.name, text: `${c.name}: ${c.items}.`, href: '/about/#skills' })),
    ...education.map((e) => ({ title: 'Education', text: `${e.degree}, ${e.school}, ${e.year}.`, href: '/about/#education' })),
  ];
}
