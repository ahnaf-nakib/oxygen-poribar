import React, { useEffect } from 'react';

interface SEOProps {
  title: string;
  description: string;
  image?: string;
  url?: string;
  keywords?: string;
}

export const SEO: React.FC<SEOProps> = ({ 
  title, 
  description, 
  image = 'https://i.ibb.co/7JWtT4d6/183197091-3991565474270990-8294491340823583003-n-1.jpg', 
  url = window.location.href,
  keywords = 'Oxygen Poribar Sherpur, Sherpur NGO, শেরপুর স্বেচ্ছাসেবী সংগঠন, Humanitarian, Bangladesh NGO'
}) => {
  useEffect(() => {
    // Update Title
    document.title = `${title} | Oxygen Poribar Sherpur`;

    // Helper to update meta tags
    const updateMeta = (name: string, content: string) => {
      let element = document.querySelector(`meta[name="${name}"]`) || document.querySelector(`meta[property="${name}"]`);
      
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(name.startsWith('og:') ? 'property' : 'name', name);
        document.head.appendChild(element);
      }
      
      element.setAttribute('content', content);
    };

    // Update Meta Tags
    updateMeta('description', description);
    updateMeta('keywords', keywords);

    // Open Graph / Facebook
    updateMeta('og:title', title);
    updateMeta('og:description', description);
    updateMeta('og:image', image);
    updateMeta('og:url', url);
    updateMeta('og:type', 'website');

    // Twitter
    updateMeta('twitter:card', 'summary_large_image');
    updateMeta('twitter:title', title);
    updateMeta('twitter:description', description);
    updateMeta('twitter:image', image);

  }, [title, description, image, url, keywords]);

  return null;
};