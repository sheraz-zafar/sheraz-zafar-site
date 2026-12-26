'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ask, buildPassages } from '@/lib/ask';
import { askExamples, capabilities, education, faqs, journey, projects } from '@/lib/content';
import { contactEmail } from '@/lib/profile';

const passages = buildPassages({ faqs, projects, journey, capabilities, education });

export function AskPanel() {
  const [draft, setDraft] = useState('');
  const [question, setQuestion] = useState(askExamples[1]);
  const answer = ask(question, passages);

  function submit(event: FormEvent) {
    event.preventDefault();
    if (draft.trim()) setQuestion(draft.trim());
  }

  return (
    <section className="bg-cobalt text-white" id="ask" aria-labelledby="ask-heading">
      <div className="shell grid gap-10 py-16 md:py-20 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        <div>
          <h2 id="ask-heading" className="text-4xl md:text-5xl">Ask me anything, right here</h2>
          <p className="mt-4 max-w-[46ch]">You get a passage from this site with the relevant line highlighted. If it isn’t covered, you can send me the question in one click.</p>
          <form onSubmit={submit} className="mt-7 flex gap-2">
            <label htmlFor="ask-question" className="sr-only">Your question</label>
            <Input id="ask-question" value={draft} onChange={(e) => setDraft(e.target.value)} maxLength={200} autoComplete="off" placeholder="Type a skill, company or question" className="h-12 border-white bg-white text-ink text-base md:text-base" />
            <Button type="submit" className="bg-sun text-ink hover:bg-white h-12 px-6 text-base">Ask</Button>
          </form>
          <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2" aria-label="Example questions">
            {askExamples.map((example) => (
              <li key={example}><button type="button" aria-pressed={question === example} onClick={() => { setQuestion(example); setDraft(''); }} className="cursor-pointer py-1 text-left underline decoration-1 underline-offset-4 hover:decoration-2 aria-pressed:font-semibold aria-pressed:decoration-2">{example}</button></li>
            ))}
          </ul>
        </div>
        <div aria-live="polite" className="text-ink flex min-h-72 flex-col bg-white p-7 md:p-10">
          <p className="text-muted-foreground">{question}</p>
          {answer ? <>
            <blockquote className="mt-4 text-xl leading-relaxed md:text-2xl md:leading-normal">
              {answer.sentences.map(({ text, cited }, i) => <span key={i}>{cited ? <mark>{text}</mark> : text} </span>)}
            </blockquote>
            <p className="mt-auto pt-6">Source: <Link href={answer.passage.href} className="text-link underline underline-offset-4">{answer.passage.title}</Link></p>
          </> : <>
            <p className="mt-4 text-xl leading-relaxed md:text-2xl">That isn’t covered here yet. I work across many stacks, so ask me directly and I’ll give you a straight answer.</p>
            <p className="mt-auto pt-6"><a href={`mailto:${contactEmail}?subject=${encodeURIComponent(question)}`} data-analytics-contact="email" className="text-link underline underline-offset-4">Email me this question</a></p>
          </>}
        </div>
      </div>
    </section>
  );
}
