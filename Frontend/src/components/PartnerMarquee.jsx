import { technologyPartnerRows } from '../data/technologyPartners';

function PartnerCard({ partner, duplicate = false }) {
  return (
    <li className="flex h-[144px] w-[260px] shrink-0 flex-col items-center justify-center gap-3 rounded-3xl border border-slate-200 bg-white px-6 py-5 shadow-sm sm:w-[280px]" aria-hidden={duplicate || undefined}>
      <span className="flex h-14 w-full items-center justify-center">
        <img
          src={partner.logo}
          alt={duplicate ? '' : `${partner.name} logo`}
          loading="lazy"
          className="max-h-14 max-w-[150px] object-contain"
        />
      </span>
      <span className="w-full whitespace-nowrap text-center text-base font-black text-slate-800">{partner.name}</span>
    </li>
  );
}

function PartnerGroup({ partners, duplicate = false }) {
  return (
    <ul className="flex shrink-0 gap-5 pr-5" aria-hidden={duplicate || undefined}>
      {partners.map((partner) => <PartnerCard key={partner.name} partner={partner} duplicate={duplicate} />)}
    </ul>
  );
}

export default function PartnerMarquee() {
  return (
    <div className="mt-14 space-y-8">
      {technologyPartnerRows.map((row) => (
        <div key={row.label}>
          <p className="mx-auto mb-3 max-w-7xl px-4 text-left text-xs font-black uppercase tracking-[0.18em] text-slate-400 sm:px-6 lg:px-8">{row.label}</p>
          <div
            className="partner-marquee focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
            role="region"
            aria-label={`${row.label} technology partners. Arahkan pointer atau fokuskan untuk menghentikan animasi.`}
            tabIndex={0}
          >
            <div
              className="partner-marquee-track"
              data-direction={row.direction}
              style={{ '--marquee-duration': row.duration }}
            >
              <PartnerGroup partners={row.partners} />
              <PartnerGroup partners={row.partners} duplicate />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
