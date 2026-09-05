const regions = [
  {
    name: 'Bali',
    detail: 'Integrasi jaringan, hospitality technology, dan managed infrastructure.',
    position: { left: '21%', top: '45%' },
    labelClass: 'right-4 top-1/2 -translate-y-1/2',
  },
  {
    name: 'Lombok',
    detail: 'Implementasi on-site, commissioning, dan dukungan operasional.',
    position: { left: '27%', top: '48%' },
    labelClass: 'left-1/2 top-8 -translate-x-1/2',
  },
  {
    name: 'NTT',
    detail: 'Deployment lintas pulau dengan koordinasi teknis dan remote support.',
    position: { left: '69%', top: '50%' },
    labelClass: 'left-1/2 top-8 -translate-x-1/2',
  },
];

const mapUrl = 'https://www.openstreetmap.org/export/embed.html?bbox=114.15%2C-11.35%2C125.2%2C-7.55&layer=mapnik';

export default function CoverageMap() {
  return (
    <section className="overflow-hidden bg-blue-900 py-20 text-white sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-400">Area jangkauan kami</p>
            <h2 className="mt-4 text-3xl font-black tracking-tight sm:text-5xl">Dukungan teknologi dari Bali hingga Nusa Tenggara.</h2>
            <p className="mt-6 max-w-xl leading-8 text-blue-100">
              Tim kami menjangkau kebutuhan implementasi dan dukungan teknis di Bali, Lombok, serta wilayah Nusa Tenggara Timur melalui kombinasi deployment on-site dan koordinasi remote.
            </p>
            <div className="mt-8 space-y-3">
              {regions.map((region) => (
                <div key={region.name} className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
                  <div className="flex gap-4">
                    <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-orange-400 shadow-[0_0_0_6px_rgba(251,116,24,0.18)]" />
                    <div>
                      <h3 className="font-black text-white">{region.name}</h3>
                      <p className="mt-1 text-sm leading-6 text-blue-100">{region.detail}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="overflow-hidden rounded-[2rem] border border-white/15 bg-white p-2 shadow-2xl shadow-slate-950/35 sm:p-3">
            <div className="relative min-h-[430px] overflow-hidden rounded-[1.5rem] bg-slate-200 sm:min-h-[540px]">
              <iframe
                title="Peta jangkauan Mitra Tech Integrasi di Bali, Lombok, dan Nusa Tenggara Timur"
                src={mapUrl}
                loading="lazy"
                tabIndex="-1"
                className="pointer-events-none absolute inset-0 h-full w-full border-0 grayscale-[18%]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-blue-950/20 via-transparent to-white/5" />
              <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 1000 540" preserveAspectRatio="none" aria-hidden="true">
                <path d="M210 243 C235 248 250 255 270 260 S560 255 690 270" fill="none" stroke="white" strokeOpacity="0.95" strokeWidth="8" strokeLinecap="round" strokeDasharray="3 20" vectorEffect="non-scaling-stroke" />
              </svg>
              {regions.map((region) => (
                <div
                  key={region.name}
                  className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
                  style={region.position}
                  aria-hidden="true"
                >
                  <span className="absolute left-1/2 top-1/2 h-9 w-9 -translate-x-1/2 -translate-y-1/2 animate-ping rounded-full bg-orange-500/35" />
                  <span className="relative flex h-6 w-6 items-center justify-center rounded-full border-4 border-white bg-orange-500 shadow-lg">
                    <span className="h-1.5 w-1.5 rounded-full bg-white" />
                  </span>
                  <span className={`absolute whitespace-nowrap rounded-full bg-slate-950 px-3 py-1.5 text-xs font-black text-white shadow-lg ${region.labelClass}`}>{region.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
