import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import { company, metrics } from '../data/company';

const principles = [
  { title: 'Deep Engineering Precision', text: 'Desain teknis berbasis SLD, schematic diagram, standar instalasi, dan pengujian terukur.' },
  { title: 'Security by Design', text: 'Keamanan jaringan, data, dan akses dipertimbangkan sejak fase arsitektur, bukan sebagai tambahan.' },
  { title: 'Cost-conscious Scalability', text: 'Solusi dipilih berdasarkan kebutuhan nyata, total cost of ownership, dan jalur ekspansi jangka panjang.' },
];

export default function About() {
  return (
    <div className="bg-white">
      <Seo title="Tentang Kami" description="Profil CV Mitra Tech Integrasi, partner engineering dan system integration yang berdiri sejak 2021 di Bali." path="/about" />
      <section className="bg-slate-950 py-20 text-white sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-orange-400">Who we are</p>
          <h1 className="mt-5 max-w-4xl text-4xl font-black tracking-tight sm:text-6xl">Partner teknologi yang menjembatani strategi bisnis dan presisi engineering.</h1>
          <p className="mt-7 max-w-3xl text-lg leading-8 text-slate-300">{company.name} berdiri pada 2021 untuk membantu organisasi membangun infrastruktur digital yang aman, adaptif, dan berkelanjutan.</p>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div><p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-600">Our story</p><h2 className="mt-4 text-3xl font-black tracking-tight text-slate-950 sm:text-5xl">Teknologi kompleks, dibuat lebih mudah dioperasikan.</h2></div>
          <div className="space-y-5 text-base leading-8 text-slate-600">
            <p>Kami menggabungkan pengetahuan teknologi yang terus berkembang dengan pemahaman operasional klien. Tujuannya bukan sekadar memasang perangkat, tetapi menciptakan sistem yang bekerja sebagai satu kesatuan.</p>
            <p>Tim kami menangani perencanaan, pemilihan teknologi, deployment, integrasi software interface, dokumentasi, training, hingga pemeliharaan. Pendekatan ini membantu mengurangi risiko downtime dan menjaga investasi tetap relevan.</p>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-50 py-14">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
          {metrics.map((metric) => <div key={metric.label}><p className="text-4xl font-black text-orange-600">{metric.value}</p><p className="mt-2 text-sm font-semibold leading-6 text-slate-600">{metric.label}</p></div>)}
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl"><p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-600">How we work</p><h2 className="mt-4 text-3xl font-black tracking-tight text-slate-950 sm:text-5xl">Fondasi untuk hasil yang dapat dipertanggungjawabkan.</h2></div>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {principles.map((principle, index) => <article key={principle.title} className="rounded-3xl border border-slate-200 p-8"><span className="text-sm font-black text-orange-600">0{index + 1}</span><h3 className="mt-5 text-xl font-black text-slate-950">{principle.title}</h3><p className="mt-3 leading-7 text-slate-600">{principle.text}</p></article>)}
          </div>
        </div>
      </section>

      <section className="bg-blue-900 py-16 text-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8"><div><h2 className="text-3xl font-black">Butuh partner engineering untuk proyek berikutnya?</h2><p className="mt-3 text-blue-100">Mari mulai dari pemetaan kebutuhan dan risiko operasional Anda.</p></div><Link to="/contact" className="shrink-0 rounded-full bg-orange-500 px-7 py-3.5 text-center text-sm font-bold text-slate-950 hover:bg-orange-400">Jadwalkan Konsultasi</Link></div>
      </section>
    </div>
  );
}
