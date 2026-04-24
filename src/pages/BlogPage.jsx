import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { articles } from '../data/articles';
import { Search, Calendar, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const BlogPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('Semua');

  const categories = ['Semua', ...new Set(articles.map(a => a.category))];

  const filteredArticles = articles.filter(article => {
    const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCat = activeCategory === 'Semua' || article.category === activeCategory;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-darkBg pt-24 pb-20">
       <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-16">
             <h1 className="text-4xl md:text-5xl font-heading font-bold text-primary dark:text-white mb-6">Artikel & Edukasi Kesehatan</h1>
             <p className="text-gray-600 dark:text-gray-400 text-lg mb-8">
               Pelajari cara menjaga kesehatan gigi dan mulut dari ahlinya. Dapatkan tips, fakta, dan berita terbaru seputar dunia kedokteran gigi.
             </p>

             <div className="max-w-xl mx-auto relative flex items-center shadow-lg rounded-full overflow-hidden border border-gray-200 dark:border-gray-700 bg-white dark:bg-darkCard focus-within:ring-2 focus-within:ring-accent transition-all">
                <Search className="w-5 h-5 text-gray-400 absolute left-5" />
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari artikel..." 
                  className="w-full pl-12 pr-4 py-4 bg-transparent outline-none text-primary dark:text-white"
                />
             </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeCategory === cat 
                    ? 'bg-accent text-white shadow-md' 
                    : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredArticles.length > 0 ? filteredArticles.map((article, idx) => (
              <motion.div
                key={article.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="bg-white dark:bg-darkCard rounded-3xl overflow-hidden shadow-md border border-gray-100 dark:border-gray-800 group hover:-translate-y-2 transition-all duration-300 flex flex-col"
              >
                <div className="relative h-56 overflow-hidden">
                  <div className="absolute top-4 left-4 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm text-primary dark:text-white text-xs font-bold px-3 py-1 rounded-full z-10 shadow-sm border border-black/5 dark:border-white/10">
                     {article.category}
                  </div>
                  <img 
                    src={article.image} 
                    alt={article.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400 mb-3">
                    <Calendar className="w-3.5 h-3.5" />
                    {article.date}
                  </div>
                  
                  <Link to={`/blog/${article.slug}`} className="hover:text-accent transition-colors">
                    <h3 className="text-xl font-bold font-heading text-primary dark:text-white mb-3 line-clamp-2">
                      {article.title}
                    </h3>
                  </Link>
                  
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-6 line-clamp-3 mb-auto">
                    {article.summary}
                  </p>
                  
                  <Link 
                    to={`/blog/${article.slug}`}
                    className="inline-flex items-center text-sm font-bold text-accent group-hover:text-primary dark:group-hover:text-white transition-colors gap-1 border-t border-gray-100 dark:border-gray-800 pt-4 mt-auto"
                  >
                    Baca Selengkapnya <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            )) : (
              <div className="col-span-full py-20 text-center text-gray-500 dark:text-gray-400">
                Tidak ada artikel yang cocok dengan pencarian Anda.
              </div>
            )}
          </div>

       </div>
    </div>
  );
};

export default BlogPage;
