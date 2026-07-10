import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import Layout from './components/Layout';
import Home from './pages/Home';
import AboutUs from './pages/AboutUs';
import FactoryTour from './pages/FactoryTour';
import ProductPage from './pages/ProductPage';
import MaterialPage from './pages/MaterialPage';
import StandardPage from './pages/StandardPage';
import Contact from './pages/Contact';
import ThankYou from './pages/ThankYou';

export default function App() {
  return (
    <HelmetProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about-us" element={<AboutUs />} />
            <Route path="/factory-tour" element={<FactoryTour />} />
            <Route path="/products/:slug" element={<ProductPage />} />
            <Route path="/material/:slug" element={<MaterialPage />} />
            <Route path="/standards/:slug" element={<StandardPage />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/thank-you" element={<ThankYou />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </Router>
    </HelmetProvider>
  );
}
