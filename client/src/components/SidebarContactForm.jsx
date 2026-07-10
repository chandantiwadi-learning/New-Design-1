import React, { useState, useEffect } from 'react';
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
    if (!name || name === 'Name' || name.trim() === '' || !isNaN(name)) {
      alert("Please enter the Name..");
      return false;
    }
    if (!email || email === 'Email Address') {
      alert("Please enter the Email...");
      return false;
    }
    const atpos = email.indexOf("@");
    const dotpos = email.lastIndexOf(".");
    if (atpos < 1 || dotpos < atpos + 2 || dotpos + 2 >= email.length) {
      alert("Not a valid e-mail address");
      return false;
    }
    if (!phone || phone === 'Phone No.' || phone.trim() === '') {
      alert("Please enter the phone No.");
      return false;
    }
    if (isNaN(phone)) {
      alert("Enter the valid Mobile Number (Like : 9566137117)");
      return false;
    }
    if (phone.length < 10 || phone.length > 11) {
      alert("Your Mobile Number must be of 10-11 Integers");
      return false;
    }
    if (!message || message === 'Message' || message.trim() === '') {
      alert("Please enter the Message.");
      return false;
    }
    if (!security_code || security_code === 'Security Code' || security_code.trim() === '') {
      alert("Please enter the Security Code.");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setErrorMsg('');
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
    }
  };

  return (
    <figure className="widget">
      <figcaption>
        <h4>Contact Us</h4>
      </figcaption>
      <div className="relative">
        {errorMsg && (
          <div style={{ color: '#ef5f3b', fontSize: '12px', marginBottom: '10px', textAlign: 'left', fontWeight: 'bold' }}>
            {errorMsg}
          </div>
        )}
        <form id="contact_form" onSubmit={handleSubmit}>
          <input 
            type="text" 
            name="name" 
            placeholder="Name" 
            value={formData.name}
            onChange={handleInputChange}
          />
          <input 
            type="text" 
            name="email" 
            placeholder="Email" 
            value={formData.email}
            onChange={handleInputChange}
          />
          <input 
            type="text" 
            name="phone" 
            placeholder="Phone No." 
            value={formData.phone}
            onChange={handleInputChange}
          />
          
          <div style={{ margin: '10px 0', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <img 
              src={`/api/captcha?t=${captchaTimestamp}`} 
              alt="Captcha" 
              style={{ cursor: 'pointer', height: '40px', background: '#fff', border: '1px solid #ccc' }}
              onClick={reloadCaptcha}
              title="Click to reload captcha"
            />
            <span style={{ fontSize: '10px', color: '#666', cursor: 'pointer' }} onClick={reloadCaptcha}>Reload</span>
          </div>

          <input 
            name="security_code" 
            type="text" 
            placeholder="Security Code" 
            value={formData.security_code}
            onChange={handleInputChange}
            style={{ height: 'auto' }}
          /> 
          <textarea 
            name="message" 
            placeholder="Message" 
            rows="9"
            value={formData.message}
            onChange={handleInputChange}
          ></textarea>
          
          <input 
            type="submit" 
            value="Send" 
            className="button_style_03_large arrow" 
            style={{ width: '100%', cursor: 'pointer' }}
          />
        </form>
      </div>
    </figure>
  );
}
