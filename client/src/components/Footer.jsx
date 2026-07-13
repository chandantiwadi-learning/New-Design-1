import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-slate-950 text-slate-400 border-t border-slate-900 pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Col 1: Overview */}
          <div className="flex flex-col gap-4">
            <h5 className="text-white text-base font-bold tracking-wider uppercase border-l-4 border-brand pl-3">
              Hex India Fasteners
            </h5>
            <p className="text-sm leading-relaxed text-slate-400 text-justify">
              One of the leading Exporters, Manufacturers & Stockists of high-quality Fasteners. Available in various forms such as Stainless Steel, Duplex Steel, Copper Alloy, Carbon Steel, and Super Alloys.
            </p>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="flex flex-col gap-4">
            <h5 className="text-white text-base font-bold tracking-wider uppercase border-l-4 border-brand pl-3">
              Quick Navigation
            </h5>
            <ul className="flex flex-col gap-2.5 text-sm">
              <li><Link to="/" className="hover:text-brand transition font-semibold text-slate-400">Home</Link></li>
              <li><Link to="/about-us" className="hover:text-brand transition font-semibold text-slate-400">About Us</Link></li>
              <li><Link to="/factory-tour" className="hover:text-brand transition font-semibold text-slate-400">Factory Tour</Link></li>
              <li><Link to="/contact" className="hover:text-brand transition font-semibold text-slate-400">Contact Us</Link></li>
            </ul>
          </div>

          {/* Col 3: Contact & Socials */}
          <div className="flex flex-col gap-4">
            <h5 className="text-white text-base font-bold tracking-wider uppercase border-l-4 border-brand pl-3">
              Get in Touch
            </h5>
            <ul className="flex flex-col gap-3 text-sm">
              <li className="flex items-start gap-2.5 text-slate-400">
                <i className="bi bi-geo-alt text-brand text-base mt-0.5"></i>
                <span className="leading-snug">107/111, Matka Building, Dr. M. G. Mahimtura Marg, 3rd Kumbharwada, Mumbai – 400 004, India.</span>
              </li>
              <li className="flex items-center gap-2.5 text-slate-400">
                <i className="bi bi-telephone text-brand text-base"></i>
                <a href="tel:+912266518841" className="hover:text-brand transition font-semibold">+91 22 6651 8841</a>
              </li>
              <li className="flex items-center gap-2.5 text-slate-400">
                <i className="bi bi-envelope text-brand text-base"></i>
                <a href="mailto:sales@hexindiafasteners.com" className="hover:text-brand transition font-semibold">sales@hexindiafasteners.com</a>
              </li>
            </ul>
            
            {/* Social icons block */}
            <div className="flex items-center gap-3 mt-2">
              <a href="#" className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:bg-brand hover:text-white transition duration-300 shadow-sm">
                <i className="bi bi-twitter"></i>
              </a>
              <a href="#" className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:bg-brand hover:text-white transition duration-300 shadow-sm">
                <i className="bi bi-facebook"></i>
              </a>
              <a href="#" className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:bg-brand hover:text-white transition duration-300 shadow-sm">
                <i className="bi bi-google"></i>
              </a>
            </div>
          </div>

          {/* Col 4: Location Map */}
          <div className="flex flex-col gap-4">
            <h5 className="text-white text-base font-bold tracking-wider uppercase border-l-4 border-brand pl-3">
              Office Location
            </h5>
            <div className="w-full h-40 rounded-2xl overflow-hidden border border-slate-900 shadow-sm">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d15093.452223730259!2d72.827307!3d18.959567!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0xf0a4490654a6349e!2sECO+STEEL+ENGINEERING!5e0!3m2!1sen!2sin!4v1507702132063" 
                className="w-full h-full border-0 grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition duration-300"
                allowFullScreen="" 
                loading="lazy"
                title="Google Maps Location"
              ></iframe>
            </div>
          </div>

        </div>

        {/* Separator */}
        <div className="h-px w-full bg-slate-900 mb-8"></div>

        {/* Footer Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left text-xs text-slate-500">
          <div>
            Copyright © {new Date().getFullYear()} <span className="text-slate-400 font-semibold">HEX INDIA FASTENERS</span> | All Rights Reserved
          </div>
          <div>
            Designed & Developed by <a href="http://www.nuwebwave.com/" target="_blank" rel="noopener noreferrer" className="hover:text-brand transition font-medium">Nuwebwave Technologies</a>
          </div>
        </div>
      </div>

      {/* Floating Action Scroll-To-Top Button */}
      <button 
        onClick={scrollToTop}
        className="fixed bottom-6 right-6 z-40 flex h-12 w-12 items-center justify-center rounded-2xl bg-brand border border-brand text-white shadow-lg hover:bg-brand-hover hover:-translate-y-1 transition duration-300"
        title="Scroll to Top"
      >
        <i className="bi bi-chevron-up text-lg font-bold"></i>
      </button>
    </footer>
  );
}
