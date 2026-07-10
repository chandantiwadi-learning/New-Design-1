import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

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
    <>
      <Helmet>
        <title>HEX INDIA FASTENERS - CONTACT US</title>
        <meta name="description" content="Contact Hex India Fasteners office in Mumbai, Maharashtra, India. Inquire about fasteners, bolts, nuts, studs, washers." />
      </Helmet>

      <section className="main secondary_page contact" data-animate-up="header-static" data-animate-down="header-small">
        {/* Start title container */}
        <div className="title_container t_align_center type_3">
          <div className="container">
            <ul className="path_list clearfix">
              <li>Home</li>
              <li><i></i>Contact</li>
            </ul>
            <h1 style={{ color: '#fff' }}>Contact</h1>
          </div>
        </div>
        {/* End title container */}

        <div className="flip_container">
          {/* Start contact hexagons */}
          <section className="contact_hexagons">
            <div className="container">
              {/* Start contact info hexagon */}
              <div className="hex_elem_rounded_type_2 contact_info f_left">
                <div>
                  <div className="hex_elem_rounded_type_2 c_icon_m">
                    <span className="h_el_01"></span>
                    <span className="h_el_02"></span>
                    <span className="ic"></span>
                  </div>
                  <h5>Main Branch</h5>
                  <p>
                    107/111, Matka Building, <br />
                    Office No. 4, Gr. Floor,<br />
                    Dr. M. G. Mahimtura Marg,<br />
                    3rd Kumbharwada, <br />
                    Mumbai – 400 004 <br />
                    Maharashtra, India.
                  </p>
                </div>
                <span className="h_el_01"></span>
                <span className="h_el_02"></span>
              </div>
              {/* End contact info hexagon */}

              {/* Start contact info hexagon */}
              <div className="hex_elem_rounded_type_2 contact_info f_right">
                <div>
                  <div className="hex_elem_rounded_type_2 c_icon_h">
                    <span className="h_el_01"></span>
                    <span className="h_el_02"></span>
                    <span className="ic"></span>
                  </div>
                  <h5>Contact Details</h5>
                  <ul>
                    <li>
                      Phone: <a href="tel:+912266518841" style={{ color: '#747474' }}>+91 22 6651 8841</a> /<br />
                      <a href="tel:+912266363268" style={{ color: '#747474' }}>+91 22 6636 3268</a>
                    </li>
                    <li>
                      Email: <a href="mailto:sales@hexindiafasteners.com" style={{ color: '#747474' }}>sales@hexindiafasteners.com</a>
                    </li>
                    <li>
                      Website: <a href="http://hexindiafasteners.com" style={{ color: '#747474' }}>www.hexindiafasteners.com</a>
                    </li>
                  </ul>
                </div>
                <span className="h_el_01"></span>
                <span className="h_el_02"></span>
              </div>
              {/* End contact info hexagon */}

              <form id="contact_form" onSubmit={handleSubmit} style={{ clear: 'both', maxWidth: '600px', margin: '40px auto 0' }}>
                {errorMsg && (
                  <div style={{ color: '#ef5f3b', fontSize: '14px', marginBottom: '15px', fontWeight: 'bold' }}>
                    {errorMsg}
                  </div>
                )}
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
                
                <div style={{ margin: '15px 0', display: 'flex', alignItems: 'center', gap: '15px', justifyContent: 'center' }}>
                  <img 
                    src={`/api/captcha?t=${captchaTimestamp}`} 
                    alt="Captcha" 
                    style={{ cursor: 'pointer', height: '60px', background: '#fff', border: '1px solid #ccc' }}
                    onClick={reloadCaptcha}
                    title="Click to reload captcha"
                  />
                  <span style={{ fontSize: '12px', color: '#666', cursor: 'pointer' }} onClick={reloadCaptcha}>Reload Captcha Code</span>
                </div>

                <input 
                  name="security_code" 
                  type="text" 
                  placeholder="Security Code" 
                  value={formData.security_code}
                  onChange={handleInputChange}
                  style={{ height: 'auto', textAlign: 'center' }}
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
                  value="Send Message" 
                  className="button_style_03_large arrow" 
                  style={{ width: '100%', cursor: 'pointer' }}
                />
              </form>
            </div>
          </section>
          {/* End contact hexagons */}
        </div>
      </section>
    </>
  );
}
