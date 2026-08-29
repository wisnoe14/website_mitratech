import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';


import bg1 from '../assets/Home/1.jpg';
import bg2 from '../assets/Home/2.jpg';
import bg3 from '../assets/Home/3.jpg';
import bg4 from '../assets/Home/4.jpg';
import Innovation from '../assets/Home/Innovation.jpg';
import Integrity from '../assets/Home/Integrity.jpg';
import CustomerSuccess from '../assets/Home/CustomerSuccess.jpg';
import Industry from '../assets/Home/Industry.jpg';
import Cybersecurity from '../assets/Home/Cybersecurity.jpg';
import DigitalInfra from '../assets/Home/DigitalInfra.jpg';
import Hospitality from '../assets/Home/Hospitality.jpg';
import IOT from '../assets/Home/IOT.jpg';
import AI from '../assets/Home/AI.jpg';
import FocalPoint from '../assets/Home/FocalPoint.svg';
import Layers from '../assets/Home/Layers.svg';
import Segment from '../assets/Home/Segment.svg';
import Quotient from '../assets/Home/Quotient.svg';
import FeatherDev from '../assets/Home/FeatherDev.svg';
import Luminous from '../assets/Home/Luminous.svg';
import Capsule from '../assets/Home/Capsule.svg';
import Polymath from '../assets/Home/Polymath.svg';

import Aruba from '../assets/Home/Partners/Aruba.png';
import CISCO from '../assets/Home/Partners/CISCO.png';
import EnGenius from '../assets/Home/Partners/EnGenius.png';
import Extreme from '../assets/Home/Partners/Extreme.png';
import Ruckus from '../assets/Home/Partners/Ruckus.png';
import Ruijie from '../assets/Home/Partners/Ruijie.png';
import Supermicro from '../assets/Home/Partners/Supermicro.png';
import HPE from '../assets/Home/Partners/HPE.png';
import HUAWEI from '../assets/Home/Partners/HUAWEI.png';
import ZTE from '../assets/Home/Partners/ZTE.png';
import TPLink from '../assets/Home/Partners/TP-Link.png';
import Mikrotik from '../assets/Home/Partners/Mikrotik.png';
import CommScope from '../assets/Home/Partners/CommScope.png';
import Panduit from '../assets/Home/Partners/Panduit.png';
import Nexans from '../assets/Home/Partners/Nexans.png';
import Dahua from '../assets/Home/Partners/Dahua.png';
import Honeywell from '../assets/Home/Partners/Honeywell.png';
import Hikvision from '../assets/Home/Partners/Hikvision.png';
import Hanwha from '../assets/Home/Partners/Hanwha.png';
import Grandstream from '../assets/Home/Partners/Grandstream.png';
import NEC from '../assets/Home/Partners/NEC.png';
import Avaya from '../assets/Home/Partners/Avaya.png';
import JBL from '../assets/Home/Partners/JBL.png';
import BOSE from '../assets/Home/Partners/BOSE.png';
import Poly from '../assets/Home/Partners/Poly.png';
import Samsung from '../assets/Home/Partners/Samsung.png';
import LG from '../assets/Home/Partners/LG.png';
import Schneider from '../assets/Home/Partners/Schneider.png';
import APC from '../assets/Home/Partners/APC.png';
import Fortinet from '../assets/Home/Partners/Fortinet.png';

import map from '../assets/Gambar_Map_Indonesia.jpg'; // Pastikan nama file map Anda sesuai
import Footer from '../components/Footer';
const backgroundImages = [bg1, bg2, bg3, bg4];

