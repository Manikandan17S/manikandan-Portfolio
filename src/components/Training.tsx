import { BookOpen, Brain, Briefcase, Lightbulb, Rocket, Users } from 'lucide-react';
import { approach, curriculum } from '../data/profile';
import { Reveal, SectionHeading, spotlightMove } from './ui';

const APPROACH_ICONS = [Users, BookOpen, Lightbulb, Rocket, Briefcase];

export default function Training() {
  return (
    <section id="training" className="relative z-10 overflow-hidden py-24 md:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute right-[-10%] top-20 h-[30rem] w-[30rem] rounded-full opacity-[0.12] blur-[120px]" style={{ background: 'var(--a1)' }} />
      <div className="relative mx-auto max-w-site px-5 md:px-8">
        <SectionHeading
          index="03"
          kicker="Training"
          title={
            <>
              500+ students. 50+ projects. <span className="text-gradient">AI made simple</span> and job-ready.
            </>
          }
          intro="As an AI & ML Trainer at Big Learn IT, I teach beginners and fresh graduates by building things with them, from their first Python script to deployed AI projects."
        />

        <div className="grid gap-5 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <div className="card relative flex h-full flex-col justify-between overflow-hidden p-7">
              <Brain aria-hidden="true" className="absolute -right-8 -top-8 h-48 w-48 text-white/[0.05]" strokeWidth={1} />
              <div>
                <p className="kicker">What learners walk away with</p>
                <p className="mt-6 font-display text-6xl font-semibold tracking-tight md:text-7xl">
                  50<span className="text-a2">+</span>
                </p>
                <p className="mt-2 text-muted">real projects guided end to end, from problem framing to deployment.</p>
              </div>
              <div className="mt-10 border-t border-line pt-6">
                <p className="font-display text-4xl font-semibold tracking-tight">
                  500<span className="text-a2">+</span>
                </p>
                <p className="mt-1 text-sm text-muted">students & fresh graduates trained in AI, ML, Data Science and Generative AI</p>
              </div>
            </div>
          </Reveal>

          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-8">
            {curriculum.map((c, i) => (
              <Reveal key={c.title} delay={(i % 2) * 0.06}>
                <div onMouseMove={spotlightMove} className="spotlight card lift group h-full p-5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, '0')}</span>
                    <span className="h-1.5 w-1.5 rounded-full opacity-40 transition-opacity group-hover:opacity-100" style={{ background: 'var(--a2)' }} />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold tracking-tight">{c.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{c.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal className="mt-16">
          <p className="kicker mb-6">My training approach</p>
          <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-[color:var(--line)] sm:grid-cols-2 lg:grid-cols-5">
            {approach.map((a, i) => {
              const Icon = APPROACH_ICONS[i];
              return (
                <div key={a.title} className="group bg-[#09090f] p-6 transition-colors duration-500 hover:bg-[#0e0e17]">
                  <Icon className="h-5 w-5 text-a2 transition-transform duration-500 ease-expo group-hover:-translate-y-1" />
                  <h3 className="mt-5 font-display text-base font-semibold">{a.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{a.body}</p>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
