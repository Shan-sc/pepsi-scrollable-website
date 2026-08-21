import { useState, type FormEvent } from 'react';
import Reveal from './Reveal';

const SOCIALS = [
  { label: 'Instagram', short: 'IG' },
  { label: 'X', short: 'X' },
  { label: 'YouTube', short: 'YT' },
  { label: 'TikTok', short: 'TT' },
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (email.trim()) setSubmitted(true);
  };

  return (
    <footer
      id="contact"
      className="relative overflow-hidden bg-cola-950 pt-20 pb-10"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Contact / newsletter */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          <Reveal variant="left">
            <h2 className="text-3xl font-black tracking-tight text-white sm:text-4xl">
              Stay in the{' '}
              <span className="text-pep-red">cold loop.</span>
            </h2>
            <p className="mt-4 max-w-md text-lg text-cola-100/80">
              New flavors, limited drops, and ice-cold surprises — straight to
              your inbox. No spam, just the good stuff.
            </p>
            <div className="mt-8 space-y-3 text-cola-100/75">
              <p className="flex items-center gap-3">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-white/10 text-sm">✉️</span>
                hello@pepsi.example
              </p>
              <p className="flex items-center gap-3">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-white/10 text-sm">📍</span>
                1 Fizz Lane, Cola City
              </p>
              <p className="flex items-center gap-3">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-white/10 text-sm">📞</span>
                +1 (800) 555-COLA
              </p>
            </div>
          </Reveal>

          <Reveal variant="right">
            <form
              onSubmit={onSubmit}
              className="rounded-3xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur-sm"
            >
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-semibold uppercase tracking-wide text-cola-100/70"
              >
                Email address
              </label>
              <div className="flex flex-col gap-3 sm:flex-row">
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-full border border-white/15 bg-cola-950/60 px-5 py-3 text-white placeholder:text-cola-100/40 focus:border-pep-red focus:outline-none focus:ring-2 focus:ring-pep-red/40"
                />
                <button
                  type="submit"
                  className="shrink-0 rounded-full bg-pep-red px-7 py-3 font-bold text-white shadow-lg shadow-pep-red/25 transition-transform hover:scale-105"
                >
                  Subscribe
                </button>
              </div>
              {submitted && (
                <p className="mt-4 rounded-xl bg-pep-red/15 px-4 py-3 text-sm font-semibold text-pep-ice">
                  🎉 You&apos;re in! Keep an eye on your inbox for something cold.
                </p>
              )}
            </form>
          </Reveal>
        </div>

        {/* Divider */}
        <div className="mt-16 h-px w-full bg-gradient-to-r from-transparent via-white/20 to-transparent" />

        {/* Bottom bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-6 sm:flex-row">
          <a
            href="#home"
            className="flex items-center gap-2 text-xl font-black tracking-tight text-white"
          >
            <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-pep-red to-cola-600 text-sm font-black text-white">
              P
            </span>
            Pepsi<span className="text-pep-red">.</span>
          </a>

          <ul className="flex items-center gap-3">
            {SOCIALS.map((social) => (
              <li key={social.label}>
                <a
                  href="#home"
                  aria-label={social.label}
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-white/5 text-xs font-bold text-white/80 transition-colors hover:border-pep-red hover:bg-pep-red hover:text-white"
                >
                  {social.short}
                </a>
              </li>
            ))}
          </ul>

          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-cola-100/60">
            <li>
              <a href="#home" className="transition-colors hover:text-white">
                Privacy
              </a>
            </li>
            <li>
              <a href="#home" className="transition-colors hover:text-white">
                Terms
              </a>
            </li>
            <li>
              <a href="#about" className="transition-colors hover:text-white">
                About
              </a>
            </li>
          </ul>
        </div>

        <p className="mt-8 text-center text-xs text-cola-100/40">
          © {new Date().getFullYear()} Pepsi — a fan-made concept site. Live for
          now.
        </p>
      </div>
    </footer>
  );
}
