import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import ScrollReveal from '../components/ScrollReveal';

const slides = [
  {
    image: '/images/slider2.webp',
    title: 'The Right Supplier For',
    highlight: 'Your Applications',
    desc: 'Providing high-integrity fastening solutions to critical core industries worldwide.'
  },
  {
    image: '/images/slider1.webp',
    title: 'Delivering Excellence in',
    highlight: 'Stainless & High-Nickel Alloys',
    desc: 'Meeting the extreme demands of quality-critical and harsh operating environments.'
  },
  {
    image: '/images/slider3.webp',
    title: 'Precision Engineered',
    highlight: 'Industrial Fasteners',
    desc: 'Exporters, Manufacturers & Stockists of bolts, nuts, studs, screws, and washers.'
  }
];

export default function Home() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      <Helmet>
        <title>HEX INDIA FASTENERS - Premium Fastener Manufacturers</title>
        <meta name="description" content="One of the leading Exporters, Manufacturers & Stockists of Fasteners, Bolts, Nuts, Screws, and Washers in Stainless Steel, Alloy, Duplex, Inconel, and Monel." />
      </Helmet>

      {/* Hero Banner Section */}
      <section className="relative w-full h-[400px] sm:h-[500px] md:h-[600px] overflow-hidden bg-slate-950">
        {slides.map((slide, idx) => (
          <div 
            key={idx}
            className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ${idx === activeSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
          >
            {/* Background image overlay */}
            <div className="absolute inset-0 bg-slate-950/70 z-10"></div>
            <img 
              src={slide.image} 
              alt={slide.title} 
              className={`w-full h-full object-cover object-center transition-transform duration-[6000ms] ease-out ${idx === activeSlide ? 'scale-105' : 'scale-100'}`}
            />

            {/* Content overlay */}
            <div className="absolute inset-0 z-20 flex items-center">
              <div className="container mx-auto px-4 md:px-6">
                <div className="max-w-3xl flex flex-col gap-5 text-left">
                  <span className="text-brand-light font-semibold tracking-widest text-xs md:text-sm uppercase border-l-4 border-brand pl-3 animate-pulse">
                    Hex India Quality Fastening
                  </span>
                  <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight">
                    {slide.title} <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8ea4b8] to-white">
                      {slide.highlight}
                    </span>
                  </h1>
                  <p className="text-base md:text-lg text-slate-300 max-w-xl">
                    {slide.desc}
                  </p>
                  <div className="flex items-center gap-4 mt-2">
                    <Link to="/about-us" className="rounded-full bg-brand px-8 py-3.5 text-sm font-semibold text-white shadow-lg hover:bg-brand-hover hover:scale-105 active:scale-95 transition duration-300">
                      Learn More
                    </Link>
                    <Link to="/contact" className="rounded-full border border-slate-700 bg-slate-900/50 backdrop-blur-sm px-8 py-3.5 text-sm font-semibold text-white hover:bg-slate-800 hover:scale-105 active:scale-95 transition duration-300">
                      Enquire Now
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Trust Badges Strip (B2B Requirement) */}
      <section className="bg-white border-b border-slate-200 py-6">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="flex flex-col items-center gap-2 p-2 border-r border-slate-100 last:border-0">
              <i className="bi bi-shield-check text-brand text-3xl"></i>
              <div>
                <h5 className="font-bold text-slate-800 text-sm">ISO 9001:2015</h5>
                <span className="text-slate-400 text-xs font-semibold uppercase">Certified Facility</span>
              </div>
            </div>
            <div className="flex flex-col items-center gap-2 p-2 border-r border-slate-100 last:border-0">
              <i className="bi bi-clipboard-check text-brand text-3xl"></i>
              <div>
                <h5 className="font-bold text-slate-800 text-sm">EN 10204 3.1</h5>
                <span className="text-slate-400 text-xs font-semibold uppercase">Full Batch Traceability</span>
              </div>
            </div>
            <div className="flex flex-col items-center gap-2 p-2 border-r border-slate-100 last:border-0">
              <i className="bi bi-flask text-brand text-3xl"></i>
              <div>
                <h5 className="font-bold text-slate-800 text-sm">NABL Approved Lab</h5>
                <span className="text-slate-400 text-xs font-semibold uppercase">Rigorous Materials Tests</span>
              </div>
            </div>
            <div className="flex flex-col items-center gap-2 p-2 last:border-0">
              <i className="bi bi-globe text-brand text-3xl"></i>
              <div>
                <h5 className="font-bold text-slate-800 text-sm">Global Distribution</h5>
                <span className="text-slate-400 text-xs font-semibold uppercase">Direct Project Delivery</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Values (Vision, Mission, Quality) */}
      <section className="py-20 bg-slate-50 overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Vision Card */}
            <ScrollReveal delay={0}>
              <div className="group rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1.5 hover:border-brand/30">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-50 border border-slate-100 text-brand mb-6 group-hover:bg-brand group-hover:text-white group-hover:rotate-6 transition duration-300">
                  <i className="bi bi-eye text-xl"></i>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-brand transition">Our Vision</h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  To serve quality critical environments across global markets with an uncompromising stance on testing, product certification, and material integrity.
                </p>
              </div>
            </ScrollReveal>

            {/* Mission Card */}
            <ScrollReveal delay={150}>
              <div className="group rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1.5 hover:border-brand/30">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-50 border border-slate-100 text-brand mb-6 group-hover:bg-brand group-hover:text-white group-hover:rotate-6 transition duration-300">
                  <i className="bi bi-send text-xl"></i>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-brand transition">Our Mission</h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Build and maintain robust customer partnerships through reliable lead times, absolute compliance, and advanced industrial material capabilities.
                </p>
              </div>
            </ScrollReveal>

            {/* Quality Card */}
            <ScrollReveal delay={300}>
              <div className="group rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1.5 hover:border-brand/30">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-50 border border-slate-100 text-brand mb-6 group-hover:bg-brand group-hover:text-white group-hover:rotate-6 transition duration-300">
                  <i className="bi bi-patch-check text-xl"></i>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-brand transition">High Quality</h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Deploying advanced QA methodologies, physical properties evaluation, and certification traceability from raw materials to final packaging.
                </p>
              </div>
            </ScrollReveal>

          </div>
        </div>
      </section>

      {/* Overview Block */}
      <section className="py-20 bg-white border-b border-slate-100 overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            <ScrollReveal>
              <div className="flex flex-col gap-6">
                <span className="text-brand font-semibold tracking-wider text-xs md:text-sm uppercase border-l-4 border-brand pl-3">
                  Company Overview
                </span>
                <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 leading-tight">
                  Engineering Precision Built <br />
                  Fastening Solutions
                </h2>
                <p className="text-slate-600 text-sm md:text-base leading-relaxed text-justify">
                  Hex India Fasteners are one of the prominent Exporters, Manufacturers & Stockists of Stainless Steel, Inconel, Monel, Hastelloy, Titanium, Nickel, Copper alloys, Carbon Steel, Alloy Steel, and Duplex Steel products. We specialized in manufacturing standard and custom fasteners designed for high-tensile strength and extreme operating circumstances.
                </p>
                <p className="text-slate-600 text-sm md:text-base leading-relaxed text-justify">
                  Managed by experienced industry leaders, our company establishes absolute reliability by housing extensive inventories, enabling short dispatch times for global project shipments.
                </p>
                <div className="mt-2">
                  <Link to="/about-us" className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-brand transition glow-button">
                    Read Profile <i className="bi bi-arrow-right"></i>
                  </Link>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={150}>
              <div className="relative rounded-2xl overflow-hidden border border-slate-200 shadow-md group animate-float-3d">
                <div className="absolute inset-0 bg-brand/10 opacity-0 group-hover:opacity-100 transition duration-300 z-10"></div>
                <img src="/images/home_blog_img_01.jpg" alt="Overview" className="w-full h-[400px] object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
            </ScrollReveal>

          </div>
        </div>
      </section>

      {/* Application Environments Section */}
      <section className="py-20 bg-slate-50 overflow-hidden border-b border-slate-100">
        <div className="container mx-auto px-4 md:px-6">
          
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-16 flex flex-col gap-3">
              <span className="text-brand font-semibold tracking-wider text-xs md:text-sm uppercase">
                Application Environments
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">
                Fasteners By Operating Demands
              </h2>
              <p className="text-slate-500 text-sm">
                B2B engineers can filter specifications by target environment limits.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Marine & Offshore', desc: 'Duplex and Super Duplex fasteners designed to combat high saline pitting and crevice corrosion.', icon: 'bi-water', link: '/material/duplex-steel' },
              { title: 'Chemical & Process', desc: 'Hastelloy and Inconel alloys designed for chemical processing columns handling high acid levels.', icon: 'bi-droplet-half', link: '/material/hastelloy' },
              { title: 'High-Temperature Systems', desc: 'Stainless Steel 310 and Alloy Steels built to maintain yield strengths at elevated temperatures.', icon: 'bi-thermometer-high', link: '/material/alloy-steel' },
              { title: 'Heavy High-Tensile Structural', desc: 'Carbon Steel Grade 8.8 and 10.9 structural bolts built for severe structural loading.', icon: 'bi-building-fill-gear', link: '/material/carbon-steel' }
            ].map((env, idx) => (
              <ScrollReveal key={idx} delay={idx * 100}>
                <div className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-lg transition-all duration-300 hover:border-brand/30">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-50 text-brand mb-5 group-hover:bg-brand group-hover:text-white transition duration-300">
                    <i className={`bi ${env.icon} text-lg`}></i>
                  </div>
                  <h4 className="font-bold text-slate-900 text-base mb-2 group-hover:text-brand transition">{env.title}</h4>
                  <p className="text-slate-500 text-xs leading-relaxed mb-4">{env.desc}</p>
                  <Link to={env.link} className="text-xs font-bold text-brand hover:text-brand-hover flex items-center gap-1.5 transition">
                    View Materials <i className="bi bi-chevron-right text-[10px]"></i>
                  </Link>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Manufacturing Infrastructure parameters */}
      <section className="py-20 bg-white overflow-hidden border-b border-slate-100">
        <div className="container mx-auto px-4 md:px-6">
          
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-16 flex flex-col gap-3">
              <span className="text-brand font-semibold tracking-wider text-xs md:text-sm uppercase">
                Infrastructure & Technology
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">
                Manufacturing Capacities
              </h2>
              <p className="text-slate-500 text-sm">
                Advanced machining machinery executing custom geometries to tight tolerance specs.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: 'CNC Turning & Machining', cap: 'Diameter: up to Ø400mm', detail: 'Lengths up to 3000mm on dual spindle systems.', icon: 'bi-cpu' },
              { name: 'Precision Thread Rolling', cap: 'Sizes: M6 up to M210', detail: 'Rolling lengths up to 6000mm for continuous threads.', icon: 'bi-bezier2' },
              { name: 'Hot Forging & Forming', cap: 'Diameter: up to Ø60mm', detail: 'Lengths up to 2000mm with certified temperature audits.', icon: 'bi-fire' },
              { name: 'Surface Heat Treatment', cap: 'Protection Layers', detail: 'Nitration, induction hardening, and galvanic coating.', icon: 'bi-layers' }
            ].map((cap, idx) => (
              <ScrollReveal key={idx} delay={idx * 120}>
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm hover:border-brand/30 transition duration-300">
                  <div className="text-brand text-2xl mb-4">
                    <i className={`bi ${cap.icon}`}></i>
                  </div>
                  <h4 className="font-bold text-slate-900 text-sm mb-2">{cap.name}</h4>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-brand block mb-1">{cap.cap}</span>
                  <p className="text-slate-500 text-xs leading-relaxed">{cap.detail}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link to="/factory-tour" className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-brand transition glow-button">
              Take Virtual Factory Tour <i className="bi bi-arrow-right"></i>
            </Link>
          </div>

        </div>
      </section>

      {/* Redesigned Products Showcase (Gebo Fasteners Inspired) */}
      <section className="py-20 bg-slate-950 overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-16 flex flex-col gap-3">
              <span className="text-brand font-semibold tracking-wider text-xs md:text-sm uppercase">
                Our Products
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-white">
                High Integrity Fasteners
              </h2>
              <p className="text-slate-400 text-sm">
                Explore our core product ranges manufactured to rigid ASME, DIN, SAE, and ISO specifications.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {[
              { name: 'Bolts', image: '/images/rp_img_11.png', link: '/products/bolts' },
              { name: 'Screws', image: '/images/rp_img_03.png', link: '/products/screw' },
              { name: 'Stud Bolts', image: '/images/rp_img_02.png', link: '/products/stud-bolts' },
              { name: 'Nuts', image: '/images/rp_img_04.png', link: '/products/nuts' },
              { name: 'Washers', image: '/images/rp_img_05.png', link: '/products/washers' },
              { name: 'Accessories', image: '/images/rp_img_01.png', link: '/products/accessories' }
            ].map((prod, idx) => (
              <ScrollReveal key={idx} delay={(idx % 4) * 150}>
                <div className="group gebo-card h-72">
                  <div className="w-full h-full relative overflow-hidden flex items-center justify-center p-6 bg-slate-900">
                    {/* Dark gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent z-10"></div>
                    
                    {/* Product Image */}
                    <img 
                      src={prod.image} 
                      alt={prod.name} 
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
                      {prod.name}
                    </span>
                  </div>
                  {/* Entire card link */}
                  <Link to={prod.link} className="absolute inset-0 z-30" />
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Comments */}
      <section className="py-20 bg-white overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-16 flex flex-col gap-3">
              <span className="text-brand font-semibold tracking-wider text-xs md:text-sm uppercase">
                Client Feedback
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">
                Trusted by Engineering Teams
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <ScrollReveal delay={0}>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-8 relative flex flex-col gap-4 hover:shadow-md transition duration-300">
                <i className="bi bi-quote text-4xl text-brand/10 absolute top-6 right-8"></i>
                <p className="text-slate-600 text-sm leading-relaxed italic text-justify">
                  "The engineering and support staff were extremely prompt and helpful. They handled our custom stud bolt material specifications and delivery requirements with absolute precision. High integrity and compliance."
                </p>
                <div className="flex items-center gap-3 mt-2 border-t border-slate-200/80 pt-4">
                  <div className="h-10 w-10 rounded-full bg-brand flex items-center justify-center text-white font-bold text-sm">
                    JD
                  </div>
                  <div>
                    <h6 className="font-bold text-slate-900 text-sm">John Doe</h6>
                    <span className="text-brand text-xs font-semibold">Procurement Lead, Petrochemical Corporation (United Kingdom)</span>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={150}>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-8 relative flex flex-col gap-4 hover:shadow-md transition duration-300">
                <i className="bi bi-quote text-4xl text-brand/10 absolute top-6 right-8"></i>
                <p className="text-slate-600 text-sm leading-relaxed italic text-justify">
                  "We highly recommend Hex India for critical alloy fasteners. Their certifications are accurate and fully traceable, ensuring zero friction in our QA audits. Reliable lead times."
                </p>
                <div className="flex items-center gap-3 mt-2 border-t border-slate-200/80 pt-4">
                  <div className="h-10 w-10 rounded-full bg-brand flex items-center justify-center text-white font-bold text-sm">
                    HS
                  </div>
                  <div>
                    <h6 className="font-bold text-slate-900 text-sm">Henry Smith</h6>
                    <span className="text-brand text-xs font-semibold">Technical QA Manager, Subsea Pipeline Group (United Arab Emirates)</span>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Register Banner CTA */}
      <section className="relative py-20 bg-brand overflow-hidden">
        <ScrollReveal>
          <div className="container mx-auto px-4 md:px-6 relative z-20 text-center flex flex-col items-center gap-6">
            <h2 className="text-2xl md:text-4xl font-extrabold text-white max-w-3xl leading-tight">
              Providing Precision Built Fastening Solutions For Global Industrial Infrastructures
            </h2>
            <p className="text-white/95 text-sm max-w-lg">
              Connect with our technical team today to submit custom drawings, discuss grades, or get immediate quotations.
            </p>
            <div className="mt-2">
              <Link to="/contact" className="rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-brand shadow-lg hover:bg-slate-50 hover:scale-105 active:scale-95 transition duration-300">
                Submit Inquiry
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </>
  );
}
