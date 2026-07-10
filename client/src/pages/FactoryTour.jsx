import React from 'react';
import { Helmet } from 'react-helmet-async';

export default function FactoryTour() {
  return (
    <>
      <Helmet>
        <title>HEX INDIA FASTENERS - Factory Tour</title>
        <meta name="description" content="Take a virtual tour of the Hex India Fasteners manufacturing plant and inspect our parameters." />
      </Helmet>

      <section className="main secondary_page">
        {/* Start title container */}
        <div className="title_container type_3 t_align_center">
          <div className="container">
            <ul className="path_list clearfix">
              <li>Home</li>
              <li><i></i>Factory Tour</li>
            </ul>
            <h1 style={{ color: '#fff', fontSize: '3em' }}>Factory Tour</h1>
          </div>
        </div>

        <section className="page_padding grey_text_color">
          <div className="container">
            <div className="row">
              <main className="span12">
                <h2 className="content_items_title m_top_10" style={{ color: '#0d8bc5' }}>Our Manufacturing Parameters:</h2>
                <div className="row">
                  <div className="span6">
                    <table className="table table-bordered cap-table" style={{ width: '100%' }}>
                      <tbody>
                        <tr>
                          <td>
                            <p><strong>CNC turning</strong></p>
                            <p><strong>CNC long turning</strong></p>
                            <p><strong>Standard turning</strong></p>
                            <p><strong>Burnishing/roller compression</strong></p>
                            <p><strong>CNC milling</strong></p>
                            <p><strong>Centre grinding</strong></p>
                            <p><strong>CNC alignment</strong></p>
                            <p><strong>Standard alignment</strong></p>
                            <p><strong>Thread rolling</strong></p>
                            <p><strong>Hot forming</strong></p>
                            <p><strong>Heat treatment</strong></p>
                            <p><strong>Gearing/serration</strong></p>
                            <p><strong>Deep-hole drilling</strong></p>
                            <p><strong>Surface finishing</strong></p>
                          </td>
                          <td>
                            <p>up to Ø400mm</p>
                            <p>up to Ø36,3mm</p>
                            <p>up to Ø400mm</p>
                            <p>up to Ø400mm</p>
                            <p>x= 600mm</p>
                            <p>up to Ø260mm</p>
                            <p>up to Ø60mm</p>
                            <p>up to Ø90mm</p>
                            <p>M6 up to M210</p>
                            <p>up to Ø60mm</p>
                            <p>up to Ø300mm</p>
                            <p>miscellaneous</p>
                            <p>Ø 4 up to Ø 60mm</p>
                            <p>wear protection</p>
                            <p>corrosion protection</p>
                          </td>
                          <td style={{ width: '90px' }}>
                            <p>&nbsp;</p>
                            <p>&nbsp;</p>
                            <p>&nbsp;</p>
                            <p>&nbsp;</p>
                            <p>y= 2000mm</p>
                            <p>&nbsp;</p>
                            <p>&nbsp;</p>
                            <p>&nbsp;</p>
                            <p>&nbsp;</p>
                            <p>&nbsp;</p>
                            <p>&nbsp;</p>
                            <p>&nbsp;</p>
                            <p>&nbsp;</p>
                            <p>&nbsp;</p>
                            <p>&nbsp;</p>
                          </td>
                          <td>
                            <p>length up to 3000mm</p>
                            <p>length up to 800mm</p>
                            <p>length up to 6000mm</p>
                            <p>length up to 6000mm</p>
                            <p>z= 600mm</p>
                            <p>length up to 1500mm</p>
                            <p>length up to 1500mm</p>
                            <p>length up to 2500mm</p>
                            <p>length up to 6000mm</p>
                            <p>length up to 2000mm</p>
                            <p>length up to 900mm</p>
                            <p>&nbsp;</p>
                            <p>length up to 2000mm</p>
                            <p>nitration, induction hardening, etc.</p>
                            <p>galvanic and chemical coatings</p>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className="span6">
                    <img src="/images/factory-tour.jpg" alt="factory tour" style={{ display: 'block', margin: '0px auto' }} />
                  </div>
                </div>
                <br />
              </main>
            </div>
          </div>
        </section>
      </section>
    </>
  );
}
