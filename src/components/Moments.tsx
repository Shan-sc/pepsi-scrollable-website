import Reveal from './Reveal';
import { useParallax } from '../hooks/useParallax';

const MOMENTS = [
  {
    icon: '🎮',
    title: 'Game Night',
    text: 'Final round, everything on the line. One cold can keeps the squad sharp and the comeback alive.',
  },
  {
    icon: '🛣️',
    title: 'Road Trip',
    text: 'Windows down, playlist up, and a cooler full of cold. The best views come with a fizz.',
  },
  {
    icon: '☀️',
    title: 'Backyard Summer',
    text: 'Grill smoking, sun blazing. An ice-cold Pepsi turns a lazy afternoon into the highlight of the week.',
  },
  {
    icon: '🌙',
    title: 'Midnight Craving',
    text: 'The house goes quiet, the fridge hums. One crisp pour and the night is suddenly perfect.',
  },
];

const MARQUEE_ITEMS = [
  'ICE-COLD REFRESHMENT',
  'LIVE FOR NOW',
  'CRISP & BOLD',
  'MADE TO SHARE',
  'SERVED COLD',
  'SINCE THE SODA FOUNTAIN',
];

export default function Moments() {
  const glowRef = useParallax<HTMLDivElement>(0.3);

  return (
    <section id="moments" className="relative overflow-hidden bg-cola-950">
      {/* Marquee band */}
      <div className="border-y border-white/10 bg-cola-900/60 py-4">
        <div className="marquee gap-10">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span
              key={i}
              className="flex items-center gap-10 whitespace-nowrap text-sm font-black uppercase tracking-[0.28em] text-cola-100/70"
            >
              {item}
              <span className="text-pep-red">•</span>
            </span>
          ))}
        </div>
      </div>

      <div className="relative mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
        <div
          ref={glowRef}
          className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-cola-600/15 blur-3xl"
          aria-hidden
        />

        <div className="relative mx-auto max-w-2xl text-center">
          <Reveal>
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.3em] text-pep-red">
              Refreshment Moments
            </p>
            <h2 className="text-4xl font-black leading-tight tracking-tight text-white sm:text-5xl">
              Made for the{' '}
              <span className="text-pep-red">loud seconds.</span>
            </h2>
            <p className="mt-5 text-lg text-cola-100/80">
              Pepsi doesn&apos;t wait for the perfect day — it makes whatever is
              happening right now a little colder, a little bolder, a little
              better.
            </p>
          </Reveal>
        </div>

        <div className="relative mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {MOMENTS.map((moment, i) => (
            <Reveal key={moment.title} variant="up" delay={i * 100}>
              <article className="group h-full rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.02] p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-pep-red/40 hover:shadow-xl hover:shadow-pep-red/10">
                <span className="mb-4 inline-block text-3xl transition-transform duration-300 group-hover:scale-125">
                  {moment.icon}
                </span>
                <h3 className="text-lg font-bold text-white">{moment.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-cola-100/70">
                  {moment.text}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Full-width statement band */}
      <div className="relative overflow-hidden py-24 sm:py-28">
        <div className="absolute inset-0 bg-gradient-to-r from-cola-900 via-cola-800 to-cola-900" />
        <div
          className="swirl"
          style={{ width: 520, height: 520, left: '-120px', top: '-80px', opacity: 0.22 }}
        />
        <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-8">
          <Reveal variant="zoom">
            <h3 className="text-3xl font-black leading-tight tracking-tight text-white sm:text-5xl">
              Don&apos;t wait for someday.
              <br />
              <span className="bg-gradient-to-r from-white via-pep-ice to-cola-300 bg-clip-text text-transparent">
                Crack one open now.
              </span>
            </h3>
          </Reveal>
          <Reveal variant="up" delay={150}>
            <a
              href="#contact"
              className="mt-8 inline-block rounded-full bg-white px-8 py-3.5 text-base font-bold text-cola-900 shadow-xl transition-transform hover:scale-105"
            >
              Find It Near You
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
