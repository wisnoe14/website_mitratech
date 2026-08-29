import React from 'react';

export default function Contact() {
  return (
    <div className="w-full font-sans bg-slate-50">
      
      {/* ========================================= */}
      {/* 1. HERO SECTION (Dark Header)             */}
      {/* ========================================= */}
      <section className="relative overflow-hidden bg-slate-900 py-24 sm:py-32">
        {/* Dekorasi Glow */}
        <div className="absolute top-0 left-0 -translate-x-1/4 -translate-y-1/4">
          <div className="h-96 w-96 rounded-full bg-orange-600/20 blur-[100px] pointer-events-none"></div>
        </div>

        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <span className="text-sm font-bold uppercase tracking-widest text-orange-500">
            Get in Touch
          </span>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Hubungi <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-blue-500">Tim Ahli Kami</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base text-slate-300 sm:text-lg">
            Apakah Anda membutuhkan konsultasi infrastruktur jaringan, pengadaan perangkat, atau dukungan teknis? Kami siap membantu mewujudkan solusi terbaik untuk bisnis Anda.
          </p>
        </div>
      </section>

      {/* ========================================= */}
      {/* 2. MAIN CONTACT AREA                      */}
      {/* ========================================= */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24 relative z-10 -mt-12 lg:-mt-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          
          {/* --------------------------------------- */}
          {/* BAGIAN KIRI: Formulir Kontak            */}
          {/* --------------------------------------- */}
          <div className="lg:col-span-2 rounded-3xl bg-white p-8 sm:p-12 shadow-xl ring-1 ring-slate-200">
            <h2 className="text-2xl font-bold text-slate-900">Kirim Pesan</h2>
            <p className="mt-2 text-sm text-slate-500 mb-8">
              Isi formulir di bawah ini dan perwakilan tim kami akan menghubungi Anda dalam kurun waktu 1x24 jam kerja.
            </p>

            <form action="#" method="POST" className="space-y-6">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {/* Nama Lengkap */}
                <div>
                  <label htmlFor="full-name" className="block text-sm font-semibold leading-6 text-slate-900">
                    Nama Lengkap <span className="text-red-500">*</span>
                  </label>
                  <div className="mt-2.5">
                    <input
                      type="text"
                      name="full-name"
                      id="full-name"
                      autoComplete="name"
                      required
                      placeholder="John Doe"
                      className="block w-full rounded-lg border-0 px-4 py-3 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-orange-600 sm:text-sm sm:leading-6 transition-shadow"
                    />
                  </div>
                </div>

                {/* Email Bisnis */}
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold leading-6 text-slate-900">
                    Email Bisnis <span className="text-red-500">*</span>
                  </label>
                  <div className="mt-2.5">
                    <input
                      type="email"
                      name="email"
                      id="email"
                      autoComplete="email"
                      required
                      placeholder="john@company.com"
                      className="block w-full rounded-lg border-0 px-4 py-3 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-orange-600 sm:text-sm sm:leading-6 transition-shadow"
                    />
                  </div>
                </div>

                {/* Nama Perusahaan */}
                <div>
                  <label htmlFor="company" className="block text-sm font-semibold leading-6 text-slate-900">
                    Nama Perusahaan
                  </label>
                  <div className="mt-2.5">
                    <input
                      type="text"
                      name="company"
                      id="company"
                      autoComplete="organization"
                      placeholder="PT Maju Bersama"
                      className="block w-full rounded-lg border-0 px-4 py-3 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-orange-600 sm:text-sm sm:leading-6 transition-shadow"
                    />
                  </div>
                </div>

                {/* Nomor Telepon */}
                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold leading-6 text-slate-900">
                    Nomor Telepon
                  </label>
                  <div className="mt-2.5">
                    <input
                      type="tel"
                      name="phone"
                      id="phone"
                      autoComplete="tel"
                      placeholder="+62 812 3456 7890"
                      className="block w-full rounded-lg border-0 px-4 py-3 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-orange-600 sm:text-sm sm:leading-6 transition-shadow"
                    />
                  </div>
                </div>
              </div>

              {/* Pilihan Layanan */}
              <div>
                <label htmlFor="service" className="block text-sm font-semibold leading-6 text-slate-900">
                  Topik Layanan <span className="text-red-500">*</span>
                </label>
                <div className="mt-2.5">
                  <select
                    id="service"
                    name="service"
                    required
                    className="block w-full rounded-lg border-0 px-4 py-3 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 focus:ring-2 focus:ring-inset focus:ring-orange-600 sm:text-sm sm:leading-6"
                  >
                    <option value="">-- Pilih Topik --</option>
                    <option value="networking">Networking & Cabling</option>
                    <option value="cctv">Sistem Keamanan & CCTV</option>
                    <option value="datacenter">Infrastruktur Data Center</option>
                    <option value="managed_service">Managed IT Services</option>
                    <option value="other">Pertanyaan Lainnya</option>
                  </select>
                </div>
              </div>

              {/* Pesan */}
              <div>
                <label htmlFor="message" className="block text-sm font-semibold leading-6 text-slate-900">
                  Detail Kebutuhan <span className="text-red-500">*</span>
                </label>
                <div className="mt-2.5">
                  <textarea
                    name="message"
                    id="message"
                    rows={5}
                    required
                    placeholder="Ceritakan secara singkat masalah atau kebutuhan infrastruktur yang ingin Anda diskusikan..."
                    className="block w-full rounded-lg border-0 px-4 py-3 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-orange-600 sm:text-sm sm:leading-6 transition-shadow resize-none"
                  />
                </div>
              </div>

              {/* Tombol Submit */}
              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full rounded-lg bg-orange-600 px-8 py-4 text-center text-sm font-bold text-white shadow-md hover:bg-orange-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 transition-all duration-300"
                >
                  Kirim Pesan Sekarang
                </button>
              </div>
            </form>
          </div>

          {/* --------------------------------------- */}
          {/* BAGIAN KANAN: Informasi Kontak & Peta   */}
          {/* --------------------------------------- */}
          <div className="flex flex-col gap-6">
            
            {/* Info Card: Kantor Pusat */}
            <div className="rounded-2xl bg-slate-900 p-8 shadow-lg ring-1 ring-slate-800 text-white">
              <h3 className="text-lg font-bold mb-6 flex items-center border-b border-slate-700 pb-4">
                Informasi Kontak
              </h3>
              
              <div className="space-y-6">
                {/* Alamat */}
                <div className="flex gap-x-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-800 text-orange-400">
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold">Kantor Pusat</h4>
                    <p className="mt-1 text-sm text-slate-400 leading-relaxed">
                      Jl. Raya Puputan, Renon<br />
                      Denpasar, Bali<br />
                      Indonesia, 80226
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex gap-x-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-800 text-orange-400">
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold">Alamat Email</h4>
                    <a href="mailto:hello@company.com" className="mt-1 text-sm text-slate-400 hover:text-orange-400 transition-colors">
                      hello@company.com
                    </a>
                  </div>
                </div>

                {/* Telepon */}
                <div className="flex gap-x-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-800 text-orange-400">
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-2.896-1.596-5.48-4.08-7.074-6.97l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold">Layanan Pelanggan</h4>
                    <p className="mt-1 text-sm text-slate-400">
                      +62 811 2233 4455<br />
                      <span className="text-xs text-slate-500">(Senin - Jumat, 09:00 - 17:00 WITA)</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Kotak Bantuan Darurat / NOC */}
            <div className="rounded-2xl border border-orange-200 bg-orange-50 p-6 shadow-sm">
              <h3 className="text-base font-bold text-orange-900 mb-2">Bantuan Darurat IT (24/7)</h3>
              <p className="text-sm text-orange-700 leading-relaxed mb-4">
                Klien dengan kontrak *Managed Services* aktif yang mengalami insiden jaringan dapat langsung menghubungi tim NOC kami.
              </p>
              <a href="tel:+628001234567" className="inline-flex w-full items-center justify-center rounded-lg bg-orange-100 px-4 py-2.5 text-sm font-bold text-orange-800 hover:bg-orange-200 transition-colors">
                ☎ Hubungi NOC
              </a>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}