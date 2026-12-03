import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '../data/profile';

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-line pt-16">
      <div className="mx-auto max-w-site px-5 md:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-2xl font-medium tracking-[-0.02em]">{profile.motto}</p>
            <p className="mt-2 text-sm text-secondary">Generative AI Engineer & AI/ML Trainer · {profile.location}</p>
          </div>
          <div className="flex items-center gap-3">
            {[
              { href: profile.links.linkedin, label: 'LinkedIn', Icon: Linkedin },
              { href: profile.links.github, label: 'GitHub', Icon: Github },
              { href: `mailto:${profile.email}`, label: 'Email', Icon: Mail },
            ].map(({ href, label, Icon }) => (
              <a key={label} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" aria-label={label} className="grid h-10 w-10 place-items-center rounded-[10px] border border-line text-secondary transition-colors hover:bg-raised hover:text-ink">
                <Icon className="h-4 w-4" strokeWidth={1.5} />
              </a>
            ))}
            <a href="#top" aria-label="Back to top" className="grid h-10 w-10 place-items-center rounded-[10px] border border-line text-secondary transition-colors hover:bg-raised hover:text-ink">
              <ArrowUp className="h-4 w-4" strokeWidth={1.5} />
            </a>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-12 flex max-w-site flex-wrap justify-between gap-2 border-t border-line px-5 py-6 text-xs text-muted md:px-8">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>Built with React, three.js & Framer Motion</span>
      </div>
    </footer>
  );
}
