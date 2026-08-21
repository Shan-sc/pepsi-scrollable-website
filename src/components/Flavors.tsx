import Reveal from './Reveal';

type Flavor = {
  name: string;
  tagline: string;
  description: string;
  gradient: string;
  chip: string;
  darkText?: boolean;
};

const FLAVORS: Flavor[] = [
  {
    name: 'Original Cola',
    tagline: 'The classic',
    description:
      'Bold, crisp caramel-cola with a clean citrus kiss and a fizz that lands like a cold snap.',
    gradient:
      'linear-gradient(90deg, #0b2c7a 0%, #1740bd 28%, #3670f5 50%, #1740bd 72%, #0b2c7a 100%)',
    chip: 'bg-cola-600',
  },
  {
    name: 'Zero Sugar',
    tagline: 'Max taste',
    description:
      'Every drop of that signature cola hit, with zero sugar and no compromise on the refresh.',
    gradient:
      'linear-gradient(90deg, #050a1c 0%, #101828 30%, #1f2a44 50%, #101828 70%, #050a1c 100%)',
    chip: 'bg-cola-900',
  },
  {
    name: 'Wild Cherry',
    tagline: 'Turn it up',
    description:
      'A dark, juicy cherry kick layered over the original — loud, sweet, and a little dangerous.',
    gradient:
      'linear-gradient(90deg, #5c0815 0%, #8a0e2e 30%, #c1121f 50%, #8a0e2e 70%, #5c0815 100%)',
    chip: 'bg-pep-red',
  },
  {
    name: 'Lime',
    tagline: 'Zesty twist',
    description:
      'A bright burst of citrus that cuts through the cola with a clean, tangy finish.',
    gradient:
      'linear-gradient(90deg, #0f4d2a 0%, #1b7a3d 30%, #3fa34d 50%, #1b7a3d 70%, #0f4d2a 100%)',
    chip: 'bg-emerald-600',
  },
  {
    name: 'Vanilla',
    tagline: 'Smooth & warm',
    description:
      'Creamy vanilla warmth wrapped around that signature fizz — dessert, but make it cold.',
    gradient:
      'linear-gradient(90deg, #d8c9a3 0%, #f2e6d0 30%, #fff7e8 50%, #f2e6d0 70%, #d8c9a3 100%)',
    chip: 'bg-amber-500',
    darkText: true,
  },
  {
    name: 'Mango',
    tagline: 'Sun-ripened',
    description:
      'Juicy mango sunshine with a cool cola finish that tastes like a vacation in a can.',
    gradient:
      'linear-gradient(90deg, #b34a0e 0%, #e2681f 30%, #f2994a 50%, #e2681f 70%, #b34a0e 100%)',
    chip: 'bg-orange-500',
  },
];

export default function Flavors() {
  return (
    <section
      id="flavors"
      className="relative overflow-hidden bg-gradient-to-b from-cola-950 to-cola-900 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.3em] text-pep-red">
              The Lineup
            </p>
            <h2 className="text-4xl font-black leading-tight tracking-tight text-white sm:text-5xl">
              A flavor for every{' '}
              <span className="text-pep-red">kind of now.</span>
            </h2>
            <p className="mt-5 text-lg text-cola-100/80">
              Same ice-cold attitude. Six different ways to answer the craving.
              Crack one open and pick your vibe.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {FLAVORS.map((flavor, i) => (
            <Reveal key={flavor.name} variant="up" delay={(i % 3) * 110}>
              <article className="group flex h-full flex-col items-center rounded-3xl border border-white/10 bg-white/[0.03] p-8 text-center transition-all duration-300 hover:-translate-y-2 hover:border-white/20 hover:bg-white/[0.06] hover:shadow-2xl hover:shadow-black/30">
                <div className="mb-8 flex h-56 items-center justify-center">
                  <div className="soda-can" style={{ background: flavor.gradient }}>
                    <span className="sheen" />
                    <div className="label">
                      <span
                        className={`text-[9px] font-black uppercase tracking-[0.26em] ${
                          flavor.darkText ? 'text-cola-950/70' : 'text-white/75'
                        }`}
                      >
                        {flavor.tagline}
                      </span>
                      <span
                        className={`text-xl font-black italic tracking-tight drop-shadow-sm ${
                          flavor.darkText ? 'text-cola-950' : 'text-white'
                        }`}
                      >
                        Pepsi
                      </span>
                      <span
                        className={`text-[8px] font-bold uppercase tracking-[0.18em] ${
                          flavor.darkText ? 'text-cola-950/70' : 'text-white/70'
                        }`}
                      >
                        {flavor.name}
                      </span>
                    </div>
                  </div>
                </div>

                <span
                  className={`mb-3 inline-block rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white ${flavor.chip}`}
                >
                  {flavor.tagline}
                </span>
                <h3 className="text-xl font-bold text-white">{flavor.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-cola-100/70">
                  {flavor.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
