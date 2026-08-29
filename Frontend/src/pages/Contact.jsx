import { useState } from 'react';
import Seo from '../components/Seo';
import { company } from '../data/company';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
    event.currentTarget.reset();
  }

  return (
    <div className="bg-slate-50">
      <Seo title="Kontak" description="Hubungi Mitra Tech Integrasi untuk konsultasi jaringan, data center, cybersecurity, cloud, dan managed infrastructure." path="/contact" />
      <section className="bg-slate-950 py-20 text-white sm:py-24"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><p className="text-sm font-bold uppercase tracking-[0.22em] text-orange-400">Get in touch</p><h1 className="mt-5 max-w-4xl text-4xl font-black tracking-tight sm:text-6xl">Ceritakan kebutuhan dan tantangan proyek Anda.</h1><p className="mt-7 max-w-3xl text-lg leading-8 text-slate-300">Kami akan membantu memetakan ruang lingkup awal, risiko, dan pendekatan teknologi yang sesuai.</p></div></section>

      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:px-6 lg:grid-cols-[1.35fr_0.65fr] lg:px-8 lg:py-24">
        <div className="rounded-3xl bg-white p-7 shadow-sm ring-1 ring-slate-200 sm:p-10">
          <h2 className="text-2xl font-black text-slate-950">Kirim kebutuhan proyek</h2>
          <p className="mt-2 text-sm leading-6 text-slate-500">Form saat ini dalam mode demo dan belum terhubung ke email atau CRM.</p>
          {submitted ? <div className="mt-8 rounded-2xl border border-green-200 bg-green-50 p-6" role="status"><h3 className="font-bold text-green-900">Data formulir berhasil divalidasi.</h3><p className="mt-2 text-sm leading-6 text-green-800">Karena masih mode demo, pesan belum dikirim. Silakan gunakan kontak placeholder di samping untuk pengujian tampilan.</p><button type="button" onClick={() => setSubmitted(false)} className="mt-4 text-sm font-bold text-green-900 underline">Kirim data lain</button></div> : (
            <form onSubmit={handleSubmit} className="mt-8 space-y-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <label className="text-sm font-bold text-slate-700">Nama lengkap <span className="text-orange-600">*</span><input name="name" required autoComplete="name" className="mt-2 block w-full rounded-xl border border-slate-300 px-4 py-3 font-normal text-slate-950 focus:outline-none focus:ring-2 focus:ring-orange-500" /></label>
                <label className="text-sm font-bold text-slate-700">Email bisnis <span className="text-orange-600">*</span><input name="email" type="email" required autoComplete="email" className="mt-2 block w-full rounded-xl border border-slate-300 px-4 py-3 font-normal text-slate-950 focus:outline-none focus:ring-2 focus:ring-orange-500" /></label>
                <label className="text-sm font-bold text-slate-700">Perusahaan<input name="company" autoComplete="organization" className="mt-2 block w-full rounded-xl border border-slate-300 px-4 py-3 font-normal text-slate-950 focus:outline-none focus:ring-2 focus:ring-orange-500" /></label>
                <label className="text-sm font-bold text-slate-700">Nomor telepon<input name="phone" type="tel" autoComplete="tel" className="mt-2 block w-full rounded-xl border border-slate-300 px-4 py-3 font-normal text-slate-950 focus:outline-none focus:ring-2 focus:ring-orange-500" /></label>
              </div>
              <label className="block text-sm font-bold text-slate-700">Topik layanan <span className="text-orange-600">*</span><select name="service" required defaultValue="" className="mt-2 block w-full rounded-xl border border-slate-300 bg-white px-4 py-3 font-normal text-slate-950 focus:outline-none focus:ring-2 focus:ring-orange-500"><option value="" disabled>Pilih layanan</option><option>Data Center & Cabling</option><option>Network & Cybersecurity</option><option>Managed Cloud & SLA</option><option>Hospitality Technology</option><option>Automation & AI</option><option>Lainnya</option></select></label>
              <label className="block text-sm font-bold text-slate-700">Detail kebutuhan <span className="text-orange-600">*</span><textarea name="message" rows="5" required className="mt-2 block w-full resize-y rounded-xl border border-slate-300 px-4 py-3 font-normal text-slate-950 focus:outline-none focus:ring-2 focus:ring-orange-500" /></label>
              <button type="submit" className="w-full rounded-xl bg-orange-500 px-6 py-4 text-sm font-black text-slate-950 transition hover:bg-orange-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2">Validasi Pesan</button>
            </form>
          )}
        </div>

        <aside className="space-y-6">
          <div className="rounded-3xl bg-blue-900 p-8 text-white"><p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-400">Kontak placeholder</p><h2 className="mt-4 text-2xl font-black">Mitra Tech Integrasi</h2><div className="mt-7 space-y-6 text-sm"><div><p className="font-bold text-blue-200">Email</p><a href={`mailto:${company.email}`} className="mt-1 block hover:text-orange-400">{company.email}</a></div><div><p className="font-bold text-blue-200">Telepon</p><a href={`tel:${company.phoneHref}`} className="mt-1 block hover:text-orange-400">{company.phone}</a></div><div><p className="font-bold text-blue-200">Lokasi</p><p className="mt-1">{company.location}</p></div></div></div>
          <div className="rounded-3xl border border-orange-200 bg-orange-50 p-7"><h2 className="font-black text-orange-950">Dukungan NOC</h2><p className="mt-3 text-sm leading-6 text-orange-900/75">Kanal dukungan 24/7 khusus klien akan dicantumkan setelah nomor operasional resmi tersedia.</p></div>
        </aside>
      </section>
    </div>
  );
}
