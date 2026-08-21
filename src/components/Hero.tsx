import { useParallax } from '../hooks/useParallax';

const BUBBLES = [
  { size: 22, left: '8%', duration: 16, delay: 0 },
  { size: 14, left: '18%', duration: 12, delay: 3 },
  { size: 30, left: '32%', duration: 20, delay: 1 },
  { size: 10, left: '48%', duration: 11, delay: 5 },
  { size: 18, left: '62%', duration: 15, delay: 2 },
  { size: 12, left: '74%', duration: 13, delay: 4 },
  { size: 26, left: '86%', duration: 18, delay: 0.5 },
  { size: 9, left: '93%', duration: 10, delay: 6 },
];

export default function Hero() {
  const swirlRef = useParallax<HTMLDivElement>(0.35);
  const canRef = useParallax<HTMLDivElement>(0.12);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-gradient-to-br from-cola-950 via-cola-900 to-cola-800"
    >
      {/* Decorative swirl */}
      <div
        ref={swirlRef}
        className="swirl"
        style={{ width: 720, height: 720, right: '-160px', top: '-60px' }}
      />
      <div
        className="swirl"
        style={{ width: 420, height: 420, left: '-140px', bottom: '-120px', opacity: 0.1 }}
      />

      {/* Floating bubbles */}
      <div className="pointer-events-none absolute inset-0">
        {BUBBLES.map((b, i) => (
          <span
            key={i}
            className="bubble"
            style={{
              width: b.size,
              height: b.size,
              left: b.left,
              animationDuration: `${b.duration}s`,
              animationDelay: `${b.delay}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 px-5 py-28 sm:px-8 lg:grid-cols-2 lg:py-24">
        {/* Copy */}
        <div className="text-center lg:text-left">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.28em] text-pep-ice">
            <span className="h-2 w-2 rounded-full bg-pep-red" />
            Ice-cold. Unmistakable.
          </p>
          <h1 className="text-5xl font-black leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-7xl">
            Pop Open
            <br />
            the{' '}
            <span className="bg-gradient-to-r from-pep-red via-pep-red to-cola-400 bg-clip-text text-transparent">
              Moment.
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-cola-100/90 lg:mx-0">
            One crisp, caramel-kissed cola. A hundred reasons to say yes. Pepsi
            is the spark that turns an ordinary second into something worth
            savoring — ice-cold and ready for now.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
            <a
              href="#flavors"
              className="rounded-full bg-pep-red px-7 py-3.5 text-base font-bold text-white shadow-xl shadow-pep-red/30 transition-transform hover:scale-105"
            >
              Find Your Flavor
            </a>
            <a
              href="#about"
              className="rounded-full border border-white/25 bg-white/5 px-7 py-3.5 text-base font-bold text-white transition-colors hover:bg-white/15"
            >
              Our Story
            </a>
          </div>
        </div>

        {/* Hero can */}
        <div className="flex justify-center lg:justify-end">
          <div ref={canRef} className="float">
            <div
              className="soda-can"
              style={{
                background:
                  'linear-gradient(90deg, #0b2c7a 0%, #1740bd 28%, #3670f5 50%, #1740bd 72%, #0b2c7a 100%)',
              }}
            >
              <span className="sheen" />
              <div className="label">
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/80">
                  Original Cola
                </span>
                <span className="text-2xl font-black italic tracking-tight text-white drop-shadow">
                  Pepsi
                </span>
                <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/70">
                  Live for now
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <a
        href="#about"
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-white/70 transition-colors hover:text-white"
        aria-label="Scroll down"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-[10px] font-bold uppercase tracking-[0.3em]">
            Scroll
          </span>
          <span className="flex h-9 w-5 items-start justify-center rounded-full border border-white/40 p-1">
            <span className="h-2 w-1 animate-bounce rounded-full bg-white" />
          </span>
        </div>
      </a>
    </section>
  );
}
