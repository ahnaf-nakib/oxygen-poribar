import React, { useState, useRef } from 'react';
import { Calendar, MapPin, Share2, Download, Facebook, Link as LinkIcon, X } from 'lucide-react';
import { useAppContext } from '../App';
import { Card, SectionTitle, Button } from '../components/UI';
import { toPng } from 'html-to-image';
import { BlogPost } from '../types';
import { LOGO_URL } from '../services/data';
import { SEO } from '../components/SEO';

const Activities: React.FC = () => {
  const { blogs } = useAppContext();
  const [filter, setFilter] = useState('All');
  
  // Share Modal State
  const [shareModalOpen, setShareModalOpen] = useState(false);
  const [selectedBlog, setSelectedBlog] = useState<BlogPost | null>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const categories = ['All', ...Array.from(new Set(blogs.map(b => b.category)))];
  const filteredBlogs = filter === 'All' ? blogs : blogs.filter(b => b.category === filter);

  const handleShareClick = (blog: BlogPost) => {
    setSelectedBlog(blog);
    setShareModalOpen(true);
  };

  const handleDownloadCard = async () => {
    if (cardRef.current) {
      try {
        const dataUrl = await toPng(cardRef.current, { cacheBust: true });
        const link = document.createElement('a');
        link.download = `oxygen-poribar-${selectedBlog?.id}.png`;
        link.href = dataUrl;
        link.click();
      } catch (err) {
        console.error('Failed to generate image', err);
        alert('ছবি জেনারেট করা সম্ভব হয়নি। দয়া করে ম্যানুয়ালি স্ক্রিনশট নিন।');
      }
    }
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    alert('লিংক কপি করা হয়েছে!');
  };

  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <SEO 
        title="কার্যক্রম" 
        description="অক্সিজেন পরিবার শেরপুরের সাম্প্রতিক কার্যক্রম এবং ব্লগ পোস্ট। দেখুন আমরা কিভাবে মানুষের পাশে দাঁড়াচ্ছি।" 
        keywords="ngo activities, social work blog, oxygen poribar events, humanitarian work"
      />
      <div className="container mx-auto px-4">
        <SectionTitle title="আমাদের কার্যক্রম" subtitle="অক্সিজেন পরিবারের মানবিক উদ্যোগসমূহ" />
        
        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                filter === cat 
                ? 'bg-brand-green text-white shadow-lg shadow-brand-green/30' 
                : 'bg-white text-gray-600 hover:bg-gray-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredBlogs.map(blog => (
            <Card key={blog.id} className="flex flex-col">
              <div className="h-64 overflow-hidden relative group">
                <img 
                  src={blog.image} 
                  alt={blog.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                   <p className="text-white text-sm font-bengali"><MapPin className="inline w-3 h-3 mr-1"/> {blog.location}</p>
                </div>
              </div>
              <div className="p-6 bg-white flex flex-col flex-grow">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-brand-blue text-xs font-bold uppercase tracking-wider">{blog.category}</span>
                  <span className="text-gray-400 text-xs flex items-center gap-1"><Calendar className="w-3 h-3" /> {blog.date}</span>
                </div>
                <h3 className="text-2xl font-bold font-bengali text-gray-800 mb-3 hover:text-brand-green transition-colors">{blog.title}</h3>
                <p className="text-gray-600 font-bengali leading-relaxed mb-4 flex-grow">
                  {blog.description}
                </p>
                
                {/* Actions */}
                <div className="mt-4 pt-4 border-t border-gray-100 flex justify-between items-center">
                    <p className="text-xs text-gray-400">আরও ছবি গ্যালারিতে দেখুন</p>
                    <button 
                      onClick={() => handleShareClick(blog)}
                      className="text-brand-green hover:bg-green-50 p-2 rounded-full transition-colors"
                      title="Share"
                    >
                      <Share2 className="w-5 h-5" />
                    </button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Share Modal */}
      {shareModalOpen && selectedBlog && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-4xl w-full flex flex-col md:flex-row overflow-hidden max-h-[90vh]">
            
            {/* Left: Preview Card / Generator */}
            <div className="w-full md:w-3/5 bg-gray-100 p-6 flex flex-col items-center justify-center overflow-y-auto">
              <div className="mb-4 text-center">
                 <h4 className="font-bold text-gray-700 mb-2">নিউজ কার্ড প্রিভিউ</h4>
                 <p className="text-xs text-gray-500">সোশ্যাল মিডিয়ায় শেয়ার করার জন্য ফটো কার্ড</p>
              </div>
              
              {/* This is the DOM node we convert to image */}
              <div 
                ref={cardRef} 
                className="w-full aspect-square md:aspect-[4/3] bg-white relative shadow-lg overflow-hidden flex flex-col group"
                style={{ maxWidth: '600px' }}
              >
                {/* Background Image */}
                <div className="absolute inset-0">
                   <img src={selectedBlog.image} alt="bg" className="w-full h-full object-cover" crossOrigin="anonymous" />
                   <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/30 opacity-90"></div>
                </div>

                {/* Content Overlay */}
                <div className="relative z-10 flex flex-col h-full justify-between p-6">
                   {/* Header */}
                   <div className="flex items-center gap-3">
                     <div className="w-12 h-12 bg-white rounded-full p-1">
                        <img src={LOGO_URL} className="w-full h-full rounded-full object-cover" crossOrigin="anonymous" alt="Logo"/>
                     </div>
                     <div>
                       <h3 className="text-white font-bold font-bengali text-lg leading-none">অক্সিজেন পরিবার</h3>
                       <p className="text-brand-green text-xs font-bold tracking-widest">SHERPUR</p>
                     </div>
                   </div>

                   {/* Body */}
                   <div className="mt-auto">
                     <span className="bg-brand-green text-white px-3 py-1 text-xs font-bold rounded uppercase mb-3 inline-block">
                        {selectedBlog.category}
                     </span>
                     <h2 className="text-3xl md:text-4xl font-bold text-white font-bengali leading-tight mb-4 drop-shadow-lg">
                        {selectedBlog.title}
                     </h2>
                     <p className="text-gray-200 font-bengali text-sm md:text-base line-clamp-3 mb-4 border-l-4 border-brand-green pl-3">
                        {selectedBlog.description}
                     </p>
                     <div className="flex justify-between items-end border-t border-white/20 pt-4">
                       <div className="text-white text-xs">
                         <p className="flex items-center gap-1"><Calendar className="w-3 h-3"/> {selectedBlog.date}</p>
                         <p className="flex items-center gap-1 mt-1"><MapPin className="w-3 h-3"/> {selectedBlog.location}</p>
                       </div>
                       <div className="text-right">
                         <p className="text-white/80 text-xs">আরও জানতে ভিজিট করুন</p>
                         <p className="text-brand-green font-bold text-sm">oxygenporibarsherpur.org</p>
                       </div>
                     </div>
                   </div>
                </div>
              </div>

            </div>

            {/* Right: Actions */}
            <div className="w-full md:w-2/5 p-6 flex flex-col">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold font-bengali">শেয়ার করুন</h3>
                <button onClick={() => setShareModalOpen(false)} className="text-gray-500 hover:text-red-500"><X /></button>
              </div>

              <div className="space-y-4 flex-grow">
                <button onClick={handleDownloadCard} className="w-full flex items-center justify-between p-4 bg-brand-soft rounded-xl border border-brand-green/30 hover:bg-green-100 transition-colors group">
                  <div className="flex items-center gap-3">
                    <div className="bg-brand-green text-white p-2 rounded-lg group-hover:scale-110 transition-transform"><Download className="w-5 h-5"/></div>
                    <div className="text-left">
                      <p className="font-bold text-gray-800 font-bengali">ফটো কার্ড ডাউনলোড</p>
                      <p className="text-xs text-gray-500">ইমেজ হিসেবে সেভ করুন</p>
                    </div>
                  </div>
                </button>

                <button onClick={() => window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`, '_blank')} className="w-full flex items-center justify-between p-4 bg-blue-50 rounded-xl border border-blue-200 hover:bg-blue-100 transition-colors group">
                  <div className="flex items-center gap-3">
                    <div className="bg-blue-600 text-white p-2 rounded-lg group-hover:scale-110 transition-transform"><Facebook className="w-5 h-5"/></div>
                    <div className="text-left">
                      <p className="font-bold text-gray-800">ফেসবুক</p>
                      <p className="text-xs text-gray-500">শেয়ার করুন ফেসবুকে</p>
                    </div>
                  </div>
                </button>

                <button onClick={handleCopyLink} className="w-full flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-200 hover:bg-gray-100 transition-colors group">
                  <div className="flex items-center gap-3">
                    <div className="bg-gray-600 text-white p-2 rounded-lg group-hover:scale-110 transition-transform"><LinkIcon className="w-5 h-5"/></div>
                    <div className="text-left">
                      <p className="font-bold text-gray-800">লিংক কপি</p>
                      <p className="text-xs text-gray-500">ক্লিপবোর্ডে কপি করুন</p>
                    </div>
                  </div>
                </button>
              </div>
              
              <div className="mt-6 text-center text-xs text-gray-400">
                Oxygen Poribar Sherpur &copy; {new Date().getFullYear()}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Activities;