const row1Partners = [
  { name: 'Capsule', logo: Capsule },
  { name: 'Luminous', logo: Luminous },
  { name: 'FocalPoint', logo: FocalPoint },
  { name: 'Layers', logo: Layers },
  { name: 'Segment', logo: Segment },
  { name: 'Quotient', logo: Quotient },
  { name: 'FeatherDev', logo: FeatherDev },
  { name: 'Polymath', logo: Polymath },
  { name: "Aruba", logo: Aruba },
  { name: "CISCO", logo: CISCO },
  { name: "EnGenius", logo: EnGenius },
  { name: "Extreme", logo: Extreme },
  { name: "Ruckus", logo: Ruckus },
  { name: "Ruijie", logo: Ruijie },
  { name: "Supermicro", logo: Supermicro },
  { name: "HPE", logo: HPE },
  { name: "HUAWEI", logo: HUAWEI },
  { name: "ZTE", logo: ZTE },
  { name: "TP-Link", logo: TPLink },
  { name: "Mikrotik", logo: Mikrotik },
  { name: "CommScope", logo: CommScope },
  { name: "Panduit", logo: Panduit },
  { name: "Nexans", logo: Nexans }
];
const row2Partners = [
  { name: "Dahua", logo: Dahua },
  { name: "Honeywell", logo: Honeywell },
  { name: "Hikvision", logo: Hikvision },
  { name: "Hanwha", logo: Hanwha },
  { name: "Grandstream", logo: Grandstream },
  { name: "NEC", logo: NEC },
  { name: "Avaya", logo: Avaya },
  { name: "JBL", logo: JBL },
  { name: "BOSE", logo: BOSE },
  { name: "Poly", logo: Poly },
  { name: "Samsung", logo: Samsung },
  { name: "LG", logo: LG },
  { name: "Schneider", logo: Schneider },
  { name: "APC", logo: APC },
  { name: "Fortinet", logo: Fortinet }
];

