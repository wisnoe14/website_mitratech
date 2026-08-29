import React from 'react';

export default function GlobalLoader() {
  return (
    // Latar belakang semi-transparan yang menutupi seluruh layar
    <div className="fixed inset-0 z-50 flex min-h-screen w-full flex-col items-center justify-center bg-slate-900/80 backdrop-blur-sm">
      
      {/* Container Animasi */}
      <div className="relative flex items-center justify-center">
        
        {/* Lingkaran Luar (Berputar ke Kanan) */}
        <div className="absolute h-20 w-20 animate-spin rounded-full border-4 border-slate-700 border-t-orange-500"></div>
        
        {/* Lingkaran Dalam (Berputar ke Kiri / Berlawanan) */}
        <div 
          className="absolute h-14 w-14 animate-spin rounded-full border-4 border-slate-700 border-b-blue-500" 
          style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}
        ></div>
        
        {/* Logo atau Ikon di Tengah (Opsional) */}
        <svg className="h-6 w-6 text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>

      </div>

      {/* Teks Loading yang Berkedip Lembut */}
      <div className="mt-8 text-center">
        <p className="animate-pulse text-lg font-semibold tracking-widest text-orange-400 uppercase">
          Memuat
        </p>
        <p className="mt-1 text-sm text-slate-400">
          Harap tunggu sebentar...
        </p>
      </div>

    </div>
  );
}