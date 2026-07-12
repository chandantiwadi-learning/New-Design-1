import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { blogData } from '../data/blogData';
import SubPageHeader from '../components/SubPageHeader';
import ScrollReveal from '../components/ScrollReveal';

export default function Blog() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Materials', 'Compliance', 'Engineering'];

  const posts = Object.keys(blogData).map(slug => ({
    slug,
    ...blogData[slug]
  }));

  const filteredPosts = posts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          post.summary.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <>
      <Helmet>
        <title>HEX INDIA FASTENERS - Industrial Insights & Blogs</title>
        <meta name="description" content="Read the latest engineering articles, fastener compliance standards guides, metallurgy comparison updates from Hex India Fasteners." />
      </Helmet>

      {/* Header Banner */}
      <SubPageHeader 
        title="Industrial Blogs" 
        breadcrumbs={[
          { label: 'Home', link: '/' },
          { label: 'Blog' }
        ]} 
      />

      {/* Blog Feed Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          
          {/* Controls Bar */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-16 max-w-5xl mx-auto">
            {/* Category tabs */}
            <div className="flex flex-wrap items-center gap-2.5">
              {categories.map((cat, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-5 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition border ${
                    selectedCategory === cat
                      ? 'bg-[#0d8bc5] text-white border-[#0d8bc5] shadow-md shadow-[#0d8bc5]/10'
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Search inputs */}
            <div className="relative w-full md:w-80">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <i className="bi bi-search text-xs"></i>
              </div>
              <input
                type="text"
                placeholder="Search articles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full rounded-full border border-slate-200 bg-white pl-10 pr-4 py-2 text-xs text-slate-800 placeholder:text-slate-400 shadow-sm focus:border-[#0d8bc5] focus:ring-2 focus:ring-[#0d8bc5]/10 focus:outline-none transition"
              />
            </div>
          </div>

          {/* Grid Layout */}
          {filteredPosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {filteredPosts.map((post, idx) => (
                <ScrollReveal key={idx} delay={idx * 100}>
                  <article className="group flex flex-col h-full bg-slate-50 border border-slate-200 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition duration-300">
                    {/* Cover image */}
                    <div className="relative overflow-hidden aspect-video border-b border-slate-200">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-4 left-4 bg-white/95 text-[#0d8bc5] text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-sm">
                        {post.category}
                      </span>
                    </div>

                    {/* Metadata & Title */}
                    <div className="p-6 flex flex-col flex-grow gap-3">
                      <div className="flex items-center gap-3 text-slate-400 text-[10px] uppercase font-bold tracking-wider">
                        <span>{post.date}</span>
                        <span>•</span>
                        <span>{post.author}</span>
                      </div>
                      <h3 className="font-extrabold text-slate-900 text-lg group-hover:text-[#0d8bc5] transition duration-300 leading-snug">
                        <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                      </h3>
                      <p className="text-slate-500 text-xs leading-relaxed line-clamp-3">
                        {post.summary}
                      </p>

                      {/* CTA */}
                      <div className="mt-auto pt-4 border-t border-slate-200 flex items-center justify-between">
                        <Link
                          to={`/blog/${post.slug}`}
                          className="text-[#0d8bc5] text-xs font-bold hover:underline inline-flex items-center gap-1.5"
                        >
                          Read Article <i className="bi bi-arrow-right text-[10px]"></i>
                        </Link>
                      </div>
                    </div>
                  </article>
                </ScrollReveal>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-slate-50 border border-slate-200 rounded-3xl max-w-lg mx-auto shadow-sm">
              <i className="bi bi-info-circle text-4xl text-slate-300 mb-4 block"></i>
              <h5 className="font-bold text-slate-800 mb-1">No Articles Found</h5>
              <p className="text-slate-500 text-xs px-6">We couldn't find any articles matching your search criteria.</p>
            </div>
          )}

        </div>
      </section>
    </>
  );
}
