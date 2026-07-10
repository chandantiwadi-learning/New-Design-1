import React from 'react';
import { Helmet } from 'react-helmet-async';

export default function ThankYou() {
  return (
    <>
      <Helmet>
        <title>HEX INDIA FASTENERS - Thank You</title>
      </Helmet>

      <section className="main secondary_page">
        {/* Start title container */}
        <div className="title_container type_3 t_align_center">
          <div className="container">
            <ul className="path_list clearfix">
              <li>Home</li>
              <li><i></i>Thank You</li>
            </ul>
            <h1 style={{ color: '#fff' }}>Thank You</h1>
          </div>
        </div>

        <section className="page_padding grey_text_color">
          <div className="container">
            <div className="row">
              <main className="span12">
                <h2 className="content_items_title m_top_10" style={{ color: '#0d8bc5' }}>Thank You</h2>
                <div className="row" style={{ display: 'flex', justifyContent: 'center', padding: '30px 0' }}>
                  <img src="/images/thank.png" alt="Thank You" style={{ display: 'block', margin: '0 auto' }} />
                </div>
              </main>
            </div>
          </div>
        </section>
      </section>
    </>
  );
}
