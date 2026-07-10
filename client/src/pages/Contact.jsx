import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import ScrollReveal from '../components/ScrollReveal';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    security_code: '',
    message: ''
  });
  const [captchaTimestamp, setCaptchaTimestamp] = useState(Date.now());
  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const reloadCaptcha = () => {
    setCaptchaTimestamp(Date.now());
  };

  const validateForm = () => {
    const { name, email, phone, message, security_code } = formData;
    if (!name || name.trim() === '' || !isNaN(name)) {
      alert("Please enter a valid Name");
      return false;
    }
    if (!email) {
      alert("Please enter your Email Address");
      return false;
    }
    const atpos = email.indexOf("@");
    const dotpos = email.lastIndexOf(".");
    if (atpos < 1 || dotpos < atpos + 2 || dotpos + 2 >= email.length) {
      alert("Please enter a valid Email Address");
      return false;
    }
    if (!phone || phone.trim() === '') {
      alert("Please enter your Phone Number");
      return false;
    }
    if (isNaN(phone)) {
      alert("Please enter a valid numeric Phone Number");
      return false;
    }
    if (phone.length < 10 || phone.length > 11) {
      alert("Your Phone Number must be 10-11 digits");
      return false;
    }
    if (!message || message.trim() === '') {
      alert("Please enter your Message");
      return false;
    }
    if (!security_code || security_code.trim() === '') {
      alert("Please enter the Security Code");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setErrorMsg('');
    setSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();
      if (response.ok && data.success) {
        navigate('/thank-you');
      } else {
        setErrorMsg(data.message || 'Invalid security code or submission error.');
        reloadCaptcha();
      }
    } catch (err) {
      setErrorMsg('Network error. Please try again later.');
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>HEX INDIA FASTENERS - Contact Us</title>
        <meta name="description" content="Contact Hex India Fasteners office in Mumbai, Maharashtra, India. Inquire about fasteners, bolts, nuts, studs, washers." />
      </Helmet>

      {/* Header Banner */}
      <section className="relative py-20 bg-slate-900 overflow-hidden">
        <div className="absolute inset-0 bg-slate-950/60 z-10"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-cyan-900/30 via-slate-950/10 to-slate-950 z-0"></div>
        <div className="container mx-auto px-4 md:px-6 relative z-20 text-center flex flex-col items-center gap-3">
          <ul className="flex items-center gap-2 text-xs md:text-sm text-slate-400 font-medium">
            <li><Link to="/" className="hover:text-cyan-400 transition">Home</Link></li>
            <li className="text-slate-600">/</li>
            <li className="text-cyan-400">Contact Us</li>
          </ul>
          <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight mt-2">
            Contact Details
          </h1>
        </div>
      </section>

      {/* Contact Grid */}
      <section className="py-20 bg-white overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Info Cards Column */}
            <div className="lg:col-span-5 flex flex-col gap-8">
              
              {/* Branch Details */}
              <ScrollReveal>
                <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm flex gap-5 hover:border-[#0d8bc5]/30 hover:shadow-md transition duration-300">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-cyan-55 border border-cyan-100 text-[#0d8bc5] text-xl">
                    <i className="bi bi-geo-alt"></i>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-slate-900 mb-3">Corporate Branch</h4>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      107/111, Matka Building, Office No. 4, Gr. Floor,<br />
                      Dr. M. G. Mahimtura Marg, 3rd Kumbharwada,<br />
                      Mumbai – 400 004, Maharashtra, India.
                    </p>
                  </div>
                </div>
              </ScrollReveal>

              {/* Contact Details */}
              <ScrollReveal delay={150}>
                <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm flex gap-5 hover:border-[#0d8bc5]/30 hover:shadow-md transition duration-300">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-cyan-55 border border-cyan-100 text-[#0d8bc5] text-xl">
                    <i className="bi bi-telephone"></i>
                  </div>
                  <div className="flex flex-col gap-2">
                    <h4 className="text-lg font-bold text-slate-900 mb-1">Contact Info</h4>
                    <div className="text-sm">
                      <span className="text-slate-400 block mb-0.5">Phone Lines</span>
                      <a href="tel:+912266518841" className="text-slate-700 hover:text-[#0d8bc5] font-semibold">+91 22 6651 8841</a> / <a href="tel:+912266363268" className="text-slate-700 hover:text-[#0d8bc5] font-semibold">+91 22 6636 3268</a>
                    </div>
                    <div className="text-sm">
                      <span className="text-slate-400 block mb-0.5">Email Address</span>
                      <a href="mailto:sales@hexindiafasteners.com" className="text-slate-700 hover:text-[#0d8bc5] font-semibold">sales@hexindiafasteners.com</a>
                    </div>
                    <div className="text-sm">
                      <span className="text-slate-400 block mb-0.5">Web Portal</span>
                      <a href="http://hexindiafasteners.com" className="text-slate-700 hover:text-[#0d8bc5] font-semibold" target="_blank" rel="noopener noreferrer">www.hexindiafasteners.com</a>
                    </div>
                  </div>
                </div>
              </ScrollReveal>

            </div>

            {/* Form Column */}
            <div className="lg:col-span-7">
              <ScrollReveal delay={200}>
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-8 shadow-sm">
                  <h3 className="text-2xl font-bold text-slate-900 border-l-4 border-[#0d8bc5] pl-4 mb-6 uppercase tracking-wide">
                    Send a Message
                  </h3>
                  
                  {errorMsg && (
                    <div className="rounded-xl bg-red-50 border border-red-100 p-4 mb-6 text-sm text-red-600 font-semibold flex items-center gap-2">
                      <i className="bi bi-exclamation-triangle-fill"></i> {errorMsg}
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <input 
                        type="text" 
                        name="name" 
                        placeholder="Your Name" 
                        value={formData.name}
                        onChange={handleInputChange}
                        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 focus:border-[#0d8bc5] focus:ring-2 focus:ring-cyan-100 focus:outline-none transition"
                      />
                      <input 
                        type="email" 
                        name="email" 
                        placeholder="Email Address" 
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 focus:border-[#0d8bc5] focus:ring-2 focus:ring-cyan-100 focus:outline-none transition"
                      />
                    </div>

                    <input 
                      type="text" 
                      name="phone" 
                      placeholder="Phone Number (e.g. +91 9876543210)" 
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 focus:border-[#0d8bc5] focus:ring-2 focus:ring-cyan-100 focus:outline-none transition"
                    />

                    {/* Captcha code block */}
                    <div className="flex items-center justify-center gap-4 bg-white border border-slate-200 p-3 rounded-xl max-w-sm mx-auto w-full shadow-sm">
                      <img 
                        src={`/api/captcha?t=${captchaTimestamp}`} 
                        alt="Captcha Code" 
                        style={{ height: '44px' }}
                        onClick={reloadCaptcha}
                        className="cursor-pointer bg-white border border-slate-200 rounded-lg hover:brightness-95 transition"
                        title="Click to refresh captcha"
                      />
                      <button 
                        type="button" 
                        onClick={reloadCaptcha}
                        className="text-xs text-cyan-600 hover:text-cyan-500 transition font-medium flex items-center gap-1"
                      >
                        <i className="bi bi-arrow-clockwise"></i> Refresh
                      </button>
                    </div>

                    <input 
                      type="text"
                      name="security_code" 
                      placeholder="Enter Captcha Code Above" 
                      value={formData.security_code}
                      onChange={handleInputChange}
                      className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 focus:border-[#0d8bc5] focus:ring-2 focus:ring-cyan-100 focus:outline-none transition text-center font-bold tracking-wider placeholder:font-normal"
                    />

                    <textarea 
                      name="message" 
                      placeholder="Describe your structural details, requirements, or lists..." 
                      rows="5"
                      value={formData.message}
                      onChange={handleInputChange}
                      className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 focus:border-[#0d8bc5] focus:ring-2 focus:ring-cyan-100 focus:outline-none transition resize-none"
                    ></textarea>

                    <button 
                      type="submit" 
                      disabled={submitting}
                      className="w-full rounded-xl bg-[#0d8bc5] py-3.5 text-center text-sm font-semibold text-white shadow-md hover:bg-[#0b7bb0] active:scale-[0.99] disabled:bg-slate-300 disabled:shadow-none transition duration-200 cursor-pointer"
                    >
                      {submitting ? 'Submitting Details...' : 'Send Inquiry Message'}
                    </button>
                  </form>
                </div>
              </ScrollReveal>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
