import Reveal from './Reveal';

const STATS = [
  { value: '130+', label: 'Years of fizz' },
  { value: '200+', label: 'Countries served' },
  { value: '1', label: 'Iconic cold blue' },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-cola-950 py-24 sm:py-32"
    >
      {/* faint background glow */}
      <div
        className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-cola-700/20 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-pep-red/10 blur-3xl"
        aria-hidden
      />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 px-5 sm:px-8 lg:grid-cols-2">
        <div>
          <Reveal variant="left">
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.3em] text-pep-red">
              Our Story
            </p>
            <h2 className="text-4xl font-black leading-tight tracking-tight text-white sm:text-5xl">
              A bolder sip, poured{' '}
              <span className="text-pep-red">for over a century.</span>
            </h2>
          </Reveal>
          <Reveal variant="left" delay={120}>
            <p className="mt-6 text-lg leading-relaxed text-cola-100/85">
              It started in a small soda fountain, with a pharmacist chasing a
              drink that could calm the stomach and wake the spirit. What he
              poured became something bigger than a recipe — a cola with a
              clean, crisp snap and a caramel finish that people couldn&apos;t
              stop talking about.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-cola-100/85">
              From that first glass to fridges in more than two hundred
              countries, Pepsi has always stood for the same thing: seize the
              second in front of you. No waiting for the perfect moment. Make
              this one count.
            </p>
          </Reveal>
          <Reveal variant="left" delay={220}>
            <div className="mt-8 flex items-center gap-4">
              <span className="h-px w-12 bg-pep-red" />
              <p className="text-base font-semibold italic text-white/85">
                &ldquo;Live for now.&rdquo;
              </p>
            </div>
          </Reveal>
        </div>

        {/* Stats + decorative can stack */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 lg:grid-cols-1 lg:gap-5">
          {STATS.map((stat, i) => (
            <Reveal key={stat.label} variant="right" delay={i * 110}>
              <div className="flex items-center gap-5 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm transition-colors hover:border-white/20">
                <span className="text-4xl font-black text-cola-300">
                  {stat.value}
                </span>
                <span className="text-sm font-semibold uppercase tracking-wide text-cola-100/75">
                  {stat.label}
                </span>
              </div>
            </Reveal>
          ))}
          <Reveal variant="right" delay={340}>
            <div className="flex items-center gap-5 rounded-2xl border border-pep-red/25 bg-pep-red/10 p-5">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-pep-red text-xl font-black text-white">
                P
              </span>
              <p className="text-sm font-semibold leading-snug text-white/85">
                Bold taste. Cold serve. Zero apologies.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
