import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { standardsData } from '../data/standardsData';
import SubPageHeader from '../components/SubPageHeader';

// Helper function to return custom vector SVGs matching the fastener standard type
function getStandardIcon(stdName, mainH1) {
  const name = stdName.toLowerCase();

  // Washers
  if (
    name.includes('washer') || 
    name.includes('b18.22') || 
    name.includes('b18.21') ||
    name.includes('din 125') ||
    name.includes('din 9021') ||
    name.includes('din 127') ||
    name.includes('din 128')
  ) {
    return (
      <svg viewBox="0 0 24 24" className="w-5 h-5 transition-colors duration-300" fill="none" stroke="currentColor" strokeWidth="2.5">
        <circle cx="12" cy="12" r="8" />
        <circle cx="12" cy="12" r="3.5" />
      </svg>
    );
  }

  // Eye Bolts
  if (
    name.includes('eyebolt') || 
    name.includes('eye bolt') || 
    name.includes('b18.15') ||
    name.includes('din 580') ||
    name.includes('din 582')
  ) {
    return (
      <svg viewBox="0 0 24 24" className="w-5 h-5 transition-colors duration-300" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="8" r="5" />
        <line x1="12" y1="13" x2="12" y2="22" />
        <line x1="9" y1="17" x2="15" y2="17" />
        <line x1="9" y1="20" x2="15" y2="20" />
      </svg>
    );
  }

  // Stud Bolts / Flange Bolts / Threaded Rods
  if (
    name.includes('stud') || 
    name.includes('b16.5') || 
    name.includes('b16.47') || 
    name.includes('b18.31') ||
    name.includes('din 975') ||
    name.includes('din 976') ||
    name.includes('din 835') ||
    name.includes('din 938') ||
    name.includes('din 939')
  ) {
    return (
      <svg viewBox="0 0 24 24" className="w-5 h-5 transition-colors duration-300" fill="currentColor">
        <rect x="10.5" y="2" width="3" height="20" rx="0.5" />
        <rect x="7" y="5" width="10" height="3" rx="0.5" />
        <rect x="7" y="16" width="10" height="3" rx="0.5" />
        <line x1="9" y1="10" x2="15" y2="10" stroke="#fff" strokeWidth="1" />
        <line x1="9" y1="12" x2="15" y2="12" stroke="#fff" strokeWidth="1" />
        <line x1="9" y1="14" x2="15" y2="14" stroke="#fff" strokeWidth="1" />
      </svg>
    );
  }

  // Screws (Machine, tapping, wood, socket cap screws)
  if (
    name.includes('screw') || 
    name.includes('b18.3') || 
    name.includes('b18.6') ||
    name.includes('din 912') ||
    name.includes('din 7981') ||
    name.includes('din 7982') ||
    name.includes('din 7983') ||
    name.includes('din 7985') ||
    name.includes('din 7991') ||
    name.includes('din 7504')
  ) {
    return (
      <svg viewBox="0 0 24 24" className="w-5 h-5 transition-colors duration-300" fill="currentColor">
        {/* Countersunk screw head */}
        <path d="M6,6 C6,4 18,4 18,6 L14.5,10 L9.5,10 Z" />
        {/* Drive slot cross + */}
        <line x1="12" y1="4.5" x2="12" y2="7.5" stroke="#fff" strokeWidth="1.2" />
        <line x1="10.5" y1="6" x2="13.5" y2="6" stroke="#fff" strokeWidth="1.2" />
        {/* Tapered screw body */}
        <path d="M9.5,10 L14.5,10 L13,18 L12,21 L11,18 Z" />
        {/* Thread ridges */}
        <line x1="9" y1="12" x2="15" y2="12" stroke="currentColor" strokeWidth="1.2" />
        <line x1="9" y1="14" x2="15" y2="14" stroke="currentColor" strokeWidth="1.2" />
        <line x1="9.5" y1="16" x2="14.5" y2="16" stroke="currentColor" strokeWidth="1.2" />
      </svg>
    );
  }

  // Nuts & Locknuts
  if (
    name.includes('nut') || 
    name.includes('b18.2.2') || 
    name.includes('b18.16') ||
    name.includes('din 934') ||
    name.includes('din 985') ||
    name.includes('din 982') ||
    name.includes('din 1587') ||
    name.includes('din 6923')
  ) {
    return (
      <svg viewBox="0 0 24 24" className="w-5 h-5 transition-colors duration-300" fill="currentColor">
        <polygon points="12,2 21,7 21,17 12,22 3,17 3,7" />
        <circle cx="12" cy="12" r="5.5" fill="#f8fafc" className="group-hover:fill-[#0d8bc5] transition-colors" />
      </svg>
    );
  }

  // Bolts
  if (
    name.includes('bolt') || 
    name.includes('b18.2.1') || 
    name.includes('b18.10') || 
    name.includes('b18.5') || 
    name.includes('b18.9') ||
    name.includes('din 933') ||
    name.includes('din 931') ||
    name.includes('din 603') ||
    name.includes('din 6921')
  ) {
    return (
      <svg viewBox="0 0 24 24" className="w-5 h-5 transition-colors duration-300" fill="currentColor">
        <polygon points="6,3 18,3 21,8 18,13 6,13 3,8" />
        <rect x="9" y="13" width="6" height="8" />
        <line x1="8" y1="15" x2="16" y2="15" stroke="#fff" strokeWidth="1.2" />
        <line x1="8" y1="17" x2="16" y2="17" stroke="#fff" strokeWidth="1.2" />
        <line x1="8" y1="19" x2="16" y2="19" stroke="#fff" strokeWidth="1.2" />
      </svg>
    );
  }

  // Default document sheet icon
  return <i className="bi bi-file-earmark-text text-base"></i>;
}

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
      <SubPageHeader 
        title={`${standard.mainH1} Specifications`} 
        breadcrumbs={[
          { label: 'Home', link: '/' },
          { label: 'Standards', link: '/' },
          { label: standard.mainH1 }
        ]} 
      />

      {/* Standards Search and Grid */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6">
          
          {/* Search bar widget */}
          <div className="max-w-md mx-auto mb-12 relative px-4 sm:px-0">
            <div className="absolute inset-y-0 left-0 pl-7 sm:pl-3.5 flex items-center pointer-events-none text-slate-400">
              <i className="bi bi-search"></i>
            </div>
            <input 
              type="text" 
              placeholder={`Search ${standard.mainH1} standards (e.g. DIN 933, ASME B18)...`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-2xl border border-slate-200 bg-white pl-10 pr-4 py-3.5 text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 shadow-sm focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100 focus:outline-none transition duration-200"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute inset-y-0 right-0 pr-7 sm:pr-3.5 flex items-center text-slate-400 hover:text-slate-600 transition"
              >
                <i className="bi bi-x-circle-fill"></i>
              </button>
            )}
          </div>

          {/* Standard spec cards */}
          {filteredStandards.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 px-4 sm:px-0">
              {filteredStandards.map((stdName, idx) => (
                <div 
                  key={idx}
                  className="group flex flex-col gap-3 p-6 pb-16 bg-white border border-slate-200 rounded-2xl shadow-sm hover:shadow-md hover:border-[#0d8bc5]/30 hover:-translate-y-1 transition-all duration-300 relative overflow-hidden"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-50 text-[#0d8bc5] border border-slate-200 group-hover:bg-[#0d8bc5] group-hover:text-white transition duration-300">
                    {getStandardIcon(stdName, standard.mainH1)}
                  </div>
                  <h4 
                    className="font-bold text-slate-900 text-xs sm:text-sm leading-snug group-hover:text-[#0d8bc5] transition duration-300"
                    dangerouslySetInnerHTML={{ __html: stdName }}
                  ></h4>
                  
                  {/* Subtle hover effect to reveal B2B quote request button */}
                  <div className="absolute bottom-4 left-6 right-6 h-6 flex items-center overflow-hidden">
                    <span className="text-slate-400 text-[10px] uppercase font-bold tracking-wider group-hover:opacity-0 transform group-hover:-translate-y-4 transition duration-300">
                      {standard.mainH1} Compliant
                    </span>
                    <Link 
                      to={`/contact?subject=Quote Request: ${stdName.replace(/<\/?[^>]+(>|$)/g, "")}`}
                      className="absolute inset-0 flex items-center justify-center bg-[#0d8bc5] text-white py-1.5 rounded-xl text-[10px] sm:text-[11px] font-bold opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition duration-300 shadow-sm"
                    >
                      Request B2B Quote
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-white border border-slate-100 rounded-3xl max-w-lg mx-auto shadow-sm mx-4 sm:mx-auto">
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
