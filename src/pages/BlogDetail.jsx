import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { articles } from '../data/articles';
import { Calendar, Clock, Share2, ArrowLeft, ChevronRight } from 'lucide-react';

const BlogDetail = () => {
  const { slug } = useParams();
  const article = articles.find(a => a.slug === slug) || articles[0]; // fallback

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  const relatedArticles = articles.filter(a => a.id !== article.id).slice(0, 3);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: article.title,
        url: window.location.href,
      });
    }
  };

  return (
    <div className="bg-white dark:bg-[#0d1117] min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-4 max-w-4xl relative">
        
        {/* Back Button */}
        <Link to="/blog" className="inline-flex items-center gap-2 text-gray-500 hover:text-accent font-medium mb-8 transition-colors">
           <ArrowLeft className="w-5 h-5" /> Kembali ke Artikel
        </Link>
        
        {/* Header */}
        <div className="mb-10 text-center">
           <div className="inline-block bg-accent/10 dark:bg-accent/20 text-accent font-bold px-4 py-1.5 rounded-full text-sm mb-6 border border-accent/20">
             {article.category}
           </div>
           <h1 className="text-4xl md:text-5xl font-heading font-bold text-primary dark:text-white mb-6 leading-tight">
             {article.title}
           </h1>
           <div className="flex items-center justify-center gap-6 text-sm text-gray-500 dark:text-gray-400">
             <span className="flex items-center gap-2"><Calendar className="w-4 h-4" /> {article.date}</span>
             <span className="flex items-center gap-2"><Clock className="w-4 h-4" /> 5 Min Baca</span>
             <button onClick={handleShare} className="flex items-center gap-2 text-accent hover:text-primary transition-colors cursor-pointer bg-transparent border-none">
                <Share2 className="w-4 h-4" /> Bagikan
             </button>
           </div>
        </div>

        {/* Hero Image */}
        <div className="w-full aspect-video rounded-3xl overflow-hidden mb-12 shadow-xl border border-gray-100 dark:border-gray-800">
           <img src={article.image} alt={article.title} className="w-full h-full object-cover" />
        </div>

        {/* Content */}
        <div className="prose prose-lg dark:prose-invert max-w-none text-gray-700 dark:text-gray-300 font-body leading-relaxed mb-16">
           <p className="text-xl leading-relaxed text-gray-800 dark:text-gray-200 font-medium mb-8">
             {article.summary}
           </p>
           {/* Dummy long content */}
           <h2>1. Pendahuluan yang Penting</h2>
           <p>
             Kesehatan gigi dan mulut merupakan jendela bagi kesehatan tubuh secara keseluruhan. Seringkali tanpa kita sadari, kebiasaan sehari-hari dapat memberikan dampak yang sangat signifikan terhadap kondisi gigi kita di masa depan. Memahami cara merawatnya bukan hanya tentang sikat gigi rutin, tetapi juga bagaimana kita memilih makanan dan gaya hidup secara sadar. {article.content}
           </p>
           <h2>2. Pentingnya Konsultasi Berkala</h2>
           <p>
             Ke dokter gigi tidak harus selalu menunggu sakit. Faktanya, kunjungan rutin setidaknya setiap 6 bulan sekali mampu mendeteksi potensi masalah yang ada sebelum menjadi parah dan memerlukan biaya perawatan yang tinggi. scaling untuk membersihkan karang gigi wajib dilakukan untuk menjaga gusi dari peradangan (gingivitis).
           </p>
           <blockquote>
             "Mencegah jauh lebih baik daripada mengobati. Senyum sehat Anda adalah investasi jangka panjang yang nilainya tak ternilai." - Dr. Bima Santoso
           </blockquote>
           <h2>3. Langkah Mudah Membangun Kebiasaan Baru</h2>
           <p>
             Mulai dari hal kecil seperti mengganti sikat gigi setiap 3 bulan sekali, hingga menggunakan benang gigi (dental floss) setiap malam. Hal-hal sederhana inilah yang menciptakan pertahanan utama dalam menjaga lapisan luar (email) dari keausan.
           </p>
        </div>

        {/* Share Section Bottom */}
        <div className="py-8 border-y border-gray-200 dark:border-gray-800 flex items-center justify-between mb-16">
           <span className="font-bold text-primary dark:text-white">Bagikan artikel ini:</span>
           <div className="flex gap-3">
              <a href={`https://wa.me/?text=${article.title}`} target="_blank" className="bg-green-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-green-600 transition-colors">WhatsApp</a>
              <button className="bg-gray-100 dark:bg-gray-800 text-primary dark:text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors">Copy Link</button>
           </div>
        </div>

        {/* Related Articles */}
        <div>
           <div className="flex items-center justify-between mb-8">
             <h3 className="text-2xl font-bold font-heading text-primary dark:text-white">Artikel Terkait</h3>
             <Link to="/blog" className="text-accent font-medium text-sm flex items-center gap-1 hover:text-primary transition-colors">
               Lihat Semua <ChevronRight className="w-4 h-4" />
             </Link>
           </div>
           
           <div className="grid md:grid-cols-3 gap-6">
              {relatedArticles.map(rel => (
                <Link to={`/blog/${rel.slug}`} key={rel.id} className="group">
                  <div className="rounded-2xl overflow-hidden aspect-video mb-4 shadow-md bg-gray-100">
                    <img src={rel.image} alt={rel.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <h4 className="font-bold text-primary dark:text-white mb-2 leading-snug group-hover:text-accent transition-colors">
                    {rel.title}
                  </h4>
                  <span className="text-xs text-gray-500">{rel.date}</span>
                </Link>
              ))}
           </div>
        </div>

      </div>
    </div>
  );
};

export default BlogDetail;
