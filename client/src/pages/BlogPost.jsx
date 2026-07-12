import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { blogData } from '../data/blogData';
import SubPageHeader from '../components/SubPageHeader';
import SidebarContactForm from '../components/SidebarContactForm';
import ScrollReveal from '../components/ScrollReveal';

export default function BlogPost() {
  const { slug } = useParams();
  const post = blogData[slug];

  if (!post) {
    return (
      <section className="py-20 text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold mb-4">Article Not Found</h1>
          <p className="text-slate-500 mb-6">Sorry, the requested article does not exist or has been moved.</p>
          <Link to="/blog" className="text-cyan-600 font-semibold hover:underline">Return to Blog Feed</Link>
        </div>
      </section>
    );
  }

  // Find related articles (excluding the current one)
  const relatedPosts = Object.keys(blogData)
    .filter(key => key !== slug)
    .slice(0, 2)
    .map(key => ({
      slug: key,
      ...blogData[key]
    }));

  return (
    <>
      <Helmet>
        <title>{`HEX INDIA FASTENERS - ${post.title}`}</title>
        <meta name="description" content={post.summary} />
      </Helmet>

      {/* Header Banner */}
      <SubPageHeader 
        title={post.title} 
        breadcrumbs={[
          { label: 'Home', link: '/' },
          { label: 'Blog', link: '/blog' },
          { label: post.category }
        ]} 
      />

      {/* Main Container */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto">
            
            {/* Left Content Area */}
            <main className="lg:col-span-8 flex flex-col gap-8">
              
              {/* Back to feed link */}
              <div>
                <Link to="/blog" className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-[#0d8bc5] transition">
                  <i className="bi bi-arrow-left"></i> Back to Blog
                </Link>
              </div>

              {/* Cover Image */}
              <div className="rounded-3xl overflow-hidden border border-slate-200 shadow-md">
                <img src={post.image} alt={post.title} className="w-full max-h-[420px] object-cover" />
              </div>

              {/* Author & Date metadata row */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-6">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 border border-slate-200">
                    <i className="bi bi-person"></i>
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-slate-900 leading-none">{post.author}</h5>
                    <span className="text-[10px] text-slate-400 font-semibold uppercase mt-0.5 block">Hex India Fasteners</span>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-xs text-slate-500">
                  <span className="bg-cyan-50 border border-cyan-100 text-[#0d8bc5] px-3 py-1 rounded-full text-[10px] uppercase font-bold tracking-wider">
                    {post.category}
                  </span>
                  <span>{post.date}</span>
                </div>
              </div>

              {/* Body Text */}
              <article className="flex flex-col gap-6 text-slate-600 text-sm sm:text-base leading-relaxed text-justify">
                {post.paragraphs.map((para, idx) => (
                  <p key={idx} dangerouslySetInnerHTML={{ __html: para }}></p>
                ))}

                {post.sections && post.sections.map((sec, idx) => (
                  <div key={idx} className="mt-4 flex flex-col gap-4">
                    <h3 className="text-xl font-bold text-slate-900">{sec.heading}</h3>
                    <p>{sec.text}</p>
                    {sec.bullets && (
                      <ul className="list-disc pl-6 flex flex-col gap-2.5 text-slate-600 text-sm">
                        {sec.bullets.map((bullet, bIdx) => (
                          <li key={bIdx} dangerouslySetInnerHTML={{ __html: bullet }}></li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </article>

            </main>

            {/* Right Sidebar Area */}
            <aside className="lg:col-span-4 flex flex-col gap-10 lg:sticky lg:top-28 h-fit">
              
              {/* Related posts widget */}
              {relatedPosts.length > 0 && (
                <div className="rounded-2xl border border-slate-200 p-6 flex flex-col gap-4 bg-slate-50 shadow-sm">
                  <h4 className="font-bold text-slate-900 text-sm uppercase tracking-wider border-b border-slate-200 pb-2.5">
                    Related Articles
                  </h4>
                  <div className="flex flex-col gap-4">
                    {relatedPosts.map((relPost, idx) => (
                      <div key={idx} className="flex gap-3 items-center group">
                        <img src={relPost.image} alt={relPost.title} className="w-16 h-12 object-cover rounded-lg border border-slate-200 flex-shrink-0" />
                        <div className="flex flex-col gap-0.5">
                          <span className="text-[9px] uppercase font-bold tracking-wider text-cyan-600">{relPost.category}</span>
                          <Link to={`/blog/${relPost.slug}`} className="text-xs font-bold text-slate-900 group-hover:text-[#0d8bc5] transition line-clamp-2 leading-snug">
                            {relPost.title}
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Sidebar Inquiry widget */}
              <div className="rounded-2xl border border-slate-200 p-6 flex flex-col gap-4 shadow-sm bg-white">
                <h4 className="font-bold text-slate-900 text-sm uppercase tracking-wider border-b border-slate-200 pb-2.5">
                  Request B2B Quote
                </h4>
                <p className="text-slate-500 text-xs leading-relaxed">
                  Inquire directly about high-temperature fastener grades and ASME-compliant components. Our technical team responds within 24 hours.
                </p>
                <SidebarContactForm defaultSubject={`Inquiry from Blog: ${post.title}`} />
              </div>

            </aside>

          </div>
        </div>
      </section>
    </>
  );
}
