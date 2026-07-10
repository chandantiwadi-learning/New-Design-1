import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

export default function Home() {
  return (
    <>
      <Helmet>
        <title>HEX INDIA FASTENERS - Home</title>
        <meta name="description" content="Leading Manufacturer, Exporter & Stockist of Fasteners, Bolts, Nuts, Screws and Washers in Stainless Steel, Inconel, Monel, Hastelloy, Carbon Steel, Alloy Steel." />
      </Helmet>

      {/* Start slider part */}
      <div className="bannercontainer">
        <ul>
          <li data-transition="slotzoom-vertical" data-slotamount="5" data-masterspeed="300">
            <img src="/images/slider2.jpg" alt="" />
            <div className="caption skew_sublayer fade fadeout" data-x="37" data-y="0" data-speed="700" data-start="1500" data-easing="easeOutBack"></div>
            <div className="caption skew_sublayer_02 fade fadeout" data-x="-14" data-y="0" data-speed="700" data-start="1500" data-easing="easeOutBack"></div>
            <div className="caption fade fade-out" data-x="415" data-y="65" data-speed="700" data-start="1500">
              <img className="layer_01" src="/images/layerslider_layer_03.png" alt="" style={{ width: '340px', height: '340px' }} />
            </div>
            <div className="caption fade fade-out" data-x="415" data-y="65" data-speed="500" data-start="1500">
              <img className="layer_02" src="/images/layerslider_layer_04.png" alt="" style={{ width: '340px', height: '340px' }} />
            </div>
            <div className="caption fade fade-out" data-x="418" data-y="65" data-speed="700" data-start="1500">
              <img className="layer_03" src="/images/layerslider_layer_05.png" alt="" style={{ width: '340px', height: '340px' }} />
            </div>
            <div className="caption fade fade-out layer_03" data-x="513" data-y="191" data-speed="700" data-start="1500">
              <img src="/images/demo.png" alt="" />
            </div>
            <div className="caption lft layer_text_type_04" data-x="30" data-y="180" data-speed="500" data-end="400" data-easing="easeOutQuart" data-start="1780">
              The right <strong style={{ fontSize: '30px' }}>SUPPLIER </strong>for
            </div>
            <div className="caption lft layer_text_type_01" data-x="765" data-y="275" data-speed="500" data-easing="easeOutQuart" data-start="1890" style={{ fontSize: '16px', color: '#fff' }}>
              Email : sales@hexindiafasteners.com or fill-out our <strong style={{ color: '#81efeb' }}>ONLINE FORM.</strong>
            </div>
            <div className="caption lft layer_text_type_02" data-x="35" data-y="235" data-speed="500" data-easing="easeOutQuart" data-start="2060" style={{ fontSize: '25px' }}>
              your <strong style={{ fontSize: '30px' }}>APPLICATIONS</strong>.
            </div>
            <div className="caption lft layer_text_type_04" data-x="25" data-y="280" data-speed="500" data-easing="easeOutQuart" data-start="1900" style={{ fontSize: '16px' }}>
              Providing high quality fasteners to various <strong style={{ color: '#fff' }}>INDUSTRIES</strong>
            </div>
            <div className="caption lfb layer_text_type_04" data-x="775" data-y="233" data-speed="500" data-easing="easeOutQuart" data-start="2070" style={{ fontSize: '29px' }}>
              on your custom project.
            </div>
            <div className="caption lft layer_text_type_05" data-x="775" data-y="180" data-speed="500" data-easing="easeOutQuart" data-start="1910">
              Get a <strong style={{ color: '#81efeb' }}>CUSTOM</strong> quote
            </div>
          </li>
          <li data-transition="slotzoom-vertical" data-slotamount="5" data-masterspeed="300">
            <img src="/images/slider1.jpg" alt="" />
            <div className="caption skew_sublayer fade fadeout" data-x="37" data-y="0" data-speed="700" data-start="1500" data-easing="easeOutBack"></div>
            <div className="caption skew_sublayer_02 fade fadeout" data-x="-14" data-y="0" data-speed="700" data-start="1500" data-easing="easeOutBack"></div>
            <div className="caption fade fade-out" data-x="415" data-y="65" data-speed="700" data-start="1500">
              <img className="layer_01" src="/images/layerslider_layer_03.png" alt="" style={{ width: '340px', height: '340px' }} />
            </div>
            <div className="caption fade fade-out" data-x="415" data-y="65" data-speed="500" data-start="1500">
              <img className="layer_02" src="/images/layerslider_layer_04.png" alt="" style={{ width: '340px', height: '340px' }} />
            </div>
            <div className="caption fade fade-out" data-x="418" data-y="65" data-speed="700" data-start="1500">
              <img className="layer_03" src="/images/layerslider_layer_05.png" alt="" style={{ width: '340px', height: '340px' }} />
            </div>
            <div className="caption fade fade-out layer_03" data-x="513" data-y="191" data-speed="700" data-start="1500">
              <img src="/images/demo.png" alt="" />
            </div>
            <div className="caption lft layer_text_type_04" data-x="25" data-y="185" data-speed="500" data-end="400" data-easing="easeOutQuart" data-start="1780">
              Delivering <strong style={{ color: '#fff' }}>EXCELLENCE in</strong>
            </div>
            <div className="caption lft layer_text_type_05" data-x="25" data-y="235" data-speed="500" data-easing="easeOutQuart" data-start="2060">
              Stainless Steel, High Tensile,
            </div>
            <div className="caption lfb layer_text_type_02 t_align_left" data-x="755" data-y="250" data-speed="1000" data-easing="easeOutQuart" data-start="1800" style={{ fontSize: '25px' }}>
              <strong style={{ fontSize: '30px', color: '#81efeb' }}>QUALITY</strong> critical environments.
            </div>
            <div className="caption lfb layer_text_type_04" data-x="25" data-y="289" data-speed="500" data-easing="easeOutQuart" data-start="1940">
              Duplex & High Nickel
            </div>
            <div className="caption lft layer_text_type_05" data-x="755" data-y="185" data-speed="500" data-easing="easeOutQuart" data-start="1910">
              Meeting the extreme demands of
            </div>
          </li>
          <li data-transition="slotzoom-vertical" data-slotamount="5" data-masterspeed="300">
            <img src="/images/slider3.jpg" alt="" />
            <div className="caption skew_sublayer fade fadeout" data-x="37" data-y="0" data-speed="700" data-start="1500" data-easing="easeOutBack"></div>
            <div className="caption skew_sublayer_02 fade fadeout" data-x="-14" data-y="0" data-speed="700" data-start="1500" data-easing="easeOutBack"></div>
            <div className="caption fade fade-out" data-x="415" data-y="65" data-speed="700" data-start="1500">
              <img className="layer_01" src="/images/layerslider_layer_03.png" alt="" style={{ width: '340px', height: '340px' }} />
            </div>
            <div className="caption fade fade-out" data-x="415" data-y="65" data-speed="500" data-start="1500">
              <img className="layer_02" src="/images/layerslider_layer_04.png" alt="" style={{ width: '340px', height: '340px' }} />
            </div>
            <div className="caption fade fade-out" data-x="418" data-y="65" data-speed="700" data-start="1500">
              <img className="layer_03" src="/images/layerslider_layer_05.png" alt="" style={{ width: '340px', height: '340px' }} />
            </div>
            <div className="caption fade fade-out layer_03" data-x="513" data-y="191" data-speed="700" data-start="1500">
              <img src="/images/demo.png" alt="" />
            </div>
            <div className="caption lfb layer_text_type_04" data-x="25" data-y="265" data-speed="500" data-easing="easeOutQuart" data-start="2020" style={{ fontSize: '23px' }}>
              delivering an exceptional <strong style={{ fontSize: '29px', color: '#fff' }}>SERVICE</strong>.
            </div>
            <div className="caption lft layer_text_type_04" data-x="755" data-y="265" data-speed="500" data-easing="easeOutQuart" data-start="1890">
              <strong style={{ fontSize: '35px', color: '#fff' }}>FASTENERS</strong> for your custom project.
            </div>
            <div className="caption lft layer_text_type_02" data-x="25" data-y="225" data-speed="500" data-easing="easeOutQuart" data-start="2060" style={{ fontSize: '25px' }}>
              <strong style={{ color: '#81efeb', fontSize: '35px' }}>TIME</strong> is <span style={{ fontSize: '29px' }}>Critical</span>
            </div>
            <div className="caption lft layer_text_type_05" data-x="855" data-y="225" data-speed="500" data-easing="easeOutQuart" data-start="1910">
              <strong style={{ color: '#81efeb' }}>CUSTOMIZED</strong> high integrity
            </div>
          </li>
        </ul>
      </div>
      {/* End slider part */}

      {/* Start main section */}
      <section className="main" data-animate-up="header-static" data-animate-down="header-small">
        <section className="ow_wrap">
          <div className="container">
            {/* Start our work section */}
            <section className="our_work_section">
              <div className="row">
                <div className="span4">
                  <figure className="our_work_item slide-to-left">
                    <figcaption>
                      <h2 style={{ color: '#0d8bc5' }}>Vision</h2>
                    </figcaption>
                    <p>We have uncompromising nature towards the quality of our products.</p>
                    <i className="check_icon_type">
                      <img src="/images/home_icon_01.png" alt="" />
                    </i>
                    <div className="hex_elem_rounded_type_2 fade ow_icon">
                      <span><i className="icon-eye-open"></i></span>
                      <span className="h_el_01"></span>
                      <span className="h_el_02"></span>
                    </div>
                    <div className="counting_item fade">
                      <div className="cornice"><span></span><span></span><span></span></div>
                      <dl className="counting_inner">
                        <dt>12</dt>
                        <dd>years <br /> of experience</dd>
                      </dl>
                      <i className="dashed_stripe"></i>
                    </div>
                    <span className="ow_triangle"></span>
                  </figure>
                </div>
                <div className="span4">
                  <figure className="our_work_item">
                    <figcaption>
                      <h2 style={{ color: '#0d8bc5' }}>Mission</h2>
                    </figcaption>
                    <p>Maintain the relationship with the clients by providing excellent services.</p>
                    <i className="check_icon_type">
                      <img src="/images/home_icon_02.png" alt="" />
                    </i>
                    <div className="hex_elem_rounded_type_2 ow_icon">
                      <span><i className="icon-fighter-jet"></i></span>
                      <span className="h_el_01"></span>
                      <span className="h_el_02"></span>
                    </div>
                    <div className="counting_item fade">
                      <div className="cornice"><span></span><span></span><span></span></div>
                      <dl className="counting_inner">
                        <dt>250<span style={{ fontSize: '32px' }}>+</span></dt>
                        <dd>happy <br />clients !</dd>
                      </dl>
                      <i className="dashed_stripe"></i>
                    </div>
                    <span className="ow_triangle"></span>
                  </figure>
                </div>
                <div className="span4">
                  <figure className="our_work_item slide-to-right">
                    <figcaption>
                      <h2 style={{ color: '#0d8bc5' }}>High Quality</h2>
                    </figcaption>
                    <p>We focus on continual improvement towards customer satisfaction.</p>
                    <i className="check_icon_type">
                      <img src="/images/home_icon_03.png" alt="" />
                    </i>
                    <div className="hex_elem_rounded_type_2 fade ow_icon">
                      <span><i className="icon-ok"></i></span>
                      <span className="h_el_01"></span>
                      <span className="h_el_02"></span>
                    </div>
                    <span className="ow_triangle"></span>
                  </figure>
                </div>
              </div>
            </section>
            {/* End our work section */}
          </div>
        </section>

        <section className="home_blog our_work_section">
          <article className="style_01 parallax article_parallax" style={{ backgroundPosition: '50% 4px' }}>
            <div className="container">
              {/* Start image */}
              <div className="colorbox_container f_left">
                <img src="/images/home_blog_img_01.jpg" alt="" />
              </div>
              {/* Start post info */}
              <div className="post_info">
                <h2>Company Overview</h2>
              </div>
              {/* Start post content */}
              <p style={{ textAlign: 'justify' }}>
                Hex India Fasteners are one of the prominent Exporter, Manufacturer & Stockist of Stainless Steel, Inconel, Monel, Hastelloy, Titanium, Nickel & Nickel alloys, Copper & Copper alloys, Carbon Steel, Alloy Steel, Duplex & Super Duplex Stainless Steel and all types of other steel. We are engaged in manufacturing & exporting of various types of industrial raw material like Fasteners and other all types of raw materials in the above mentioned ferrous and non-ferrous metals. <br />
                We are a professionally managed company started by a team of dynamic young entrepreneurs. We are in the business of manufacturing & exporting of all types of industrial products like fasteners that are used in various core industries.
              </p>
              {/* End post content */}
              <hr className="divider_type_02" />
              {/* Start links */}
              <div className="clearfix post_tags_container">
                <Link to="/about-us" className="button_style_05 f_right">Read More</Link>
              </div>
            </div>
          </article>
        </section>

        <div className="container t_align_center grey_text_color">
          <h2 style={{ color: '#0d8bc5' }}>Recent Products</h2>
        </div>

        {/* Start recent products carousel */}
        <section className="rp_wrap relative">
          <ul className="recent_projects">
            <li data-type="video-item">
              <figure>
                <img src="/images/rp_img_11.png" alt="" />
                <figcaption>
                  <h5>Bolts</h5>
                  <hr />
                  <a className="go_to_photo" href="/images/bolts-nuts.jpg" data-rel="prettyPhoto[recentProjects]">
                    <span className="active_icon"></span>
                    <span className="colorscheme_icon"></span>
                  </a>
                  <Link className="go_to_single not_animate" to="/products/bolts">
                    <span className="active_icon"></span>
                    <span className="colorscheme_icon"></span>
                  </Link>
                </figcaption>
              </figure>
            </li>
            <li data-type="photo-item">
              <figure>
                <img src="/images/rp_img_03.png" alt="" />
                <figcaption>
                  <h5>Screws</h5>
                  <hr />
                  <a className="go_to_photo" href="/images/screw.png" data-rel="prettyPhoto[recentProjects]">
                    <span className="active_icon"></span>
                    <span className="colorscheme_icon"></span>
                  </a>
                  <Link className="go_to_single not_animate" to="/products/screw">
                    <span className="active_icon"></span>
                    <span className="colorscheme_icon"></span>
                  </Link>
                </figcaption>
              </figure>
            </li>
            <li>
              <figure>
                <img src="/images/rp_img_02.png" alt="" />
                <figcaption>
                  <h5>Stud Bolts</h5>
                  <hr />
                  <a className="go_to_photo" href="/images/stud-bolts.jpg" data-rel="prettyPhoto[recentProjects]">
                    <span className="active_icon"></span>
                    <span className="colorscheme_icon"></span>
                  </a>
                  <Link className="go_to_single not_animate" to="/products/stud-bolts">
                    <span className="active_icon"></span>
                    <span className="colorscheme_icon"></span>
                  </Link>
                </figcaption>
              </figure>
            </li>
            <li>
              <figure>
                <img src="/images/rp_img_04.png" alt="" />
                <figcaption>
                  <h5>Nuts</h5>
                  <hr />
                  <a className="go_to_photo" href="/images/nuts.jpg" data-rel="prettyPhoto[recentProjects]">
                    <span className="active_icon"></span>
                    <span className="colorscheme_icon"></span>
                  </a>
                  <Link className="go_to_single not_animate" to="/products/nuts">
                    <span className="active_icon"></span>
                    <span className="colorscheme_icon"></span>
                  </Link>
                </figcaption>
              </figure>
            </li>
            <li>
              <figure>
                <img src="/images/rp_img_05.png" alt="" />
                <figcaption>
                  <h5>Washers</h5>
                  <hr />
                  <a className="go_to_photo" href="/images/washers.jpg" data-rel="prettyPhoto[recentProjects]">
                    <span className="active_icon"></span>
                    <span className="colorscheme_icon"></span>
                  </a>
                  <Link className="go_to_single not_animate" to="/products/washers">
                    <span className="active_icon"></span>
                    <span className="colorscheme_icon"></span>
                  </Link>
                </figcaption>
              </figure>
            </li>
            <li>
              <figure>
                <img src="/images/rp_img_01.png" alt="" />
                <figcaption>
                  <h5>Accessories</h5>
                  <hr />
                  <a className="go_to_photo" href="/images/accesories.jpg" data-rel="prettyPhoto[recentProjects]">
                    <span className="active_icon"></span>
                    <span className="colorscheme_icon"></span>
                  </a>
                  <Link className="go_to_single not_animate" to="/products/accessories">
                    <span className="active_icon"></span>
                    <span className="colorscheme_icon"></span>
                  </Link>
                </figcaption>
              </figure>
            </li>
          </ul>
        </section>
        {/* End recent products carousel */}

        {/* Start customer reviews section */}
        <section className="customer_reviews">
          <div className="container">
            <div className="heading_container_type_02 fade-to-bottom">
              <img className="left_arrow" src="/images/home_icon_12.png" alt="" />
              <h2 style={{ color: '#0d8bc5' }}>What Our Customers Say About Us</h2>
              <img className="right_arrow" src="/images/home_icon_13.png" alt="" />
            </div>
            <div className="row">
              <div className="span6">
                <figure className="clearfix customer_r fade-to-right">
                  <div className="hexagon_container f_left">
                    <canvas className="hexagon" width="200" height="200"></canvas>
                    <img src="/images/home_img_03.jpg" alt="" />
                  </div>
                  <div className="customer_comment">
                    <h6><span className="bold">John Doe</span></h6>
                    <p style={{ textAlign: 'justify' }}>
                      The staff were extremely helpful even on ends of the week and had an awesome understanding surveying any issues, dealing with the full procedure in a convenient way.
                    </p>
                  </div>
                </figure>
              </div>
              <div className="span6">
                <figure className="clearfix t_align_right customer_r fade-to-left">
                  <div className="hexagon_container f_right">
                    <canvas className="hexagon" width="200" height="200"></canvas>
                    <img src="/images/home_img_03.jpg" alt="" />
                  </div>
                  <div className="customer_comment">
                    <h6><span className="bold">Henry Smith</span></h6>
                    <p style={{ textAlign: 'justify' }}>
                      The team were exceptionally educated and acting rapidly. I would profoundly suggest utilizing their services.
                    </p>
                  </div>
                </figure>
              </div>
            </div>
          </div>
        </section>
        {/* End customer reviews section */}

        {/* Start register banner */}
        <section className="register_container type1 parallax" style={{ backgroundPosition: '50% 180px', textAlign: 'center' }}>
          <div className="container">
            <h2 className="slog">Providing Precision Build Fastening Solution For Various Industrial Platforms.</h2>
            <div className="inline skew-to-left skew-to-left-finished">
              <Link className="button_style_01 m_top_20" to="/about-us" style={{ color: 'rgb(13, 139, 197)' }}>Read More</Link>
            </div>
          </div>
        </section>
        {/* End register banner */}
      </section>
      {/* End main section */}
    </>
  );
}
