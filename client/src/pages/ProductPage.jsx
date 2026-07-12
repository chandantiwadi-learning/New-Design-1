import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { productsData } from '../data/productsData';
import SidebarContactForm from '../components/SidebarContactForm';
import SubPageHeader from '../components/SubPageHeader';

export default function ProductPage() {
  const { slug } = useParams();
  const product = productsData[slug];

  if (!product) {
    return (
      <section className="py-20 text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold mb-4">Product Not Found</h1>
          <p className="text-slate-500 mb-6">Sorry, the requested product page does not exist.</p>
          <Link to="/" className="text-cyan-600 font-semibold hover:underline">Return to Homepage</Link>
        </div>
      </section>
    );
  }

  const sideProducts = Object.keys(productsData).map(key => ({
    slug: key,
    name: productsData[key].mainH1 || key.replace('-', ' ')
  }));

  return (
    <>
      <Helmet>
        <title>{product.pageTitle || `HEX INDIA FASTENERS - ${product.mainH1}`}</title>
        <meta name="description" content={product.paragraphs?.[0] || `Premium quality ${product.mainH1} manufacturers and stockists in India.`} />
      </Helmet>

      {/* Header Banner */}
      <SubPageHeader 
        title={product.mainH1} 
        breadcrumbs={[
          { label: 'Home', link: '/' },
          { label: 'Products', link: '/' },
          { label: product.mainH1 }
        ]} 
      />

      {/* Main Content & Sidebar Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left Main Content */}
            <main className="lg:col-span-8 flex flex-col gap-8">
              <div>
                <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-6 border-l-4 border-cyan-500 pl-4 uppercase tracking-wide">
                  Product Details
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                  {product.image && (
                    <div className="md:col-span-4 relative rounded-2xl overflow-hidden border border-slate-200 shadow-md">
                      <img 
                        src={product.image.startsWith('/') ? product.image : `/${product.image}`} 
                        alt={product.mainH1} 
                        className="w-full h-auto object-cover"
                      />
                    </div>
                  )}
                  <div className={product.image ? 'md:col-span-8 flex flex-col gap-4' : 'w-full flex flex-col gap-4'}>
                    {product.paragraphs && product.paragraphs.map((para, idx) => (
                      <p key={idx} className="text-slate-600 text-sm md:text-base leading-relaxed text-justify">
                        {para}
                      </p>
                    ))}
                  </div>
                </div>
              </div>

              {/* Inline B2B RFP Quote Box */}
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 flex flex-col sm:flex-row items-center justify-between gap-6 border-l-4 border-l-[#0d8bc5]">
                <div className="flex-1">
                  <h4 className="font-bold text-slate-900 text-base mb-1">Request Technical Pricing Quote</h4>
                  <p className="text-slate-600 text-xs leading-relaxed">
                    Need custom sizes, thread specs, or volume pricing for <strong>{product.mainH1}</strong>? Connect with our engineers today for a detailed B2B RFP quote response in under 24 hours.
                  </p>
                </div>
                <Link to="/contact" className="rounded-xl bg-[#0d8bc5] text-white px-5 py-3 text-xs font-bold whitespace-nowrap hover:bg-[#0b7bb0] transition duration-200 shrink-0 shadow-sm">
                  Request B2B Quote
                </Link>
              </div>

              {/* Lists (Types / Dimension standards) */}
              {product.lists && product.lists.map((list, listIdx) => (
                <div key={listIdx} className="border-t border-slate-100 pt-8">
                  <h4 className="text-lg font-bold text-slate-900 mb-5 border-l-4 border-cyan-500 pl-3">
                    {list.heading}
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {list.items && list.items.map((item, itemIdx) => (
                      <div 
                        key={itemIdx} 
                        className="flex items-center gap-3 p-4 bg-slate-50 border border-slate-100 rounded-xl hover:border-cyan-500/20 hover:bg-white transition duration-200"
                      >
                        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-cyan-50 text-cyan-600 text-sm">
                          <i className="bi bi-gear-fill"></i>
                        </div>
                        {item.href === '#' || item.href.startsWith('http') ? (
                          <a href={item.href} className="text-sm font-semibold text-slate-700 hover:text-cyan-600 transition">{item.name}</a>
                        ) : (
                          <Link to={item.href} className="text-sm font-semibold text-slate-700 hover:text-cyan-600 transition">{item.name}</Link>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </main>

            {/* Right Sidebar */}
            <aside className="lg:col-span-4 flex flex-col gap-8">
              {/* Products Catalog List */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h4 className="text-slate-900 text-lg font-bold border-l-4 border-cyan-500 pl-3 mb-5 uppercase tracking-wide">
                  Product Categories
                </h4>
                <ul className="flex flex-col gap-1.5 text-sm">
                  {sideProducts.map((item, idx) => (
                    <li key={idx}>
                      <Link 
                        to={`/products/${item.slug}`} 
                        className={`flex items-center gap-2 rounded-xl px-4 py-3 font-semibold transition ${item.slug === slug ? 'bg-cyan-50 text-cyan-700 border-l-4 border-cyan-500' : 'text-slate-600 hover:bg-slate-50 hover:text-cyan-600'}`}
                      >
                        <i className="bi bi-circle-fill text-[6px] text-cyan-500"></i>
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Sidebar Form */}
              <SidebarContactForm />
            </aside>

          </div>
        </div>
      </section>
    </>
  );
}
