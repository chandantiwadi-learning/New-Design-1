import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import ScrollReveal from '../components/ScrollReveal';

const clientLogos = [
  '/images/our_client_logo_01.png',
  '/images/our_client_logo_02.png',
  '/images/our_client_logo_03.png',
  '/images/our_client_logo_04.png',
  '/images/our_client_logo_05.png',
  '/images/our_client_logo_06.png',
  '/images/our_client_logo_07.png',
  '/images/our_client_logo_08.png',
  '/images/our_client_logo_09.png'
];

export default function AboutUs() {
  return (
    <>
      <Helmet>
        <title>HEX INDIA FASTENERS - About Our Company</title>
        <meta name="description" content="Hex India Fasteners are prominent Exporters, Manufacturers & Stockists of Stainless Steel, Duplex, Carbon and Alloy Steel fasteners." />
      </Helmet>

      {/* Header Banner */}
      <section className="relative py-20 bg-slate-900 overflow-hidden">
        <div className="absolute inset-0 bg-slate-950/60 z-10"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-cyan-900/30 via-slate-950/10 to-slate-950 z-0"></div>
        <div className="container mx-auto px-4 md:px-6 relative z-20 text-center flex flex-col items-center gap-3">
          <ul className="flex items-center gap-2 text-xs md:text-sm text-slate-400 font-medium">
            <li><Link to="/" className="hover:text-cyan-400 transition">Home</Link></li>
            <li className="text-slate-600">/</li>
            <li className="text-cyan-400">About Us</li>
          </ul>
          <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight mt-2">
            About Company
          </h1>
        </div>
      </section>

      {/* Profile Details */}
      <section className="py-20 bg-white overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            <ScrollReveal>
              <div className="flex flex-col gap-6">
                <span className="text-[#0d8bc5] font-semibold tracking-wider text-xs md:text-sm uppercase border-l-4 border-[#0d8bc5] pl-3">
                  Who We Are
                </span>
                <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 leading-tight">
                  Your Trustworthy Industrial <br />
                  Fasteners Partner
                </h2>
                <p className="text-slate-600 text-sm md:text-base leading-relaxed text-justify">
                  <strong>Hex India Fasteners</strong> are one of the prominent Exporter, Manufacturer & Stockist of Stainless Steel, Inconel, Monel, Hastelloy, Titanium, Nickel & Nickel alloys, Copper & Copper alloys, Carbon Steel, Alloy Steel, Duplex & Super Duplex Stainless Steel and all types of other steel. We are specialized in manufacturing and exporting various types of Fasteners of Ferrous and Non-Ferrous Metals.
                </p>
                <p className="text-slate-600 text-sm md:text-base leading-relaxed text-justify">
                  Having established ourselves and set up in the heart of India's commercial center Mumbai, we have built up adequate stock levels of all essential items within our scope of supply and are in position to offer immediate deliveries.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={150}>
              <div className="relative rounded-2xl overflow-hidden border border-slate-200 shadow-lg group">
                <div className="absolute inset-0 bg-[#0d8bc5]/10 opacity-0 group-hover:opacity-100 transition duration-300 z-10"></div>
                <img src="/images/about-us.jpg" alt="About Us Banner" className="w-full h-[380px] object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
            </ScrollReveal>

          </div>
        </div>
      </section>

      {/* Info strip */}
      <section className="relative py-20 bg-[#0d8bc5] overflow-hidden text-center">
        <ScrollReveal>
          <div className="container mx-auto px-4 md:px-6 relative z-20 flex flex-col items-center gap-6">
            <p className="text-lg md:text-2xl text-white max-w-3xl leading-relaxed font-semibold">
              "Hex India Fasteners is an Indian assembling entity providing traditional and Customized Fastening Solutions; engaged in manufacturing, stock holding and outsourcing Industrial Fasteners."
            </p>
            <div className="mt-2">
              <Link to="/contact" className="rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-[#0d8bc5] shadow-lg hover:bg-slate-50 transition duration-300">
                Submit Project Inquiry
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Modern Client Grid */}
      <section className="py-20 bg-slate-50 overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-16 flex flex-col gap-3">
              <span className="text-[#0d8bc5] font-semibold tracking-wider text-xs md:text-sm uppercase">
                Our Networks
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">
                Valued Clients & Approvals
              </h2>
              <p className="text-slate-500 text-sm">
                Providing fasteners compliant to international standards for major heavy engineering entities.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {clientLogos.map((logo, idx) => (
              <ScrollReveal key={idx} delay={(idx % 5) * 100}>
                <div className="flex items-center justify-center p-6 bg-white border border-slate-200 rounded-2xl shadow-sm hover:shadow-md hover:border-[#0d8bc5]/30 hover:-translate-y-0.5 transition duration-300">
                  <img src={logo} alt={`Client logo ${idx + 1}`} className="max-h-12 max-w-full object-contain grayscale hover:grayscale-0 transition duration-300" />
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
