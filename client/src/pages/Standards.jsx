import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { standardsData } from '../data/standardsData';
import ScrollReveal from '../components/ScrollReveal';
import SubPageHeader from '../components/SubPageHeader';

export default function Standards() {
  const standardsList = [
    { slug: "asme", name: "ASME", desc: "American Society of Mechanical Engineers standards. Commonly covers stud bolts, hex flange bolts, socket heads, and heavy nuts.", icon: "bi-gear-wide-connected" },
    { slug: "din", name: "DIN", desc: "German Institute for Standardization compliance. Very popular for European projects, covers metrics like DIN 933, DIN 934, DIN 912.", icon: "bi-rulers" },
    { slug: "sae", name: "SAE", desc: "Society of Automotive Engineers specifications. Highly utilized in machinery, thread pitch tolerances, and automotive bolting.", icon: "bi-wrench-adjustable" },
    { slug: "iso", name: "ISO", desc: "International Organization for Standardization specifications. Global unified dimensional formats like ISO 4014, ISO 4017, ISO 7089.", icon: "bi-globe2" },
    { slug: "bs", name: "BS", desc: "British Standards fasteners. Relied on in UK engineering infrastructure, includes BS 3692, BS 4168, and BS 4395.", icon: "bi-patch-check-fill" },
    { slug: "bis", name: "BIS", desc: "Bureau of Indian Standards. Standardized metric formats for the Indian subcontinent, includes IS 1363, IS 1364, and IS 2269.", icon: "bi-award-fill" }
  ];

  return (
    <>
      <Helmet>
        <title>HEX INDIA FASTENERS - International Standards Compliance</title>
        <meta name="description" content="View our standard dimension compliance sheets. We manufacture and stock fasteners conforming to ASME, DIN, SAE, ISO, BS, and BIS specifications." />
      </Helmet>

      {/* Header Banner */}
      <SubPageHeader 
        title="Standards Compliance" 
        breadcrumbs={[
          { label: 'Home', link: '/' },
          { label: 'Standards' }
        ]} 
      />

      {/* Intro & Cards Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          
          <ScrollReveal>
            <div className="max-w-3xl mx-auto text-center mb-16 flex flex-col gap-4">
              <span className="text-[#0d8bc5] font-semibold tracking-wider text-xs md:text-sm uppercase">
                Global Specifications
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 leading-tight">
                Dimensional Standards & Specifications
              </h2>
              <p className="text-slate-600 text-sm md:text-base leading-relaxed">
                Hex India Fasteners are engineered to meet global industrial standards. We guarantee absolute 
                thread matching and size tolerances across ASME, DIN, SAE, ISO, BS, and BIS specifications. 
                Select a standard system below to search for specific product standards.
              </p>
            </div>
          </ScrollReveal>

          {/* Standards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {standardsList.map((std, idx) => {
              const data = standardsData[std.slug] || {};
              const popularCount = data.standards ? data.standards.length : 0;
              const previewList = data.standards ? data.standards.slice(0, 4) : [];

              return (
                <ScrollReveal key={std.slug} delay={(idx % 3) * 150}>
                  <div className="group relative rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm hover:border-[#0d8bc5]/30 hover:bg-white hover:shadow-xl transition-all duration-300 flex flex-col justify-between h-full">
                    <div>
                      {/* Icon */}
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-50 text-[#0d8bc5] border border-cyan-100 mb-6 group-hover:bg-[#0d8bc5] group-hover:text-white transition duration-300">
                        <i className={`bi ${std.icon} text-xl`}></i>
                      </div>

                      <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-[#0d8bc5] transition">
                        {std.name} Specifications
                      </h3>
                      
                      <p className="text-slate-500 text-xs md:text-sm leading-relaxed mb-6 text-justify">
                        {std.desc}
                      </p>

                      {/* Standards preview list */}
                      {previewList.length > 0 && (
                        <div className="mb-6 bg-slate-100/50 group-hover:bg-slate-50 p-4 rounded-xl border border-slate-200/50">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
                            Popular {std.name} Metrics ({popularCount}+ total)
                          </span>
                          <div className="grid grid-cols-2 gap-2 text-xs font-semibold text-slate-600">
                            {previewList.map((item, itemIdx) => (
                              <div key={itemIdx} className="flex items-center gap-1.5 truncate">
                                <i className="bi bi-circle-fill text-[4px] text-[#0d8bc5]"></i>
                                {item}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="border-t border-slate-100 pt-4 flex items-center justify-between mt-auto">
                      <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                        {std.name} Catalog
                      </span>
                      <Link 
                        to={`/standards/${std.slug}`} 
                        className="inline-flex items-center gap-1.5 text-xs md:text-sm font-bold text-[#0d8bc5] hover:text-[#0b7bb0] transition"
                      >
                        Search Standards <i className="bi bi-chevron-right text-xs"></i>
                      </Link>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>

        </div>
      </section>

      {/* RFP Quote Banner Section */}
      <section className="relative py-20 bg-[#0d8bc5] overflow-hidden text-center text-white">
        <ScrollReveal>
          <div className="container mx-auto px-4 md:px-6 relative z-20 flex flex-col items-center gap-6">
            <h2 className="text-2xl md:text-4xl font-extrabold max-w-3xl leading-tight">
              Looking for Custom Metric Dimensions or Pitch Tolerances?
            </h2>
            <p className="text-cyan-50 text-sm md:text-base max-w-2xl leading-relaxed">
              We machine non-standard fastener geometries, specialized threads, and fine configurations. 
              Send your dimensional blueprints to our engineering team today.
            </p>
            <div className="mt-4">
              <Link 
                to="/contact" 
                className="rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-[#0d8bc5] shadow-lg hover:bg-slate-50 hover:scale-105 active:scale-95 transition duration-300"
              >
                Inquire With Drawing
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </>
  );
}
