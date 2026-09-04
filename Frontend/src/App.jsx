import { useEffect, useState } from 'react'; // Tambahkan useState di sini
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Lenis from 'lenis';

// Import Komponen & Halaman
import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Solutions from './pages/Solutions';
import Insights from './pages/Insights';
import Contact from './pages/Contact';

import Loader from './components/Loader';

// Komponen pembantu untuk mendeteksi perpindahan halaman
function ScrollToTopAndLoad({ setIsLoading }) {
  const location = useLocation();

  useEffect(() => {
    // 1. Setiap kali URL berubah (pindah halaman), aktifkan loading
    setIsLoading(true);
    
    // Opsional: Gulir layar kembali ke atas
    window.scrollTo(0, 0); 

    // 2. Matikan loading setelah 1 detik (simulasi waktu memuat data)
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 500); // Angka 1000 = 1 detik. Bisa Anda sesuaikan.

    return () => clearTimeout(timer);
  }, [location.pathname]); // Dipicu saat path berubah

  return null;
}

function App() {
  // Tambahkan state loading di sini
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Inisialisasi Lenis untuk efek scroll yang halus dan elegan
    const lenis = new Lenis({
      duration: 1.2, // Atur durasi (semakin besar angkanya, semakin lambat & halus gulirannya)
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      smooth: true,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Membersihkan event listener saat komponen ditutup
    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <BrowserRouter>
      {/* 1. Pasang deteksi URL untuk memicu loading */}
      <ScrollToTopAndLoad setIsLoading={setIsLoading} />

      {/* 2. Tampilkan Loader jika isLoading bernilai true */}
      {isLoading && <Loader />}

      {/* Navbar diletakkan di luar Routes agar selalu tampil di atas */}
      <Navbar />

      {/* Area konten yang akan berganti-ganti sesuai URL */}
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/solutions" element={<Solutions />} />
          <Route path="/insights" element={<Insights />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
