import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { materialsData } from '../data/materialsData';
import SidebarContactForm from '../components/SidebarContactForm';

export default function MaterialPage() {
  const { slug } = useParams();
  const material = materialsData[slug];

  if (!material) {
    return (
      <section className="main secondary_page">
        <div className="title_container t_align_center type_3">
          <div className="container">
            <h1 style={{ color: '#fff' }}>Material Not Found</h1>
          </div>
        </div>
        <div className="container" style={{ padding: '50px 0' }}>
          <p>Sorry, the requested material page does not exist. <Link to="/">Return to Homepage</Link></p>
        </div>
      </section>
    );
  }

  // Generate dynamic side links for all other materials
  const sideMaterials = Object.keys(materialsData).map(key => ({
    slug: key,
    name: materialsData[key].mainH1 || key.replace('-', ' ')
  }));

  return (
    <>
      <Helmet>
        <title>{material.pageTitle || `HEX INDIA FASTENERS - ${material.mainH1}`}</title>
        <meta name="description" content={material.paragraphs?.[0] || `Premium quality ${material.mainH1} manufacturers and exporters in India.`} />
      </Helmet>

      <section className="main secondary_page">
        {/* Start title container */}
        <div className="title_container type_3 t_align_center">
          <div className="container">
            <ul className="path_list clearfix">
              <li>Home</li>
              {material.breadcrumbs && material.breadcrumbs.map((bc, index) => (
                <li key={index}>
                  <i></i>{bc}
                </li>
              ))}
            </ul>
            <h1 style={{ color: '#fff', fontSize: '3em' }}>{material.mainH1}</h1>
          </div>
        </div>

        <section className="page_padding grey_text_color">
          <div className="container">
            <div className="row">
              <main className="span9">
                <h2 className="content_items_title m_top_10" style={{ color: '#0d8bc5' }}>{material.mainH1}</h2>
                <div className="row">
                  <div className="span3">
                    <div className="hexagon_container">
                      <img src={material.image.startsWith('/') ? material.image : `/${material.image}`} alt={material.mainH1} />
                      <canvas width="200" height="200"></canvas>
                    </div>
                  </div>
                  <div className="span9">
                    {material.paragraphs && material.paragraphs.map((para, index) => (
                      <p key={index} style={{ textAlign: 'justify', marginBottom: '15px' }}>
                        {para}
                      </p>
                    ))}
                  </div>
                </div>
                <br />

                {material.lists && material.lists.map((list, index) => (
                  <div key={index} style={{ marginBottom: '30px' }}>
                    <h4 style={{ color: '#0d8bc5', margin: '20px 0 10px', fontSize: '18px' }}>{list.heading}</h4>
                    <div className="row">
                      {/* Split items into columns for standard spacing layout */}
                      <div className="span6">
                        <ul className="list_style_05 m_top_10">
                          {list.items && list.items.slice(0, Math.ceil(list.items.length / 2)).map((item, idx) => (
                            <li key={idx}>
                              <div className="hex_elem_rounded"><span className="icon-angle-right"></span></div>
                              {item.href === '#' || item.href.startsWith('http') ? (
                                <a href={item.href}>{item.name}</a>
                              ) : (
                                <Link to={item.href}>{item.name}</Link>
                              )}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="span6">
                        <ul className="list_style_05 m_top_10">
                          {list.items && list.items.slice(Math.ceil(list.items.length / 2)).map((item, idx) => (
                            <li key={idx}>
                              <div className="hex_elem_rounded"><span className="icon-angle-right"></span></div>
                              {item.href === '#' || item.href.startsWith('http') ? (
                                <a href={item.href}>{item.name}</a>
                              ) : (
                                <Link to={item.href}>{item.name}</Link>
                              )}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                ))}
              </main>

              {/* Start right sidebar */}
              <aside className="span3">
                {/* Categories Widget */}
                <figure className="widget">
                  <figcaption>
                    <h4>Material</h4>
                  </figcaption>
                  <ul className="categories_list">
                    {sideMaterials.map((item, idx) => (
                      <li key={idx} className={item.slug === slug ? 'active-sidebar-item' : ''}>
                        <Link to={`/material/${item.slug}`}>
                          <span className="icon-angle-right"></span>
                          {item.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </figure>

                {/* Sidebar Contact Form */}
                <SidebarContactForm />
              </aside>
              {/* End right sidebar */}
            </div>
          </div>
        </section>
      </section>
    </>
  );
}
