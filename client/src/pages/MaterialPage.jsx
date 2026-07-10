import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { materialsData } from '../data/materialsData';
import SidebarContactForm from '../components/SidebarContactForm';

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
      <section className="relative py-20 bg-slate-900 overflow-hidden">
        <div className="absolute inset-0 bg-slate-950/60 z-10"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-cyan-900/30 via-slate-950/10 to-slate-950 z-0"></div>
        <div className="container mx-auto px-4 md:px-6 relative z-20 text-center flex flex-col items-center gap-3">
          <ul className="flex items-center gap-2 text-xs md:text-sm text-slate-400 font-medium">
            <li><Link to="/" className="hover:text-cyan-400 transition">Home</Link></li>
            <li className="text-slate-600">/</li>
            <li className="text-slate-400">Material</li>
            <li className="text-slate-600">/</li>
            <li className="text-cyan-400">{material.mainH1}</li>
          </ul>
          <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight mt-2">
            {material.mainH1}
          </h1>
        </div>
      </section>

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
