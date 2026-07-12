import React, { useEffect, useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';

export default function Layout({ children }) {
  const { pathname } = useLocation();
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    // Smooth reset scroll position to top of page on route change
    window.scrollTo({
      top: 0,
      behavior: 'instant'
    });

    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [pathname]);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 text-slate-800 relative">
      <Header />
      <div className="flex-grow">
        {children}
      </div>
      <Footer />

      {/* Floating B2B Action Buttons Panel */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
        {/* Scroll to Top */}
        {showScrollTop && (
          <button 
            onClick={scrollToTop}
            className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-slate-600 border border-slate-200 shadow-lg hover:bg-slate-50 hover:text-[#0d8bc5] hover:-translate-y-1 transition duration-300 cursor-pointer"
          >
            <i className="bi bi-arrow-up text-lg"></i>
          </button>
        )}

        {/* Quick RFQ Quote Button */}
        <Link 
          to="/contact" 
          className="flex h-12 w-12 hover:w-36 items-center justify-center rounded-full bg-[#0d8bc5] text-white shadow-xl hover:bg-[#0879af] transition-all duration-500 group overflow-hidden animate-pulse-ring cursor-pointer"
        >
          <div className="flex items-center justify-center w-12 h-12 flex-shrink-0">
            <i className="bi bi-chat-left-text text-lg"></i>
          </div>
          <span className="whitespace-nowrap text-xs font-bold uppercase tracking-wider pr-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            Inquire Now
          </span>
        </Link>
      </div>
    </div>
  );
}
