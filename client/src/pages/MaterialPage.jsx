import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { materialsData } from '../data/materialsData';
import SidebarContactForm from '../components/SidebarContactForm';
import SubPageHeader from '../components/SubPageHeader';

export default function MaterialPage() {
  const { slug } = useParams();
  const material = materialsData[slug];

  if (!material) {
    return (
      <section className="py-20 text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold mb-4">Material Not Found</h1>
          <p className="text-slate-500 mb-6">Sorry, the requested material specification page does not exist.</p>
          <Link to="/" className="text-cyan-600 font-semibold hover:underline">Return to Homepage</Link>
        </div>
      </section>
    );
  }

  const sideMaterials = Object.keys(materialsData).map(key => ({
    slug: key,
    name: materialsData[key].mainH1 || key.replace('-', ' ')
  }));

  return (
    <>
      <Helmet>
        <title>{material.pageTitle || `HEX INDIA FASTENERS - ${material.mainH1}`}</title>
        <meta name="description" content={material.paragraphs?.[0] || `Premium quality ${material.mainH1} manufacturers and exporters in India.`} />
      </Helmet>

      {/* Header Banner */}
      <SubPageHeader 
        title={material.mainH1} 
        breadcrumbs={[
          { label: 'Home', link: '/' },
          { label: 'Material', link: '/' },
          { label: material.mainH1 }
        ]} 
      />

      {/* Main Content & Sidebar Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left Main Content */}
            <main className="lg:col-span-8 flex flex-col gap-8">
              <div>
                <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-6 border-l-4 border-cyan-500 pl-4 uppercase tracking-wide">
                  Product Overview
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                  {material.image && (
                    <div className="md:col-span-4 relative rounded-2xl overflow-hidden border border-slate-200 shadow-md">
                      <img 
                        src={material.image.startsWith('/') ? material.image : `/${material.image}`} 
                        alt={material.mainH1} 
                        className="w-full h-auto object-cover"
                      />
                    </div>
                  )}
                  <div className={material.image ? 'md:col-span-8 flex flex-col gap-4' : 'w-full flex flex-col gap-4'}>
                    {material.paragraphs && material.paragraphs.map((para, idx) => (
                      <p key={idx} className="text-slate-600 text-sm md:text-base leading-relaxed text-justify">
                        {para}
                      </p>
                    ))}
                  </div>
                </div>
              </div>

              {/* Inline B2B RFP Quote Box */}
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 flex flex-col sm:flex-row items-center justify-between gap-6 border-l-4 border-l-[#0d8bc5]">
                <div className="flex-1">
                  <h4 className="font-bold text-slate-900 text-base mb-1">Request Technical Material Quote</h4>
                  <p className="text-slate-600 text-xs leading-relaxed">
                    Looking for custom thickness, custom drawing components, or volume pricing for <strong>{material.mainH1}</strong>? Connect with our engineers today for a detailed B2B RFP quote response in under 24 hours.
                  </p>
                </div>
                <Link to="/contact" className="rounded-xl bg-[#0d8bc5] text-white px-5 py-3 text-xs font-bold whitespace-nowrap hover:bg-[#0b7bb0] transition duration-200 shrink-0 shadow-sm">
                  Request B2B Quote
                </Link>
              </div>

              {/* Lists (Grades / Applications / Types) */}
              {material.lists && material.lists.map((list, listIdx) => (
                <div key={listIdx} className="border-t border-slate-100 pt-8">
                  <h4 className="text-lg font-bold text-slate-900 mb-5 border-l-4 border-cyan-500 pl-3">
                    {list.heading}
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {list.items && list.items.map((item, itemIdx) => (
                      <div 
                        key={itemIdx} 
                        className="flex items-center gap-3 p-4 bg-slate-50 border border-slate-100 rounded-xl hover:border-cyan-500/20 hover:bg-white transition duration-200"
                      >
                        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-cyan-50 text-cyan-600 text-sm">
                          <i className="bi bi-chevron-right"></i>
                        </div>
                        {item.href === '#' || item.href.startsWith('http') ? (
                          <a href={item.href} className="text-sm font-semibold text-slate-700 hover:text-cyan-600 transition">{item.name}</a>
                        ) : (
                          <Link to={item.href} className="text-sm font-semibold text-slate-700 hover:text-cyan-600 transition">{item.name}</Link>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </main>

            {/* Right Sidebar */}
            <aside className="lg:col-span-4 flex flex-col gap-8">
              {/* Materials Widget */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h4 className="text-slate-900 text-lg font-bold border-l-4 border-cyan-500 pl-3 mb-5 uppercase tracking-wide">
                  Material Catalog
                </h4>
                <ul className="flex flex-col gap-1.5 text-sm">
                  {sideMaterials.map((item, idx) => (
                    <li key={idx}>
                      <Link 
                        to={`/material/${item.slug}`} 
                        className={`flex items-center gap-2 rounded-xl px-4 py-3 font-semibold transition ${item.slug === slug ? 'bg-cyan-50 text-cyan-700 border-l-4 border-cyan-500' : 'text-slate-600 hover:bg-slate-50 hover:text-cyan-600'}`}
                      >
                        <i className="bi bi-circle-fill text-[6px] text-cyan-500"></i>
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Sidebar Form */}
              <SidebarContactForm />
            </aside>

          </div>
        </div>
      </section>
    </>
  );
}
