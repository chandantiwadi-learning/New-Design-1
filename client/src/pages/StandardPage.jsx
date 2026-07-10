import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { standardsData } from '../data/standardsData';

export default function StandardPage() {
  const { slug } = useParams();
  const standard = standardsData[slug];

  if (!standard) {
    return (
      <section className="main secondary_page">
        <div className="title_container t_align_center type_3">
          <div className="container">
            <h1 style={{ color: '#fff' }}>Standard Not Found</h1>
          </div>
        </div>
        <div className="container" style={{ padding: '50px 0' }}>
          <p>Sorry, the requested standards page does not exist. <Link to="/">Return to Homepage</Link></p>
        </div>
      </section>
    );
  }

  // Chunk array of standards into arrays of 5 for grid rendering matching the legacy design
  const chunkArray = (arr, size) => {
    const chunks = [];
    if (!arr) return chunks;
    for (let i = 0; i < arr.length; i += size) {
      chunks.push(arr.slice(i, i + size));
    }
    return chunks;
  };

  const standardChunks = chunkArray(standard.standards || [], 5);

  return (
    <>
      <Helmet>
        <title>{standard.pageTitle || `HEX INDIA FASTENERS - ${standard.mainH1} Standards`}</title>
        <meta name="description" content={`List of all ${standard.mainH1} standard dimension specifications for Hex India Fasteners.`} />
      </Helmet>

      <section className="main secondary_page">
        {/* Start title container */}
        <div className="title_container t_align_center type_3">
          <div className="container">
            <ul className="path_list clearfix">
              <li>Home</li>
              {standard.breadcrumbs && standard.breadcrumbs.map((bc, index) => (
                <li key={index}>
                  <i></i>{bc}
                </li>
              ))}
            </ul>
            <h1 style={{ color: '#fff' }}>{standard.mainH1}</h1>
          </div>
        </div>
        {/* End title container */}

        {/* Start about us section */}
        <main className="about_us">
          <div className="container" style={{ paddingBottom: '40px' }}>
            <div className="row">
              {standardChunks.length > 0 ? (
                standardChunks.map((chunk, chunkIdx) => (
                  <ul className="faq_nav" key={chunkIdx}>
                    {chunk.map((stdName, idx) => (
                      <li key={idx}>
                        <a className="hex_elem_rounded_type_2" href="#web_design">
                          <span className="h_el_01"></span>
                          <span className="h_el_02"></span>
                          <span className="hex_elem_rounded_type_2 with_border">
                            <span className="h_el_01"></span>
                            <span className="h_el_02"></span>
                            <span className="faq_title" dangerouslySetInnerHTML={{ __html: stdName.replace('<br>', '<br/>') }}>
                            </span>
                          </span>
                          <span className="stripe"></span>
                          <span className="circle"></span>
                        </a>
                      </li>
                    ))}
                  </ul>
                ))
              ) : (
                <div style={{ textAlign: 'center', padding: '50px 0' }}>
                  <p>Standards lists for {standard.mainH1} are currently being compiled.</p>
                </div>
              )}
            </div>
          </div>
        </main>
      </section>
    </>
  );
}
