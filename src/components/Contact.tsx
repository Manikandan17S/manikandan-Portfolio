import { Check, Copy, Download, Github, Linkedin, Mail, MapPin, Phone, Send } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { useMode } from '../context/mode';
import { modeCopy, profile } from '../data/profile';
import { Reveal } from './ui';

const TOPICS = ['Developer role', 'Trainer role', 'Workshop / seminar', 'Project collaboration', 'Something else'];

export default function Contact() {
  const { mode } = useMode();
  const [copied, setCopied] = useState(false);
  const [topic, setTopic] = useState(mode === 'trainer' ? TOPICS[1] : TOPICS[0]);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    setTopic((t) => (t === TOPICS[0] || t === TOPICS[1] ? (mode === 'trainer' ? TOPICS[1] : TOPICS[0]) : t));
  }, [mode]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = profile.email;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // No backend on the free Vercel plan: the form composes an email in the visitor's mail app.
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get('name') || '').trim();
    const from = String(f.get('email') || '').trim();
    const message = String(f.get('message') || '').trim();
    const subject = `${topic}: message from ${name || 'your portfolio'}`;
    const body = `${message}\n\n— ${name}${from ? ` (${from})` : ''}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <section id="contact" className="relative z-10 py-24 md:py-32">
      <div className="mx-auto max-w-site px-5 md:px-8">
        <Reveal>
          <p className="mb-4 flex items-center gap-3 font-mono text-xs text-muted">
            <span className="tabular-nums">07</span>
            <span className="h-px w-8 bg-line" />
            <span>Contact</span>
          </p>
          <h2 className="text-5xl font-medium leading-[1.02] tracking-[-0.03em] md:text-7xl">
            Let’s build <span className="text-muted">or teach</span>
            <br />
            something useful
          </h2>
          <p className="mt-6 max-w-xl text-lg text-secondary">{modeCopy[mode].contactLine}</p>
        </Reveal>

        <div className="mt-12 grid gap-4 lg:grid-cols-12">
          <Reveal className="space-y-3 lg:col-span-5">
            <div className="card flex items-center justify-between gap-4 p-5">
              <a href={`mailto:${profile.email}`} className="flex min-w-0 items-center gap-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[10px] border border-line bg-deep">
                  <Mail className="h-4 w-4 text-secondary" strokeWidth={1.5} />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs text-secondary">Email</span>
                  <span className="block truncate font-medium">{profile.email}</span>
                </span>
              </a>
              <button type="button" onClick={copyEmail} className="btn btn-ghost !h-9 shrink-0 !px-3 text-xs" aria-live="polite">
                {copied ? <Check className="h-4 w-4 text-[#4cc38a]" strokeWidth={1.5} /> : <Copy className="h-4 w-4" strokeWidth={1.5} />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
            <a href={profile.phoneHref} className="card flex items-center gap-4 p-5 transition-colors hover:border-ink/15">
              <span className="grid h-10 w-10 place-items-center rounded-[10px] border border-line bg-deep">
                <Phone className="h-4 w-4 text-secondary" strokeWidth={1.5} />
              </span>
              <span>
                <span className="block text-xs text-secondary">Phone</span>
                <span className="font-medium">{profile.phone}</span>
              </span>
            </a>
            <div className="card flex items-center gap-4 p-5">
              <span className="grid h-10 w-10 place-items-center rounded-[10px] border border-line bg-deep">
                <MapPin className="h-4 w-4 text-secondary" strokeWidth={1.5} />
              </span>
              <span>
                <span className="block text-xs text-secondary">Location</span>
                <span className="font-medium">{profile.location}</span>
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="card flex items-center justify-center gap-2 p-4 text-sm font-medium transition-colors hover:border-ink/15">
                <Linkedin className="h-4 w-4 text-secondary" strokeWidth={1.5} /> LinkedIn
              </a>
              <a href={profile.links.github} target="_blank" rel="noreferrer" className="card flex items-center justify-center gap-2 p-4 text-sm font-medium transition-colors hover:border-ink/15">
                <Github className="h-4 w-4 text-secondary" strokeWidth={1.5} /> GitHub
              </a>
            </div>
            <div className="card p-5">
              <p className="kicker mb-4">Download résumé</p>
              <div className="grid gap-3 sm:grid-cols-2">
                {(['developer', 'trainer'] as const).map((m) => (
                  <a key={m} href={profile.resumes[m].href} download className={`btn ${m === mode ? 'btn-primary' : 'btn-ghost'} !px-4`}>
                    <Download className="h-4 w-4" strokeWidth={1.5} /> {m === 'developer' ? 'Developer' : 'Trainer'}
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={0.08}>
            <form onSubmit={submit} className="card h-full space-y-5 p-6 md:p-8">
              <fieldset>
                <legend className="kicker mb-3">I’m reaching out about</legend>
                <div className="flex flex-wrap gap-2">
                  {TOPICS.map((t) => (
                    <label key={t} className={`flex h-9 cursor-pointer items-center rounded-[10px] border px-3 text-sm transition-colors duration-200 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-accent ${topic === t ? 'border-ink/15 bg-raised text-ink' : 'border-line text-secondary hover:text-ink'}`}>
                      <input type="radio" name="topic" value={t} checked={topic === t} onChange={() => setTopic(t)} className="sr-only" />
                      {t}
                    </label>
                  ))}
                </div>
              </fieldset>
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-sm text-secondary">Your name</span>
                  <input name="name" required autoComplete="name" className="w-full rounded-[10px] border border-line bg-deep px-4 py-3 text-ink placeholder:text-muted focus:border-accent focus:outline-none" placeholder="Jane Doe" />
                </label>
                <label className="block">
                  <span className="mb-2 block text-sm text-secondary">Your email</span>
                  <input name="email" type="email" autoComplete="email" className="w-full rounded-[10px] border border-line bg-deep px-4 py-3 text-ink placeholder:text-muted focus:border-accent focus:outline-none" placeholder="jane@company.com" />
                </label>
              </div>
              <label className="block">
                <span className="mb-2 block text-sm text-secondary">Message</span>
                <textarea name="message" required rows={5} className="w-full resize-none rounded-[10px] border border-line bg-deep px-4 py-3 text-ink placeholder:text-muted focus:border-accent focus:outline-none" placeholder="Tell me about the role, workshop or project…" />
              </label>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-muted">{sent ? 'Your email app should open with the message ready to send.' : 'Opens your email app with the message pre-filled.'}</p>
                <button type="submit" className="btn btn-primary">
                  Send message <Send className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
