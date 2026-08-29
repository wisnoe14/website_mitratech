import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import { solutions } from '../data/company';

const industries = ['Hospitality & Tourism', 'Corporate & Enterprise', 'Government & Public Sector', 'Healthcare', 'Education & Campus', 'Retail & Commercial'];

export default function Solutions() {
  return (
    <div className="bg-white">
      <Seo title="Solusi Teknologi" description="Solusi data center, jaringan enterprise, cyber security, cloud, hospitality, building automation, dan AI integration." path="/solutions" />
      <section className="bg-blue-900 py-20 text-white sm:py-28"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><p className="text-sm font-bold uppercase tracking-[0.22em] text-orange-400">Integrated solutions</p><h1 className="mt-5 max-w-4xl text-4xl font-black tracking-tight sm:text-6xl">Arsitektur terintegrasi untuk tantangan teknologi yang berbeda.</h1><p className="mt-7 max-w-3xl text-lg leading-8 text-blue-100">Kami menggabungkan network, security, compute, cloud, automation, dan analytics menjadi sistem yang dapat dipantau serta dikembangkan dari satu fondasi.</p></div></section>

      <section className="py-20 sm:py-28"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{solutions.map((solution, index) => <article key={solution.title} className="flex flex-col rounded-3xl border border-slate-200 p-7 transition hover:border-orange-300 hover:shadow-xl"><span className="text-sm font-black text-orange-600">0{index + 1}</span><h2 className="mt-5 text-2xl font-black text-slate-950">{solution.title}</h2><p className="mt-4 flex-1 leading-7 text-slate-600">{solution.description}</p><div className="mt-7 flex flex-wrap gap-2">{solution.tags.map((tag) => <span key={tag} className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-600">{tag}</span>)}</div></article>)}</div></div></section>

      <section className="bg-slate-950 py-20 text-white sm:py-24"><div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8"><div><p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-400">Industry expertise</p><h2 className="mt-4 text-3xl font-black sm:text-5xl">Solusi dirancang mengikuti konteks operasional.</h2><p className="mt-6 leading-8 text-slate-300">Kepadatan perangkat di hotel, compliance di sektor publik, uptime rumah sakit, dan keamanan enterprise memerlukan keputusan arsitektur yang berbeda. Kami menyesuaikan desain, deployment, serta model dukungan untuk setiap lingkungan.</p><Link to="/projects" className="mt-8 inline-flex rounded-full bg-orange-500 px-6 py-3 text-sm font-bold text-slate-950 hover:bg-orange-400">Lihat Implementasi</Link></div><ul className="grid gap-3 sm:grid-cols-2">{industries.map((industry) => <li key={industry} className="rounded-2xl border border-slate-700 bg-slate-900 p-5 font-bold">{industry}</li>)}</ul></div></section>

      <section className="py-16"><div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8"><div><h2 className="text-3xl font-black text-slate-950">Tidak menemukan solusi yang tepat?</h2><p className="mt-2 text-slate-600">Kami dapat merancang arsitektur khusus berdasarkan kebutuhan dan anggaran.</p></div><Link to="/contact" className="rounded-full bg-slate-950 px-7 py-3.5 text-center text-sm font-bold text-white hover:bg-orange-600">Minta Konsultasi</Link></div></section>
    </div>
  );
}
