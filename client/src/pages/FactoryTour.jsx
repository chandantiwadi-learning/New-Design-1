import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import ScrollReveal from '../components/ScrollReveal';

export default function FactoryTour() {
  return (
    <>
      <Helmet>
        <title>HEX INDIA FASTENERS - Factory Tour & Capacity</title>
        <meta name="description" content="Take a virtual tour of the Hex India Fasteners manufacturing plant and inspect our parameters." />
      </Helmet>

      {/* Header Banner */}
      <section className="relative py-20 bg-slate-900 overflow-hidden">
        <div className="absolute inset-0 bg-slate-950/60 z-10"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-cyan-900/30 via-slate-950/10 to-slate-950 z-0"></div>
        <div className="container mx-auto px-4 md:px-6 relative z-20 text-center flex flex-col items-center gap-3">
          <ul className="flex items-center gap-2 text-xs md:text-sm text-slate-400 font-medium">
            <li><Link to="/" className="hover:text-[#0d8bc5] transition">Home</Link></li>
            <li className="text-slate-600">/</li>
            <li className="text-cyan-400">Factory Tour</li>
          </ul>
          <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight mt-2">
            Factory Tour
          </h1>
        </div>
      </section>

      {/* Capabilities Block */}
      <section className="py-20 bg-white overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Table Details */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <ScrollReveal>
                <span className="text-[#0d8bc5] font-semibold tracking-wider text-xs md:text-sm uppercase border-l-4 border-[#0d8bc5] pl-3">
                  Machining Capacities
                </span>
                <h2 className="text-3xl font-extrabold text-slate-900 leading-tight">
                  Our Manufacturing Parameters
                </h2>
              </ScrollReveal>

              <ScrollReveal delay={150}>
                <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-sm mt-2">
                  <table className="min-w-full divide-y divide-slate-200 text-sm">
                    <thead className="bg-slate-50">
                      <tr>
                        <th className="px-6 py-4 text-left font-bold text-slate-900">Process/Parameter</th>
                        <th className="px-6 py-4 text-left font-bold text-slate-900">Diameter Capacity</th>
                        <th className="px-6 py-4 text-left font-bold text-slate-900">Length Capacity / Details</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-slate-100 text-slate-600">
                      {[
                        { name: 'CNC turning', diam: 'up to Ø400mm', length: 'length up to 3000mm' },
                        { name: 'CNC long turning', diam: 'up to Ø36.3mm', length: 'length up to 800mm' },
                        { name: 'Standard turning', diam: 'up to Ø400mm', length: 'length up to 6000mm' },
                        { name: 'Burnishing/roller compression', diam: 'up to Ø400mm', length: 'length up to 6000mm' },
                        { name: 'CNC milling', diam: 'x = 600mm / y = 2000mm', length: 'z = 600mm' },
                        { name: 'Centre grinding', diam: 'up to Ø260mm', length: 'length up to 1500mm' },
                        { name: 'CNC alignment', diam: 'up to Ø60mm', length: 'length up to 1500mm' },
                        { name: 'Standard alignment', diam: 'up to Ø90mm', length: 'length up to 2500mm' },
                        { name: 'Thread rolling', diam: 'M6 up to M210', length: 'length up to 6000mm' },
                        { name: 'Hot forming', diam: 'up to Ø60mm', length: 'length up to 2000mm' },
                        { name: 'Heat treatment', diam: 'up to Ø300mm', length: 'length up to 900mm' },
                        { name: 'Gearing/serration', diam: 'miscellaneous', length: 'wear protection' },
                        { name: 'Deep-hole drilling', diam: 'Ø 4 up to Ø 60mm', length: 'length up to 2000mm' },
                        { name: 'Surface finishing', diam: 'protection layers', length: 'nitration, induction hardening, galvanic & chemical coatings' }
                      ].map((row, idx) => (
                        <tr key={idx} className="hover:bg-slate-50 transition">
                          <td className="px-6 py-3.5 font-semibold text-slate-900">{row.name}</td>
                          <td className="px-6 py-3.5">{row.diam}</td>
                          <td className="px-6 py-3.5">{row.length}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </ScrollReveal>
            </div>

            {/* Image Details */}
            <div className="lg:col-span-5 flex flex-col gap-6 lg:sticky lg:top-28 h-fit">
              <ScrollReveal delay={200}>
                <div className="relative rounded-2xl overflow-hidden border border-slate-200 shadow-lg group">
                  <div className="absolute inset-0 bg-[#0d8bc5]/10 opacity-0 group-hover:opacity-100 transition duration-300 z-10"></div>
                  <img src="/images/factory-tour.jpg" alt="Factory Tour Machine" className="w-full h-[450px] object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
              </ScrollReveal>
              <ScrollReveal delay={300}>
                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 flex flex-col gap-3">
                  <h4 className="font-bold text-slate-900 text-base">Quality Assurance Capacity</h4>
                  <p className="text-slate-500 text-xs leading-relaxed text-justify">
                    Our facility is equipped with raw material storage, sizing saws, automated CNC lines, heat treatment furnaces, and test laboratories ensuring full calibration compliance.
                  </p>
                </div>
              </ScrollReveal>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
