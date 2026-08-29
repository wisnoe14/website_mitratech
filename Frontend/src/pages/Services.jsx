import React from 'react';

export default function Services() {
  
  // =========================================
  // DATA LAYANAN UTAMA
  // =========================================
  const servicesList = [
    {
      title: 'Consultancy Services',
      description: 'Perencanaan dan strategi IT komprehensif untuk memastikan investasi teknologi Anda selaras dengan tujuan bisnis jangka panjang.',
      icon: (
        <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      features: ['Design and Build', 'Business Digitalization', 'Intelligent Automation'],
    },
    {
      title: 'Managed Services',
      description: 'Serahkan operasional harian IT Anda kepada kami. Kami memantau, mengelola, dan menyelesaikan masalah sebelum memengaruhi bisnis Anda.',
      icon: (
        <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      features: ['Network Operation Center (NOC)', 'Helpdesk and Support', 'Infrastructure Management'],
    },
    {
      title: 'Hospitality Solutions',
      description: 'Transformasi pengalaman tamu hotel Anda melalui infrastruktur cerdas yang terintegrasi langsung dengan sistem manajemen properti.',
      icon: (
        <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21" />
        </svg>
      ),
      features: ['PMS Integration', 'Enterprise Wi-Fi', 'Smart Connectivity'],
    },
    {
      title: 'Professional Services',
      description: 'Tenaga ahli yang siap diterjunkan untuk mengawal eksekusi proyek skala besar, perbaikan sistem, dan audit keamanan jaringan.',
      icon: (
        <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.83-5.83M15.17 11.42L21 5.58A2.652 2.652 0 0017.25 1.83l-5.83 5.83m-3.84 3.84L1.83 17.25A2.652 2.652 0 005.58 21l5.83-5.83m3.84-3.84l-5.83-5.83A2.652 2.652 0 001.83 5.58l5.83 5.83" />
        </svg>
      ),
      features: ['Project Management', 'Hardware Maintenance', 'Network & Cybersecurity'],
    },
    {
      title: 'AI Integration',
      description: 'Hadirkan kecerdasan buatan ke dalam operasional fisik Anda, mulai dari analitik kamera keamanan hingga otomatisasi respon pelanggan.',
      icon: (
        <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" />
        </svg>
      ),
      features: ['AI Infrastructure', 'AI Powered CRM', 'CCTV Camera Analytic'],
    },
    {
      title: 'System Maintenance',
      description: 'Layanan perawatan berkala dan perbaikan cepat untuk memastikan usia pakai perangkat keras dan perangkat lunak Anda mencapai batas maksimal.',
      icon: (
        <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
        </svg>
      ),
      features: ['Preventive Maintenance', 'Corrective Maintenance', '24/7 Troubleshooting'],
    },
  ];

  return (
    <div className="w-full font-sans bg-slate-50">
      
      {/* ========================================= */}
      {/* 1. HERO SECTION (Dark & Modern)           */}
      {/* ========================================= */}
      <section className="relative overflow-hidden bg-slate-900 py-24 sm:py-32">
        {/* Dekorasi Background */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMzMzQxNTUiIGZpbGwtb3BhY2l0eT0iMC4xNSI+PHBhdGggZD0iTTM2IDM0djI2aDJWMzRoMjZ2LTJoLTI2VjJoLTJ2MjZIMnYyaDM0eiIvPjwvZz48L2c+PC9zdmc+')] opacity-20" aria-hidden="true"></div>
        <div className="absolute -top-40 -right-40 h-[500px] w-[500px] rounded-full bg-orange-600/20 blur-[100px]" aria-hidden="true"></div>

        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <span className="text-sm font-bold uppercase tracking-widest text-orange-500">
            What We Do
          </span>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Comprehensive <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-blue-500">IT Solutions</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base text-slate-300 sm:text-lg">
            Kami merancang, membangun, dan memelihara infrastruktur teknologi yang memungkinkan bisnis Anda beroperasi lebih cerdas, aman, dan efisien.
          </p>
        </div>
      </section>

      {/* ========================================= */}
      {/* 2. SERVICES CATALOG (Grid Lengkap)        */}
      {/* ========================================= */}
      <section className="py-20 sm:py-28 relative z-10 -mt-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {servicesList.map((service, index) => (
              <article 
                key={index} 
                className="group relative flex flex-col justify-between rounded-2xl bg-white p-8 shadow-lg ring-1 ring-slate-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-orange-900/10 hover:ring-orange-500"
              >
                <div>
                  <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-slate-100 text-orange-600 transition-colors duration-300 group-hover:bg-orange-500 group-hover:text-white">
                    {service.icon}
                  </div>
                  <h3 className="mb-3 text-xl font-bold text-slate-900">{service.title}</h3>
                  <p className="text-sm leading-relaxed text-slate-600">
                    {service.description}
                  </p>
                </div>
                
                <div className="mt-8 border-t border-slate-100 pt-6">
                  <ul className="space-y-3">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start text-sm font-medium text-slate-700">
                        <svg className="mr-3 h-5 w-5 shrink-0 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>

        </div>
      </section>

      {/* ========================================= */}
      {/* 3. HOW WE WORK (Metodologi)               */}
      {/* ========================================= */}
      <section className="bg-slate-900 py-20 text-white sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              Our Proven Methodology
            </h2>
            <p className="mt-4 text-slate-400">
              Pendekatan sistematis untuk memastikan setiap proyek berjalan tepat waktu dan sesuai spesifikasi.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-12 md:grid-cols-4 md:gap-8 relative">
            {/* Garis penghubung di Desktop */}
            <div className="hidden md:block absolute top-8 left-12 right-12 h-0.5 bg-slate-700" aria-hidden="true"></div>

            {/* Step 1 */}
            <div className="relative text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-orange-600 text-xl font-bold border-4 border-slate-900 relative z-10">
                1
              </div>
              <h3 className="mt-6 text-lg font-bold">Discovery</h3>
              <p className="mt-2 text-sm text-slate-400">Audit sistem saat ini dan identifikasi kebutuhan bisnis.</p>
            </div>

            {/* Step 2 */}
            <div className="relative text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-slate-800 text-xl font-bold border-4 border-slate-900 relative z-10 transition-colors hover:bg-orange-600">
                2
              </div>
              <h3 className="mt-6 text-lg font-bold">Planning</h3>
              <p className="mt-2 text-sm text-slate-400">Desain arsitektur, pemilihan vendor, dan pembuatan *timeline*.</p>
            </div>

            {/* Step 3 */}
            <div className="relative text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-slate-800 text-xl font-bold border-4 border-slate-900 relative z-10 transition-colors hover:bg-orange-600">
                3
              </div>
              <h3 className="mt-6 text-lg font-bold">Deployment</h3>
              <p className="mt-2 text-sm text-slate-400">Instalasi, integrasi perangkat, dan pengujian kualitas (QA).</p>
            </div>

            {/* Step 4 */}
            <div className="relative text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-slate-800 text-xl font-bold border-4 border-slate-900 relative z-10 transition-colors hover:bg-orange-600">
                4
              </div>
              <h3 className="mt-6 text-lg font-bold">Maintenance</h3>
              <p className="mt-2 text-sm text-slate-400">Monitoring 24/7, perbaikan rutin, dan pembaruan sistem.</p>
            </div>
          </div>

        </div>
      </section>

      {/* ========================================= */}
      {/* 4. CALL TO ACTION (CTA)                   */}
      {/* ========================================= */}
      <section className="bg-orange-600">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:flex lg:items-center lg:justify-between lg:px-8 lg:py-20">
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            <span className="block">Siap meningkatkan infrastruktur Anda?</span>
            <span className="block text-orange-100 mt-1">Jadwalkan konsultasi gratis hari ini.</span>
          </h2>
          <div className="mt-8 flex lg:mt-0 lg:flex-shrink-0">
            <div className="inline-flex rounded-md shadow">
              <a href="#" className="inline-flex items-center justify-center rounded-lg border border-transparent bg-white px-8 py-4 text-base font-bold text-orange-600 hover:bg-orange-50 transition-colors">
                Hubungi Tim IT Kami
              </a>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}