export default function Home() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prevIndex) => 
        prevIndex === backgroundImages.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    // PEMBUNGKUS UTAMA (Wajib ada agar bisa menampung lebih dari 1 section)
    <div className="w-full">
      
      {/* ========================================= */}
      {/* SECTION 1: HERO SLIDESHOW (Bagian Atas)   */}
      {/* ========================================= */}
      <section className="relative flex min-h-[520px] h-[calc(100svh-72px)] w-full items-center overflow-hidden sm:h-screen sm:min-h-[600px]">
        {backgroundImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === currentImageIndex ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div
              className={`absolute inset-0 h-full w-full bg-cover bg-center bg-no-repeat transition-transform ease-linear ${
                index === currentImageIndex 
                  ? 'scale-110 duration-[6000ms]' 
                  : 'scale-100 duration-[6000ms]'
              }`}
              style={{ backgroundImage: `url(${image})` }}
            />
          </div>
        ))}

        <div className="absolute inset-0 z-0 bg-black/50 md:bg-gradient-to-r md:from-black/80 md:to-black/30"></div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-3xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
              Utilizing the latest information and communication technology
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-gray-200 sm:mt-6 sm:text-lg">
              We are an IT infrastructure company that provides the latest
              technology bringing tailored solutions suited to your project's
              requirements.
            </p>
            <div className="mt-8 sm:mt-10">
              <Link
                to="/services"
                className="inline-flex items-center justify-center rounded-full border border-white px-7 py-2.5 text-sm font-semibold text-white transition-all hover:bg-white hover:text-slate-900"
              >
                See our projects
                <svg className="ml-3 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================= */}
      {/* 2. OUR VALUES SECTION                     */}
      {/* ========================================= */}
      <section className="w-full bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Our Values</h2>
          </div>
          
          <div className="mt-10 grid gap-8 sm:mt-16 md:grid-cols-3">
            {/* Value 1 */}
            <div className="flex flex-col items-center text-center p-6">
              <div className="mb-4 h-16 w-16 flex items-center justify-center rounded-full bg-slate-100">
                <img src={Innovation} alt="Innovation" className="h-16 w-16 object-contain" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900">Innovation</h3>
              <p className="mt-2 text-slate-600">Developing new solutions rapidly</p>
            </div>

            {/* Value 2 */}
            <div className="flex flex-col items-center text-center p-6">
              <div className="mb-4 h-16 w-16 flex items-center justify-center rounded-full bg-slate-100">
                <img src={Integrity} alt="Integrity" className="h-16 w-16 object-contain" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900">Integrity</h3>
              <p className="mt-2 text-slate-600">Acting transparently and ethically</p>
            </div>

            {/* Value 3 */}
            <div className="flex flex-col items-center text-center p-6">
              <div className="mb-4 h-16 w-16 flex items-center justify-center rounded-full bg-slate-100">
                <img src={CustomerSuccess} alt="Customer Success" className="h-16 w-16 object-contain" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900">Customer Success</h3>
              <p className="mt-2 text-slate-600">Putting users at the center of innovation.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================= */}
      {/* 3. INDUSTRY & SECTORS SECTION             */}
      {/* ========================================= */}
      <section className="w-full bg-slate-50 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center sm:mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Industry & Sectors</h2>
          </div>

          {/* Grid Kartu Sektor (Total 6 Kartu) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Card 1: Network Infrastructure */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
              <div className="h-44 w-full bg-slate-200 sm:h-48">
                <img src={Industry} alt="Network Infrastructure" className="h-full w-full object-cover" />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-semibold text-slate-900 text-center">Network Infrastructure</h3>
                  <p className="mt-4 text-sm text-slate-600 leading-relaxed text-center">
                    Infrastructure services include planning, installation, management, and maintenance of hardware components (routers, switches, cables) and software to ensure secure, fast, and reliable data connectivity.
                  </p>
                </div>
              </div>
            </div>

            {/* Card 2: Cybersecurity */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
              <div className="h-44 w-full bg-slate-200 sm:h-48">
                <img src={Cybersecurity} alt="Cybersecurity" className="h-full w-full object-cover" />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-semibold text-slate-900 text-center">Cybersecurity</h3>
                  <p className="mt-4 text-sm text-slate-600 leading-relaxed text-center">
                    Cybersecurity services protect networks, systems, and data from digital threats such as ransomware, phishing, and DDoS attacks. These solutions are essential for maintaining the privacy of corporate and individual data in the digital age.
                  </p>
                </div>
              </div>
            </div>

            {/* Card 3: Digital Infrastructure */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
              <div className="h-44 w-full bg-slate-200 sm:h-48">
                <img src={DigitalInfra} alt="Digital Infrastructure" className="h-full w-full object-cover" />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-semibold text-slate-900 text-center">Digital Infrastructure</h3>
                  <p className="mt-4 text-sm text-slate-600 leading-relaxed text-center">
                    Digital infrastructure is the foundation of information and communications technology (ICT) that supports modern computing, connectivity, and operational systems.
                  </p>
                </div>
              </div>
            </div>

            {/* Card 4: Hospitality */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
              <div className="h-44 w-full bg-slate-200 sm:h-48">
                <img src={Hospitality} alt="Hospitality" className="h-full w-full object-cover" />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-semibold text-slate-900 text-center">Hospitality</h3>
                  <p className="mt-4 text-sm text-slate-600 leading-relaxed text-center">
                    IT services integrate technology to improve hotel/restaurant operational efficiency and guest experience, including WiFi management, POS systems, and PMS (Property Management Systems).
                  </p>
                </div>
              </div>
            </div>

            {/* Card 5: Building Automation */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
              <div className="h-44 w-full bg-slate-200 sm:h-48">
                <img src={IOT} alt="Building Automation" className="h-full w-full object-cover" />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-semibold text-slate-900 text-center">Building Automation</h3>
                  <p className="mt-4 text-sm text-slate-600 leading-relaxed text-center">
                    Integrate IoT technology and control systems to automatically manage HVAC, lighting, security, and energy. These services improve operational efficiency, occupant comfort, and energy efficiency through remote monitoring and data analytics.
                  </p>
                </div>
              </div>
            </div>

            {/* Card 6: AI Integration */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
              <div className="h-44 w-full bg-slate-200 sm:h-48">
                <img src={AI} alt="AI Integration" className="h-full w-full object-cover" />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-semibold text-slate-900 text-center">AI Integration</h3>
                  <p className="mt-4 text-sm text-slate-600 leading-relaxed text-center">
                    Artificial intelligence (AI) integration adds artificial intelligence technology to existing systems, applications, and workflows. AI integration aims to improve functionality and efficiency, while accelerating decision-making processes.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================= */}
      {/* SECTION 4: MAP / PETA (Bagian Bawah)      */}
      {/* ========================================= */}
      <section className="w-full bg-white py-14 sm:py-20">
        
        {/* Judul Bagian Peta (Tetap di dalam pembatas max-w-7xl agar rapi di tengah) */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center sm:mb-12">
            <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
              Area Jangkauan Kami
            </h2>
            <p className="mt-4 text-slate-600">
              Menjangkau berbagai wilayah untuk memberikan solusi IT terbaik.
            </p>
          </div>
        </div>

        {/* 
          Tempat Peta dan Pointing Dikeluarkan dari max-w-7xl 
          - Menggunakan w-full dan bg-[#f6f6f6] agar sisi kiri-kanan penuh
          - Menggunakan h-[350px] sm:h-[450px] md:h-[550px] agar tinggi pas sesuai gambar
        */}
        <div className="relative w-full overflow-hidden bg-[#f6f6f6]">
          
          {/* Gambar Peta Anda */}
          <img 
            src={map} 
            alt="Peta Indonesia" 
            className="h-[260px] w-full object-contain object-center sm:h-[450px] sm:object-cover md:h-[550px]" 
          />

          {/* --- KODE POINTING BALI --- */}
          <div className="absolute top-[65%] left-[44%] md:top-[85%] md:left-[48%] lg:top-[85%] lg:left-[44%] flex flex-col items-center -translate-x-1/2 -translate-y-1/2">
            <span className="relative flex h-5 w-5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange-400 opacity-75"></span>
              <span className="relative inline-flex h-5 w-5 rounded-full bg-orange-500 shadow-[0_0_10px_rgba(6,182,212,0.8)]"></span>
            </span>
          </div>
          
        </div>

      </section>

      {/* ========================================= */}
      {/* 5. Our Services Section                   */}
      {/* ========================================= */}
      <section className="w-full bg-slate-50 py-16 sm:py-24">
  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    
    {/* Header Section */}
    <div className="mb-12 text-center sm:mb-16">
      <span className="text-xs sm:text-sm font-bold uppercase tracking-widest text-orange-600">
        What We Do
      </span>
      <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
        Our Services
      </h2>
      <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base text-slate-600 px-2 sm:px-0">
        Solusi teknologi menyeluruh yang dirancang untuk mempercepat pertumbuhan dan efisiensi operasional bisnis Anda.
      </p>
    </div>

    {/* Grid Section */}
    <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
      
      {/* 1. Consultancy Services */}
      <article className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-xl">
        <div className="mb-5 sm:mb-6 inline-flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-xl bg-slate-100 text-orange-600 transition-colors duration-300 group-hover:bg-orange-500 group-hover:text-white" aria-hidden="true">
          <svg className="h-6 w-6 sm:h-7 sm:w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
        </div>
        <h3 className="mb-4 text-lg sm:text-xl font-bold text-slate-900">Consultancy Services</h3>
        <ul className="space-y-3">
          <li className="flex items-start text-sm text-slate-600">
            <svg className="mr-2.5 h-5 w-5 shrink-0 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
            <span className="leading-tight">Design and Build</span>
          </li>
          <li className="flex items-start text-sm text-slate-600">
            <svg className="mr-2.5 h-5 w-5 shrink-0 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
            <span className="leading-tight">Business Digitalization</span>
          </li>
          <li className="flex items-start text-sm text-slate-600">
            <svg className="mr-2.5 h-5 w-5 shrink-0 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
            <span className="leading-tight">Intelligent Automation</span>
          </li>
        </ul>
      </article>

      {/* 2. Managed Services */}
      <article className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-xl">
        <div className="mb-5 sm:mb-6 inline-flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-xl bg-slate-100 text-orange-600 transition-colors duration-300 group-hover:bg-orange-500 group-hover:text-white" aria-hidden="true">
          <svg className="h-6 w-6 sm:h-7 sm:w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </div>
        <h3 className="mb-4 text-lg sm:text-xl font-bold text-slate-900">Managed Services</h3>
        <ul className="space-y-3">
          <li className="flex items-start text-sm text-slate-600">
            <svg className="mr-2.5 h-5 w-5 shrink-0 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
            <span className="leading-tight">Network Operation Center (NOC)</span>
          </li>
          <li className="flex items-start text-sm text-slate-600">
            <svg className="mr-2.5 h-5 w-5 shrink-0 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
            <span className="leading-tight">Helpdesk and Operation Support</span>
          </li>
          <li className="flex items-start text-sm text-slate-600">
            <svg className="mr-2.5 h-5 w-5 shrink-0 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
            <span className="leading-tight">IT Infrastructure Management</span>
          </li>
        </ul>
      </article>

      {/* 3. Hospitality */}
      <article className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-xl">
        <div className="mb-5 sm:mb-6 inline-flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-xl bg-slate-100 text-orange-600 transition-colors duration-300 group-hover:bg-orange-500 group-hover:text-white" aria-hidden="true">
          <svg className="h-6 w-6 sm:h-7 sm:w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21" />
          </svg>
        </div>
        <h3 className="mb-4 text-lg sm:text-xl font-bold text-slate-900">Hospitality</h3>
        <ul className="space-y-3">
          <li className="flex items-start text-sm text-slate-600">
            <svg className="mr-2.5 h-5 w-5 shrink-0 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
            <span className="leading-tight">PMS Integration</span>
          </li>
          <li className="flex items-start text-sm text-slate-600">
            <svg className="mr-2.5 h-5 w-5 shrink-0 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
            <span className="leading-tight">Network Infrastructure & Wi-Fi</span>
          </li>
          <li className="flex items-start text-sm text-slate-600">
            <svg className="mr-2.5 h-5 w-5 shrink-0 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
            <span className="leading-tight">Guest-Facing Technology</span>
          </li>
          <li className="flex items-start text-sm text-slate-600">
            <svg className="mr-2.5 h-5 w-5 shrink-0 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
            <span className="leading-tight">Smart Connectivity</span>
          </li>
          <li className="flex items-start text-sm text-slate-600">
            <svg className="mr-2.5 h-5 w-5 shrink-0 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
            <span className="leading-tight">IT Security & 24/7 Support</span>
          </li>
        </ul>
      </article>

      {/* 4. Professional Services */}
      <article className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-xl">
        <div className="mb-5 sm:mb-6 inline-flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-xl bg-slate-100 text-orange-600 transition-colors duration-300 group-hover:bg-orange-500 group-hover:text-white" aria-hidden="true">
          <svg className="h-6 w-6 sm:h-7 sm:w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.83-5.83M15.17 11.42L21 5.58A2.652 2.652 0 0017.25 1.83l-5.83 5.83m-3.84 3.84L1.83 17.25A2.652 2.652 0 005.58 21l5.83-5.83m3.84-3.84l-5.83-5.83A2.652 2.652 0 001.83 5.58l5.83 5.83" />
          </svg>
        </div>
        <h3 className="mb-4 text-lg sm:text-xl font-bold text-slate-900">Professional Services</h3>
        <ul className="space-y-3">
          <li className="flex items-start text-sm text-slate-600">
            <svg className="mr-2.5 h-5 w-5 shrink-0 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
            <span className="leading-tight">Program and Project Management</span>
          </li>
          <li className="flex items-start text-sm text-slate-600">
            <svg className="mr-2.5 h-5 w-5 shrink-0 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
            <span className="leading-tight">Hardware and System Maintenance</span>
          </li>
          <li className="flex items-start text-sm text-slate-600">
            <svg className="mr-2.5 h-5 w-5 shrink-0 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
            <span className="leading-tight">Infrastructure and Software</span>
          </li>
          <li className="flex items-start text-sm text-slate-600">
            <svg className="mr-2.5 h-5 w-5 shrink-0 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
            <span className="leading-tight">Network and Cybersecurity</span>
          </li>
        </ul>
      </article>

      {/* 5. AI Integration */}
      <article className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-xl">
        <div className="mb-5 sm:mb-6 inline-flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-xl bg-slate-100 text-orange-600 transition-colors duration-300 group-hover:bg-orange-500 group-hover:text-white" aria-hidden="true">
          <svg className="h-6 w-6 sm:h-7 sm:w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" />
          </svg>
        </div>
        <h3 className="mb-4 text-lg sm:text-xl font-bold text-slate-900">AI Integration</h3>
        <ul className="space-y-3">
          <li className="flex items-start text-sm text-slate-600">
            <svg className="mr-2.5 h-5 w-5 shrink-0 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
            <span className="leading-tight">AI Infrastructure</span>
          </li>
          <li className="flex items-start text-sm text-slate-600">
            <svg className="mr-2.5 h-5 w-5 shrink-0 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
            <span className="leading-tight">AI Powered CRM</span>
          </li>
          <li className="flex items-start text-sm text-slate-600">
            <svg className="mr-2.5 h-5 w-5 shrink-0 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
            <span className="leading-tight">CCTV Camera Analytic</span>
          </li>
        </ul>
      </article>

      {/* 6. Maintenance */}
      <article className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-xl">
        <div className="mb-5 sm:mb-6 inline-flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-xl bg-slate-100 text-orange-600 transition-colors duration-300 group-hover:bg-orange-500 group-hover:text-white" aria-hidden="true">
          <svg className="h-6 w-6 sm:h-7 sm:w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
          </svg>
        </div>
        <h3 className="mb-4 text-lg sm:text-xl font-bold text-slate-900">Maintenance</h3>
        <ul className="space-y-3">
          <li className="flex items-start text-sm text-slate-600">
            <svg className="mr-2.5 h-5 w-5 shrink-0 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
            <span className="leading-tight">Preventive Maintenance</span>
          </li>
          <li className="flex items-start text-sm text-slate-600">
            <svg className="mr-2.5 h-5 w-5 shrink-0 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
            <span className="leading-tight">Corrective Maintenance</span>
          </li>
        </ul>
      </article>

    </div>
  </div>
</section>

      {/* ========================================= */}
      {/* 6. Testimonials                           */}
      {/* ========================================= */}
      <section className="w-full bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          {/* Header Section */}
          <div className="mb-12 text-center sm:mb-16">
            <h2 className="text-3xl font-light tracking-wide text-slate-800 sm:text-4xl">
              Testimonials
            </h2>
          </div>

          {/* Grid Section - 1 Kolom di HP, 3 Kolom di PC */}
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            
            {/* Testimonial Card 1 */}
            <article className="group flex h-full flex-col items-center rounded-2xl bg-[#333333] p-8 text-center shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl sm:p-10">
              
              {/* Lingkaran Avatar / Placeholder Gambar */}
              <div className="mb-8 flex h-[90px] w-[90px] shrink-0 items-center justify-center rounded-full border border-white bg-[#1a2333] transition-transform duration-300 group-hover:scale-105">
                <svg className="h-8 w-8 text-white/90" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
                </svg>
              </div>
              
              {/* Judul Headline */}
              <h3 className="mb-5 text-xl font-normal tracking-wide text-white">
                Headline
              </h3>
              
              {/* Teks Paragraf */}
              <p className="text-[15px] leading-relaxed text-slate-300 font-light">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
              </p>
            </article>

            {/* Testimonial Card 2 */}
            <article className="group flex h-full flex-col items-center rounded-2xl bg-[#333333] p-8 text-center shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl sm:p-10">
              
              {/* Lingkaran Avatar / Placeholder Gambar */}
              <div className="mb-8 flex h-[90px] w-[90px] shrink-0 items-center justify-center rounded-full border border-white bg-[#1a2333] transition-transform duration-300 group-hover:scale-105">
                <svg className="h-8 w-8 text-white/90" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
                </svg>
              </div>
              
              {/* Judul Headline */}
              <h3 className="mb-5 text-xl font-normal tracking-wide text-white">
                Headline
              </h3>
              
              {/* Teks Paragraf */}
              <p className="text-[15px] leading-relaxed text-slate-300 font-light">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
              </p>
            </article>

            {/* Testimonial Card 3 */}
            <article className="group flex h-full flex-col items-center rounded-2xl bg-[#333333] p-8 text-center shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl sm:p-10">
              
              {/* Lingkaran Avatar / Placeholder Gambar */}
              <div className="mb-8 flex h-[90px] w-[90px] shrink-0 items-center justify-center rounded-full border border-white bg-[#1a2333] transition-transform duration-300 group-hover:scale-105">
                <svg className="h-8 w-8 text-white/90" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
                </svg>
              </div>
              
              {/* Judul Headline */}
              <h3 className="mb-5 text-xl font-normal tracking-wide text-white">
                Headline
              </h3>
              
              {/* Teks Paragraf */}
              <p className="text-[15px] leading-relaxed text-slate-300 font-light">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
              </p>
            </article>

          </div>
        </div>
      </section>

      {/* ========================================= */}
      {/* 7. TRUSTED BY SECTION                     */}
      {/* ========================================= */}
      <section className="relative w-full bg-slate-900 py-16 text-white overflow-hidden border-t border-slate-800">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          
          <h2 className="text-sm font-bold tracking-widest uppercase text-orange-400 mb-8">
            Trusted by Industry Leaders
          </h2>
          
          {/* Baris Logo Trusted By dengan efek transisi */}
          <div className="mt-6 grid grid-cols-2 gap-8 md:grid-cols-5 items-center justify-center opacity-80">
  
        {/* Menggunakan tag img untuk file SVG */}
        <div className="flex items-center justify-center gap-3 transition-opacity duration-300 hover:opacity-100">
          <img src={FocalPoint} alt="FocalPoint Logo" className="h-7 w-auto object-contain brightness-0 invert" />
        </div>

        <div className="flex justify-center transition-opacity duration-300 hover:opacity-100">
          <img src={Layers} alt="Layers Logo" className="h-7 w-auto object-contain brightness-0 invert" />
        </div>
        
        <div className="flex justify-center transition-opacity duration-300 hover:opacity-100">
        <img src={Segment} alt="Segment Logo" className="h-7 w-auto object-contain brightness-0 invert" />
        </div>
        
        <div className="flex justify-center transition-opacity duration-300 hover:opacity-100">
        <img src={Quotient} alt="Quotient Logo" className="h-7 w-auto object-contain brightness-0 invert" />
        </div>

        <div className="flex justify-center transition-opacity duration-300 hover:opacity-100">
        <img src={FeatherDev} alt="FeatherDev Logo" className="h-7 w-auto object-contain brightness-0 invert" />
        </div>
        
      </div>

        </div>
      </section>

      {/* ========================================= */}
      {/* 8. PARTNERS SECTION (Professional Cards)  */}
      {/* ========================================= */}
      <section className="w-full bg-[#262626] py-24 border-t border-slate-800 overflow-hidden relative">
      
      {/* CSS Animasi Khusus untuk Marquee */}
      <style>{`
        @keyframes scroll-left {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes scroll-right {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
        .animate-scroll-left {
          animation: scroll-left 45s linear infinite;
        }
        .animate-scroll-right {
          animation: scroll-right 45s linear infinite;
        }
        
      `}</style>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
        <div className="mb-14">
          <span className="text-orange-400 text-sm font-semibold tracking-widest uppercase">
            Collaborative Network
          </span>
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl mt-2">
            Our Strategic Partners
          </h2>
          <p className="mt-4 text-slate-400 max-w-2xl mx-auto text-sm sm:text-base">
            Bekerja sama dengan puluhan penyedia teknologi global terkemuka untuk menghadirkan keandalan infrastruktur tingkat enterprise di berbagai sektor.
          </p>
        </div>
      </div>

      {/* ========================================= */}
      {/* AREA MARQUEE (GAMBAR BERJALAN)            */}
      {/* ========================================= */}
      <div className="flex flex-col gap-6 marquee-container">
        
        {/* BARIS 1: Bergerak ke KANAN */}
        <div className="relative w-full overflow-hidden flex">
          <div className="flex w-max animate-scroll-right">
            {row1Partners.map((partner) => (
              <div 
                key={partner.name}
                className="group w-40 sm:w-48 mx-3 bg-white rounded-xl p-4 flex items-center justify-center h-20 shadow-md transition-all duration-300 hover:shadow-xl hover:shadow-black/20 border border-slate-100 flex-shrink-0"
              >
                {partner.logo ? (
                  <img 
                    src={partner.logo} 
                    alt={`${partner.name} Logo`} 
                    className="max-h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-110" 
                  />
                ) : (
                  <span className="text-center text-sm font-bold text-slate-700">{partner.name}</span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* BARIS 2: Bergerak ke KIRI */}
        <div className="relative w-full overflow-hidden flex mt-2">
          <div className="flex w-max animate-scroll-left">
            {row2Partners.map((partner) => (
              <div 
                key={partner.name}
                className="group w-40 sm:w-48 mx-3 bg-white rounded-xl p-4 flex items-center justify-center h-20 shadow-md transition-all duration-300 hover:shadow-xl hover:shadow-black/20 border border-slate-100 flex-shrink-0"
              >
                {partner.logo ? (
                  <img 
                    src={partner.logo} 
                    alt={`${partner.name} Logo`} 
                    className="max-h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-110" 
                  />
                ) : (
                  <span className="text-center text-sm font-bold text-slate-700">{partner.name}</span>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>
      
      {/* Efek Gradasi (Vignette) Gelap di Kiri dan Kanan */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-24 bg-gradient-to-r from-[#262626] to-transparent z-10"></div>
      <div className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-24 bg-gradient-to-l from-[#262626] to-transparent z-10"></div>

    </section>
      <Footer />
    </div>
  );
}