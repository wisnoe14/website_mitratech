import { Link } from 'react-router-dom';
import Seo from '../components/Seo';

export default function NotFound() {
  return <section className="flex min-h-[60vh] items-center bg-slate-50"><Seo title="Halaman tidak ditemukan" description="Halaman yang Anda cari tidak tersedia." path="/404" /><div className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6"><p className="text-sm font-black uppercase tracking-[0.25em] text-orange-600">404 error</p><h1 className="mt-5 text-4xl font-black text-slate-950 sm:text-6xl">Halaman ini tidak tersedia.</h1><p className="mx-auto mt-5 max-w-xl leading-7 text-slate-600">Alamat mungkin berubah atau halaman telah dipindahkan. Kembali ke halaman utama atau lihat portofolio proyek kami.</p><div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row"><Link to="/" className="rounded-full bg-slate-950 px-6 py-3 text-sm font-bold text-white hover:bg-orange-600">Kembali ke Home</Link><Link to="/projects" className="rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-slate-800 hover:border-orange-400">Lihat Projects</Link></div></div></section>;
}
