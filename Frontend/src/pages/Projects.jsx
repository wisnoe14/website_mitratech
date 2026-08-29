import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import { projects } from '../data/company';

export default function Projects() {
  return (
    <div className="bg-white">
      <Seo title="Portofolio Proyek" description="Referensi proyek jaringan, CCTV, cybersecurity, dan preventive maintenance Mitra Tech Integrasi di industri hospitality Bali." path="/projects" />
      <section className="bg-slate-950 py-20 text-white sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-orange-400">Project references</p>
          <h1 className="mt-5 max-w-4xl text-4xl font-black tracking-tight sm:text-6xl">Bukti implementasi pada lingkungan operasional nyata.</h1>
          <p className="mt-7 max-w-3xl text-lg leading-8 text-slate-300">Portofolio terpilih yang mencakup enterprise Wi-Fi, network infrastructure, CCTV, cybersecurity, dan pemeliharaan preventif di properti hospitality.</p>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            {projects.map((project, index) => (
              <article key={project.slug} className={`group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:shadow-xl ${index === 0 ? 'md:col-span-2' : ''}`}>
                <div className={index === 0 ? 'lg:grid lg:grid-cols-2' : ''}>
                  <img src={project.image} alt={project.name} className="aspect-[16/10] h-full w-full object-cover" loading={index === 0 ? 'eager' : 'lazy'} />
                  <div className="flex flex-col justify-center p-7 sm:p-9">
                    <div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-[0.15em] text-orange-600"><span>{project.category}</span><span className="text-slate-300">•</span><span className="text-slate-500">{project.location}</span></div>
                    <h2 className="mt-4 text-2xl font-black text-slate-950 sm:text-3xl">{project.name}</h2>
                    <p className="mt-4 leading-7 text-slate-600">{project.summary}</p>
                    <Link to={`/projects/${project.slug}`} className="mt-6 inline-flex font-bold text-slate-950 hover:text-orange-600">Baca studi kasus <span className="ml-2" aria-hidden="true">→</span></Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-orange-500 py-16"><div className="mx-auto flex max-w-7xl flex-col gap-7 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8"><div><h2 className="text-3xl font-black text-slate-950">Punya tantangan infrastruktur serupa?</h2><p className="mt-2 text-orange-950/80">Ceritakan ruang lingkup proyek Anda dan kami akan membantu memetakan langkah awal.</p></div><Link to="/contact" className="rounded-full bg-slate-950 px-7 py-3.5 text-center text-sm font-bold text-white hover:bg-blue-900">Diskusikan Proyek</Link></div></section>
    </div>
  );
}
