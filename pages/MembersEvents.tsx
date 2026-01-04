import React, { useState } from 'react';
import { useAppContext } from '../App';
import { Card, SectionTitle, Button, Input } from '../components/UI';
import { Droplet, Phone, MapPin, Calendar, Clock, UserPlus, Camera, Upload } from 'lucide-react';
import { Member } from '../types';
import { SEO } from '../components/SEO';

const MembersEvents: React.FC = () => {
  const { members, events, addMemberRequest } = useAppContext();
  const [activeTab, setActiveTab] = useState<'members' | 'events'>('members');

  // Member Form State
  const [newMember, setNewMember] = useState({ name: '', phone: '', address: '', bloodGroup: '' });
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const activeMembers = members.filter(m => m.status === 'active');

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleMemberSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const memberRequest: Member = {
      id: Date.now().toString(),
      ...newMember,
      // Use uploaded photo or fallback to random if they didn't upload (though UI encourages it)
      photo: photoPreview || `https://picsum.photos/seed/${Date.now()}/200/200`,
      status: 'pending',
      joinedDate: new Date().toISOString().split('T')[0]
    };
    addMemberRequest(memberRequest);
    setSubmitted(true);
    setNewMember({ name: '', phone: '', address: '', bloodGroup: '' });
    setPhotoPreview(null);
  };

  return (
    <div className="py-12 bg-white min-h-screen">
      <SEO 
        title={activeTab === 'members' ? "সদস্যবৃন্দ" : "ইভেন্ট ও নোটিশ"} 
        description="অক্সিজেন পরিবার শেরপুরের সদস্য তালিকা এবং আসন্ন ইভেন্টসমূহ। আমাদের সাথে যুক্ত হোন এবং মানবতার সেবায় কাজ করুন।" 
        keywords="members list, join ngo, oxygen poribar events, upcoming events, blood donors list sherpur"
      />
      <div className="container mx-auto px-4">
        
        {/* Toggle */}
        <div className="flex justify-center mb-12 animate-fade-in-up">
          <div className="bg-slate-100 p-1.5 rounded-xl inline-flex shadow-inner">
            <button 
              onClick={() => setActiveTab('members')}
              className={`px-8 py-3 rounded-lg font-bold font-bengali transition-all duration-300 ${activeTab === 'members' ? 'bg-white text-brand-green shadow-md scale-105' : 'text-gray-500 hover:text-gray-700'}`}
            >
              সদস্য তালিকা
            </button>
            <button 
              onClick={() => setActiveTab('events')}
              className={`px-8 py-3 rounded-lg font-bold font-bengali transition-all duration-300 ${activeTab === 'events' ? 'bg-white text-brand-green shadow-md scale-105' : 'text-gray-500 hover:text-gray-700'}`}
            >
              ইভেন্টসমূহ
            </button>
          </div>
        </div>

        {activeTab === 'members' && (
          <div className="animate-fade-in-up">
             <SectionTitle title="আমাদের সদস্যবৃন্দ" subtitle="অক্সিজেন পরিবারের গর্বিত সদস্যরা" />
             
             {/* Member Grid */}
             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
               {activeMembers.map((member, idx) => (
                 <Card key={member.id} className="text-center p-6 border-t-4 border-t-brand-green flex flex-col items-center h-full group hover:-translate-y-2 transition-transform duration-300">
                   <div className="w-24 h-24 rounded-full p-1 border-2 border-brand-green/30 mb-4 group-hover:border-brand-green transition-colors">
                      <img src={member.photo} alt={member.name} className="w-full h-full rounded-full object-cover" />
                   </div>
                   <h3 className="text-xl font-bold font-bengali text-gray-800 mb-1">{member.name}</h3>
                   <div className="flex items-center justify-center gap-1 text-red-500 text-sm font-bold bg-red-50 px-3 py-1 rounded-full mb-4">
                     <Droplet className="w-3 h-3 fill-current" /> {member.bloodGroup}
                   </div>
                   <div className="text-sm text-gray-500 space-y-2 mb-6 flex-grow w-full border-t border-gray-50 pt-4">
                     <p className="flex items-center justify-center gap-2"><MapPin className="w-3.5 h-3.5"/> {member.address}</p>
                     <p className="flex items-center justify-center gap-2"><Phone className="w-3.5 h-3.5"/> {member.phone}</p>
                   </div>
                   
                   {/* Call Button */}
                   <a 
                     href={`tel:${member.phone}`}
                     className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-brand-soft text-brand-darkGreen border border-brand-green/20 rounded-lg text-sm font-bold hover:bg-brand-green hover:text-white transition-all duration-300 group-hover:shadow-md"
                   >
                     <Phone className="w-4 h-4" /> কল করুন
                   </a>
                 </Card>
               ))}
             </div>

             {/* Join Form */}
             <div className="max-w-3xl mx-auto">
               <div className="bg-gradient-to-br from-brand-soft to-white rounded-3xl p-8 md:p-12 border border-brand-green/20 shadow-xl relative overflow-hidden">
                 {/* Decorative background circle */}
                 <div className="absolute -top-20 -right-20 w-64 h-64 bg-brand-green/5 rounded-full blur-3xl"></div>
                 
                 <div className="text-center mb-8 relative z-10">
                   <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-md mx-auto mb-4 text-brand-green">
                      <UserPlus className="w-8 h-8" />
                   </div>
                   <h3 className="text-3xl font-bold font-bengali text-brand-darkGreen">সদস্য হতে ইচ্ছুক?</h3>
                   <p className="text-gray-600 mt-2 font-bengali">নিচের ফর্মটি পূরণ করুন, আমরা আপনার সাথে যোগাযোগ করব।</p>
                 </div>
                 
                 {submitted ? (
                   <div className="text-center p-8 bg-white/80 backdrop-blur rounded-2xl border-2 border-brand-green/30 animate-scale-in">
                     <h4 className="text-2xl font-bold text-brand-green mb-2">ধন্যবাদ!</h4>
                     <p className="text-gray-700 font-medium">আপনার আবেদন গ্রহণ করা হয়েছে। এডমিন অনুমোদনের পর আপনি তালিকাভুক্ত হবেন।</p>
                     <Button variant="outline" size="sm" className="mt-6" onClick={() => setSubmitted(false)}>নতুন আবেদন</Button>
                   </div>
                 ) : (
                   <form onSubmit={handleMemberSubmit} className="space-y-4 relative z-10">
                     
                     {/* Photo Upload Section */}
                     <div className="flex flex-col items-center justify-center mb-8 animate-fade-in-up">
                       <div className="relative w-32 h-32 mb-3 group">
                         <div className={`w-full h-full rounded-full border-4 border-white shadow-lg overflow-hidden flex items-center justify-center bg-gray-100 ${!photoPreview ? 'animate-pulse' : ''}`}>
                            {photoPreview ? (
                              <img src={photoPreview} alt="Preview" className="w-full h-full object-cover" />
                            ) : (
                              <Camera className="w-10 h-10 text-gray-300" />
                            )}
                         </div>
                         <label 
                           htmlFor="photo-upload" 
                           className="absolute bottom-0 right-0 bg-brand-green text-white p-2.5 rounded-full cursor-pointer hover:bg-brand-darkGreen shadow-md transition-transform hover:scale-110 active:scale-95"
                           title="ছবি আপলোড করুন"
                         >
                           <Upload className="w-5 h-5" />
                         </label>
                         <input 
                           id="photo-upload" 
                           type="file" 
                           accept="image/*" 
                           onChange={handleImageChange} 
                           className="hidden" 
                         />
                       </div>
                       <p className="text-sm font-bengali text-gray-500 font-medium">আপনার ছবি আপলোড করুন</p>
                     </div>

                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in-up delay-100">
                       <Input 
                         label="নাম" 
                         value={newMember.name}
                         onChange={e => setNewMember({...newMember, name: e.target.value})}
                         required
                         placeholder="আপনার নাম"
                         className="bg-white"
                       />
                       <Input 
                         label="রক্তের গ্রুপ" 
                         value={newMember.bloodGroup}
                         onChange={e => setNewMember({...newMember, bloodGroup: e.target.value})}
                         placeholder="যেমন: B+"
                         required
                         className="bg-white"
                       />
                     </div>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in-up delay-200">
                       <Input 
                         label="ফোন নাম্বার" 
                         value={newMember.phone}
                         onChange={e => setNewMember({...newMember, phone: e.target.value})}
                         required
                         placeholder="017XXXXXXXX"
                         className="bg-white"
                       />
                       <Input 
                         label="ঠিকানা" 
                         value={newMember.address}
                         onChange={e => setNewMember({...newMember, address: e.target.value})}
                         required
                         placeholder="আপনার ঠিকানা"
                         className="bg-white"
                       />
                     </div>
                     <div className="pt-4 animate-fade-in-up delay-300">
                        <Button type="submit" className="w-full py-4 text-lg shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all">আবেদন করুন</Button>
                     </div>
                   </form>
                 )}
               </div>
             </div>
          </div>
        )}

        {activeTab === 'events' && (
          <div className="animate-fade-in-up max-w-4xl mx-auto">
            <SectionTitle title="ইভেন্ট ও নোটিশ" subtitle="আমাদের কার্যক্রমের সময়সূচী" />
            
            <div className="space-y-6">
              {events.map((event, index) => (
                <div 
                  key={event.id} 
                  className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-shadow border border-gray-100 overflow-hidden flex flex-col md:flex-row group animate-fade-in-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className={`md:w-40 bg-gray-50 flex flex-col items-center justify-center p-6 border-r border-gray-100 group-hover:bg-brand-soft transition-colors duration-300`}>
                    <span className="text-4xl font-bold text-gray-800 group-hover:text-brand-green transition-colors">{event.date.split('-')[2]}</span>
                    <span className="uppercase text-sm font-bold text-gray-500 tracking-wider mt-1">Month</span>
                  </div>
                  <div className="p-8 flex-grow">
                     <div className="flex justify-between items-start mb-3">
                       <h3 className="text-2xl font-bold font-bengali text-gray-800 group-hover:text-brand-green transition-colors">{event.title}</h3>
                       <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${event.status === 'Upcoming' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                         {event.status}
                       </span>
                     </div>
                     <p className="text-gray-600 mb-6 font-bengali leading-relaxed">{event.description}</p>
                     <div className="flex flex-wrap items-center gap-6 text-sm text-gray-500 font-medium">
                       <span className="flex items-center gap-2"><Clock className="w-4 h-4 text-brand-blue"/> 10:00 AM</span>
                       <span className="flex items-center gap-2"><MapPin className="w-4 h-4 text-brand-green"/> {event.location}</span>
                     </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default MembersEvents;