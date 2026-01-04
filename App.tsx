import React, { createContext, useContext, useEffect, useState } from 'react';
import { HashRouter, Routes, Route, Link, useLocation, Navigate } from 'react-router-dom';
import { Menu, X, Phone, Facebook, MapPin, Heart, Bell, LogIn, Send } from 'lucide-react';
import { BlogPost, Event, Member, Notice, ImpactStory, Volunteer, Donation } from './types';
import { loadData, saveData, LOGO_URL } from './services/data';
import { db } from './services/firebase';
import { collection, onSnapshot, setDoc, doc, deleteDoc, updateDoc } from 'firebase/firestore';
import Home from './pages/Home';
import Activities from './pages/Activities';
import MembersEvents from './pages/MembersEvents';
import AdminDashboard from './pages/AdminDashboard';
import ImpactStories from './pages/ImpactStories';
import Donate from './pages/Donate';
import VolunteerPage from './pages/Volunteer';
import { Button, SectionTitle, Input, Card } from './components/UI';
import { SEO } from './components/SEO';

// --- Context ---
interface AppContextType {
  blogs: BlogPost[];
  members: Member[];
  events: Event[];
  notices: Notice[];
  impactStories: ImpactStory[];
  volunteers: Volunteer[];
  donations: Donation[];
  isAdmin: boolean;
  login: (p: string) => boolean;
  logout: () => void;
  
  // Actions
  addBlog: (b: BlogPost) => void;
  deleteBlog: (id: string) => void;
  
  addMemberRequest: (m: Member) => void;
  addMember: (m: Member) => void; 
  updateMember: (m: Member) => void; 
  updateMemberStatus: (id: string, status: 'active' | 'pending') => void;
  deleteMember: (id: string) => void;
  
  addEvent: (e: Event) => void;
  deleteEvent: (id: string) => void;
  
  addNotice: (n: Notice) => void;
  updateNotice: (n: Notice) => void;
  deleteNotice: (id: string) => void;

  addImpactStory: (s: ImpactStory) => void;
  deleteImpactStory: (id: string) => void;

  addVolunteer: (v: Volunteer) => void;
  updateVolunteerStatus: (id: string, status: 'approved' | 'rejected') => void;

  addDonation: (d: Donation) => void;
}

export const AppContext = createContext<AppContextType | null>(null);

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error("useAppContext must be used within AppProvider");
  return context;
};

