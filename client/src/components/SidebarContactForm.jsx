import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function SidebarContactForm() {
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
      alert("Please enter your phone number");
      return false;
    }
    if (isNaN(phone)) {
      alert("Please enter a valid numeric phone number");
      return false;
    }
    if (phone.length < 10 || phone.length > 11) {
      alert("Your Phone Number must be between 10 and 11 digits");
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
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h4 className="text-slate-900 text-lg font-bold border-l-4 border-cyan-500 pl-3 mb-5 uppercase tracking-wide">
        Quick Inquiry
      </h4>
      {errorMsg && (
        <div className="rounded-xl bg-red-50 border border-red-100 p-3 mb-4 text-xs text-red-600 font-semibold flex items-center gap-1.5">
          <i className="bi bi-exclamation-triangle-fill"></i> {errorMsg}
        </div>
      )}
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div>
          <input 
            type="text" 
            name="name" 
            placeholder="Your Name" 
            value={formData.name}
            onChange={handleInputChange}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:bg-white focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100 focus:outline-none transition duration-200"
          />
        </div>
        <div>
          <input 
            type="email" 
            name="email" 
            placeholder="Email Address" 
            value={formData.email}
            onChange={handleInputChange}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:bg-white focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100 focus:outline-none transition duration-200"
          />
        </div>
        <div>
          <input 
            type="text" 
            name="phone" 
            placeholder="Phone Number" 
            value={formData.phone}
            onChange={handleInputChange}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:bg-white focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100 focus:outline-none transition duration-200"
          />
        </div>
        
        {/* Captcha display */}
        <div className="flex items-center justify-between gap-3 bg-slate-50 border border-slate-100 p-2.5 rounded-xl">
          <img 
            src={`/api/captcha?t=${captchaTimestamp}`} 
            alt="Captcha Code" 
            style={{ height: '38px' }}
            onClick={reloadCaptcha}
            className="cursor-pointer bg-white border border-slate-200 rounded-lg hover:brightness-95 transition"
            title="Click to refresh captcha"
          />
          <button 
            type="button" 
            onClick={reloadCaptcha}
            className="text-xs text-cyan-600 hover:text-cyan-500 transition font-medium flex items-center gap-1"
          >
            <i className="bi bi-arrow-clockwise"></i> Reload
          </button>
        </div>

        <div>
          <input 
            type="text"
            name="security_code" 
            placeholder="Enter Captcha Code" 
            value={formData.security_code}
            onChange={handleInputChange}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:bg-white focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100 focus:outline-none transition duration-200 text-center"
          />
        </div> 

        <div>
          <textarea 
            name="message" 
            placeholder="Describe your requirements..." 
            rows="4"
            value={formData.message}
            onChange={handleInputChange}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:bg-white focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100 focus:outline-none transition duration-200 resize-none"
          ></textarea>
        </div>
        
        <button 
          type="submit" 
          disabled={submitting}
          className="w-full rounded-xl bg-cyan-600 py-3 text-center text-sm font-semibold text-white shadow-lg hover:bg-cyan-500 active:scale-95 disabled:bg-slate-300 disabled:shadow-none transition duration-200 cursor-pointer shadow-cyan-900/10"
        >
          {submitting ? 'Sending Request...' : 'Send Enquiry'}
        </button>
      </form>
    </div>
  );
}
