import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import CoverageMap from '../components/CoverageMap';
import PartnerMarquee from '../components/PartnerMarquee';
import { metrics, projects, servicePillars } from '../data/company';
import heroImageOne from '../assets/Home/1.jpg';
import heroImageTwo from '../assets/Home/2.jpg';
import heroImageThree from '../assets/Home/3.jpg';
import heroImageFour from '../assets/Home/4.jpg';

const heroImages = [heroImageOne, heroImageTwo, heroImageThree, heroImageFour];

export default function Home() {
  const [activeHero, setActiveHero] = useState(0);
  const featuredProjects = projects.slice(0, 3);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const timer = window.setInterval(() => {
      setActiveHero((current) => (current + 1) % heroImages.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="bg-white">
      <Seo title="System Integration & Managed Infrastructure" description="Mitra Tech Integrasi menyediakan solusi data center, jaringan, keamanan siber, hospitality technology, cloud, dan managed infrastructure." />

      <section className="relative isolate min-h-[650px] overflow-hidden bg-slate-950 text-white lg:min-h-[720px]">
        {heroImages.map((image, index) => (
          <img
            key={image}
            src={image}
            alt=""
            aria-hidden="true"
            fetchPriority={index === 0 ? 'high' : 'auto'}
            className={`absolute inset-0 -z-20 h-full w-full object-cover transition-opacity duration-1000 motion-reduce:transition-none ${index === activeHero ? 'opacity-100' : 'opacity-0'}`}
          />
        ))}
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-slate-950 via-slate-950/90 to-slate-950/35" />
        <div className="mx-auto flex min-h-[650px] max-w-7xl items-center px-4 py-20 sm:px-6 lg:min-h-[720px] lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.24em] text-orange-400">Next-generation systems integration</p>
            <h1 className="mt-5 text-4xl font-black leading-tight tracking-tight sm:text-6xl lg:text-7xl">
              Infrastruktur digital yang tangguh untuk bisnis yang terus bergerak.
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-8 text-slate-200 sm:text-lg">
              Kami merancang, mengintegrasikan, dan mengelola jaringan, data center, cyber security, cloud, serta teknologi hospitality dalam satu ekosistem yang aman dan skalabel.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link to="/contact" className="rounded-full bg-orange-500 px-6 py-3.5 text-center text-sm font-bold text-slate-950 transition hover:bg-orange-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">Konsultasikan Proyek</Link>
              <Link to="/projects" className="rounded-full border border-white/40 bg-white/10 px-6 py-3.5 text-center text-sm font-bold text-white backdrop-blur transition hover:bg-white hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">Lihat Portofolio</Link>
            </div>
          </div>
        </div>
        <div className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 gap-2" aria-label="Pilih wallpaper hero">
          {heroImages.map((image, index) => (
            <button
              key={image}
              type="button"
              onClick={() => setActiveHero(index)}
              className={`h-2.5 rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 ${index === activeHero ? 'w-9 bg-orange-500' : 'w-2.5 bg-white/60 hover:bg-white'}`}
              aria-label={`Tampilkan wallpaper ${index + 1}`}
              aria-pressed={index === activeHero}
            />
          ))}
        </div>
      </section>

      <section aria-label="Pencapaian perusahaan" className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
          {metrics.map((metric) => (
            <div key={metric.label} className="border-slate-200 px-3 py-8 text-center even:border-l lg:border-l lg:first:border-l-0">
              <p className="text-3xl font-black text-slate-950 sm:text-4xl">{metric.value}</p>
              <p className="mx-auto mt-2 max-w-[180px] text-xs font-semibold leading-5 text-slate-500 sm:text-sm">{metric.label}</p>
            </div>
          ))}
        </div>
      </section>

      <CoverageMap />

      <section className="py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-end lg:px-8">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-600">Engineering with purpose</p>
            <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-950 sm:text-5xl">Dari desain teknis hingga operasi berkelanjutan.</h2>
          </div>
          <div className="space-y-5 text-base leading-8 text-slate-600">
            <p>Sejak 2021, CV Mitra Tech Integrasi membantu enterprise dan pelaku hospitality menyederhanakan teknologi yang kompleks menjadi infrastruktur yang terukur, terintegrasi, dan mudah dipelihara.</p>
            <p>Setiap implementasi dimulai dari pemetaan kebutuhan, Single Line Diagram dan schematic design, lalu dilanjutkan dengan integrasi perangkat, software interface, pengujian, serta dukungan operasional.</p>
            <Link to="/about" className="inline-flex font-bold text-orange-600 hover:text-orange-700">Kenali pendekatan kami <span aria-hidden="true" className="ml-2">→</span></Link>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-600">Service pillars</p>
            <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-950 sm:text-5xl">Dukungan menyeluruh sepanjang siklus teknologi.</h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {servicePillars.map((service, index) => (
              <article key={service.title} className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-9">
                <span className="text-sm font-black text-orange-600">0{index + 1}</span>
                <h3 className="mt-4 text-2xl font-black text-slate-950">{service.title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{service.description}</p>
                <ul className="mt-6 space-y-2 text-sm font-semibold text-slate-700">
                  {service.capabilities.map((item) => <li key={item} className="flex gap-3"><span className="text-orange-500" aria-hidden="true">✓</span>{item}</li>)}
                </ul>
              </article>
            ))}
          </div>
          <Link to="/services" className="mt-9 inline-flex rounded-full bg-slate-950 px-6 py-3 text-sm font-bold text-white hover:bg-orange-600">Pelajari semua layanan</Link>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-3xl">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-600">Selected projects</p>
              <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-950 sm:text-5xl">Implementasi nyata di industri hospitality.</h2>
            </div>
            <Link to="/projects" className="shrink-0 font-bold text-orange-600 hover:text-orange-700">Semua proyek →</Link>
          </div>
          <div className="mt-12 grid gap-7 lg:grid-cols-3">
            {featuredProjects.map((project) => (
              <article key={project.slug} className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl motion-reduce:hover:translate-y-0">
                <img src={project.image} alt={project.name} loading="lazy" className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-105 motion-reduce:transform-none" />
                <div className="p-6">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-orange-600">{project.category}</p>
                  <h3 className="mt-3 text-xl font-black text-slate-950">{project.name}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{project.summary}</p>
                  <Link to={`/projects/${project.slug}`} className="mt-5 inline-flex font-bold text-slate-950 hover:text-orange-600">Lihat studi kasus →</Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-blue-900 py-20 text-white sm:py-24">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-400">Client trust</p>
          <blockquote className="mt-7 text-2xl font-bold leading-relaxed sm:text-4xl">“Mitra Tech Integrasi memodernisasi arsitektur jaringan kami menjadi lingkungan hybrid yang terintegrasi. Respons SLA dan kedalaman teknis mereka menetapkan standar baru.”</blockquote>
          <p className="mt-7 text-sm font-semibold text-blue-100">IT Manager - Kanvaz Village Resort Seminyak</p>
        </div>
      </section>

      <section className="overflow-hidden bg-slate-50 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-600">Technology ecosystem</p>
          <h2 className="mt-4 text-3xl font-black text-slate-950 sm:text-4xl">Platform global, integrasi lokal.</h2>
          <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-600">Ekosistem vendor lintas network, security, compute, collaboration, audiovisual, dan power infrastructure.</p>
        </div>
        <PartnerMarquee />
      </section>

      <section className="bg-orange-500 py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-7 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div><p className="text-sm font-black uppercase tracking-[0.2em] text-orange-950/70">Ready to integrate?</p><h2 className="mt-2 text-3xl font-black text-slate-950 sm:text-4xl">Bangun fondasi teknologi Anda bersama kami.</h2></div>
          <Link to="/contact" className="shrink-0 rounded-full bg-slate-950 px-7 py-3.5 text-center text-sm font-bold text-white hover:bg-blue-900">Mulai Diskusi</Link>
        </div>
      </section>
    </div>
  );
}
