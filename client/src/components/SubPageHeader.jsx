import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const headerImages = [
  '/images/slider1.webp',
  '/images/slider2.webp',
  '/images/slider3.webp'
];

export default function SubPageHeader({ title, breadcrumbs = [] }) {
  const [activeImg, setActiveImg] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveImg((prev) => (prev + 1) % headerImages.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative py-24 bg-slate-950 overflow-hidden">
      {/* Fading Background Images with Ken Burns Zoom */}
      {headerImages.map((img, idx) => (
        <div
          key={idx}
          className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ${
            idx === activeImg ? 'opacity-30 z-10' : 'opacity-0 z-0'
          }`}
        >
          <img
            src={img}
            alt=""
            className={`w-full h-full object-cover object-center transition-transform duration-[6000ms] ease-out ${
              idx === activeImg ? 'scale-105' : 'scale-100'
            }`}
          />
        </div>
      ))}

      {/* Dark tint gradient overlay to ensure text stands out */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/60 to-slate-950/80 z-20"></div>

      {/* Content */}
      <div className="container mx-auto px-4 md:px-6 relative z-30 text-center flex flex-col items-center gap-3">
        <ul className="flex items-center gap-2 text-xs md:text-sm text-slate-300 font-semibold tracking-wide bg-black/20 backdrop-blur-sm px-4.5 py-2 rounded-full border border-white/5 shadow-sm">
          {breadcrumbs.map((crumb, idx) => (
            <React.Fragment key={idx}>
              {idx > 0 && <li className="text-slate-500">/</li>}
              <li>
                {crumb.link ? (
                  <Link to={crumb.link} className="hover:text-white transition text-slate-300">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-[#8ea4b8]">{crumb.label}</span>
                )}
              </li>
            </React.Fragment>
          ))}
        </ul>
        <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight mt-2 drop-shadow-sm uppercase">
          {title}
        </h1>
      </div>
    </section>
  );
}
