import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  // Checks if a route prefix is active (useful for materials/products sub-routes)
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
            <div className={`relative border-l border-slate-100 flex items-center group ${isActive('/') ? 'active-tab bg-[#0d8bc5]' : 'hover:bg-[#0d8bc5]'}`}>
              <Link to="/" className={`px-6 py-4 flex flex-col items-center justify-center text-center transition-colors duration-200 ${isActive('/') ? 'text-white' : 'text-slate-600 hover:text-white'}`}>
                <span className="hex_elem_rounded"><i className="bi bi-house"></i></span>
                <span className="text-xs uppercase font-bold tracking-wide mt-1">Home</span>
              </Link>
            </div>

            {/* About Dropdown */}
            <div className={`relative border-l border-slate-100 flex items-center group ${isActive('/about-us') || isActive('/factory-tour') ? 'active-tab bg-[#0d8bc5]' : 'hover:bg-[#0d8bc5]'}`}>
              <Link to="/about-us" className={`px-6 py-4 flex flex-col items-center justify-center text-center transition-colors duration-200 ${isActive('/about-us') || isActive('/factory-tour') ? 'text-white' : 'text-slate-600 hover:text-white'}`}>
                <span className="hex_elem_rounded"><i className="bi bi-gear"></i></span>
                <span className="text-xs uppercase font-bold tracking-wide mt-1">About Us</span>
              </Link>
              {/* Dropdown Menu matching Screenshot */}
              <div className="absolute top-full left-0 w-48 bg-[#0d8bc5] py-2 hidden group-hover:block transition-all duration-200 shadow-lg border-t border-[#0b7bb0]">
                <Link to="/about-us" className="block px-4 py-2.5 text-[13px] font-semibold text-white hover:bg-[#0879af] transition">Company Profile</Link>
                <Link to="/factory-tour" className="block px-4 py-2.5 text-[13px] font-semibold text-white hover:bg-[#0879af] transition">Factory Tour</Link>
              </div>
            </div>

            {/* Products Dropdown */}
            <div className={`relative border-l border-slate-100 flex items-center group ${isPrefixActive('/products') ? 'active-tab bg-[#0d8bc5]' : 'hover:bg-[#0d8bc5]'}`}>
              <span className={`px-6 py-4 flex flex-col items-center justify-center text-center cursor-pointer transition-colors duration-200 ${isPrefixActive('/products') ? 'text-white' : 'text-slate-600 hover:text-white'}`}>
                <span className="hex_elem_rounded"><i className="bi bi-list-task"></i></span>
                <span className="text-xs uppercase font-bold tracking-wide mt-1">Products</span>
              </span>
              {/* Dropdown Menu matching Screenshot */}
              <div className="absolute top-full left-0 w-52 bg-[#0d8bc5] py-2 hidden group-hover:block transition-all duration-200 shadow-lg border-t border-[#0b7bb0]">
                <Link to="/products/bolts" className="block px-4 py-2.5 text-[13px] font-semibold text-white hover:bg-[#0879af] transition">Bolts</Link>
                <Link to="/products/screw" className="block px-4 py-2.5 text-[13px] font-semibold text-white hover:bg-[#0879af] transition">Screws</Link>
                <Link to="/products/stud-bolts" className="block px-4 py-2.5 text-[13px] font-semibold text-white hover:bg-[#0879af] transition">Stud Bolts</Link>
                <Link to="/products/nuts" className="block px-4 py-2.5 text-[13px] font-semibold text-white hover:bg-[#0879af] transition">Nuts</Link>
                <Link to="/products/washers" className="block px-4 py-2.5 text-[13px] font-semibold text-white hover:bg-[#0879af] transition">Washers</Link>
                <Link to="/products/accessories" className="block px-4 py-2.5 text-[13px] font-semibold text-white hover:bg-[#0879af] transition">Accessories</Link>
              </div>
            </div>

            {/* Materials Dropdown */}
            <div className={`relative border-l border-slate-100 flex items-center group ${isPrefixActive('/material') ? 'active-tab bg-[#0d8bc5]' : 'hover:bg-[#0d8bc5]'}`}>
              <span className={`px-6 py-4 flex flex-col items-center justify-center text-center cursor-pointer transition-colors duration-200 ${isPrefixActive('/material') ? 'text-white' : 'text-slate-600 hover:text-white'}`}>
                <span className="hex_elem_rounded"><i className="bi bi-images"></i></span>
                <span className="text-xs uppercase font-bold tracking-wide mt-1">Material</span>
              </span>
              {/* Dropdown Menu matching Screenshot */}
              <div className="absolute top-full left-0 w-56 bg-[#0d8bc5] py-2 hidden group-hover:block transition-all duration-200 shadow-lg border-t border-[#0b7bb0] max-h-[400px] overflow-y-auto">
                <Link to="/material/stainless-steel" className="block px-4 py-2.5 text-[13px] font-semibold text-white hover:bg-[#0879af] transition">Stainless Steel</Link>
                <Link to="/material/carbon-steel" className="block px-4 py-2.5 text-[13px] font-semibold text-white hover:bg-[#0879af] transition">Carbon Steel</Link>
                <Link to="/material/alloy-steel" className="block px-4 py-2.5 text-[13px] font-semibold text-white hover:bg-[#0879af] transition">Alloy Steel</Link>
                <Link to="/material/duplex-steel" className="block px-4 py-2.5 text-[13px] font-semibold text-white hover:bg-[#0879af] transition">Duplex Steel</Link>
                <Link to="/material/super-duplex-steel" className="block px-4 py-2.5 text-[13px] font-semibold text-white hover:bg-[#0879af] transition">Super Duplex</Link>
                <Link to="/material/nickel-alloy" className="block px-4 py-2.5 text-[13px] font-semibold text-white hover:bg-[#0879af] transition">Nickel Alloy</Link>
                <Link to="/material/monel" className="block px-4 py-2.5 text-[13px] font-semibold text-white hover:bg-[#0879af] transition">Monel</Link>
                <Link to="/material/inconel" className="block px-4 py-2.5 text-[13px] font-semibold text-white hover:bg-[#0879af] transition">Inconel</Link>
                <Link to="/material/incoloy" className="block px-4 py-2.5 text-[13px] font-semibold text-white hover:bg-[#0879af] transition">Incoloy</Link>
                <Link to="/material/hastelloy" className="block px-4 py-2.5 text-[13px] font-semibold text-white hover:bg-[#0879af] transition">Hastelloy</Link>
              </div>
            </div>

            {/* Standards Dropdown */}
            <div className={`relative border-l border-slate-100 flex items-center group ${isPrefixActive('/standards') ? 'active-tab bg-[#0d8bc5]' : 'hover:bg-[#0d8bc5]'}`}>
              <span className={`px-6 py-4 flex flex-col items-center justify-center text-center cursor-pointer transition-colors duration-200 ${isPrefixActive('/standards') ? 'text-white' : 'text-slate-600 hover:text-white'}`}>
                <span className="hex_elem_rounded"><i className="bi bi-flag"></i></span>
                <span className="text-xs uppercase font-bold tracking-wide mt-1">Standard</span>
              </span>
              {/* Dropdown Menu matching Screenshot */}
              <div className="absolute top-full left-0 w-48 bg-[#0d8bc5] py-2 hidden group-hover:block transition-all duration-200 shadow-lg border-t border-[#0b7bb0]">
                <Link to="/standards/asme" className="block px-4 py-2.5 text-[13px] font-semibold text-white hover:bg-[#0879af] transition">ASME</Link>
                <Link to="/standards/din" className="block px-4 py-2.5 text-[13px] font-semibold text-white hover:bg-[#0879af] transition">DIN</Link>
                <Link to="/standards/sae" className="block px-4 py-2.5 text-[13px] font-semibold text-white hover:bg-[#0879af] transition">SAE</Link>
                <Link to="/standards/iso" className="block px-4 py-2.5 text-[13px] font-semibold text-white hover:bg-[#0879af] transition">ISO</Link>
              </div>
            </div>

            {/* Contact Tab */}
            <div className={`relative border-l border-slate-100 flex items-center group ${isActive('/contact') ? 'active-tab bg-[#0d8bc5]' : 'hover:bg-[#0d8bc5]'}`}>
              <Link to="/contact" className={`px-6 py-4 flex flex-col items-center justify-center text-center transition-colors duration-200 ${isActive('/contact') ? 'text-white' : 'text-slate-600 hover:text-white'}`}>
                <span className="hex_elem_rounded"><i className="bi bi-envelope"></i></span>
                <span className="text-xs uppercase font-bold tracking-wide mt-1">Contact Us</span>
              </Link>
            </div>

            {/* Blog Tab */}
            <div className="relative border-l border-r border-slate-100 flex items-center group hover:bg-[#0d8bc5]">
              <a href="#" className="px-6 py-4 flex flex-col items-center justify-center text-center transition-colors duration-200 text-slate-600 hover:text-white">
                <span className="hex_elem_rounded"><i className="bi bi-send"></i></span>
                <span className="text-xs uppercase font-bold tracking-wide mt-1">Blog</span>
              </a>
            </div>

          </nav>

          {/* Mobile Menu Trigger */}
          <button className="lg:hidden text-2xl text-slate-600 hover:text-[#0d8bc5] transition" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            <i className={`bi ${mobileMenuOpen ? 'bi-x-lg' : 'bi-list'}`}></i>
          </button>
        </div>
      </div>

      {/* Mobile Drawer (Styled brand blue) */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 top-24 z-40 w-full bg-[#0d8bc5] text-white lg:hidden flex flex-col p-6 gap-6 overflow-y-auto animate-fade-in">
          <Link to="/" className="text-lg font-semibold border-b border-[#0b7bb0] pb-3 hover:text-slate-200" onClick={closeMenu}>Home</Link>
          
          <div className="flex flex-col gap-2">
            <span className="text-lg font-semibold text-slate-100 cursor-pointer flex justify-between items-center" onClick={() => toggleDropdown('about')}>
              About Us <i className={`bi ${activeDropdown === 'about' ? 'bi-chevron-up' : 'bi-chevron-down'} text-sm`}></i>
            </span>
            {activeDropdown === 'about' && (
              <div className="flex flex-col pl-4 gap-3 mt-2 border-l border-[#0b7bb0]">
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
              <div className="flex flex-col pl-4 gap-3 mt-2 border-l border-[#0b7bb0] grid grid-cols-2">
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
              <div className="flex flex-col pl-4 gap-3 mt-2 border-l border-[#0b7bb0] grid grid-cols-2">
                <Link to="/material/stainless-steel" className="text-[15px] text-white hover:text-slate-200" onClick={closeMenu}>Stainless Steel</Link>
                <Link to="/material/carbon-steel" className="text-[15px] text-white hover:text-slate-200" onClick={closeMenu}>Carbon Steel</Link>
                <Link to="/material/alloy-steel" className="text-[15px] text-white hover:text-slate-200" onClick={closeMenu}>Alloy Steel</Link>
                <Link to="/material/duplex-steel" className="text-[15px] text-white hover:text-slate-200" onClick={closeMenu}>Duplex Steel</Link>
                <Link to="/material/super-duplex-steel" className="text-[15px] text-white hover:text-slate-200" onClick={closeMenu}>Super Duplex</Link>
              </div>
            )}
          </div>

          <Link to="/contact" className="text-lg font-semibold border-b border-[#0b7bb0] pb-3 hover:text-slate-200" onClick={closeMenu}>Contact Us</Link>
        </div>
      )}
    </header>
  );
}
