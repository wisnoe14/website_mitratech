import { Link, useParams } from 'react-router-dom';
import Seo from '../components/Seo';
import { projects } from '../data/company';

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return <section className="mx-auto max-w-3xl px-4 py-24 text-center"><Seo title="Proyek tidak ditemukan" description="Proyek yang Anda cari tidak tersedia." path={`/projects/${slug}`} /><p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-600">404</p><h1 className="mt-4 text-4xl font-black text-slate-950">Proyek tidak ditemukan.</h1><Link to="/projects" className="mt-8 inline-flex rounded-full bg-slate-950 px-6 py-3 text-sm font-bold text-white">Kembali ke portofolio</Link></section>;
  }

  return (
    <article className="bg-white">
      <Seo title={project.name} description={project.summary} path={`/projects/${project.slug}`} image={project.image} />
      <section className="bg-slate-950 py-16 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link to="/projects" className="text-sm font-bold text-orange-400 hover:text-orange-300">← Semua proyek</Link>
          <p className="mt-10 text-sm font-bold uppercase tracking-[0.2em] text-orange-400">{project.category} · {project.location}</p>
          <h1 className="mt-4 max-w-5xl text-4xl font-black tracking-tight sm:text-6xl">{project.name}</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">{project.summary}</p>
        </div>
      </section>

      <section className="py-14 sm:py-20"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><img src={project.image} alt={`${project.name} - referensi lokasi proyek`} className="aspect-[16/8] w-full rounded-3xl object-cover shadow-xl" /></div></section>

      <section className="pb-20 sm:pb-28"><div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_0.8fr] lg:px-8"><div className="space-y-10"><div><p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-600">Tantangan</p><h2 className="mt-3 text-3xl font-black text-slate-950">Kebutuhan operasional</h2><p className="mt-5 leading-8 text-slate-600">{project.challenge}</p></div><div><p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-600">Solusi</p><h2 className="mt-3 text-3xl font-black text-slate-950">Pendekatan implementasi</h2><p className="mt-5 leading-8 text-slate-600">{project.solution}</p></div></div><aside className="rounded-3xl bg-slate-50 p-8"><h2 className="text-xl font-black text-slate-950">Ruang lingkup</h2><ul className="mt-6 space-y-4">{project.scope.map((item) => <li key={item} className="flex gap-3 font-semibold text-slate-700"><span className="text-orange-500" aria-hidden="true">✓</span>{item}</li>)}</ul><Link to="/contact" className="mt-8 inline-flex w-full justify-center rounded-full bg-slate-950 px-6 py-3 text-sm font-bold text-white hover:bg-orange-600">Diskusikan proyek serupa</Link></aside></div></section>
    </article>
  );
}
