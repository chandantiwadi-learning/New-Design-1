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
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          
          <ScrollReveal>
            <div className="max-w-3xl mx-auto text-center mb-16 flex flex-col gap-4">
              <span className="text-[#0d8bc5] font-semibold tracking-wider text-xs md:text-sm uppercase">
                High Integrity Fasteners
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 leading-tight">
                Our Complete Fastener Product Range
              </h2>
              <p className="text-slate-600 text-sm md:text-base leading-relaxed">
                Hex India Fasteners manufactures and exports an extensive range of industrial fasteners. 
                Compliant with global standards (ASME, DIN, ISO, SAE), our products deliver high-tensile 
                strength and corrosion protection in critical engineering applications.
              </p>
            </div>
          </ScrollReveal>

          {/* Product Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {productsList.map((prod, idx) => {
              // Extract the first paragraph to use as a description
              const description = prod.paragraphs?.[0] || 'Premium quality fasteners.';
              const truncatedDesc = description.length > 150 ? description.substring(0, 150) + '...' : description;
              
              // Map default mockup images to beautiful product category graphics if needed
              const displayImage = prod.image 
                ? (prod.image.startsWith('/') ? prod.image : `/${prod.image}`)
                : `/images/rp_img_11.png`;

              return (
                <ScrollReveal key={prod.slug} delay={(idx % 3) * 150}>
                  <div className="group relative rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:border-[#0d8bc5]/30 hover:shadow-xl transition-all duration-300 flex flex-col justify-between h-full">
                    <div>
                      {/* Image container */}
                      <div className="w-full h-48 rounded-xl bg-slate-50 flex items-center justify-center p-4 mb-6 border border-slate-100 overflow-hidden relative">
                        <div className="absolute inset-0 bg-[#0d8bc5]/5 opacity-0 group-hover:opacity-100 transition duration-300"></div>
                        <img 
                          src={displayImage} 
                          alt={prod.mainH1} 
                          className="h-full w-auto object-contain group-hover:scale-105 transition-transform duration-500" 
                        />
                      </div>
                      
                      <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-[#0d8bc5] transition">
                        {prod.mainH1}
                      </h3>
                      
                      <p className="text-slate-500 text-xs md:text-sm leading-relaxed mb-6 text-justify">
                        {truncatedDesc}
                      </p>
                    </div>

                    <div className="border-t border-slate-100 pt-4 flex items-center justify-between">
                      <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                        {prod.mainH1} Catalog
                      </span>
                      <Link 
                        to={`/products/${prod.slug}`} 
                        className="inline-flex items-center gap-1.5 text-xs md:text-sm font-bold text-[#0d8bc5] hover:text-[#0b7bb0] transition"
                      >
                        View Details <i className="bi bi-chevron-right text-xs"></i>
                      </Link>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* RFP Quote Banner Section */}
      <section className="relative py-20 bg-[#0d8bc5] overflow-hidden text-center text-white">
        <ScrollReveal>
          <div className="container mx-auto px-4 md:px-6 relative z-20 flex flex-col items-center gap-6">
            <h2 className="text-2xl md:text-4xl font-extrabold max-w-3xl leading-tight">
              Need a Custom Product Grade or Special Geometry?
            </h2>
            <p className="text-cyan-50 text-sm md:text-base max-w-2xl leading-relaxed">
              Hex India is equipped to handle complex drawings, custom threads, and rare alloy specifications. 
              Contact our sales engineering team today for a comprehensive B2B quotation.
            </p>
            <div className="mt-4 flex flex-wrap gap-4 justify-center">
              <Link 
                to="/contact" 
                className="rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-[#0d8bc5] shadow-lg hover:bg-slate-50 hover:scale-105 active:scale-95 transition duration-300"
              >
                Get a Quote
              </Link>
              <Link 
                to="/about-us" 
                className="rounded-full border border-white/30 bg-[#0d8bc5] px-8 py-3.5 text-sm font-semibold text-white hover:bg-[#0b7bb0] hover:scale-105 active:scale-95 transition duration-300"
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
