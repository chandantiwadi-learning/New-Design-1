import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { productsData } from '../data/productsData';
import ScrollReveal from '../components/ScrollReveal';
import SubPageHeader from '../components/SubPageHeader';

export default function Products() {
  const productsList = Object.keys(productsData).map((slug) => ({
    slug,
    ...productsData[slug]
  }));

  return (
    <>
      <Helmet>
        <title>HEX INDIA FASTENERS - Premium Industrial Products Catalog</title>
        <meta name="description" content="Explore our high-quality industrial fastener products including bolts, screws, stud bolts, nuts, washers, and custom accessories in various alloys." />
      </Helmet>

      {/* Header Banner */}
      <SubPageHeader 
        title="Products Catalog" 
        breadcrumbs={[
          { label: 'Home', link: '/' },
          { label: 'Products' }
        ]} 
      />

      {/* Intro & Categories Grid */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="container mx-auto px-4 md:px-6">
          
          <ScrollReveal>
            <div className="max-w-3xl mx-auto text-center mb-16 flex flex-col gap-4">
              <span className="text-brand font-semibold tracking-wider text-xs md:text-sm uppercase">
                High Integrity Fasteners
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-white leading-tight">
                Our Complete Fastener Product Range
              </h2>
              <p className="text-slate-300 text-sm md:text-base leading-relaxed">
                Hex India Fasteners manufactures and exports an extensive range of industrial fasteners. 
                Compliant with global standards (ASME, DIN, ISO, SAE), our products deliver high-tensile 
                strength and corrosion protection in critical engineering applications.
              </p>
            </div>
          </ScrollReveal>

          {/* Product Grid (Redesigned with Gebo-style cards) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {productsList.map((prod, idx) => {
              // Map default mockup images to beautiful product category graphics
              const displayImage = prod.image 
                ? (prod.image.startsWith('/') ? prod.image : `/${prod.image}`)
                : `/images/rp_img_11.png`;

              return (
                <ScrollReveal key={prod.slug} delay={(idx % 3) * 150}>
                  <div className="group gebo-card h-80">
                    <div className="w-full h-full relative overflow-hidden flex items-center justify-center p-6 bg-slate-950">
                      {/* Dark gradient overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent z-10"></div>
                      
                      {/* Product Image */}
                      <img 
                        src={displayImage} 
                        alt={prod.mainH1} 
                        className="max-h-[70%] w-auto object-contain z-0 group-hover:scale-110 transition-transform duration-500" 
                      />
                    </div>
                    {/* Decorative Extending line from left */}
                    <div className="gebo-card-line"></div>
                    {/* Chevron outline badge */}
                    <div className="gebo-card-badge left-7">
                      <svg className="absolute inset-0 w-full h-full fill-slate-950/80 stroke-white stroke-[1.5]" viewBox="0 0 100 100" preserveAspectRatio="none">
                        <path d="M 0,0 L 88,0 L 100,50 L 88,100 L 0,100 Z" />
                      </svg>
                      <span className="relative z-10 text-white font-bold text-xs uppercase tracking-wider pr-3">
                        {prod.mainH1}
                      </span>
                    </div>
                    {/* Entire card link */}
                    <Link to={`/products/${prod.slug}`} className="absolute inset-0 z-30" />
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* RFP Quote Banner Section */}
      <section className="relative py-20 bg-brand overflow-hidden text-center text-white">
        <ScrollReveal>
          <div className="container mx-auto px-4 md:px-6 relative z-20 flex flex-col items-center gap-6">
            <h2 className="text-2xl md:text-4xl font-extrabold max-w-3xl leading-tight">
              Need a Custom Product Grade or Special Geometry?
            </h2>
            <p className="text-slate-200 text-sm md:text-base max-w-2xl leading-relaxed">
              Hex India is equipped to handle complex drawings, custom threads, and rare alloy specifications. 
              Contact our sales engineering team today for a comprehensive B2B quotation.
            </p>
            <div className="mt-4 flex flex-wrap gap-4 justify-center">
              <Link 
                to="/contact" 
                className="rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-brand shadow-lg hover:bg-slate-50 hover:scale-105 active:scale-95 transition duration-300"
              >
                Get a Quote
              </Link>
              <Link 
                to="/about-us" 
                className="rounded-full border border-white/30 bg-brand px-8 py-3.5 text-sm font-semibold text-white hover:bg-brand-hover hover:scale-105 active:scale-95 transition duration-300"
              >
                Learn More
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </>
  );
}
