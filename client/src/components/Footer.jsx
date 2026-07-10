import React from 'react';

export default function Footer() {
  const scrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="footer parallax">
      <div className="footer_cornice">
        <div className="container">
          <div className="relative">
            <div className="skew_elem_01"></div>
            <div className="skew_elem_02"></div>
          </div>
        </div>
      </div>
      <div className="container">
        <div className="row footer_inner">
          <div className="span3 offset2_5 t_align_right">
            <figure>
              <figcaption>
                <h5>HEX INDIA FASTENERS</h5>
              </figcaption>
              <p>
                <span className="white">Hex India Fasteners</span> is one of the leading Exporter, Manufacturer & Stockist of Fasteners which are available in various forms such as Stainless Steel, Duplex Steel, Copper & Copper alloys, Carbon Steel and so forth.
              </p>
            </figure>
            <hr className="divider_type_01" />
          </div>
          <div className="span1 t_align_center">
            <div className="footer_logo_container">
              <img src="/images/footer_logo.png" alt="" />
            </div>
            <ul className="social_icons_type_01">
              <li>
                <a href="#">
                  <div className="default"><i className="icon-twitter"></i></div>
                  <div className="active">
                    <div className="clean_cornice"><span></span><span></span><span></span></div>
                    <div className="clean_cornice_2"></div>
                    <i className="icon-twitter"></i>
                  </div>
                </a>
              </li>
              <li>
                <a href="#">
                  <div className="default"><i className="icon-facebook"></i></div>
                  <div className="active">
                    <div className="clean_cornice"><span></span><span></span><span></span></div>
                    <div className="clean_cornice_2"></div>
                    <i className="icon-facebook"></i>
                  </div>
                </a>
              </li>
              <li>
                <a href="#">
                  <div className="default"><i className="icon-google-plus"></i></div>
                  <div className="active">
                    <div className="clean_cornice"><span></span><span></span><span></span></div>
                    <div className="clean_cornice_2"></div>
                    <i className="icon-google-plus"></i>
                  </div>
                </a>
              </li>
            </ul>
          </div>
          <div className="span5">
            <figure>
              <figcaption>
                <h5>Contact Info</h5>
              </figcaption>
              <ul className="address_list">
                <li className="address">
                  107/111, Matka Building, Office No. 4, Gr. Floor, Dr. M. G. Mahimtura Marg, 3rd Kumbharwada, Mumbai – 400 004 Maharashtra, India.
                </li>
                <li className="phone">
                  <a href="tel:+912266518841">+91 22 6651 8841</a> / <a href="tel:+912266363268">+91 22 6636 3268</a>
                </li>
                <li className="mail">
                  <a href="mailto:sales@hexindiafasteners.com">sales@hexindiafasteners.com</a>
                </li>
                <li className="web">
                  <a href="http://www.hexindiafasteners.com" target="_blank" rel="noopener noreferrer">www.hexindiafasteners.com</a>
                </li>
              </ul>
            </figure>
            <hr className="divider_type_01" />
          </div>
        </div>
        <div className="row footer_inner">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d15093.452223730259!2d72.827307!3d18.959567!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0xf0a4490654a6349e!2sECO+STEEL+ENGINEERING!5e0!3m2!1sen!2sin!4v1507702132063" 
            width="100%" 
            height="350" 
            style={{ border: 0 }} 
            allowFullScreen="" 
            loading="lazy"
            title="Google Maps Location"
          ></iframe>
        </div>
      </div>
      <div className="copyright_container t_align_center">
        <div className="container">
          Copyrights © 2017 <span className="white">HEX INDIA FASTENERS</span> | All Rights Reserved | <br /> 
          Designed & Developed By <a href="http://www.nuwebwave.com/" target="_blank" rel="noopener noreferrer">Nuwebwave Technologies Pvt Ltd</a>
        </div>
      </div>
      <a className="scrolltop color_hexagon" onClick={scrollToTop} style={{ cursor: 'pointer' }}>
        <span></span>
        <span></span>
        <span></span>
      </a>
    </footer>
  );
}
