import { Link } from 'react-router-dom';
import logoImage from '../assets/logo_mitratech.png';
import { company } from '../data/company';

const footerLinks = [
  { label: 'Tentang Kami', to: '/about' },
  { label: 'Layanan', to: '/services' },
  { label: 'Solusi', to: '/solutions' },
  { label: 'Proyek', to: '/projects' },
  { label: 'Kontak', to: '/contact' },
];

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 border-b border-slate-800 pb-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <img src={logoImage} alt="" className="h-14 w-auto rounded bg-white p-2" />
            <p className="mt-5 max-w-md text-sm leading-7 text-slate-400">Partner integrasi sistem, cloud architecture, keamanan siber, dan managed infrastructure untuk operasional yang andal dan siap berkembang.</p>
            <p className="mt-4 text-sm font-semibold text-white">{company.location}</p>
          </div>
          <div>
            <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-white">Jelajahi</h2>
            <ul className="mt-5 grid grid-cols-2 gap-3 text-sm">
              {footerLinks.map((link) => <li key={link.to}><Link to={link.to} className="transition hover:text-orange-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500">{link.label}</Link></li>)}
            </ul>
          </div>
          <div>
            <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-white">Hubungi Kami</h2>
            <div className="mt-5 space-y-3 text-sm text-slate-400">
              <a className="block transition hover:text-orange-400" href={`mailto:${company.email}`}>{company.email}</a>
              <a className="block transition hover:text-orange-400" href={`tel:${company.phoneHref}`}>{company.phone}</a>
              <p>Senin - Jumat, 09.00 - 17.00 WITA</p>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-4 pt-8 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {company.name}. All rights reserved.</p>
          <div className="flex gap-5"><Link to="/privacy" className="hover:text-slate-300">Privacy Policy</Link><Link to="/terms" className="hover:text-slate-300">Terms of Service</Link></div>
        </div>
      </div>
    </footer>
  );
}
