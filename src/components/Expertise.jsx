import { Bot, Container, Search, Server } from 'lucide-react';
import { Reveal, SectionIntro } from './ui';

const GROUP_ICONS = [Bot, Search, Server, Container];

/** Skills in four still groups, each with the projects that use them. */
export default function Expertise({ profile }) {
  const nameOf = (id) => profile.projects.find((p) => p.id === id)?.name;
  return (
    <section id="expertise" aria-labelledby="expertise-title" className="section">
      <div className="wrap">
        <SectionIntro tag="Expertise" a="The Stack I" b="Trust" id="expertise-title" line="Every skill here is used in a project you can open on GitHub." />
        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {profile.skills.map((g, i) => {
            const Icon = GROUP_ICONS[i % GROUP_ICONS.length];
            return (
              <Reveal key={g.title} delay={(i % 2) * 0.1} className="card rounded-[1.75rem] p-6 sm:p-8">
                <h3 className="flex items-center gap-3 text-xl font-semibold tracking-tight">
                  <Icon className="h-5 w-5 text-lavender" strokeWidth={1.8} aria-hidden="true" />
                  {g.title}
                </h3>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {g.items.map((t) => (
                    <li key={t} className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-[0.95rem] text-white/90">{t}</li>
                  ))}
                </ul>
                <p className="mt-5 text-sm text-muted">Used in: {g.usedIn.map(nameOf).filter(Boolean).join(', ')}</p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
