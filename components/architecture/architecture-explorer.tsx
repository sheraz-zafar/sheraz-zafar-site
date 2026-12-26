'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { CaseStudy, ExecutionPathKey } from '@/lib/case-studies';
import { cn } from '@/lib/utils';

const groups = [
  ['REQUEST', 'Request'], ['APPLICATION', 'Application'], ['STATE OWNERS', 'State owners'], ['EXTERNAL SYSTEM', 'External system'], ['OPERATIONS', 'Operations'],
];
const views = [['system', 'System map'], ['flow', 'Payment outcomes'], ['state', 'Order lifecycle'], ['failure', 'Failure modes']];

export default function ArchitectureExplorer({ example }: { example: CaseStudy }) {
  const [selected, setSelected] = useState('order');
  const [path, setPath] = useState<ExecutionPathKey>('approved');
  const current = example.architecture.find((item) => item.id === selected) ?? example.architecture[0];
  const execution = example.executionPaths[path];
  // forceMount keeps every view in the server-rendered HTML for search and no-JS readers.
  const panel = 'data-[state=inactive]:hidden p-5 md:p-8';

  return <Tabs defaultValue="system" className="gap-0 overflow-hidden rounded-lg border">
    <TabsList variant="line" className="!h-auto w-full flex-wrap justify-start gap-x-2 border-b p-2" aria-label="Choose a view">
      {views.map(([value, label]) => <TabsTrigger key={value} value={value} className="h-10 flex-none px-3 text-base data-[state=active]:font-semibold data-[state=active]:underline data-[state=active]:decoration-2 data-[state=active]:underline-offset-8 after:hidden">{label}</TabsTrigger>)}
    </TabsList>

    <TabsContent value="system" forceMount className={cn(panel, 'grid gap-8 lg:grid-cols-[1.6fr_1fr]')}>
      <div className="space-y-5">
        {groups.map(([key, label]) => <div key={key} className="grid gap-2 sm:grid-cols-[9rem_1fr] sm:items-center">
          <p className="text-muted-foreground text-sm">{label}</p>
          <div className="grid gap-2 sm:auto-cols-fr sm:grid-flow-col">
            {example.architecture.filter((item) => item.group === key).map((item) => (
              <button key={item.id} type="button" aria-pressed={selected === item.id} onClick={() => setSelected(item.id)} className="hover:border-foreground aria-pressed:bg-primary aria-pressed:text-primary-foreground cursor-pointer rounded-md border border-input px-4 py-3 text-left">
                <span className="block font-semibold">{item.label}</span><span className="block text-sm opacity-80">{item.short.replaceAll(' · ', ', ')}</span>
              </button>
            ))}
          </div>
        </div>)}
      </div>
      <div className="bg-muted self-start rounded-lg p-6" aria-live="polite">
        <h3 className="text-xl">{current.label}</h3>
        <p className="mt-2">{current.description}</p>
        <dl className="mt-4 space-y-3">
          {[['Receives', current.inputs], ['Produces', current.outputs], ['What can go wrong', current.boundary]].map(([term, detail]) => <div key={term}><dt className="text-muted-foreground text-sm">{term}</dt><dd>{detail}</dd></div>)}
        </dl>
      </div>
    </TabsContent>

    <TabsContent value="flow" forceMount className={panel}>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Choose a payment outcome">
        {(Object.keys(example.executionPaths) as ExecutionPathKey[]).map((key) => <Button key={key} type="button" variant={path === key ? 'default' : 'outline'} aria-pressed={path === key} onClick={() => setPath(key)}>{example.executionPaths[key].label}</Button>)}
      </div>
      <p className="mt-6 text-lg font-semibold">{execution.result}</p>
      <ol className="mt-4 max-w-[65ch] list-decimal space-y-3 pl-6">{execution.steps.map((step) => <li key={step}>{step}</li>)}</ol>
      <p className="text-muted-foreground mt-5 max-w-[65ch]">{execution.note}</p>
    </TabsContent>

    <TabsContent value="state" forceMount className={panel}>
      <ol className="max-w-[65ch] list-decimal space-y-4 pl-6">{example.lifecycle.map(({ name, description }) => <li key={name}><strong>{name}.</strong> {description}</li>)}</ol>
      <p className="mt-6 max-w-[65ch]"><mark>A repeated or delayed external event should not move an order backward or apply the same stock effect twice.</mark></p>
    </TabsContent>

    <TabsContent value="failure" forceMount className={panel}>
      <dl className="max-w-[65ch] space-y-5">{example.failureModes.map(({ title, description }) => <div key={title}><dt className="font-semibold">{title}</dt><dd className="mt-1">{description}</dd></div>)}</dl>
    </TabsContent>
  </Tabs>;
}
