import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import type { Project } from '@/lib/content';

export function WorkList({ projects, heading: Heading = 'h3' }: { projects: readonly Project[]; heading?: 'h3' | 'h4' }) {
  return (
    <ul className="border-t">
      {projects.map((project) => (
        <li key={project.name} className="grid gap-x-10 gap-y-3 border-b py-7 md:grid-cols-[1.25fr_1fr]">
          <div>
            <Heading className="text-xl font-semibold">
              {project.href ? <Link href={project.href} className="decoration-link decoration-2 underline-offset-4 hover:underline">{project.name}</Link> : project.name}
            </Heading>
            <p className="mt-2">{project.summary}</p>
            <Badge variant="secondary" className="mt-3 rounded-sm text-[0.8125rem]">{project.status}</Badge>
          </div>
          <div className="text-muted-foreground">
            <p>{project.contribution}</p>
            <p className="mt-2 text-sm">{project.stack}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
