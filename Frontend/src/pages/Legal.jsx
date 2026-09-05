import Seo from '../components/Seo';
import { company } from '../data/company';

const content = {
  privacy: {
    title: 'Privacy Policy',
    intro: 'Kebijakan ini menjelaskan prinsip dasar pengelolaan data yang dikirim melalui website Mitra Tech Integrasi.',
    sections: [
      ['Data yang dikumpulkan', 'Website dapat mengumpulkan nama, email, nomor telepon, perusahaan, dan detail kebutuhan ketika formulir kontak sudah diaktifkan secara resmi.'],
      ['Tujuan penggunaan', 'Data digunakan untuk menanggapi pertanyaan, menyiapkan konsultasi, dan meningkatkan kualitas layanan.'],
      ['Penyimpanan dan keamanan', 'Data akan disimpan hanya selama diperlukan dan dilindungi dengan kontrol akses yang sesuai.'],
    ],
  },
  terms: {
    title: 'Terms of Service',
    intro: 'Ketentuan ringkas penggunaan website dan informasi layanan Mitra Tech Integrasi.',
    sections: [
      ['Informasi website', 'Konten website bersifat informasi umum. Ruang lingkup, harga, SLA, dan hasil proyek ditetapkan melalui proposal atau kontrak terpisah.'],
      ['Hak kekayaan intelektual', 'Merek, desain, teks, dan materi proyek tidak boleh digunakan ulang tanpa izin tertulis.'],
      ['Perubahan layanan', 'Informasi layanan dapat diperbarui untuk mengikuti perkembangan teknologi dan kebutuhan operasional.'],
    ],
  },
};

export default function Legal({ type }) {
  const page = content[type] || content.privacy;
  return <div className="bg-white"><Seo title={page.title} description={page.intro} path={`/${type}`} /><section className="bg-slate-950 py-16 text-white"><div className="mx-auto max-w-4xl px-4 sm:px-6"><h1 className="text-4xl font-black sm:text-5xl">{page.title}</h1><p className="mt-5 max-w-2xl leading-7 text-slate-300">{page.intro}</p></div></section><section className="mx-auto max-w-4xl px-4 py-16 sm:px-6">{page.sections.map(([title, text]) => <div key={title} className="border-b border-slate-200 py-8 first:pt-0"><h2 className="text-xl font-black text-slate-950">{title}</h2><p className="mt-3 leading-8 text-slate-600">{text}</p></div>)}<p className="mt-10 rounded-2xl bg-orange-50 p-5 text-sm leading-6 text-orange-900">Dokumen ini merupakan konten awal dan perlu ditinjau sebelum publikasi. Pertanyaan dapat diarahkan ke {company.email}.</p></section></div>;
}
