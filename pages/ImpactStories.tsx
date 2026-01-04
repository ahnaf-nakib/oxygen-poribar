import React from 'react';
import { useAppContext } from '../App';
import { SectionTitle, Button } from '../components/UI';
import { Share2 } from 'lucide-react';
import { SEO } from '../components/SEO';

const ImpactStories: React.FC = () => {
  const { impactStories } = useAppContext();

  const handleShare = async (title: string) => {
    const currentUrl = window.location.href;
    const shareData: ShareData = {
      title: title,
      text: `Check out this inspiring story from Oxygen Poribar Sherpur: ${title}`,
    };

    // Only include URL if it's a valid http/https URL to prevent "Invalid URL" errors
    if (currentUrl.startsWith('http')) {
      shareData.url = currentUrl;
    }

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        console.error("Share failed:", err);
        // Fallback to clipboard if share was cancelled or failed
        // We only alert if it wasn't a user cancellation (AbortError) usually, 
        // but for simplicity we can just try to copy if it's not supported or fails weirdly.
        if ((err as Error).name !== 'AbortError') {
             try {
                await navigator.clipboard.writeText(currentUrl);
                alert("Link copied to clipboard!");
             } catch (clipErr) {
                console.error("Clipboard failed", clipErr);
             }
        }
      }
    } else {
      try {
        await navigator.clipboard.writeText(currentUrl);
        alert("Link copied to clipboard!");
      } catch (err) {
        console.error("Clipboard failed", err);
        alert("Could not copy link.");
      }
    }
  };

  return (
    <div className="py-12 bg-white min-h-screen">
      <SEO 
        title="সাফল্যের গল্প" 
        description="অক্সিজেন পরিবার শেরপুরের সহায়তায় যারা নতুন জীবন পেয়েছেন তাদের সাফল্যের গল্প। আমাদের ক্ষুদ্র প্রচেষ্টা, তাদের বড় স্বপ্ন।" 
        keywords="success stories, impact, beneficiaries, helping poor, social impact stories"
      />
      <div className="container mx-auto px-4">
        <SectionTitle 
          title="সাফল্যের গল্প" 
          subtitle="আমাদের ক্ষুদ্র প্রচেষ্টায় যারা নতুন করে বাঁচার স্বপ্ন দেখছেন" 
        />

        {impactStories.length === 0 ? (
          <div className="text-center text-gray-500 py-10">
            <p>এখনো কোন গল্প যোগ করা হয়নি।</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-12 max-w-5xl mx-auto">
            {impactStories.map((story, index) => (
              <div 
                key={story.id} 
                className={`flex flex-col md:flex-row gap-8 items-center ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
              >
                <div className="w-full md:w-1/2">
                  <div className="relative rounded-2xl overflow-hidden shadow-xl group">
                    <img 
                      src={story.image} 
                      alt={story.title} 
                      className="w-full h-80 object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                      <p className="text-white text-sm font-bold opacity-90">উপকারভোগী: {story.beneficiary}</p>
                    </div>
                  </div>
                </div>
                <div className="w-full md:w-1/2 space-y-4">
                  <span className="text-brand-green font-bold text-sm tracking-wider uppercase">বাস্তব গল্প</span>
                  <h3 className="text-3xl font-bold font-bengali text-gray-900 leading-tight">{story.title}</h3>
                  <div className="prose text-gray-600 font-bengali">
                    <p className="text-lg italic text-gray-800 border-l-4 border-brand-green pl-4 mb-4">
                      "{story.story}"
                    </p>
                    <p>
                      <strong>ফলাফল:</strong> {story.outcome}
                    </p>
                  </div>
                  <div className="pt-4 flex gap-3">
                     <Button variant="outline" size="sm" icon={Share2} onClick={() => handleShare(story.title)}>শেয়ার করুন</Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ImpactStories;