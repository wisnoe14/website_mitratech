import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import logoImage from '../assets/logo_mitratech.png';

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Solutions', path: '/solutions' },
  { label: 'Projects', path: '/projects' },
];

function NavItem({ item, onClick }) {
  return (
    <NavLink
      to={item.path}
      onClick={onClick}
      className={({ isActive }) =>
        `rounded-lg px-3 py-2 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 ${
          isActive ? 'bg-orange-50 text-orange-700' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-950'
        }`
      }
    >
      {item.label}
    </NavLink>
  );
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/95 backdrop-blur-xl">
      <div className="mx-auto flex min-h-[72px] max-w-7xl items-center justify-between gap-6 px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/" aria-label="Mitra Tech Integrasi - halaman utama" className="shrink-0 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500">
          <img src={logoImage} alt="Mitra Tech Integrasi" className="h-10 w-auto object-contain sm:h-12" />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navigasi utama">
          {navItems.map((item) => <NavItem key={item.path} item={item} />)}
        </nav>

        <div className="hidden lg:block">
          <Link to="/contact" className="inline-flex rounded-full bg-slate-950 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-orange-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2">
            Konsultasi Proyek
          </Link>
        </div>

        <button
          onClick={() => setIsOpen((current) => !current)}
          type="button"
          className="inline-flex items-center justify-center rounded-lg p-2.5 text-slate-700 transition hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 lg:hidden"
          aria-controls="mobile-menu"
          aria-expanded={isOpen}
          aria-label={isOpen ? 'Tutup menu utama' : 'Buka menu utama'}
        >
          {isOpen ? (
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" /></svg>
          ) : (
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" /></svg>
          )}
        </button>
      </div>

      {isOpen && (
        <nav id="mobile-menu" className="border-t border-slate-200 bg-white px-4 py-5 shadow-xl lg:hidden" aria-label="Navigasi mobile">
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {navItems.map((item) => <NavItem key={item.path} item={item} onClick={() => setIsOpen(false)} />)}
            <Link to="/contact" onClick={() => setIsOpen(false)} className="mt-3 rounded-xl bg-slate-950 px-5 py-3 text-center text-sm font-bold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500">
              Konsultasi Proyek
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
