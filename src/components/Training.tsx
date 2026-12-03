import { approach, curriculum } from '../data/profile';
import { Icon3D, Reveal, SectionHeading } from './ui';

// Same order as approach in profile.ts
const APPROACH_ICONS = ['users', 'book', 'bulb', 'rocket', 'briefcase'];

export default function Training() {
  return (
    <section id="training" className="relative z-10 py-24 md:py-32">
      <div className="mx-auto max-w-site px-5 md:px-8">
        <SectionHeading
          index="03"
          kicker="Training"
          title="500+ students, 50+ projects, AI taught by building things that work"
          intro="As an AI & ML Trainer at Big Learn IT, I teach beginners and fresh graduates by building things with them, from their first Python script to deployed AI projects."
        />

        <div className="grid gap-4 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <div className="card flex h-full flex-col justify-between p-6">
              <div>
                <p className="kicker">What learners walk away with</p>
                <p className="mt-6 text-6xl font-medium tracking-[-0.03em] tabular-nums md:text-7xl">
                  50<span className="text-muted">+</span>
                </p>
                <p className="mt-2 text-secondary">real projects guided end to end, from problem framing to deployment</p>
              </div>
              <div className="mt-10 border-t border-line pt-6">
                <p className="text-4xl font-medium tracking-[-0.02em] tabular-nums">
                  500<span className="text-muted">+</span>
                </p>
                <p className="mt-1 text-sm text-secondary">students and fresh graduates trained in AI, ML, Data Science and Generative AI</p>
              </div>
            </div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
            {curriculum.map((c, i) => (
              <Reveal key={c.title} delay={(i % 2) * 0.04}>
                <div className="card h-full p-5">
                  <span className="font-mono text-xs tabular-nums text-muted">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="mt-3 text-lg font-medium">{c.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-secondary">{c.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal className="mt-16">
          <p className="kicker mb-4">My training approach</p>
          <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-[color:var(--line)] sm:grid-cols-2 lg:grid-cols-5">
            {approach.map((a, i) => (
              <div key={a.title} className="bg-deep p-6">
                <Icon3D name={APPROACH_ICONS[i]} size={64} className="-ml-1 h-16 w-16" />
                <h3 className="mt-4 text-base font-medium">{a.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-secondary">{a.body}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