// --- App Component ---
const App: React.FC = () => {
  const [data, setData] = useState(loadData());
  const [isAdmin, setIsAdmin] = useState(false);

  // Sync with LocalStorage ONLY if Firebase is not connected
  useEffect(() => {
    if (!db) {
      saveData(data);
    }
  }, [data]);

  // Sync with Firebase if connected
  useEffect(() => {
    if (db) {
      console.log("Connected to Firebase Firestore");
      const unsubs: any[] = [];
      
      const collections = [
        { name: 'blogs', key: 'blogs' },
        { name: 'members', key: 'members' },
        { name: 'events', key: 'events' },
        { name: 'notices', key: 'notices' },
        { name: 'impactStories', key: 'impactStories' },
        { name: 'volunteers', key: 'volunteers' },
        { name: 'donations', key: 'donations' }
      ];

      collections.forEach(({ name, key }) => {
        // We add an error callback to onSnapshot to handle 'permission-denied' or other errors gracefully
        const unsub = onSnapshot(
          collection(db!, name), 
          (snapshot) => {
            const list = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
            setData(prev => ({ ...prev, [key]: list }));
          },
          (error) => {
            console.warn(`Firestore Access Error for '${name}':`, error.code);
            if (error.code === 'permission-denied') {
              console.info("Tip: Go to Firebase Console > Firestore > Rules and set 'allow read: if true;'");
            }
          }
        );
        unsubs.push(unsub);
      });

      return () => unsubs.forEach(unsub => unsub());
    }
  }, []);

  // Context Actions
  const login = (pass: string) => {
    // NOTE: In some local environments, process.env might not be loaded correctly.
    // We add a fallback to 'sherpur2100' to ensure you can login.
    let correctPass = 'sherpur2100';
    
    try {
      if (typeof process !== 'undefined' && process.env && process.env.ADMIN_PASSWORD) {
        correctPass = process.env.ADMIN_PASSWORD;
      }
    } catch (e) {
      // Ignore env errors
    }

    if (pass === correctPass) {
      setIsAdmin(true);
      return true;
    }
    return false;
  };
  const logout = () => setIsAdmin(false);

  // Helper for DB Operations
  const dbOp = async (collectionName: string, id: string, data: any, type: 'set' | 'update' | 'delete') => {
    if (db) {
      try {
        if (type === 'delete') {
          await deleteDoc(doc(db, collectionName, id));
        } else if (type === 'set') {
          await setDoc(doc(db, collectionName, id), data);
        } else if (type === 'update') {
          await updateDoc(doc(db, collectionName, id), data);
        }
      } catch (e) {
        console.error("Firebase Operation Error:", e);
        alert("অপারেশন ব্যর্থ হয়েছে। কনসোল চেক করুন বা এডমিন পারমিশন আছে কিনা দেখুন।");
      }
      return true;
    }
    return false;
  };

  // Actions
  const addBlog = (blog: BlogPost) => {
    if (db) { dbOp('blogs', blog.id, blog, 'set'); return; }
    setData({ ...data, blogs: [blog, ...data.blogs] });
  };
  const deleteBlog = (id: string) => {
    if (db) { dbOp('blogs', id, null, 'delete'); return; }
    setData({ ...data, blogs: data.blogs.filter((b: BlogPost) => b.id !== id) });
  };
  
  const addMemberRequest = (member: Member) => {
    if (db) { dbOp('members', member.id, member, 'set'); return; }
    setData({ ...data, members: [...data.members, member] });
  };
  const addMember = (member: Member) => {
    if (db) { dbOp('members', member.id, member, 'set'); return; }
    setData({ ...data, members: [...data.members, member] });
  };
  const updateMember = (member: Member) => {
    if (db) { dbOp('members', member.id, member, 'update'); return; }
    setData({ ...data, members: data.members.map((m: Member) => m.id === member.id ? member : m) });
  };
  const updateMemberStatus = (id: string, status: 'active' | 'pending') => {
    if (db) { dbOp('members', id, { status }, 'update'); return; }
    setData({ ...data, members: data.members.map((m: Member) => m.id === id ? { ...m, status } : m) });
  };
  const deleteMember = (id: string) => {
    if (db) { dbOp('members', id, null, 'delete'); return; }
    setData({ ...data, members: data.members.filter((m: Member) => m.id !== id) });
  };

  const addEvent = (event: Event) => {
    if (db) { dbOp('events', event.id, event, 'set'); return; }
    setData({ ...data, events: [event, ...data.events] });
  };
  const deleteEvent = (id: string) => {
    if (db) { dbOp('events', id, null, 'delete'); return; }
    setData({ ...data, events: data.events.filter((e: Event) => e.id !== id) });
  };

  const addNotice = (notice: Notice) => {
    if (db) { dbOp('notices', notice.id, notice, 'set'); return; }
    setData({ ...data, notices: [notice, ...data.notices] });
  };
  const updateNotice = (notice: Notice) => {
    if (db) { dbOp('notices', notice.id, notice, 'update'); return; }
    setData({ ...data, notices: data.notices.map((n: Notice) => n.id === notice.id ? notice : n) });
  };
  const deleteNotice = (id: string) => {
    if (db) { dbOp('notices', id, null, 'delete'); return; }
    setData({ ...data, notices: data.notices.filter((n: Notice) => n.id !== id) });
  };

  const addImpactStory = (story: ImpactStory) => {
    if (db) { dbOp('impactStories', story.id, story, 'set'); return; }
    setData({ ...data, impactStories: [story, ...data.impactStories] });
  };
  const deleteImpactStory = (id: string) => {
    if (db) { dbOp('impactStories', id, null, 'delete'); return; }
    setData({ ...data, impactStories: data.impactStories.filter((s: ImpactStory) => s.id !== id) });
  };

  const addVolunteer = (volunteer: Volunteer) => {
    if (db) { dbOp('volunteers', volunteer.id, volunteer, 'set'); return; }
    setData({ ...data, volunteers: [...data.volunteers, volunteer] });
  };
  const updateVolunteerStatus = (id: string, status: 'approved' | 'rejected') => {
    if (db) { dbOp('volunteers', id, { status }, 'update'); return; }
    setData({ ...data, volunteers: data.volunteers.map((v: Volunteer) => v.id === id ? { ...v, status } : v) });
  };

  const addDonation = (donation: Donation) => {
    if (db) { dbOp('donations', donation.id, donation, 'set'); return; }
    setData({ ...data, donations: [donation, ...data.donations] });
  };

  const value = {
    ...data,
    isAdmin,
    login,
    logout,
    addBlog, deleteBlog,
    addMemberRequest, addMember, updateMember, updateMemberStatus, deleteMember,
    addEvent, deleteEvent,
    addNotice, updateNotice, deleteNotice,
    addImpactStory, deleteImpactStory,
    addVolunteer, updateVolunteerStatus,
    addDonation
  };

  return (
    <AppContext.Provider value={value}>
      <HashRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/activities" element={<Activities />} />
            <Route path="/impact-stories" element={<ImpactStories />} />
            <Route path="/members" element={<MembersEvents />} />
            <Route path="/volunteer" element={<VolunteerPage />} />
            <Route path="/donate" element={<Donate />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route 
              path="/admin" 
              element={isAdmin ? <AdminDashboard /> : <Navigate to="/login" />} 
            />
          </Routes>
        </Layout>
      </HashRouter>
    </AppContext.Provider>
  );
};

// --- Layout Components ---

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { notices } = useAppContext();
  const activeNotice = notices.find(n => n.showOnHome);

  // Scroll to top on route change
  const location = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  return (
    <div className="min-h-screen flex flex-col font-sans bg-slate-50 text-gray-800">
      {/* Notice Bar */}
      {activeNotice && (
        <div className="bg-brand-blue text-white text-sm py-2 px-4 text-center relative overflow-hidden">
          <div className="container mx-auto flex items-center justify-center gap-2 animate-pulse">
             <Bell className="w-4 h-4" />
             <span className="font-bengali font-medium">{activeNotice.title}: {activeNotice.content}</span>
          </div>
        </div>
      )}
      
      <Header />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
    </div>
  );
};

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { isAdmin } = useAppContext();
  const location = useLocation();

  const links = [
    { name: 'হোম', path: '/' },
    { name: 'কার্যক্রম', path: '/activities' },
    { name: 'গল্প', path: '/impact-stories' },
    { name: 'সদস্য', path: '/members' },
    { name: 'স্বেচ্ছাসেবী', path: '/volunteer' },
    { name: 'আমাদের সম্পর্কে', path: '/about' },
  ];

  if (isAdmin) links.push({ name: 'ড্যাশবোর্ড', path: '/admin' });

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50 backdrop-blur-md bg-white/90">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
             <div className="relative">
                <div className="absolute inset-0 bg-brand-green/20 rounded-full scale-110 group-hover:scale-125 transition-transform duration-500"></div>
                <img src={LOGO_URL} alt="Oxygen Poribar Logo" className="h-12 w-12 rounded-full object-cover border-2 border-brand-green relative z-10" />
             </div>
             <div>
               <h1 className="text-xl font-bold font-bengali text-brand-darkGreen leading-tight group-hover:text-brand-green transition-colors">অক্সিজেন পরিবার</h1>
               <span className="text-xs text-brand-blue tracking-wider font-medium">SHERPUR</span>
             </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden xl:flex space-x-6 items-center">
            {links.map((link) => (
              <Link 
                key={link.path} 
                to={link.path}
                className={`text-sm font-medium transition-colors hover:text-brand-green font-bengali ${location.pathname === link.path ? 'text-brand-green' : 'text-gray-600'}`}
              >
                {link.name}
              </Link>
            ))}
            <Link to="/donate">
              <Button variant="primary" size="sm" icon={Heart} className="shadow-md shadow-brand-green/20 animate-pulse-slow hover:-translate-y-0.5 transition-transform">দান করুন</Button>
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <div className="xl:hidden flex items-center gap-4">
             <Link to="/donate" className="md:hidden">
                <Button variant="primary" size="sm">দান করুন</Button>
             </Link>
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600 hover:text-brand-green p-2">
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="xl:hidden bg-white border-t border-gray-100 animate-fade-in-up">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {links.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-brand-green hover:bg-green-50 font-bengali"
              >
                {link.name}
              </Link>
            ))}
             <Link to="/donate" onClick={() => setIsOpen(false)} className="block mt-4 w-full">
                <Button variant="primary" className="w-full justify-center">দান করুন</Button>
             </Link>
          </div>
        </div>
      )}
    </header>
  );
};

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
        <div>
           <div className="flex items-center gap-3 mb-6">
            <img src={LOGO_URL} alt="Oxygen Poribar Logo" className="h-12 w-12 rounded-full border-2 border-brand-green" />
            <div>
               <h3 className="text-xl font-bold font-bengali">অক্সিজেন পরিবার</h3>
               <p className="text-xs text-brand-green tracking-widest">SHERPUR</p>
            </div>
           </div>
           <p className="text-gray-400 text-sm leading-relaxed font-bengali max-w-sm">
             মানবতার সেবায় নিবেদিত প্রাণ। আমরা বিশ্বাস করি ক্ষুদ্র প্রচেষ্টাই বড় পরিবর্তন আনতে পারে। আমাদের সাথে থাকুন, মানুষের পাশে থাকুন।
           </p>
        </div>
        <div>
          <h4 className="text-lg font-bold mb-6 font-bengali text-brand-green border-b border-gray-800 pb-2 inline-block">যোগাযোগ</h4>
          <ul className="space-y-4 text-gray-400 text-sm">
            <li className="flex items-start gap-3"><MapPin className="w-5 h-5 text-gray-500 mt-0.5" /> <div>শেরপুর টাউন, শেরপুর সদর,<br/>শেরপুর, বাংলাদেশ</div></li>
            <li className="flex items-center gap-3"><Phone className="w-5 h-5 text-gray-500" /> +880 1XXX-XXXXXX</li>
            <li className="flex items-center gap-3">
              <Facebook className="w-5 h-5 text-gray-500" /> 
              <a href="https://www.facebook.com/OxygenPoribar" target="_blank" rel="noopener noreferrer" className="hover:text-brand-green transition-colors">facebook.com/OxygenPoribar</a>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="text-lg font-bold mb-6 font-bengali text-brand-green border-b border-gray-800 pb-2 inline-block">দ্রুত লিংক</h4>
          <ul className="space-y-3 text-gray-400 text-sm font-bengali">
            <li><Link to="/about" className="hover:text-white hover:pl-2 transition-all duration-300">আমাদের সম্পর্কে</Link></li>
            <li><Link to="/activities" className="hover:text-white hover:pl-2 transition-all duration-300">কার্যক্রম</Link></li>
            <li><Link to="/volunteer" className="hover:text-white hover:pl-2 transition-all duration-300">স্বেচ্ছাসেবী হোন</Link></li>
            <li><Link to="/donate" className="hover:text-white text-brand-green font-bold hover:pl-2 transition-all duration-300">দান করুন</Link></li>
            <li><Link to="/login" className="hover:text-white flex items-center gap-1 mt-4"><LogIn className="w-3 h-3"/> এডমিন লগইন</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-gray-800 pt-8 text-center text-xs text-gray-500">
        &copy; {new Date().getFullYear()} Oxygen Poribar Sherpur. All rights reserved.
      </div>
    </footer>
  );
}

