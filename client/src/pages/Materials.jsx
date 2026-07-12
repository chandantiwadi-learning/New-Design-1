import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { materialsData } from '../data/materialsData';
import ScrollReveal from '../components/ScrollReveal';
import SubPageHeader from '../components/SubPageHeader';

export default function Materials() {
  const groups = [
    {
      title: "Stainless & Carbon Steel",
      description: "Standard structural and corrosion-resistant grades for general industrial, automotive, and construction engineering.",
      items: [
        { slug: "stainless-steel", name: "Stainless Steel", icon: "bi-shield-fill", color: "from-blue-500 to-indigo-500" },
        { slug: "carbon-steel", name: "Carbon Steel", icon: "bi-hammer", color: "from-slate-600 to-slate-800" },
        { slug: "alloy-steel", name: "Alloy Steel", icon: "bi-tools", color: "from-amber-600 to-amber-800" }
      ]
    },
    {
      title: "Super Alloys",
      description: "High performance dual-phase steel and nickel alloys developed to withstand high pressure and saline marine environments.",
      items: [
        { slug: "duplex-steel", name: "Duplex Steel", icon: "bi-water", color: "from-cyan-500 to-blue-600" },
        { slug: "super-duplex-steel", name: "Super Duplex Steel", icon: "bi-tsunami", color: "from-sky-500 to-cyan-600" },
        { slug: "nickel-alloy", name: "Nickel Alloy", icon: "bi-cpu", color: "from-purple-500 to-indigo-600" }
      ]
    },
    {
      title: "High Performance Alloys",
      description: "Extreme resistance materials built for severe acidic processing, chemical columns, and aerospace heat thresholds.",
      items: [
        { slug: "monel", name: "Monel", icon: "bi-droplet-fill", color: "from-teal-500 to-emerald-600" },
        { slug: "inconel", name: "Inconel", icon: "bi-fire", color: "from-orange-500 to-red-600" },
        { slug: "hastelloy", name: "Hastelloy", icon: "bi-flask", color: "from-pink-500 to-rose-600" }
      ]
    }
  ];

  return (
    <>
      <Helmet>
        <title>HEX INDIA FASTENERS - High Performance Materials Specifications</title>
        <meta name="description" content="Review our extensive range of fastener materials including Stainless Steel, Carbon Steel, Alloy Steel, Duplex, Inconel, Monel, and Hastelloy." />
      </Helmet>

      {/* Header Banner */}
      <SubPageHeader 
        title="Material Catalog" 
        breadcrumbs={[
          { label: 'Home', link: '/' },
          { label: 'Material' }
        ]} 
      />

      {/* Intro Section */}
      <section className="py-20 bg-white border-b border-slate-100">
        <div className="container mx-auto px-4 md:px-6">
          <ScrollReveal>
            <div className="max-w-3xl mx-auto text-center mb-16 flex flex-col gap-4">
              <span className="text-[#0d8bc5] font-semibold tracking-wider text-xs md:text-sm uppercase">
                Engineering Materials
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 leading-tight">
                High Integrity Materials & Alloys
              </h2>
              <p className="text-slate-600 text-sm md:text-base leading-relaxed">
                At Hex India, we stock and manufacture fasteners in a wide selection of raw materials 
                certified to EN 10204 3.1. Explore our specialized material groups below to find the exact 
                grades and specifications matching your operating environments.
              </p>
            </div>
          </ScrollReveal>

          {/* Material Groups */}
          <div className="flex flex-col gap-16">
            {groups.map((group, groupIdx) => (
              <div key={groupIdx} className="flex flex-col gap-8">
                
                {/* Group Heading */}
                <ScrollReveal delay={50}>
                  <div className="border-l-4 border-[#0d8bc5] pl-4 max-w-xl">
                    <h3 className="text-xl md:text-2xl font-extrabold text-slate-900 mb-2 uppercase tracking-wide">
                      {group.title}
                    </h3>
                    <p className="text-slate-500 text-xs md:text-sm">
                      {group.description}
                    </p>
                  </div>
                </ScrollReveal>

                {/* Group Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {group.items.map((item, itemIdx) => {
                    const data = materialsData[item.slug] || {};
                    const paragraph = data.paragraphs?.[0] || 'Premium quality metal alloy fasteners.';
                    const truncatedParagraph = paragraph.length > 150 ? paragraph.substring(0, 150) + '...' : paragraph;

                    return (
                      <ScrollReveal key={item.slug} delay={itemIdx * 100}>
                        <div className="group rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm hover:border-[#0d8bc5]/30 hover:bg-white hover:shadow-xl transition-all duration-300 flex flex-col justify-between h-full">
                          <div>
                            {/* Icon Header */}
                            <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-50 text-[#0d8bc5] border border-cyan-100 mb-6 group-hover:bg-[#0d8bc5] group-hover:text-white transition duration-300`}>
                              <i className={`bi ${item.icon} text-xl`}></i>
                            </div>
                            
                            <h4 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-[#0d8bc5] transition">
                              {data.mainH1 || item.name}
                            </h4>
                            
                            <p className="text-slate-500 text-xs md:text-sm leading-relaxed mb-6 text-justify">
                              {truncatedParagraph}
                            </p>
                          </div>

                          <div className="border-t border-slate-100 pt-4 flex items-center justify-between mt-auto">
                            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                              {item.name} Grades
                            </span>
                            <Link 
                              to={`/material/${item.slug}`} 
                              className="inline-flex items-center gap-1.5 text-xs md:text-sm font-bold text-[#0d8bc5] hover:text-[#0b7bb0] transition"
                            >
                              Explore Grades <i className="bi bi-chevron-right text-xs"></i>
                            </Link>
                          </div>
                        </div>
                      </ScrollReveal>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RFP Quote Banner Section */}
      <section className="relative py-20 bg-[#0d8bc5] overflow-hidden text-center text-white">
        <ScrollReveal>
          <div className="container mx-auto px-4 md:px-6 relative z-20 flex flex-col items-center gap-6">
            <h2 className="text-2xl md:text-4xl font-extrabold max-w-3xl leading-tight">
              Looking for Rare Grades or Custom Testing Protocols?
            </h2>
            <p className="text-cyan-50 text-sm md:text-base max-w-2xl leading-relaxed">
              We perform ultrasonic, PMI, radiography, and hardness testing in NABL approved labs. 
              Submit your RFQ with target test credentials today.
            </p>
            <div className="mt-4">
              <Link 
                to="/contact" 
                className="rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-[#0d8bc5] shadow-lg hover:bg-slate-50 hover:scale-105 active:scale-95 transition duration-300"
              >
                Submit RFQ Details
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </>
  );
}
