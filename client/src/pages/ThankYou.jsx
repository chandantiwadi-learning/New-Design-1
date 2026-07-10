import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

export default function ThankYou() {
  return (
    <>
      <Helmet>
        <title>HEX INDIA FASTENERS - Inquiry Received</title>
      </Helmet>

      {/* Main Container */}
      <section className="py-20 flex items-center justify-center min-h-[50vh] bg-slate-50">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-md mx-auto bg-white border border-slate-200 rounded-3xl p-10 shadow-lg flex flex-col items-center gap-6 animate-float">
            
            {/* Success icon */}
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-50 border border-cyan-100 text-cyan-600 text-3xl">
              <i className="bi bi-check-circle-fill"></i>
            </div>
            
            <div>
              <h1 className="text-3xl font-extrabold text-slate-900 mb-2">Inquiry Received</h1>
              <p className="text-slate-500 text-sm leading-relaxed">
                Thank you for contacting Hex India Fasteners. Our sales representative has received your request and will get back to you shortly with a detailed technical quote.
              </p>
            </div>

            <div className="mt-2 w-full flex flex-col gap-3">
              <Link 
                to="/" 
                className="w-full rounded-xl bg-cyan-600 py-3 text-center text-sm font-semibold text-white shadow-md hover:bg-cyan-500 transition duration-200"
              >
                Back to Homepage
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
