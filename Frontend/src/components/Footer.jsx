import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="w-full bg-[#1a1a1a] text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Grid Utama Footer (4 Kolom) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-800">
          
          {/* Kolom 1: Informasi Perusahaan & Logo */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <span className="text-xl font-extrabold tracking-tight text-white">
                IT Infrastructure
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Menghadirkan solusi infrastruktur dan teknologi informasi terdepan untuk mendukung transformasi digital dan efisiensi operasional bisnis Anda.
            </p>
            <div className="pt-2">
              <span className="text-xs uppercase tracking-widest text-orange-400 font-semibold">Headquarters</span>
              <p className="text-sm text-slate-300 mt-1">Bali, Indonesia</p>
            </div>
          </div>

          {/* Kolom 2: Tautan Cepat (Quick Links) */}
          <div>
            <h3 className="text-sm font-semibold tracking-wider text-white uppercase mb-4">
              Quick Links
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/" className="hover:text-orange-400 transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-orange-400 transition-colors">About Us</Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-orange-400 transition-colors">Services & Sectors</Link>
              </li>
              <li>
                <Link to="/projects" className="hover:text-orange-400 transition-colors">Our Projects</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-orange-400 transition-colors">Contact Us</Link>
              </li>
            </ul>
          </div>

          {/* Kolom 3: Layanan Utama (Services) */}
          <div>
            <h3 className="text-sm font-semibold tracking-wider text-white uppercase mb-4">
              Core Services
            </h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="hover:text-white transition-colors cursor-pointer">Network Infrastructure</li>
              <li className="hover:text-white transition-colors cursor-pointer">Cybersecurity Solutions</li>
              <li className="hover:text-white transition-colors cursor-pointer">Building Automation</li>
              <li className="hover:text-white transition-colors cursor-pointer">Hospitality Tech Integration</li>
              <li className="hover:text-white transition-colors cursor-pointer">AI & Digital Systems</li>
            </ul>
          </div>

          {/* Kolom 4: Hubungi Kami & Newsletter */}
          <div>
            <h3 className="text-sm font-semibold tracking-wider text-white uppercase mb-4">
              Stay Connected
            </h3>
            <p className="text-sm text-slate-400 mb-4">
              Dapatkan pembaruan terbaru seputar teknologi dan portofolio proyek kami.
            </p>
            
            <form onSubmit={(e) => e.preventDefault()} className="flex flex-col space-y-2">
              <input 
                type="email" 
                placeholder="Masukkan email anda" 
                className="bg-slate-800 border border-slate-700 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-orange-400 transition-colors"
              />
              <button 
                type="submit"
                className="bg-orange-500 hover:bg-orange-600 text-slate-950 font-semibold py-2.5 px-4 rounded-lg text-sm transition-colors cursor-pointer"
              >
                Subscribe
              </button>
            </form>
          </div>

        </div>

        {/* Bagian Bawah: Hak Cipta & Sosmed */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500">
          <p>© {new Date().getFullYear()} IT Infrastructure Company. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 sm:mt-0">
            <a href="#privacy" className="hover:text-slate-400 transition-colors">Privacy Policy</a>
            <a href="#terms" className="hover:text-slate-400 transition-colors">Terms of Service</a>
            <a href="#security" className="hover:text-slate-400 transition-colors">Security</a>
          </div>
        </div>

      </div>
    </footer>
  );
}