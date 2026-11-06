import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '../data/profile';

export default function Footer() {
  return (
    <footer className="relative z-10 overflow-hidden border-t border-line pt-16">
      <div className="mx-auto max-w-site px-5 md:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-display text-2xl font-semibold tracking-tight">
              <span className="text-gradient">{profile.motto}</span>
            </p>
            <p className="mt-2 text-sm text-muted">Generative AI Engineer & AI/ML Trainer · {profile.location}</p>
          </div>
          <div className="flex items-center gap-3">
            {[
              { href: profile.links.linkedin, label: 'LinkedIn', Icon: Linkedin },
              { href: profile.links.github, label: 'GitHub', Icon: Github },
              { href: `mailto:${profile.email}`, label: 'Email', Icon: Mail },
            ].map(({ href, label, Icon }) => (
              <a key={label} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" aria-label={label} className="grid h-11 w-11 place-items-center rounded-full border border-line text-muted transition-colors hover:border-a2 hover:text-ink">
                <Icon className="h-4 w-4" />
              </a>
            ))}
            <a href="#top" aria-label="Back to top" className="grid h-11 w-11 place-items-center rounded-full border border-line text-muted transition-colors hover:border-a2 hover:text-ink">
              <ArrowUp className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
      <p aria-hidden="true" className="outline-text pointer-events-none mt-10 select-none whitespace-nowrap text-center font-display text-[17vw] font-bold leading-[0.8] tracking-tighter">
        MANIKANDAN
      </p>
      <div className="mx-auto flex max-w-site flex-wrap justify-between gap-2 px-5 py-6 text-xs text-muted md:px-8">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>Built with React, three.js & Framer Motion</span>
      </div>
    </footer>
  );
}
