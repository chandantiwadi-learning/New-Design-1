import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Header() {
  const [menuActive, setMenuActive] = useState(false);
  const [activeSubmenus, setActiveSubmenus] = useState({});
  const location = useLocation();

  const toggleSubmenu = (menuKey, e) => {
    if (window.innerWidth < 767) {
      e.preventDefault();
      setActiveSubmenus(prev => ({
        ...prev,
        [menuKey]: !prev[menuKey]
      }));
    }
  };

  const isActiveRoute = (path) => {
    return location.pathname === path;
  };

  return (
    <header className="header">
      <div className="container">
        {/* Start logo */}
        <Link className="logo f_left" to="/" title="Hex India Fasteners">
          <img src="/images/logo1-2.png" alt="" />
        </Link>
        {/* End logo */}

        {/* Start main menu */}
        <button 
          className={`menu_button clearfix ${menuActive ? 'menu_button_active' : ''}`}
          onClick={() => setMenuActive(!menuActive)}
        >
          <img className="r_logo" src="/images/logo1-2-copy.png" alt="" />
          <img className="r_button" src="/images/r_menu_button.png" alt="" />
        </button>

        <ul className="f_right main_menu" style={menuActive ? { display: 'block' } : {}}>
          <li className={isActiveRoute('/') ? 'current_item' : ''}>
            <Link to="/">
              <span className="hex_elem_rounded"><i className="icon-home"></i></span>
              Home
            </Link>
          </li>
          <li className={isActiveRoute('/about-us') || isActiveRoute('/factory-tour') ? 'current_item' : ''}>
            <Link to="/about-us" onClick={(e) => toggleSubmenu('about', e)}>
              <span className="hex_elem_rounded"><i className="icon-cog"></i></span>
              About Us
            </Link>
            <ul style={window.innerWidth < 767 && activeSubmenus['about'] ? { display: 'block' } : {}}>
              <li><Link to="/factory-tour">Factory Tour</Link></li>
            </ul>
          </li>
          <li>
            <a href="#" onClick={(e) => toggleSubmenu('products', e)}>
              <span className="hex_elem_rounded"><i className="icon-tasks"></i></span>
              Products
            </a>
            {/* Start pages submenu */}
            <ul style={window.innerWidth < 767 && activeSubmenus['products'] ? { display: 'block' } : {}}>
              <li><Link to="/products/bolts">Bolts</Link></li>
              <li><Link to="/products/screw">Screws</Link></li>
              <li><Link to="/products/stud-bolts">Stud Bolts</Link></li>
              <li><Link to="/products/nuts">Nuts</Link></li>
              <li><Link to="/products/washers">Washers</Link></li>
              <li><Link to="/products/accessories">Accessories</Link></li>
            </ul>
            {/* End pages submenu */}
          </li>
          <li>
            <a href="#" onClick={(e) => toggleSubmenu('material', e)}>
              <span className="hex_elem_rounded"><i className="icon-picture"></i></span>
              Material
            </a>
            {/* Start portfolio submenu */}
            <ul style={window.innerWidth < 767 && activeSubmenus['material'] ? { display: 'block' } : {}}>
              <li><Link to="/material/stainless-steel">Stainless Steel</Link></li>
              <li><Link to="/material/carbon-steel">Carbon Steel</Link></li>
              <li><Link to="/material/alloy-steel">Alloy Steel</Link></li>
              <li><Link to="/material/duplex-steel">Duplex Steel</Link></li>
              <li><Link to="/material/super-duplex-steel">Super Duplex Steel</Link></li>
              <li><Link to="/material/nickel-alloy">Nickel</Link></li>
              <li><Link to="/material/monel">Monel</Link></li>
              <li><Link to="/material/inconel">Inconel</Link></li>
              <li><Link to="/material/incoloy">Incoloy</Link></li>
              <li><Link to="/material/hastelloy">Hastelloy</Link></li>
              <li><Link to="/material/copper-nickel">Copper Nickel</Link></li>
              <li><Link to="/material/titanium">Titanium</Link></li>
              <li><Link to="/material/silicon-bronze">Silicon Bronze</Link></li>
              <li><Link to="/material/phosphor-bronze">Phosphor Bronze</Link></li>
              <li><Link to="/material/aluminium-bronze">Aluminum Bronze</Link></li>
              <li><Link to="/material/brass">Brass</Link></li>
              <li><Link to="/material/tantalum">Tantalum</Link></li>
              <li><Link to="/material/zirconium">Zirconium</Link></li>
            </ul>
            {/* End portfolio submenu */}
          </li>
          <li>
            <a href="#" onClick={(e) => toggleSubmenu('standards', e)}>
              <span className="hex_elem_rounded"><i className="icon-flag"></i></span>
              Standard  
            </a>
            <ul style={window.innerWidth < 767 && activeSubmenus['standards'] ? { display: 'block' } : {}}>
              <li><Link to="/standards/asme">ASME</Link></li>
              <li><Link to="/standards/din">DIN</Link></li>
              <li><Link to="/standards/sae">SAE</Link></li>
              <li><Link to="/standards/iso">ISO</Link></li>
              <li><Link to="/standards/bs">BS</Link></li>
              <li><Link to="/standards/bis">BIS</Link></li>
              <li><Link to="/standards/uni">UNI</Link></li>
            </ul>
          </li>
          <li className={isActiveRoute('/contact') ? 'current_item' : ''}>
            <Link to="/contact">
              <span className="hex_elem_rounded"><i className="icon-envelope"></i></span>
              Contact Us
            </Link>
          </li>
          <li>
            <a href="#">
              <span className="hex_elem_rounded"><i className="icon-plane"></i></span>
              Blog
            </a>
          </li>
        </ul>
        {/* End main menu */}
      </div>
    </header>
  );
}
