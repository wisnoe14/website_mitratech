import React from 'react';

export default function Insights() {
  
  // =========================================
  // DATA ARTIKEL & STUDI KASUS
  // =========================================
  const featuredPost = {
    title: 'Membangun Infrastruktur Jaringan Tahan Banting di Era Cloud & AI',
    category: 'Case Study',
    date: '20 Agustus 2026',
    readTime: '8 min read',
    description: 'Pelajari bagaimana tim engineering kami mentransformasi sistem jaringan perhotelan berskala enterprise, mencapai downtime 0% selama masa transisi ke arsitektur hybrid cloud.',
  };

  const articlesList = [
    {
      title: 'Masa Depan AI dalam Pengawasan CCTV & Keamanan',
      category: 'Technology',
      date: '15 Agustus 2026',
      readTime: '5 min read',
      description: 'Integrasi kecerdasan buatan untuk analitik video real-time. Bagaimana kamera kini dapat mendeteksi dan mencegah ancaman keamanan sebelum terjadi.',
    },
    {
      title: 'Pentingnya Preventive Maintenance untuk Umur Server',
      category: 'Tips & Best Practice',
      date: '10 Agustus 2026',
      readTime: '4 min read',
      description: 'Jangan tunggu hingga sistem down. Strategi perawatan hardware dan software terstruktur untuk mencegah kehilangan data krusial.',
    },
    {
      title: 'Mengenal Standar Keamanan Data Center Terbaru 2026',
      category: 'Cybersecurity',
      date: '2 Agustus 2026',
      readTime: '6 min read',
      description: 'Panduan lengkap mengenai protokol keamanan fisik dan siber terbaru (Zero Trust Architecture) untuk pusat data perusahaan modern.',
    },
    {
      title: 'Transformasi Digital: Konektivitas Smart Campus',
      category: 'Industry',
      date: '28 Juli 2026',
      readTime: '5 min read',
      description: 'Bagaimana penyebaran High-Density Wi-Fi dan sistem e-learning terpadu mengubah cara mahasiswa dan dosen berinteraksi.',
    },
    {
      title: 'Wi-Fi 7 Telah Hadir: Siapkah Bisnis Anda Mengadopsinya?',
      category: 'Technology',
      date: '20 Juli 2026',
      readTime: '4 min read',
      description: 'Standar jaringan nirkabel generasi berikutnya menjanjikan latensi ultra-rendah. Apa dampaknya bagi operasional IoT di perusahaan Anda?',
    },
    {
      title: 'Strategi Mengurangi Biaya Operasional IT Hingga 30%',
      category: 'Business',
      date: '15 Juli 2026',
      readTime: '7 min read',
      description: 'Pendekatan efisiensi anggaran melalui pemanfaatan Managed Services dan pemusatan arsitektur IT tanpa mengorbankan performa.',
    },
  ];

  return (
    <div className="w-full font-sans bg-slate-50">
      
      {/* ========================================= */}
      {/* 1. HERO SECTION (Header)                  */}
      {/* ========================================= */}
      <section className="relative overflow-hidden bg-slate-900 py-24 sm:py-32 border-b border-slate-800">
        <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3">
          <div className="h-96 w-96 rounded-full bg-orange-600/20 blur-[100px] pointer-events-none"></div>
        </div>

        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Tech <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-blue-500">Insights</span> & Wawasan
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base text-slate-300 sm:text-lg">
            Temukan berita terbaru, tren teknologi industri, panduan praktik terbaik (*best practices*), dan studi kasus dari para ahli infrastruktur kami.
          </p>
        </div>
      </section>

      {/* ========================================= */}
      {/* 2. FEATURED POST (Studi Kasus Utama)      */}
      {/* ========================================= */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 -mt-12 relative z-10">
        <div className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-xl ring-1 ring-slate-200 lg:flex-row transition-all hover:shadow-2xl hover:shadow-orange-900/10 hover:ring-orange-500">
          
          {/* Gambar Featured (Menggunakan Gradien & Pattern SVG) */}
          <div className="relative h-64 w-full shrink-0 bg-slate-800 lg:h-auto lg:w-1/2 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-slate-800 to-slate-900 z-0"></div>
            <div className="absolute inset-0 opacity-20 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjEiIGZpbGw9IiNmZmYiLz48L3N2Zz4=')]"></div>
            
            <div className="absolute inset-0 flex items-center justify-center z-10 transition-transform duration-500 group-hover:scale-105">
              {/* Ikon besar pengganti foto sementara */}
              <svg className="h-24 w-24 text-orange-500/50" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
          </div>
          
          {/* Konten Featured */}
          <div className="flex flex-col justify-center p-8 sm:p-12 lg:w-1/2">
            <div className="flex items-center gap-4 text-xs font-semibold text-slate-500 mb-4">
              <span className="inline-flex items-center rounded-full bg-orange-100 px-3 py-1 text-orange-700">
                {featuredPost.category}
              </span>
              <span>{featuredPost.date}</span>
              <span className="flex items-center gap-1">
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {featuredPost.readTime}
              </span>
            </div>
            
            <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl leading-tight group-hover:text-orange-600 transition-colors">
              {featuredPost.title}
            </h2>
            <p className="mt-4 text-slate-600 leading-relaxed">
              {featuredPost.description}
            </p>
            
            <div className="mt-8">
              <a href="#" className="inline-flex items-center font-bold text-orange-600 hover:text-orange-700">
                Baca Studi Kasus
                <svg className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* ========================================= */}
      {/* 3. ARTICLES GRID (Daftar Artikel Terbaru) */}
      {/* ========================================= */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Artikel Terbaru
            </h2>
            <a href="#" className="hidden sm:inline-flex items-center text-sm font-bold text-orange-600 hover:text-orange-700">
              Lihat Semua
              <svg className="ml-1 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </a>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {articlesList.map((article, index) => (
              <article 
                key={index}
                className="group flex flex-col items-start justify-between rounded-2xl bg-white p-6 shadow-sm border border-slate-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-orange-200"
              >
                <div className="flex items-center gap-x-4 text-xs">
                  <time dateTime={article.date} className="text-slate-500 font-medium">
                    {article.date}
                  </time>
                  <span className="relative z-10 rounded-full bg-slate-100 px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-200 transition-colors">
                    {article.category}
                  </span>
                </div>

                <div className="group relative mt-4 flex-1">
                  <h3 className="mt-3 text-xl font-bold leading-snug text-slate-900 group-hover:text-orange-600 transition-colors">
                    <a href="#">
                      <span className="absolute inset-0"></span>
                      {article.title}
                    </a>
                  </h3>
                  <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-slate-600">
                    {article.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between w-full border-t border-slate-100 pt-4">
                  <span className="flex items-center text-xs text-slate-500 font-medium">
                    <svg className="mr-1.5 h-4 w-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {article.readTime}
                  </span>
                  <span className="text-sm font-bold text-orange-600 group-hover:text-orange-700 flex items-center">
                    Baca
                    <svg className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </span>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 sm:hidden text-center">
            <a href="#" className="inline-flex items-center text-sm font-bold text-orange-600 hover:text-orange-700">
              Lihat Semua Artikel
              <svg className="ml-1 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </a>
          </div>

        </div>
      </section>

      {/* ========================================= */}
      {/* 4. NEWSLETTER SUBSCRIPTION (CTA)          */}
      {/* ========================================= */}
      <section className="bg-slate-900 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative isolate overflow-hidden bg-slate-800 px-6 py-16 shadow-2xl rounded-3xl sm:px-24 xl:py-24">
            
            {/* Latar Belakang Lingkaran Abstrak */}
            <svg viewBox="0 0 1024 1024" className="absolute left-1/2 top-1/2 -z-10 h-[64rem] w-[64rem] -translate-x-1/2 -translate-y-1/2 [mask-image:radial-gradient(closest-side,white,transparent)]" aria-hidden="true">
              <circle cx="512" cy="512" r="512" fill="url(#gradient-newsletter)" fillOpacity="0.2" />
              <defs>
                <radialGradient id="gradient-newsletter" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(512 512) rotate(90) scale(512)">
                  <stop stopColor="#06b6d4" />
                  <stop offset="1" stopColor="#3b82f6" stopOpacity="0" />
                </radialGradient>
              </defs>
            </svg>

            <h2 className="mx-auto max-w-2xl text-center text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Jangan Ketinggalan Tren Teknologi
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-center text-base text-slate-300">
              Berlangganan buletin bulanan kami untuk mendapatkan artikel teknis eksklusif, tips pemeliharaan infrastruktur, dan undangan webinar langsung ke kotak masuk Anda.
            </p>
            
            <form className="mx-auto mt-10 flex max-w-md gap-x-4">
              <label htmlFor="email-address" className="sr-only">Alamat Email</label>
              <input 
                id="email-address" 
                name="email" 
                type="email" 
                autoComplete="email" 
                required 
                className="min-w-0 flex-auto rounded-lg border-0 bg-white/10 px-4 py-3.5 text-white shadow-sm ring-1 ring-inset ring-white/20 focus:ring-2 focus:ring-inset focus:ring-orange-500 sm:text-sm sm:leading-6 placeholder:text-slate-400" 
                placeholder="Masukkan email Anda" 
              />
              <button 
                type="submit" 
                className="flex-none rounded-lg bg-orange-500 px-8 py-3.5 text-sm font-bold text-white shadow-sm hover:bg-orange-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 transition-colors"
              >
                Berlangganan
              </button>
            </form>
            
          </div>
        </div>
      </section>

    </div>
  );
}