// --- Minor Pages ---

const AboutPage: React.FC = () => (
  <div className="py-16 bg-white">
    <SEO 
      title="আমাদের সম্পর্কে" 
      description="অক্সিজেন পরিবার শেরপুর - একটি অলাভজনক স্বেচ্ছাসেবী সংগঠন। জানুন আমাদের লক্ষ্য, উদ্দেশ্য এবং কার্যক্রম সম্পর্কে।" 
      keywords="about oxygen poribar, mission, vision, NGO objectives"
    />
    <div className="container mx-auto px-4 max-w-4xl animate-fade-in-up">
      <SectionTitle title="আমাদের সম্পর্কে" subtitle="আমাদের লক্ষ্য ও উদ্দেশ্য" />
      <div className="prose lg:prose-xl mx-auto font-bengali text-gray-600 bg-slate-50 p-8 rounded-2xl border border-gray-100 shadow-sm">
        <p>
          অক্সিজেন পরিবার শেরপুর একটি অলাভজনক, অরাজনৈতিক স্বেচ্ছাসেবী সংগঠন। আমাদের মূল লক্ষ্য হলো সমাজের সুবিধাবঞ্চিত মানুষের পাশে দাঁড়ানো এবং একটি সুন্দর সমাজ গঠনে ভূমিকা রাখা।
        </p>
        <h3 className="text-brand-darkGreen mt-8 mb-4 font-bold text-2xl">আমাদের লক্ষ্য (Mission)</h3>
        <p>
          দরিদ্র ও অসহায় মানুষের মৌলিক চাহিদা পূরণে সহায়তা করা, শিক্ষা বিস্তারে কাজ করা এবং জরুরি প্রয়োজনে রক্তদান ও স্বাস্থ্যসেবা প্রদান করা।
        </p>
        <h3 className="text-brand-darkGreen mt-8 mb-4 font-bold text-2xl">আমাদের ভিশন (Vision)</h3>
        <p>
          একটি বৈষম্যহীন সমাজ যেখানে প্রতিটি মানুষ তার নূন্যতম অধিকার নিয়ে বাঁচতে পারবে।
        </p>
      </div>
    </div>
  </div>
);

