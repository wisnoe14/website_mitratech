import kanvazImage from '../assets/Projects/kanvaz-village-resort.webp';
import ungasanImage from '../assets/Projects/the-ungasan-clifftop-resort.webp';
import novotelImage from '../assets/Projects/novotel-bali-nusa-dua.webp';
import amadeaImage from '../assets/Projects/amadea-resort-villas.webp';
import kutaHeritageImage from '../assets/Projects/kuta-beach-heritage.webp';
export const company = {
  name: 'CV Mitra Tech Integrasi',
  shortName: 'Mitra Tech Integrasi',
  founded: 2021,
  website: 'www.mitratech.id',
  // Placeholder kontak - ganti ketika kanal resmi sudah tersedia.
  email: 'hello@mitratech.id',
  phone: '+62 812 0000 2021',
  phoneHref: '+6281200002021',
  location: 'Denpasar, Bali, Indonesia',
};

export const metrics = [
  { value: '250+', label: 'Proyek infrastruktur dan jaringan' },
  { value: '99,9%', label: 'Reliabilitas operasional' },
  { value: '5+', label: 'Tahun integrasi dan engineering' },
  { value: '24/7', label: 'Dukungan NOC terkelola' },
];

export const servicePillars = [
  {
    title: 'Consultancy Services',
    description: 'Blueprint teknologi yang terukur untuk investasi yang efisien dan siap berkembang.',
    capabilities: ['Design & Build', 'Business Digitalization', 'Intelligent Automation'],
  },
  {
    title: 'Managed Services',
    description: 'Pemantauan proaktif untuk menjaga ketersediaan dan kontinuitas operasional.',
    capabilities: ['Network Operations Center', 'Helpdesk & Support', 'Infrastructure Management'],
  },
  {
    title: 'Professional Services',
    description: 'Implementasi turnkey dengan pengelolaan proyek dan mitigasi risiko enterprise.',
    capabilities: ['Program & Project Management', 'Hardware / Software Maintenance', 'Network Security'],
  },
  {
    title: 'AI & Maintenance',
    description: 'Otomasi analitik dan perawatan terencana untuk memperpanjang usia aset.',
    capabilities: ['AI Infrastructure', 'CCTV Analytics', 'Preventive & Corrective Maintenance'],
  },
];

export const solutions = [
  {
    title: 'Data Center & Structured Cabling',
    description: 'Desain, konstruksi, precision cooling, redundansi daya, dan structured cabling untuk ruang server kritikal.',
    tags: ['Data Center', 'Cabling', 'Power & Cooling'],
  },
  {
    title: 'Cybersecurity & Enterprise Network',
    description: 'Routing, switching, perimeter firewall, zero-trust access, dan monitoring telemetri end-to-end.',
    tags: ['Networking', 'Firewall', 'Zero Trust'],
  },
  {
    title: 'Managed Cloud & SLA',
    description: 'Virtualisasi private/hybrid cloud, backup, disaster recovery, dan operasi berbasis SLA.',
    tags: ['Hybrid Cloud', 'Backup', 'NOC / SOC'],
  },
  {
    title: 'Hospitality Technology',
    description: 'Guest Wi-Fi, PMS, POS, IP telephony, CCTV, dan guest-facing technology yang terintegrasi.',
    tags: ['Guest Wi-Fi', 'PMS / POS', 'IPTV & AV'],
  },
  {
    title: 'Building Automation & IoT',
    description: 'Kontrol HVAC, pencahayaan, keamanan, dan energi yang dapat dipantau dari satu pusat kendali.',
    tags: ['HVAC', 'Smart Lighting', 'Energy Analytics'],
  },
  {
    title: 'AI & Analytics Integration',
    description: 'CRM berbasis AI, video analytics, dan workflow otomatis untuk keputusan yang lebih cepat.',
    tags: ['AI CRM', 'Video Analytics', 'Automation'],
  },
];

export const projects = [
  {
    slug: 'kanvaz-village-resort',
    name: 'Kanvaz Village Resort Seminyak',
    category: 'Hospitality Network',
    location: 'Seminyak, Bali',
    image: kanvazImage,
    summary: 'Infrastruktur jaringan hospitality berperforma tinggi untuk konektivitas menyeluruh di area resort.',
    challenge: 'Menyediakan konektivitas stabil dengan kepadatan perangkat tinggi di kamar tamu dan area publik.',
    solution: 'Perancangan core dan distribution switching, high-density access point, serta structured network cabling.',
    scope: ['Core & distribution switches', 'Wall dan ceiling access points', 'Structured cabling material'],
  },
  {
    slug: 'the-ungasan-clifftop-resort',
    name: 'The Ungasan Clifftop Resort',
    category: 'Surveillance & Wi-Fi',
    location: 'Uluwatu, Bali',
    image: ungasanImage,
    summary: 'Pemeliharaan dan peningkatan sistem pengawasan serta jaringan berkecepatan tinggi di area resort.',
    challenge: 'Menjaga cakupan keamanan dan konektivitas pada properti cliffside yang luas dan memiliki banyak zona.',
    solution: 'Upgrade kamera IP, cabling, switch maintenance, integrasi access point, dan preventive maintenance.',
    scope: ['CCTV infrastructure', 'Core network infrastructure', 'Preventive maintenance'],
  },
  {
    slug: 'novotel-bali-nusa-dua',
    name: 'Novotel Bali Nusa Dua Hotel & Residences',
    category: 'Network & CCTV',
    location: 'Nusa Dua, Bali',
    image: novotelImage,
    summary: 'Penerapan jaringan dan CCTV terintegrasi untuk mendukung operasional hotel dan residences.',
    challenge: 'Mengintegrasikan konektivitas dan pemantauan keamanan pada fasilitas hospitality berskala besar.',
    solution: 'Upgrade kamera IP, cabling, distribution switch, access point, dan pemeliharaan terjadwal.',
    scope: ['IP CCTV cameras', 'Distribution network', 'Preventive maintenance'],
  },
  {
    slug: 'amadea-resort-villas',
    name: 'Amadea Resort & Villas',
    category: 'Network Infrastructure',
    location: 'Seminyak, Bali',
    image: amadeaImage,
    summary: 'Infrastruktur jaringan hospitality untuk menjaga konektivitas tamu dan kelancaran operasional.',
    challenge: 'Menjamin layanan jaringan yang konsisten di seluruh kamar dan fasilitas resort.',
    solution: 'Integrasi distribution switches, access points, dan program preventive maintenance.',
    scope: ['Distribution switches', 'Access point integration', 'Preventive maintenance'],
  },
  {
    slug: 'kuta-beach-heritage',
    name: 'The Kuta Beach Heritage Hotel Bali',
    category: 'Cybersecurity',
    location: 'Kuta, Bali',
    image: kutaHeritageImage,
    summary: 'Penguatan keamanan jaringan, router infrastructure, dan endpoint protection untuk hotel.',
    challenge: 'Melindungi sistem operasional dari ancaman siber tanpa mengganggu layanan harian hotel.',
    solution: 'Implementasi next-generation firewall, virtual machine, dan Trend Micro antivirus.',
    scope: ['Next-gen firewall', 'Virtual machine installation', 'Endpoint antivirus'],
  },
];
