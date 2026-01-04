import React, { useState } from 'react';
import { useAppContext } from '../App';
import { Card, SectionTitle, Button, Input } from '../components/UI';
import { Heart, Lock, CheckCircle, CreditCard, ChevronLeft, ChevronRight } from 'lucide-react';
import { Donation } from '../types';
import { SEO } from '../components/SEO';

const Donate: React.FC = () => {
  const { addDonation } = useAppContext();
  const [amount, setAmount] = useState<number | ''>(500);
  const [customAmount, setCustomAmount] = useState('');
  const [frequency, setFrequency] = useState<'one-time' | 'monthly'>('one-time');
  const [donorInfo, setDonorInfo] = useState({ name: '', email: '' });
  const [step, setStep] = useState(1); // 1: Amount, 2: Info, 3: Success

  const predefinedAmounts = [100, 500, 1000, 5000];

  const handleAmountSelect = (val: number) => {
    setAmount(val);
    setCustomAmount('');
  };

  const handleCustomAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCustomAmount(e.target.value);
    setAmount('');
  };

  const handleDonate = (e: React.FormEvent) => {
    e.preventDefault();
    const finalAmount = customAmount ? parseInt(customAmount) : (amount as number);
    
    if (!finalAmount || finalAmount <= 0) {
      alert("Please enter a valid amount");
      return;
    }

    const donation: Donation = {
      id: Date.now().toString(),
      amount: finalAmount,
      frequency,
      donorName: donorInfo.name || 'Anonymous',
      date: new Date().toISOString().split('T')[0]
    };

    addDonation(donation);
    setStep(3);
  };

  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <SEO 
        title="দান করুন" 
        description="মানবতার সেবায় এগিয়ে আসুন। আপনার অনুদান অক্সিজেন পরিবার শেরপুরের কার্যক্রমকে আরও গতিশীল করবে।" 
        keywords="donate to ngo, charity donation bangladesh, donate oxygen poribar, help poor"
      />
      <div className="container mx-auto px-4 max-w-3xl">
        <SectionTitle title="দান করুন" subtitle="আপনার অনুদান আমাদের কার্যক্রমকে এগিয়ে নিতে সাহায্য করে" />

        <Card className="p-8 md:p-12 border-t-4 border-t-brand-green shadow-xl relative overflow-hidden">
          {step === 1 && (
            <div className="animate-fade-in-up">
              <div className="flex justify-center gap-4 mb-10">
                <button 
                  onClick={() => setFrequency('one-time')}
                  className={`px-8 py-3 rounded-full font-bold transition-all duration-300 transform ${frequency === 'one-time' ? 'bg-brand-green text-white shadow-lg scale-105' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                >
                  এককালীন
                </button>
                <button 
                  onClick={() => setFrequency('monthly')}
                  className={`px-8 py-3 rounded-full font-bold transition-all duration-300 transform ${frequency === 'monthly' ? 'bg-brand-green text-white shadow-lg scale-105' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                >
                  মাসিক
                </button>
              </div>

              <p className="text-gray-800 font-bold mb-6 text-center text-lg font-bengali">পরিমাণ নির্বাচন করুন (BDT)</p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                {predefinedAmounts.map((amt, idx) => (
                  <button
                    key={amt}
                    onClick={() => handleAmountSelect(amt)}
                    className={`py-6 rounded-2xl border-2 font-bold text-2xl transition-all duration-300 animate-fade-in-up ${amount === amt ? 'border-brand-green bg-green-50 text-brand-green shadow-inner transform scale-105' : 'border-gray-100 hover:border-brand-green/50 hover:bg-white bg-slate-50 text-gray-600'}`}
                    style={{ animationDelay: `${idx * 100}ms` }}
                  >
                    ৳{amt}
                  </button>
                ))}
              </div>

              <div className="mb-10 animate-fade-in-up delay-400">
                <label className="block text-sm font-bold text-gray-700 mb-2 font-bengali">অন্যান্য পরিমাণ</label>
                <div className="relative">
                   <span className="absolute left-4 top-3.5 text-gray-400 font-bold">৳</span>
                   <input 
                    type="number" 
                    value={customAmount}
                    onChange={handleCustomAmountChange}
                    placeholder="Enter amount"
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-brand-green/30 focus:border-brand-green outline-none transition-all font-bold text-lg text-gray-800"
                  />
                </div>
              </div>

              <Button onClick={() => setStep(2)} className="w-full py-4 text-lg shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all" icon={Heart}>এগিয়ে যান</Button>
            </div>
          )}

          {step === 2 && (
            <form onSubmit={handleDonate} className="animate-fade-in-up space-y-8">
              <div className="text-center mb-8 border-b border-gray-100 pb-6">
                <p className="text-gray-500 font-medium">You are donating</p>
                <h3 className="text-4xl font-bold text-brand-green mt-2">৳{customAmount || amount} <span className="text-sm text-gray-400 font-normal">/{frequency}</span></h3>
              </div>

              <div className="space-y-6">
                <Input 
                  label="আপনার নাম (ঐচ্ছিক)" 
                  value={donorInfo.name} 
                  onChange={e => setDonorInfo({...donorInfo, name: e.target.value})} 
                  placeholder="আপনার নাম লিখুন"
                />
                <Input 
                  label="ইমেইল" 
                  type="email" 
                  required
                  value={donorInfo.email} 
                  onChange={e => setDonorInfo({...donorInfo, email: e.target.value})} 
                  placeholder="আপনার ইমেইল ঠিকানা"
                />
              </div>

              {/* Mock Payment Gateway UI */}
              <div className="bg-slate-50 p-6 rounded-xl border border-gray-200 mt-8 relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                   <CreditCard className="w-24 h-24" />
                </div>
                <div className="flex items-center gap-2 mb-4 text-gray-800 font-bold relative z-10">
                  <CreditCard className="w-5 h-5 text-brand-green"/> Payment Details
                </div>
                <div className="space-y-4 relative z-10">
                  <input placeholder="Card Number" className="w-full p-3 border rounded-lg bg-white shadow-sm font-mono text-sm" disabled value="4242 4242 4242 4242 (Mock)" />
                  <div className="grid grid-cols-2 gap-4">
                    <input placeholder="MM/YY" className="w-full p-3 border rounded-lg bg-white shadow-sm font-mono text-sm" disabled value="12/25" />
                    <input placeholder="CVC" className="w-full p-3 border rounded-lg bg-white shadow-sm font-mono text-sm" disabled value="123" />
                  </div>
                </div>
                <div className="flex items-center gap-2 mt-5 text-xs text-green-700 font-bold bg-green-100/50 p-2 rounded relative z-10">
                  <Lock className="w-3 h-3"/> SSL Encrypted. PCI Compliant Secure Transaction.
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                <Button type="button" variant="outline" onClick={() => setStep(1)} className="w-1/3 border-gray-300 text-gray-600 hover:bg-gray-50"><ChevronLeft className="w-4 h-4 mr-1"/> পেছনে</Button>
                <Button type="submit" className="w-2/3 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all">পেমেন্ট সম্পন্ন করুন</Button>
              </div>
            </form>
          )}

          {step === 3 && (
            <div className="text-center py-12 animate-scale-in">
              <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8 animate-pulse">
                <CheckCircle className="w-12 h-12 text-brand-green" />
              </div>
              <h2 className="text-3xl font-bold text-gray-800 mb-4 font-bengali">ধন্যবাদ!</h2>
              <p className="text-gray-600 mb-10 text-lg max-w-md mx-auto">আপনার অনুদান সফলভাবে গৃহীত হয়েছে। আপনার সহযোগিতার জন্য আমরা আন্তরিকভাবে কৃতজ্ঞ।</p>
              <Button onClick={() => { setStep(1); setAmount(500); setDonorInfo({name:'', email:''}); }} className="px-8 py-3">আরও দান করুন</Button>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
};

export default Donate;