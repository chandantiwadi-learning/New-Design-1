import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { standardsData } from '../data/standardsData';

export default function StandardPage() {
  const { slug } = useParams();
  const standard = standardsData[slug];
  const [searchQuery, setSearchQuery] = useState('');

  if (!standard) {
    return (
      <section className="py-20 text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold mb-4">Standard Not Found</h1>
          <p className="text-slate-500 mb-6">Sorry, the requested standards catalog does not exist.</p>
          <Link to="/" className="text-cyan-600 font-semibold hover:underline">Return to Homepage</Link>
        </div>
      </section>
    );
  }

  // Search filter
  const filteredStandards = (standard.standards || []).filter(name => 
    name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      <Helmet>
        <title>{standard.pageTitle || `HEX INDIA FASTENERS - ${standard.mainH1} Standards`}</title>
        <meta name="description" content={`List of all ${standard.mainH1} standard dimension specifications for Hex India Fasteners.`} />
      </Helmet>

      {/* Header Banner */}
      <section className="relative py-20 bg-slate-900 overflow-hidden">
        <div className="absolute inset-0 bg-slate-950/60 z-10"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-cyan-900/30 via-slate-950/10 to-slate-950 z-0"></div>
        <div className="container mx-auto px-4 md:px-6 relative z-20 text-center flex flex-col items-center gap-3">
          <ul className="flex items-center gap-2 text-xs md:text-sm text-slate-400 font-medium">
            <li><Link to="/" className="hover:text-cyan-400 transition">Home</Link></li>
            <li className="text-slate-600">/</li>
            <li className="text-slate-400">Standards</li>
            <li className="text-slate-600">/</li>
            <li className="text-cyan-400">{standard.mainH1}</li>
          </ul>
          <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight mt-2">
            {standard.mainH1} Specifications
          </h1>
        </div>
      </section>

      {/* Standards Search and Grid */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6">
          
          {/* Search bar widget */}
          <div className="max-w-md mx-auto mb-12 relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <i className="bi bi-search"></i>
            </div>
            <input 
              type="text" 
              placeholder={`Search ${standard.mainH1} standards (e.g. DIN 933, ASME B18)...`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-2xl border border-slate-200 bg-white pl-10 pr-4 py-3.5 text-sm text-slate-800 placeholder:text-slate-400 shadow-sm focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100 focus:outline-none transition duration-200"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 transition"
              >
                <i className="bi bi-x-circle-fill"></i>
              </button>
            )}
          </div>

          {/* Standard spec cards */}
          {filteredStandards.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {filteredStandards.map((stdName, idx) => (
                <div 
                  key={idx}
                  className="group flex flex-col gap-3 p-6 bg-white border border-slate-100 rounded-2xl shadow-sm hover:shadow-md hover:border-cyan-500/20 hover:-translate-y-0.5 transition duration-300 relative overflow-hidden"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-50 text-cyan-600 border border-slate-100 group-hover:bg-cyan-500 group-hover:text-white transition duration-300">
                    <i className="bi bi-file-earmark-text"></i>
                  </div>
                  <h4 
                    className="font-bold text-slate-900 text-sm leading-snug group-hover:text-cyan-600 transition duration-300"
                    dangerouslySetInnerHTML={{ __html: stdName }}
                  ></h4>
                  <span className="text-slate-400 text-[10px] uppercase font-semibold tracking-wider">
                    {standard.mainH1} Compliant
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-white border border-slate-100 rounded-3xl max-w-lg mx-auto shadow-sm">
              <i className="bi bi-info-circle text-4xl text-slate-300 mb-4 block"></i>
              <h5 className="font-bold text-slate-800 mb-1">No Standards Found</h5>
              <p className="text-slate-500 text-sm px-6">We couldn't find any specifications matching "{searchQuery}". Please check the name or code.</p>
            </div>
          )}

        </div>
      </section>
    </>
  );
}