const ContactPage: React.FC = () => (
  <div className="py-16 container mx-auto px-4">
    <SEO 
      title="যোগাযোগ" 
      description="যোগাযোগ করুন অক্সিজেন পরিবার শেরপুরের সাথে। ঠিকানা, ফোন নাম্বার এবং ইমেইল।" 
      keywords="contact oxygen poribar, sherpur ngo contact, phone number, address"
    />
    <SectionTitle title="যোগাযোগ করুন" />
    <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
      
      {/* Contact Form */}
      <Card className="p-8 md:p-10 border-t-4 border-t-brand-green animate-fade-in-up delay-100">
        <h3 className="text-2xl font-bold mb-6 font-bengali text-gray-800">বার্তা পাঠান</h3>
        <form className="space-y-5">
          <Input label="আপনার নাম" placeholder="নাম লিখুন" required />
          <Input label="ইমেইল" placeholder="ইমেইল ঠিকানা" type="email" required />
          <div className="group">
             <label className="block text-sm font-semibold text-gray-600 mb-2 font-bengali transition-colors group-focus-within:text-brand-green">আপনার বার্তা</label>
             <textarea 
               placeholder="আপনার বার্তা লিখুন..." 
               rows={4} 
               className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg shadow-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-green/20 focus:border-brand-green transition-all duration-300 font-bengali"
             ></textarea>
          </div>
          <Button type="button" className="w-full py-3 text-lg mt-2 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all" icon={Send}>পাঠান</Button>
        </form>
      </Card>

      {/* Info Card */}
      <div className="bg-gradient-to-br from-brand-darkGreen to-brand-green p-10 rounded-2xl text-white shadow-2xl flex flex-col justify-center animate-fade-in-up delay-200 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-40 h-40 bg-white opacity-5 rounded-full -mr-10 -mt-10"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-white opacity-5 rounded-full -ml-10 -mb-10"></div>
        
        <h3 className="text-2xl font-bold mb-8 font-bengali relative z-10">সরাসরি যোগাযোগ</h3>
        <div className="space-y-8 relative z-10">
          <div className="flex items-center gap-5">
            <div className="p-4 bg-white/10 backdrop-blur-md rounded-xl shadow-inner"><MapPin className="w-6 h-6"/></div>
            <div>
              <p className="font-bold text-lg opacity-90">অফিস</p>
              <p className="text-white/80">শেরপুর টাউন, শেরপুর সদর</p>
            </div>
          </div>
          <div className="flex items-center gap-5">
            <div className="p-4 bg-white/10 backdrop-blur-md rounded-xl shadow-inner"><Phone className="w-6 h-6"/></div>
            <div>
              <p className="font-bold text-lg opacity-90">ফোন</p>
              <p className="text-white/80">+880 17XX-XXXXXX</p>
            </div>
          </div>
          <div className="flex items-center gap-5">
            <div className="p-4 bg-white/10 backdrop-blur-md rounded-xl shadow-inner"><Facebook className="w-6 h-6"/></div>
            <div>
              <p className="font-bold text-lg opacity-90">সোশ্যাল মিডিয়া</p>
              <a href="https://www.facebook.com/OxygenPoribar" target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-white underline decoration-white/30 hover:decoration-white transition-all">আমাদের ফেসবুক পেজ</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const LoginPage: React.FC = () => {
  const [pass, setPass] = useState('');
  const [error, setError] = useState('');
  const { login, isAdmin } = useAppContext();

  if (isAdmin) return <Navigate to="/admin" />;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!login(pass)) {
      setError('ভুল পাসওয়ার্ড। আবার চেষ্টা করুন।');
    }
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-slate-50 p-4">
      <SEO title="এডমিন লগইন" description="অক্সিজেন পরিবার এডমিন প্যানেল লগইন" />
      <Card className="max-w-md w-full p-10 border-t-4 border-t-brand-green shadow-2xl animate-fade-in-up">
        <div className="text-center mb-8">
           <div className="w-20 h-20 bg-brand-soft rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-brand-green p-1">
             <img src={LOGO_URL} alt="Logo" className="w-full h-full rounded-full object-cover" />
           </div>
           <h2 className="text-3xl font-bold text-gray-800 font-bengali">এডমিন লগইন</h2>
           <p className="text-sm text-gray-500 mt-2">শুধুমাত্র অনুমোদিত ব্যবহারকারীদের জন্য</p>
        </div>
        
        <form onSubmit={handleLogin} className="space-y-6">
          <Input 
             label="পাসওয়ার্ড" 
             type="password" 
             value={pass}
             onChange={e => setPass(e.target.value)}
             placeholder="আপনার পাসওয়ার্ড দিন"
             className="text-center tracking-widest"
          />
          
          {error && <p className="text-red-500 text-sm text-center bg-red-50 py-2 rounded animate-pulse">{error}</p>}
          
          <Button type="submit" className="w-full py-3 shadow-lg hover:shadow-xl transition-all">লগইন</Button>
        </form>
      </Card>
    </div>
  );
};

export default App;