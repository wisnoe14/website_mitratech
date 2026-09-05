import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import { servicePillars } from '../data/company';

const process = [
  ['Discovery', 'Audit sistem, tujuan bisnis, risiko, dan batasan proyek.'],
  ['Architecture', 'Blueprint, SLD, schematic, pemilihan teknologi, dan estimasi biaya.'],
  ['Deployment', 'Instalasi, integrasi, quality assurance, dan dokumentasi.'],
  ['Operate', 'Monitoring, support, preventive maintenance, dan optimasi berkelanjutan.'],
];

export default function Services() {
  return (
    <div className="bg-white">
      <Seo title="Layanan" description="Layanan consultancy, managed services, professional services, AI integration, dan maintenance dari Mitra Tech Integrasi." path="/services" />
      <section className="bg-slate-950 py-20 text-white sm:py-28"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><p className="text-sm font-bold uppercase tracking-[0.22em] text-orange-400">Our services</p><h1 className="mt-5 max-w-4xl text-4xl font-black tracking-tight sm:text-6xl">Satu partner untuk merancang, membangun, dan mengelola infrastruktur IT.</h1><p className="mt-7 max-w-3xl text-lg leading-8 text-slate-300">Layanan kami menghubungkan strategi, engineering, deployment, dan operasi agar setiap investasi teknologi menghasilkan dampak yang terukur.</p></div></section>

      <section className="py-20 sm:py-28"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div className="grid gap-7 md:grid-cols-2">{servicePillars.map((service, index) => <article key={service.title} className="rounded-3xl border border-slate-200 p-8 shadow-sm sm:p-10"><div className="flex items-start justify-between gap-5"><div><p className="text-sm font-black text-orange-600">0{index + 1}</p><h2 className="mt-4 text-2xl font-black text-slate-950 sm:text-3xl">{service.title}</h2></div><span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-500">End-to-end</span></div><p className="mt-5 leading-7 text-slate-600">{service.description}</p><ul className="mt-7 space-y-3">{service.capabilities.map((capability) => <li key={capability} className="flex items-center gap-3 text-sm font-semibold text-slate-700"><span className="flex h-6 w-6 items-center justify-center rounded-full bg-orange-100 text-orange-700" aria-hidden="true">✓</span>{capability}</li>)}</ul></article>)}</div></div></section>

      <section className="bg-slate-50 py-20 sm:py-28"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div className="max-w-3xl"><p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-600">Delivery methodology</p><h2 className="mt-4 text-3xl font-black text-slate-950 sm:text-5xl">Proses jelas, risiko lebih terkendali.</h2></div><ol className="mt-12 grid gap-5 lg:grid-cols-4">{process.map(([title, text], index) => <li key={title} className="rounded-2xl bg-white p-7 shadow-sm"><span className="text-3xl font-black text-orange-500">{String(index + 1).padStart(2, '0')}</span><h3 className="mt-6 text-xl font-black text-slate-950">{title}</h3><p className="mt-3 text-sm leading-6 text-slate-600">{text}</p></li>)}</ol></div></section>

      <section className="bg-orange-500 py-16"><div className="mx-auto flex max-w-7xl flex-col gap-7 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8"><div><h2 className="text-3xl font-black text-slate-950">Mulai dari audit kebutuhan Anda.</h2><p className="mt-2 text-orange-950/80">Tim engineering kami siap membantu menyusun ruang lingkup awal.</p></div><Link to="/contact" className="rounded-full bg-slate-950 px-7 py-3.5 text-center text-sm font-bold text-white hover:bg-blue-900">Hubungi Tim Kami</Link></div></section>
    </div>
  );
}
