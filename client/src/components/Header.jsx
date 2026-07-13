import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;
  const isPrefixActive = (prefix) => location.pathname.startsWith(prefix);

  const toggleDropdown = (name) => {
    setActiveDropdown(activeDropdown === name ? null : name);
  };

  const closeMenu = () => {
    setMobileMenuOpen(false);
    setActiveDropdown(null);
  };

  return (
    <header className="w-full bg-white border-b border-slate-200 shadow-sm relative z-50">
      <div className="container mx-auto px-4">
        <div className="flex h-24 items-center justify-between">
          
          {/* Logo Section */}
          <Link to="/" className="flex items-center transition-transform hover:scale-[1.01]" onClick={closeMenu}>
            <img src="/images/logo1-2.png" alt="Hex India Logo" className="h-16 w-auto object-contain" />
          </Link>

          {/* Navigation Links */}
          <nav className="hidden lg:flex items-stretch h-full self-stretch">
            
            {/* Home Tab */}
            <div className={`relative border-l border-slate-100 flex items-center group ${isActive('/') ? 'active-tab bg-brand' : 'hover:bg-brand'}`}>
              <Link to="/" className={`px-4 xl:px-6 py-4 flex flex-col items-center justify-center text-center transition-colors duration-200 ${isActive('/') ? 'text-white' : 'text-slate-600 hover:text-white'}`}>
                <span className="hex_elem_rounded"><i className="bi bi-house"></i></span>
                <span className="text-xs uppercase font-bold tracking-wide mt-1">Home</span>
              </Link>
            </div>

            {/* About Dropdown */}
            <div className={`relative border-l border-slate-100 flex items-center group ${isActive('/about-us') || isActive('/factory-tour') ? 'active-tab bg-brand' : 'hover:bg-brand'}`}>
              <Link to="/about-us" className={`px-4 xl:px-6 py-4 flex flex-col items-center justify-center text-center transition-colors duration-200 ${isActive('/about-us') || isActive('/factory-tour') ? 'text-white' : 'text-slate-600 hover:text-white'}`}>
                <span className="hex_elem_rounded"><i className="bi bi-gear"></i></span>
                <span className="text-xs uppercase font-bold tracking-wide mt-1">About Us</span>
              </Link>
              {/* Dropdown Menu */}
              <div className="absolute top-full left-0 w-48 bg-brand py-2 hidden group-hover:block transition-all duration-200 shadow-lg border-t border-brand-hover">
                <Link to="/about-us" className="block px-4 py-2.5 text-[13px] font-semibold text-white hover:bg-brand-hover transition">Company Profile</Link>
                <Link to="/factory-tour" className="block px-4 py-2.5 text-[13px] font-semibold text-white hover:bg-brand-hover transition">Factory Tour</Link>
              </div>
            </div>

            {/* Products Dropdown - Redesigned Mega-Menu */}
            <div className={`relative border-l border-slate-100 flex items-center group ${isPrefixActive('/products') ? 'active-tab bg-brand' : 'hover:bg-brand'}`}>
              <Link to="/products" className={`px-4 xl:px-6 py-4 flex flex-col items-center justify-center text-center cursor-pointer transition-colors duration-200 ${isPrefixActive('/products') ? 'text-white' : 'text-slate-600 hover:text-white'}`}>
                <span className="hex_elem_rounded"><i className="bi bi-list-task"></i></span>
                <span className="text-xs uppercase font-bold tracking-wide mt-1">Products</span>
              </Link>
              
              {/* Mega-Menu Grid Container */}
              <div className="absolute top-full left-0 w-[450px] bg-brand p-6 hidden group-hover:block transition-all duration-200 shadow-xl border-t border-brand-hover">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <h6 className="text-[11px] uppercase tracking-wider text-brand-light font-bold border-b border-brand-hover pb-2 mb-3">Core Fasteners</h6>
                    <div className="flex flex-col gap-1.5">
                      <Link to="/products/bolts" className="text-[13px] font-semibold text-white hover:text-brand-light transition flex items-center gap-1.5"><i className="bi bi-chevron-right text-[10px]"></i> Bolts</Link>
                      <Link to="/products/screw" className="text-[13px] font-semibold text-white hover:text-brand-light transition flex items-center gap-1.5"><i className="bi bi-chevron-right text-[10px]"></i> Screws</Link>
                      <Link to="/products/nuts" className="text-[13px] font-semibold text-white hover:text-brand-light transition flex items-center gap-1.5"><i className="bi bi-chevron-right text-[10px]"></i> Nuts</Link>
                    </div>
                  </div>
                  <div>
                    <h6 className="text-[11px] uppercase tracking-wider text-brand-light font-bold border-b border-brand-hover pb-2 mb-3">Support & Hardware</h6>
                    <div className="flex flex-col gap-1.5">
                      <Link to="/products/stud-bolts" className="text-[13px] font-semibold text-white hover:text-brand-light transition flex items-center gap-1.5"><i className="bi bi-chevron-right text-[10px]"></i> Stud Bolts</Link>
                      <Link to="/products/washers" className="text-[13px] font-semibold text-white hover:text-brand-light transition flex items-center gap-1.5"><i className="bi bi-chevron-right text-[10px]"></i> Washers</Link>
                      <Link to="/products/accessories" className="text-[13px] font-semibold text-white hover:text-brand-light transition flex items-center gap-1.5"><i className="bi bi-chevron-right text-[10px]"></i> Accessories</Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Materials Dropdown - Redesigned Mega-Menu */}
            <div className={`relative border-l border-slate-100 flex items-center group ${isPrefixActive('/material') ? 'active-tab bg-brand' : 'hover:bg-brand'}`}>
              <Link to="/material" className={`px-4 xl:px-6 py-4 flex flex-col items-center justify-center text-center cursor-pointer transition-colors duration-200 ${isPrefixActive('/material') ? 'text-white' : 'text-slate-600 hover:text-white'}`}>
                <span className="hex_elem_rounded"><i className="bi bi-images"></i></span>
                <span className="text-xs uppercase font-bold tracking-wide mt-1">Material</span>
              </Link>
              
              {/* Mega-Menu Grid Container */}
              <div className="absolute top-full left-0 w-[550px] bg-brand p-6 hidden group-hover:block transition-all duration-200 shadow-xl border-t border-brand-hover">
                <div className="grid grid-cols-3 gap-6">
                  <div>
                    <h6 className="text-[11px] uppercase tracking-wider text-brand-light font-bold border-b border-brand-hover pb-2 mb-3">Stainless & Carbon</h6>
                    <div className="flex flex-col gap-1.5">
                      <Link to="/material/stainless-steel" className="text-[13px] font-semibold text-white hover:text-brand-light transition flex items-center gap-1"><i className="bi bi-chevron-right text-[10px]"></i> Stainless Steel</Link>
                      <Link to="/material/carbon-steel" className="text-[13px] font-semibold text-white hover:text-brand-light transition flex items-center gap-1"><i className="bi bi-chevron-right text-[10px]"></i> Carbon Steel</Link>
                      <Link to="/material/alloy-steel" className="text-[13px] font-semibold text-white hover:text-brand-light transition flex items-center gap-1"><i className="bi bi-chevron-right text-[10px]"></i> Alloy Steel</Link>
                    </div>
                  </div>
                  <div>
                    <h6 className="text-[11px] uppercase tracking-wider text-brand-light font-bold border-b border-brand-hover pb-2 mb-3">Super Alloys</h6>
                    <div className="flex flex-col gap-1.5">
                      <Link to="/material/duplex-steel" className="text-[13px] font-semibold text-white hover:text-brand-light transition flex items-center gap-1"><i className="bi bi-chevron-right text-[10px]"></i> Duplex Steel</Link>
                      <Link to="/material/super-duplex-steel" className="text-[13px] font-semibold text-white hover:text-brand-light transition flex items-center gap-1"><i className="bi bi-chevron-right text-[10px]"></i> Super Duplex</Link>
                      <Link to="/material/nickel-alloy" className="text-[13px] font-semibold text-white hover:text-brand-light transition flex items-center gap-1"><i className="bi bi-chevron-right text-[10px]"></i> Nickel Alloy</Link>
                    </div>
                  </div>
                  <div>
                    <h6 className="text-[11px] uppercase tracking-wider text-brand-light font-bold border-b border-brand-hover pb-2 mb-3">High Performance</h6>
                    <div className="flex flex-col gap-1.5">
                      <Link to="/material/monel" className="text-[13px] font-semibold text-white hover:text-brand-light transition flex items-center gap-1"><i className="bi bi-chevron-right text-[10px]"></i> Monel</Link>
                      <Link to="/material/inconel" className="text-[13px] font-semibold text-white hover:text-brand-light transition flex items-center gap-1"><i className="bi bi-chevron-right text-[10px]"></i> Inconel</Link>
                      <Link to="/material/hastelloy" className="text-[13px] font-semibold text-white hover:text-brand-light transition flex items-center gap-1"><i className="bi bi-chevron-right text-[10px]"></i> Hastelloy</Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Standards Dropdown */}
            <div className={`relative border-l border-slate-100 flex items-center group ${isPrefixActive('/standards') ? 'active-tab bg-brand' : 'hover:bg-brand'}`}>
              <Link to="/standards" className={`px-4 xl:px-6 py-4 flex flex-col items-center justify-center text-center cursor-pointer transition-colors duration-200 ${isPrefixActive('/standards') ? 'text-white' : 'text-slate-600 hover:text-white'}`}>
                <span className="hex_elem_rounded"><i className="bi bi-flag"></i></span>
                <span className="text-xs uppercase font-bold tracking-wide mt-1">Standard</span>
              </Link>
              {/* Dropdown Menu */}
              <div className="absolute top-full left-0 w-48 bg-brand py-2 hidden group-hover:block transition-all duration-200 shadow-lg border-t border-brand-hover">
                <Link to="/standards/asme" className="block px-4 py-2.5 text-[13px] font-semibold text-white hover:bg-brand-hover transition">ASME</Link>
                <Link to="/standards/din" className="block px-4 py-2.5 text-[13px] font-semibold text-white hover:bg-brand-hover transition">DIN</Link>
                <Link to="/standards/sae" className="block px-4 py-2.5 text-[13px] font-semibold text-white hover:bg-brand-hover transition">SAE</Link>
                <Link to="/standards/iso" className="block px-4 py-2.5 text-[13px] font-semibold text-white hover:bg-brand-hover transition">ISO</Link>
              </div>
            </div>

            {/* Contact Tab */}
            <div className={`relative border-l border-slate-100 flex items-center group ${isActive('/contact') ? 'active-tab bg-brand' : 'hover:bg-brand'}`}>
              <Link to="/contact" className={`px-4 xl:px-6 py-4 flex flex-col items-center justify-center text-center transition-colors duration-200 ${isActive('/contact') ? 'text-white' : 'text-slate-600 hover:text-white'}`}>
                <span className="hex_elem_rounded"><i className="bi bi-envelope"></i></span>
                <span className="text-xs uppercase font-bold tracking-wide mt-1">Contact Us</span>
              </Link>
            </div>

            {/* Blog Tab */}
            <div className={`relative border-l border-r border-slate-100 flex items-center group ${isPrefixActive('/blog') ? 'active-tab bg-brand' : 'hover:bg-brand'}`}>
              <Link to="/blog" className={`px-4 xl:px-6 py-4 flex flex-col items-center justify-center text-center transition-colors duration-200 ${isPrefixActive('/blog') ? 'text-white' : 'text-slate-600 hover:text-white'}`}>
                <span className="hex_elem_rounded"><i className="bi bi-send"></i></span>
                <span className="text-xs uppercase font-bold tracking-wide mt-1">Blog</span>
              </Link>
            </div>

          </nav>

          {/* Mobile Menu Trigger */}
          <button className="lg:hidden text-2xl text-slate-600 hover:text-brand transition" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            <i className={`bi ${mobileMenuOpen ? 'bi-x-lg' : 'bi-list'}`}></i>
          </button>
        </div>
      </div>

      {/* Mobile Drawer (Styled brand blue) */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 top-24 z-40 w-full bg-brand text-white lg:hidden flex flex-col p-6 gap-6 overflow-y-auto animate-fade-in">
          <Link to="/" className="text-lg font-semibold border-b border-brand-hover pb-3 hover:text-slate-200" onClick={closeMenu}>Home</Link>
          
          <div className="flex flex-col gap-2">
            <span className="text-lg font-semibold text-slate-100 cursor-pointer flex justify-between items-center" onClick={() => toggleDropdown('about')}>
              About Us <i className={`bi ${activeDropdown === 'about' ? 'bi-chevron-up' : 'bi-chevron-down'} text-sm`}></i>
            </span>
            {activeDropdown === 'about' && (
              <div className="flex flex-col pl-4 gap-3 mt-2 border-l border-brand-hover">
                <Link to="/about-us" className="text-[15px] text-white hover:text-slate-200" onClick={closeMenu}>Company Profile</Link>
                <Link to="/factory-tour" className="text-[15px] text-white hover:text-slate-200" onClick={closeMenu}>Factory Tour</Link>
              </div>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-lg font-semibold text-slate-100 cursor-pointer flex justify-between items-center" onClick={() => toggleDropdown('products')}>
              Products <i className={`bi ${activeDropdown === 'products' ? 'bi-chevron-up' : 'bi-chevron-down'} text-sm`}></i>
            </span>
            {activeDropdown === 'products' && (
              <div className="flex flex-col pl-4 gap-3 mt-2 border-l border-brand-hover grid grid-cols-2">
                <Link to="/products" className="text-[15px] font-bold text-white hover:text-slate-200 col-span-2 border-b border-brand-hover pb-1.5" onClick={closeMenu}>View All Products</Link>
                <Link to="/products/bolts" className="text-[15px] text-white hover:text-slate-200" onClick={closeMenu}>Bolts</Link>
                <Link to="/products/screw" className="text-[15px] text-white hover:text-slate-200" onClick={closeMenu}>Screws</Link>
                <Link to="/products/stud-bolts" className="text-[15px] text-white hover:text-slate-200" onClick={closeMenu}>Stud Bolts</Link>
                <Link to="/products/nuts" className="text-[15px] text-white hover:text-slate-200" onClick={closeMenu}>Nuts</Link>
                <Link to="/products/washers" className="text-[15px] text-white hover:text-slate-200" onClick={closeMenu}>Washers</Link>
                <Link to="/products/accessories" className="text-[15px] text-white hover:text-slate-200" onClick={closeMenu}>Accessories</Link>
              </div>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-lg font-semibold text-slate-100 cursor-pointer flex justify-between items-center" onClick={() => toggleDropdown('materials')}>
              Materials <i className={`bi ${activeDropdown === 'materials' ? 'bi-chevron-up' : 'bi-chevron-down'} text-sm`}></i>
            </span>
            {activeDropdown === 'materials' && (
              <div className="flex flex-col pl-4 gap-3 mt-2 border-l border-brand-hover grid grid-cols-2">
                <Link to="/material" className="text-[15px] font-bold text-white hover:text-slate-200 col-span-2 border-b border-brand-hover pb-1.5" onClick={closeMenu}>View All Materials</Link>
                <Link to="/material/stainless-steel" className="text-[15px] text-white hover:text-slate-200" onClick={closeMenu}>Stainless Steel</Link>
                <Link to="/material/carbon-steel" className="text-[15px] text-white hover:text-slate-200" onClick={closeMenu}>Carbon Steel</Link>
                <Link to="/material/alloy-steel" className="text-[15px] text-white hover:text-slate-200" onClick={closeMenu}>Alloy Steel</Link>
                <Link to="/material/duplex-steel" className="text-[15px] text-white hover:text-slate-200" onClick={closeMenu}>Duplex Steel</Link>
                <Link to="/material/super-duplex-steel" className="text-[15px] text-white hover:text-slate-200" onClick={closeMenu}>Super Duplex</Link>
                <Link to="/material/nickel-alloy" className="text-[15px] text-white hover:text-slate-200" onClick={closeMenu}>Nickel Alloy</Link>
                <Link to="/material/monel" className="text-[15px] text-white hover:text-slate-200" onClick={closeMenu}>Monel</Link>
                <Link to="/material/inconel" className="text-[15px] text-white hover:text-slate-200" onClick={closeMenu}>Inconel</Link>
                <Link to="/material/hastelloy" className="text-[15px] text-white hover:text-slate-200" onClick={closeMenu}>Hastelloy</Link>
              </div>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-lg font-semibold text-slate-100 cursor-pointer flex justify-between items-center" onClick={() => toggleDropdown('standards')}>
              Standard <i className={`bi ${activeDropdown === 'standards' ? 'bi-chevron-up' : 'bi-chevron-down'} text-sm`}></i>
            </span>
            {activeDropdown === 'standards' && (
              <div className="flex flex-col pl-4 gap-3 mt-2 border-l border-brand-hover grid grid-cols-2">
                <Link to="/standards" className="text-[15px] font-bold text-white hover:text-slate-200 col-span-2 border-b border-brand-hover pb-1.5" onClick={closeMenu}>View All Standards</Link>
                <Link to="/standards/asme" className="text-[15px] text-white hover:text-slate-200" onClick={closeMenu}>ASME</Link>
                <Link to="/standards/din" className="text-[15px] text-white hover:text-slate-200" onClick={closeMenu}>DIN</Link>
                <Link to="/standards/sae" className="text-[15px] text-white hover:text-slate-200" onClick={closeMenu}>SAE</Link>
                <Link to="/standards/iso" className="text-[15px] text-white hover:text-slate-200" onClick={closeMenu}>ISO</Link>
              </div>
            )}
          </div>

          <Link to="/contact" className="text-lg font-semibold border-b border-brand-hover pb-3 hover:text-slate-200" onClick={closeMenu}>Contact Us</Link>
          <Link to="/blog" className="text-lg font-semibold border-b border-brand-hover pb-3 hover:text-slate-200" onClick={closeMenu}>Blog</Link>
        </div>
      )}
    </header>
  );
}
