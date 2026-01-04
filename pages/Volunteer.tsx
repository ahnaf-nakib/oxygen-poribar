import React, { useState } from 'react';
import { useAppContext } from '../App';
import { Card, SectionTitle, Button, Input } from '../components/UI';
import { Volunteer } from '../types';
import { CheckCircle } from 'lucide-react';
import { SEO } from '../components/SEO';

const VolunteerPage: React.FC = () => {
  const { addVolunteer } = useAppContext();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    availability: '',
  });
  const [interests, setInterests] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);

  const interestOptions = ['Education', 'Health', 'Relief Distribution', 'Fundraising', 'Event Management'];

  const toggleInterest = (interest: string) => {
    setInterests(prev => 
      prev.includes(interest) ? prev.filter(i => i !== interest) : [...prev, interest]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newVolunteer: Volunteer = {
      id: Date.now().toString(),
      ...formData,
      interests,
      status: 'pending',
      date: new Date().toISOString().split('T')[0]
    };
    addVolunteer(newVolunteer);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <SEO title="স্বেচ্ছাসেবী আবেদন সফল" description="অক্সিজেন পরিবার শেরপুর" />
        <Card className="max-w-md w-full p-8 text-center animate-scale-in">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 text-brand-green">
             <CheckCircle className="w-10 h-10" />
          </div>
          <h2 className="text-3xl font-bold text-gray-800 mb-4 font-bengali">আবেদন সফল!</h2>
          <p className="text-gray-600 mb-8 font-bengali text-lg">আমাদের টিমের সাথে যুক্ত হওয়ার আগ্রহ প্রকাশ করার জন্য ধন্যবাদ। আমরা শীঘ্রই আপনার সাথে যোগাযোগ করব।</p>
          <Button onClick={() => setSubmitted(false)} variant="outline" className="w-full">ফিরে যান</Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <SEO 
        title="স্বেচ্ছাসেবী হোন" 
        description="সমাজের পরিবর্তনে ভূমিকা রাখতে চান? অক্সিজেন পরিবার শেরপুরের স্বেচ্ছাসেবী দলে যোগ দিন।" 
        keywords="volunteer registration, join ngo, social worker, volunteer bangladesh"
      />
      <div className="container mx-auto px-4 max-w-3xl">
        <SectionTitle title="স্বেচ্ছাসেবী হোন" subtitle="সমাজের পরিবর্তনের অংশীদার হতে আমাদের সাথে যোগ দিন" />
        
        <Card className="p-8 md:p-10 border-t-4 border-t-brand-green shadow-xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in-up delay-100">
              <Input 
                label="নাম" 
                value={formData.name} 
                onChange={e => setFormData({...formData, name: e.target.value})} 
                required 
                placeholder="আপনার পূর্ণ নাম"
              />
              <Input 
                label="ইমেইল" 
                type="email" 
                value={formData.email} 
                onChange={e => setFormData({...formData, email: e.target.value})} 
                required 
                placeholder="example@email.com"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in-up delay-200">
              <Input 
                label="ফোন নাম্বার" 
                value={formData.phone} 
                onChange={e => setFormData({...formData, phone: e.target.value})} 
                required 
                placeholder="017XXXXXXXX"
              />
              <Input 
                label="ঠিকানা" 
                value={formData.address} 
                onChange={e => setFormData({...formData, address: e.target.value})} 
                required 
                placeholder="বর্তমান ঠিকানা"
              />
            </div>

            <div className="animate-fade-in-up delay-300">
              <label className="block text-sm font-semibold text-gray-600 mb-3 font-bengali">কাজের আগ্রহ (একাধিক নির্বাচন করা যাবে)</label>
              <div className="flex flex-wrap gap-3">
                {interestOptions.map(opt => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => toggleInterest(opt)}
                    className={`px-5 py-2.5 rounded-full text-sm font-medium border transition-all duration-300 transform active:scale-95 ${
                      interests.includes(opt) 
                        ? 'bg-brand-green text-white border-brand-green shadow-md' 
                        : 'bg-white text-gray-600 border-gray-200 hover:border-brand-green hover:bg-green-50'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            <div className="animate-fade-in-up delay-400">
                <Input 
                label="সময় দেওয়ার প্রাপ্যতা" 
                value={formData.availability} 
                onChange={e => setFormData({...formData, availability: e.target.value})} 
                required 
                placeholder="যেমন: শুক্রবার, বিকেল বেলা, ইত্যাদি"
                />
            </div>

            <div className="pt-4 animate-fade-in-up delay-500">
                <Button type="submit" className="w-full text-lg py-4 shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all">আবেদন জমা দিন</Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
};

export default VolunteerPage;