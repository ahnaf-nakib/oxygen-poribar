import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Users, Calendar, ArrowRight, Activity, MapPin, Gift, Facebook } from 'lucide-react';
import { useAppContext } from '../App';
import { Button, Card, SectionTitle } from '../components/UI';
import { SEO } from '../components/SEO';

const Home: React.FC = () => {
  const { blogs, events } = useAppContext();
  const latestBlogs = blogs.slice(0, 3);
  const upcomingEvents = events.filter(e => e.status === 'Upcoming').slice(0, 2);

  return (
    <>
      <SEO 
        title="হোম" 
        description="অক্সিজেন পরিবার শেরপুর - মানবতার পাশে সবসময়। একটি স্বেচ্ছাসেবী সংগঠন যা শেরপুর, বাংলাদেশে সমাজসেবামূলক কাজ করে।" 
        keywords="oxygen poribar home, sherpur charity, bangladesh ngo, blood donation, social work"
      />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-brand-soft via-white to-blue-50 py-12 lg:py-20 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-30 pointer-events-none">
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-brand-green/20 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 right-0 w-64 h-64 bg-brand-blue/10 rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col-reverse lg:flex-row items-center gap-10 lg:gap-16">
            
            {/* Left Side: Buttons & Intro Text */}
            <div className="w-full lg:w-5/12 text-center lg:text-left flex flex-col gap-8">
              
              <div className="animate-fade-in-up">
                <span className="inline-block py-1 px-3 rounded-full bg-brand-green/10 text-brand-darkGreen text-sm font-semibold mb-4 border border-brand-green/20">
                  শেরপুর স্বেচ্ছাসেবী সংগঠন
                </span>
                <h1 className="text-4xl lg:text-6xl font-bold font-bengali text-gray-900 leading-tight mb-4">
                  মানবতার পাশে <br/><span className="text-brand-green">সবসময়</span>
                </h1>
                <p className="text-gray-600 font-bengali text-lg leading-relaxed max-w-lg mx-auto lg:mx-0">
                  অক্সিজেন পরিবার শেরপুর - সেবার হাত বাড়াই সবার জন্য। আপনার সহযোগিতায় আমরা গড়ব নতুন পৃথিবী।
                </p>
              </div>

              <div className="flex flex-col gap-4 w-full max-w-xs mx-auto lg:mx-0 animate-fade-in-up delay-100">
                <Link to="/activities" className="w-full">
                  <Button size="lg" icon={Activity} className="w-full justify-center text-lg py-4 shadow-xl shadow-brand-green/20 hover:scale-105 transition-transform bg-brand-green hover:bg-brand-darkGreen text-white">
                    আমাদের কার্যক্রম
                  </Button>
                </Link>
                <Link to="/members" className="w-full">
                  <Button variant="outline" size="lg" icon={Users} className="w-full justify-center text-lg py-4 bg-white border-2 border-brand-green text-brand-darkGreen hover:bg-green-50">
                    সদস্য হোন
                  </Button>
                </Link>
                <Link to="/donate" className="w-full">
                  <Button variant="secondary" size="lg" icon={Heart} className="w-full justify-center text-lg py-4 shadow-xl shadow-brand-blue/20 hover:scale-105 transition-transform bg-brand-blue hover:bg-brand-darkBlue text-white">
                    দান করুন
                  </Button>
                </Link>
              </div>
            </div>

            {/* Right Side: Banner Image */}
            <div className="w-full lg:w-7/12 animate-scale-in">
              <div className="relative group">
                <div className="absolute -inset-2 bg-gradient-to-r from-brand-green to-brand-blue rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
                <img 
                  src="https://i.ibb.co/3YfYZ44s/Gemini-Generated-Image-oblob5oblob5oblo.png" 
                  alt="Oxygen Poribar Banner" 
                  className="relative w-full h-auto rounded-2xl shadow-2xl border-4 border-white object-cover transform transition-transform duration-500 hover:scale-[1.01]"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* What We Do - Icons */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <SectionTitle title="আমরা যা করি" subtitle="আমাদের প্রধান কার্যক্রমসমূহ" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { icon: Gift, label: 'ঈদ উপহার বিতরণ', color: 'text-rose-500' },
              { icon: Users, label: 'শীতবস্ত্র বিতরণ', color: 'text-blue-500' },
              { icon: Activity, label: 'স্বাস্থ্য সেবা', color: 'text-green-500' },
              { icon: Calendar, label: 'সামাজিক সচেতনতা', color: 'text-purple-500' },
            ].map((item, idx) => (
              <div key={idx} className="p-6 rounded-xl bg-slate-50 hover:bg-white hover:shadow-lg transition-all border border-transparent hover:border-gray-100 group">
                <item.icon className={`w-12 h-12 mx-auto mb-4 ${item.color} group-hover:scale-110 transition-transform`} />
                <h3 className="font-bold text-gray-800 font-bengali">{item.label}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Activities */}
      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl font-bold font-bengali text-gray-800">সর্বশেষ কার্যক্রম</h2>
              <div className="h-1 w-20 bg-brand-green mt-2 rounded-full"></div>
            </div>
            <Link to="/activities" className="text-brand-green font-medium flex items-center hover:underline font-bengali">
              সব দেখুন <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {latestBlogs.map(blog => (
               <Card key={blog.id} className="flex flex-col h-full">
                 <div className="h-48 overflow-hidden relative">
                   <img src={blog.image} alt={blog.title} className="w-full h-full object-cover transition-transform duration-500 hover:scale-110" />
                   <span className="absolute top-2 right-2 bg-white/90 px-2 py-1 text-xs font-bold rounded text-gray-800 uppercase tracking-wider">{blog.category}</span>
                 </div>
                 <div className="p-6 flex flex-col flex-grow">
                   <div className="text-xs text-gray-500 mb-2 flex items-center gap-2">
                     <Calendar className="w-3 h-3" /> {blog.date}
                   </div>
                   <h3 className="text-xl font-bold mb-3 font-bengali line-clamp-2 text-gray-800 hover:text-brand-green transition-colors">{blog.title}</h3>
                   <p className="text-gray-600 text-sm font-bengali line-clamp-3 mb-4 flex-grow">{blog.description}</p>
                   <Link to="/activities" className="mt-auto text-brand-green text-sm font-bold uppercase tracking-wider hover:text-brand-darkGreen">বিস্তারিত পড়ুন</Link>
                 </div>
               </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events Alert Section */}
      {upcomingEvents.length > 0 && (
        <section className="py-12 bg-brand-green text-white">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div className="mb-6 md:mb-0">
                <h2 className="text-2xl font-bold font-bengali mb-2">আসন্ন ইভেন্ট</h2>
                <p className="opacity-90 font-bengali">আমাদের পরবর্তী কার্যক্রমে অংশগ্রহণ করুন</p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                {upcomingEvents.map(event => (
                  <div key={event.id} className="bg-white/10 backdrop-blur-sm p-4 rounded-lg border border-white/20">
                    <div className="flex items-center gap-3">
                      <div className="bg-white text-brand-green p-2 rounded font-bold text-center min-w-[50px]">
                         <span className="block text-xl">{event.date.split('-')[2]}</span>
                         <span className="text-xs uppercase">May</span> {/* Simplified date logic */}
                      </div>
                      <div>
                        <h4 className="font-bold font-bengali">{event.title}</h4>
                        <p className="text-xs opacity-80 flex items-center gap-1"><MapPin className="w-3 h-3"/> {event.location}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Facebook Group CTA Section */}
      <section className="py-10 bg-gradient-to-r from-blue-600 to-blue-800 text-white relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -mr-20 -mt-20"></div>
        <div className="absolute bottom-0 left-0 w-40 h-40 bg-white opacity-5 rounded-full -ml-10 -mb-10"></div>

        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-10">
            <div className="flex items-center gap-4">
              <div className="bg-white/10 p-3 rounded-full backdrop-blur-sm border border-white/20">
                <Facebook className="w-8 h-8 text-white" />
              </div>
              <div className="text-left">
                <h2 className="text-2xl font-bold font-bengali">ফেসবুকে যুক্ত হোন</h2>
                <p className="text-blue-100 font-bengali text-sm">আমাদের নিয়মিত আপডেটের জন্য</p>
              </div>
            </div>
            
            <a 
              href="https://www.facebook.com/groups/536041890761748" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <button className="bg-white text-blue-700 hover:bg-blue-50 font-bold py-3 px-8 rounded-full shadow-lg hover:shadow-white/20 transition-all duration-300 transform hover:-translate-y-0.5 flex items-center gap-2 text-base font-bengali">
                <Users className="w-5 h-5" />
                গ্রুপে জয়েন করুন
              </button>
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;