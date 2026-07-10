import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';

export default function Layout({ children }) {
  const { pathname } = useLocation();

  useEffect(() => {
    // Scroll to top of page on route change
    window.scrollTo(0, 0);

    // Run theme hookups after DOM mounts
    const timer = setTimeout(() => {
      if (window.initializeHexIndiaTheme) {
        window.initializeHexIndiaTheme();
      }
    }, 150);

    return () => clearTimeout(timer);
  }, [pathname]);

  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
}
