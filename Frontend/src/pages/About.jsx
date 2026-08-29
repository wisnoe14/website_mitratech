import React from 'react';

// Import gambar dari aset yang sudah ada
import heroBg from '../assets/Home/4.jpg'; // Menggunakan gambar untuk background hero
import storyImage from '../assets/Home/1.jpg'; // Menggunakan gambar untuk bagian Our Story

export default function About() {
  return (
    <div className="w-full font-sans">
      
      {/* ========================================= */}
      {/* 1. HERO SECTION (Dark Mode)               */}
      {/* ========================================= */}
      <section className="relative flex min-h-[400px] sm:min-h-[500px] w-full items-center overflow-hidden bg-slate-900 py-24 sm:py-32">
        {/* Latar Belakang Gambar dengan Overlay */}
        <div className="absolute inset-0">
          <img
            src={heroBg}
            alt="Hero Background"
            className="h-full w-full object-cover object-center opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/60 to-slate-900/90 mix-blend-multiply"></div>
        </div>

        {/* Latar Belakang Dekoratif (Glow Effect) */}
        <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-orange-900/40 blur-3xl" aria-hidden="true"></div>
        <div className="absolute bottom-0 right-0 h-64 w-64 translate-x-1/3 translate-y-1/3 rounded-full bg-blue-900/40 blur-3xl" aria-hidden="true"></div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8 w-full">
          <span className="text-sm font-bold uppercase tracking-widest text-orange-400 drop-shadow-md">
            About Our Company
          </span>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl drop-shadow-lg">
            Empowering Business <br className="hidden sm:block" /> Through <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-blue-400">Technology</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base text-slate-200 sm:text-lg drop-shadow-md">
            Kami adalah penyedia solusi IT dan Infrastruktur terdepan yang berdedikasi untuk mempercepat transformasi digital bisnis Anda melalui teknologi yang andal, aman, dan inovatif.
          </p>
        </div>
      </section>

      {/* ========================================= */}
      {/* 2. OUR STORY & MISSION (Light Mode)       */}
      {/* ========================================= */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
            
            {/* Bagian Teks */}
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                Inovasi yang Menggerakkan Kemajuan
              </h2>
              <div className="mt-6 space-y-6 text-base text-slate-600 leading-relaxed">
                <p>
                  Berawal dari visi untuk menyederhanakan kompleksitas teknologi bagi perusahaan, kami telah berkembang menjadi mitra strategis bagi berbagai sektor industri, mulai dari Perhotelan, Enterprise, hingga Pemerintahan.
                </p>
                <p>
                  Fokus utama kami bukan hanya pada pemasangan perangkat keras atau perangkat lunak, melainkan pada penciptaan ekosistem IT yang terintegrasi secara mulus. Kami berkolaborasi dengan pemimpin teknologi global untuk memastikan setiap solusi yang kami berikan memenuhi standar keamanan dan efisiensi tertinggi.
                </p>
              </div>
              
              <div className="mt-8 border-l-4 border-orange-500 pl-6">
                <p className="text-lg font-medium italic text-slate-800">
                  "Misi kami adalah memastikan teknologi bekerja untuk Anda, bukan sebaliknya."
                </p>
              </div>
            </div>

            {/* Bagian Gambar / Grafis Representasi */}
            <div className="relative">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl bg-slate-100 shadow-xl group">
                <img 
                  src={storyImage} 
                  alt="Our Story" 
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              {/* Kotak Dekoratif di ujung gambar */}
              <div className="absolute -bottom-6 -left-6 h-24 w-24 rounded-xl border-4 border-white bg-orange-500 shadow-xl flex items-center justify-center transform transition-transform duration-500 hover:rotate-3">
                 <span className="text-white font-bold text-center leading-tight">
                    <span className="block text-2xl drop-shadow-md">10+</span>
                    <span className="block text-xs uppercase drop-shadow-md">Years</span>
                 </span>
              </div>
            </div>
            
          </div>
        </div>
      </section>

      {/* ========================================= */}
      {/* 3. CORE VALUES (Nilai Perusahaan)         */}
      {/* ========================================= */}
      <section className="bg-slate-50 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Why Partner With Us?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base text-slate-600">
              Fondasi layanan kami dibangun di atas tiga pilar utama yang menjamin keberhasilan setiap proyek infrastruktur yang kami tangani.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            
            {/* Value 1 */}
            <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition-all hover:border-orange-500 hover:shadow-lg">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-slate-900">Security First</h3>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                Keamanan data dan jaringan adalah prioritas mutlak kami. Kami mendesain arsitektur yang tahan terhadap ancaman siber modern dengan standar keamanan industri.
              </p>
            </div>

            {/* Value 2 */}
            <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition-all hover:border-orange-500 hover:shadow-lg">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-slate-900">High Performance</h3>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                Kami membangun infrastruktur berkinerja tinggi yang meminimalkan *downtime* operasional, didukung oleh SLA (Service Level Agreement) yang terjamin.
              </p>
            </div>

            {/* Value 3 */}
            <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition-all hover:border-orange-500 hover:shadow-lg sm:col-span-2 lg:col-span-1">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-slate-900">Expert Team</h3>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                Didukung oleh teknisi tersertifikasi dan tim *engineering* yang berpengalaman, kami siap memberikan konsultasi, integrasi, hingga dukungan 24/7.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================= */}
      {/* 4. COMPANY STATS (Pencapaian)             */}
      {/* ========================================= */}
      <section className="bg-slate-900 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4 text-center divide-x divide-slate-800">
            
            <div className="px-4">
              <p className="text-3xl font-extrabold text-orange-400 sm:text-4xl">500+</p>
              <p className="mt-2 text-sm font-medium text-slate-400">Projects Completed</p>
            </div>
            
            <div className="px-4">
              <p className="text-3xl font-extrabold text-orange-400 sm:text-4xl">99.9%</p>
              <p className="mt-2 text-sm font-medium text-slate-400">Uptime Guarantee</p>
            </div>
            
            <div className="px-4">
              <p className="text-3xl font-extrabold text-orange-400 sm:text-4xl">30+</p>
              <p className="mt-2 text-sm font-medium text-slate-400">Strategic Partners</p>
            </div>
            
            <div className="px-4">
              <p className="text-3xl font-extrabold text-orange-400 sm:text-4xl">24/7</p>
              <p className="mt-2 text-sm font-medium text-slate-400">Support Availability</p>
            </div>
            
          </div>
        </div>
      </section>

    </div>
  );
}