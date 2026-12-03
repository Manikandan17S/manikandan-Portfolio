import { BadgeCheck, ShieldCheck } from 'lucide-react';
import { certifications } from '../data/profile';
import { Reveal, SectionHeading } from './ui';

export default function Certifications() {
  return (
    <section id="certifications" className="relative z-10 py-24 md:py-28">
      <div className="mx-auto max-w-site px-5 md:px-8">
        <SectionHeading index="06" kicker="Certifications" title="Verified learning" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((c, i) => {
            const first = i === 0;
            const Icon = first ? ShieldCheck : BadgeCheck;
            return (
              <Reveal key={c.name} delay={(i % 3) * 0.04} className={first ? 'sm:col-span-2' : ''}>
                <div className="card flex h-full flex-col justify-between p-6">
                  <div className="flex items-start justify-between gap-4">
                    <span className="chip">{c.issuer}</span>
                    <Icon className="h-[18px] w-[18px] text-secondary" strokeWidth={1.5} />
                  </div>
                  <div className="mt-10">
                    <h3 className={`font-medium tracking-[-0.01em] ${first ? 'text-2xl md:text-3xl' : 'text-lg'}`}>{c.name}</h3>
                    <p className="mt-2 text-sm text-secondary">{c.note}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
