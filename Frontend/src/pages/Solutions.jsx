import React from 'react';

export default function Solutions() {
  
  // =========================================
  // DATA SOLUSI BERDASARKAN INDUSTRI
  // =========================================
  const solutionsList = [
    {
      industry: 'Hospitality & Tourism',
      title: 'Smart Hotel Integration',
      description: 'Tingkatkan kenyamanan tamu dengan Wi-Fi berkecepatan tinggi, integrasi sistem PMS, IP TV, dan sistem keamanan pintar 24/7.',
      icon: (
        <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21" />
        </svg>
      ),
      tags: ['Enterprise Wi-Fi', 'CCTV Analytics', 'IP PBX'],
    },
    {
      industry: 'Corporate & Enterprise',
      title: 'Agile Workplace Infrastructure',
      description: 'Bangun ekosistem kerja modern yang aman dengan jaringan anti-lelet, ruang rapat cerdas (Smart Meeting Room), dan proteksi data tingkat tinggi.',
      icon: (
        <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" />
        </svg>
      ),
      tags: ['Data Center', 'Cybersecurity', 'Access Control'],
    },
    {
      industry: 'Government & Public Sector',
      title: 'Secure Public Infrastructure',
      description: 'Infrastruktur IT yang mematuhi standar regulasi pemerintah. Menjamin kedaulatan data, konektivitas antar instansi, dan pelayanan publik digital.',
      icon: (
        <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0012 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18M12 6.75h.008v.008H12V6.75z" />
        </svg>
      ),
      tags: ['Command Center', 'Fiber Optic', 'Encrypted Comm'],
    },
    {
      industry: 'Healthcare & Hospitals',
      title: 'Digital Health Ecosystem',
      description: 'Jaringan infrastruktur berkecepatan tinggi tanpa interupsi untuk mendukung Sistem Informasi Manajemen Rumah Sakit (SIMRS) dan telemedis.',
      icon: (
        <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
        </svg>
      ),
      tags: ['Zero Downtime', 'Paging System', 'Data Privacy'],
    },
    {
      industry: 'Education & Campus',
      title: 'Smart Campus Connectivity',
      description: 'Ciptakan lingkungan belajar masa depan dengan jangkauan Wi-Fi menyeluruh, sistem manajemen laboratorium IT, dan keamanan akses kampus.',
      icon: (
        <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" />
        </svg>
      ),
      tags: ['High-Density Wi-Fi', 'E-Learning Infra', 'PA System'],
    },
    {
      industry: 'Retail & Commercial',
      title: 'Omnichannel Infrastructure',
      description: 'Dukung operasional ritel Anda dengan sistem Point of Sale (POS) yang selalu terhubung, analitik CCTV pintar untuk perilaku konsumen, dan BGM audio.',
      icon: (
        <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 21v-7.5a.75.75 0 01.75-.75h3a.75.75 0 01.75.75V21m-4.5 0H2.36m11.14 0H18m0 0h3.64m-1.39 0V9.349m-16.5 11.65V9.35m0 0a3.001 3.001 0 003.75-.615A2.993 2.993 0 009.75 9.75c.896 0 1.7-.393 2.25-1.016a2.993 2.993 0 002.25 1.016c.896 0 1.7-.393 2.25-1.016a3.001 3.001 0 003.75.614m-16.5 0a3.004 3.004 0 01-.621-4.72L4.318 3.44A1.5 1.5 0 015.378 3h13.243a1.5 1.5 0 011.06.44l1.19 1.189a3 3 0 01-.621 4.72m-13.5 8.65h3.75a.75.75 0 00.75-.75V13.5a.75.75 0 00-.75-.75H6.75a.75.75 0 00-.75.75v3.75c0 .415.336.75.75.75z" />
        </svg>
      ),
      tags: ['Cloud POS Network', 'Video Analytics', 'Background Audio'],
    },
  ];

  return (
    <div className="w-full font-sans">
      
      {/* ========================================= */}
      {/* 1. HERO SECTION (Dark Mode + Glow)        */}
      {/* ========================================= */}
      <section className="relative overflow-hidden bg-slate-900 py-24 sm:py-32">
        {/* Dekorasi Cahaya Latar (Glow) */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 h-[300px] w-[800px] rounded-[100%] bg-orange-500/20 blur-[120px] pointer-events-none"></div>

        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-block rounded-full bg-orange-900/50 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-orange-400 border border-orange-700">
            Tailored Industry Solutions
          </span>
          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Satu Infrastruktur,<br className="hidden sm:block" /> 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-blue-500">Beragam Solusi Bisnis</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base text-slate-300 sm:text-lg">
            Setiap industri memiliki tantangan teknologinya masing-masing. Kami merancang arsitektur IT yang spesifik, skalabel, dan efisien untuk menjawab kebutuhan unik sektor bisnis Anda.
          </p>
        </div>
      </section>

      {/* ========================================= */}
      {/* 2. SOLUTIONS GRID                         */}
      {/* ========================================= */}
      <section className="bg-slate-50 py-20 sm:py-28 relative">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {solutionsList.map((solution, index) => (
              <article 
                key={index} 
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl bg-white shadow-sm border border-slate-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-orange-200"
              >
                {/* Pita Label Industri */}
                <div className="absolute top-0 left-0 bg-orange-500 px-4 py-1.5 rounded-br-lg text-xs font-bold text-white tracking-wider">
                  {solution.industry}
                </div>

                <div className="p-8 pt-12">
                  <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-50 text-orange-600 transition-transform duration-300 group-hover:scale-110 group-hover:bg-orange-50">
                    {solution.icon}
                  </div>
                  <h3 className="mb-3 text-2xl font-bold text-slate-900 leading-tight">
                    {solution.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600">
                    {solution.description}
                  </p>
                </div>
                
                {/* Tags Teknologi di bagian bawah kartu */}
                <div className="mt-4 bg-slate-50 px-8 py-5 border-t border-slate-100 flex flex-wrap gap-2">
                  {solution.tags.map((tag, idx) => (
                    <span key={idx} className="inline-flex items-center rounded-md bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 shadow-sm border border-slate-200">
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>

        </div>
      </section>

      {/* ========================================= */}
      {/* 3. HIGHLIGHT / CASE STUDY SECTION         */}
      {/* ========================================= */}
      <section className="bg-white py-20 sm:py-28 overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
            
            {/* Visualisasi Solusi Integrasi (Menggunakan CSS/SVG) */}
            <div className="relative aspect-square w-full max-w-md mx-auto lg:max-w-none">
              <div className="absolute inset-0 rounded-full border border-dashed border-slate-300 animate-[spin_60s_linear_infinite]"></div>
              <div className="absolute inset-8 rounded-full border border-dashed border-orange-200 animate-[spin_40s_linear_infinite_reverse]"></div>
              
              {/* Pusat Solusi */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="h-32 w-32 rounded-full bg-gradient-to-br from-orange-500 to-blue-600 flex items-center justify-center shadow-2xl shadow-orange-500/40 z-20">
                  <span className="text-white font-bold text-center leading-tight">
                    Central<br/>Integrated<br/>System
                  </span>
                </div>
              </div>

              {/* Satelit Ikon (Simulasi Integrasi) */}
              <div className="absolute top-4 left-1/2 -translate-x-1/2 rounded-full bg-white p-4 shadow-lg border border-slate-100 z-10">
                <p className="text-xs font-bold text-slate-700">Networking</p>
              </div>
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-white p-4 shadow-lg border border-slate-100 z-10">
                <p className="text-xs font-bold text-slate-700">Security CCTV</p>
              </div>
              <div className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-white p-4 shadow-lg border border-slate-100 z-10">
                <p className="text-xs font-bold text-slate-700">Data Center</p>
              </div>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white p-4 shadow-lg border border-slate-100 z-10">
                <p className="text-xs font-bold text-slate-700">Power Supply</p>
              </div>
            </div>

            {/* Konten Teks */}
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                Arsitektur Terintegrasi <br/> Tanpa Celah
              </h2>
              <p className="mt-6 text-base text-slate-600 leading-relaxed">
                Di era digital, memiliki jaringan komputer, kamera CCTV, dan sistem komunikasi yang terpisah-pisah sangatlah tidak efisien. Kami membangun fondasi <strong className="text-orange-600 font-bold">Infrastruktur Terpusat</strong> di mana seluruh teknologi operasional Anda dapat dipantau dan dikendalikan dari satu titik pusat (Command Center).
              </p>
              <ul className="mt-8 space-y-4">
                <li className="flex items-center text-sm font-medium text-slate-800">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-100 text-orange-600 mr-4">✓</span>
                  Efisensi biaya perawatan hingga 40%
                </li>
                <li className="flex items-center text-sm font-medium text-slate-800">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-100 text-orange-600 mr-4">✓</span>
                  Respons keamanan (Security Response) yang jauh lebih cepat
                </li>
                <li className="flex items-center text-sm font-medium text-slate-800">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-100 text-orange-600 mr-4">✓</span>
                  Mudah diskalakan (Scalable) seiring pertumbuhan bisnis
                </li>
              </ul>
            </div>
            
          </div>
        </div>
      </section>

      {/* ========================================= */}
      {/* 4. CALL TO ACTION (CTA)                   */}
      {/* ========================================= */}
      <section className="bg-slate-900 border-t border-slate-800">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:flex lg:items-center lg:justify-between lg:px-8 lg:py-24">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Butuh solusi yang dirancang khusus?
            </h2>
            <p className="mt-3 text-lg text-slate-400">
              Tim engineering kami siap menganalisa dan merancang arsitektur IT terbaik untuk proyek Anda.
            </p>
          </div>
          <div className="mt-8 flex lg:mt-0 lg:flex-shrink-0">
            <div className="inline-flex rounded-md shadow">
              <a href="#" className="inline-flex items-center justify-center rounded-lg border border-transparent bg-orange-600 px-8 py-4 text-base font-bold text-white hover:bg-orange-500 transition-colors">
                Minta Konsultasi
              </a>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}