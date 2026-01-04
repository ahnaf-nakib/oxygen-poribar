import React, { useState } from 'react';
import { useAppContext } from '../App';
import { Button, Input, Card } from '../components/UI';
import { Trash2, Check, X, Plus, LogOut, LayoutDashboard, FileText, Users, Calendar, Bell, Heart, Star, BookOpen, Edit2, AlertCircle } from 'lucide-react';
import { BlogPost, Event, Notice, ImpactStory, Member } from '../types';

const AdminDashboard: React.FC = () => {
  const { 
    logout, 
    blogs, addBlog, deleteBlog, 
    members, addMember, updateMember, updateMemberStatus, deleteMember,
    events, addEvent, deleteEvent,
    notices, addNotice, updateNotice, deleteNotice,
    impactStories, addImpactStory, deleteImpactStory,
    volunteers, updateVolunteerStatus,
    donations
  } = useAppContext();
  
  const [activeTab, setActiveTab] = useState('overview');

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState<'blog' | 'story' | 'member' | 'notice' | null>(null);
  const [editingItem, setEditingItem] = useState<any>(null);

  const handleOpenModal = (type: 'blog' | 'story' | 'member' | 'notice', item?: any) => {
    setModalType(type);
    setEditingItem(item || null);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingItem(null);
    setModalType(null);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const data = Object.fromEntries(formData.entries());

    if (modalType === 'blog') {
        const newBlog: BlogPost = {
            id: editingItem?.id || Date.now().toString(),
            title: data.title as string,
            date: data.date as string,
            location: data.location as string,
            description: data.description as string,
            image: data.image as string || `https://picsum.photos/seed/${Date.now()}/800/600`,
            category: data.category as string
        };
        addBlog(newBlog); 
    } else if (modalType === 'story') {
        const newStory: ImpactStory = {
            id: editingItem?.id || Date.now().toString(),
            title: data.title as string,
            beneficiary: data.beneficiary as string,
            story: data.story as string,
            outcome: data.outcome as string,
            date: data.date as string,
            image: data.image as string || `https://picsum.photos/seed/${Date.now()}/800/600`
        };
        addImpactStory(newStory);
    } else if (modalType === 'member') {
        const newMember: Member = {
            id: editingItem?.id || Date.now().toString(),
            name: data.name as string,
            phone: data.phone as string,
            address: data.address as string,
            bloodGroup: data.bloodGroup as string,
            photo: data.photo as string || `https://picsum.photos/seed/${Date.now()}/200/200`,
            status: data.status as 'active' | 'pending',
            joinedDate: data.joinedDate as string || new Date().toISOString().split('T')[0]
        };
        if (editingItem) {
            updateMember(newMember);
        } else {
            addMember(newMember);
        }
    } else if (modalType === 'notice') {
        const newNotice: Notice = {
            id: editingItem?.id || Date.now().toString(),
            title: data.title as string,
            date: data.date as string,
            content: data.content as string,
            isImportant: data.isImportant === 'on',
            showOnHome: data.showOnHome === 'on'
        };
        if (editingItem) {
            updateNotice(newNotice);
        } else {
            addNotice(newNotice);
        }
    }
    handleCloseModal();
  };

  // Simple counters
  const stats = {
    blogs: blogs.length,
    members: members.length,
    pendingMembers: members.filter(m => m.status === 'pending').length,
    events: events.length,
    notices: notices.length,
    impactStories: impactStories.length,
    pendingVolunteers: volunteers.filter(v => v.status === 'pending').length,
    totalDonations: donations.reduce((acc, curr) => acc + curr.amount, 0)
  };

  const SidebarItem = ({ id, icon: Icon, label }: any) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors mb-1 ${activeTab === id ? 'bg-brand-green text-white shadow-md' : 'text-gray-600 hover:bg-gray-100'}`}
    >
      <Icon className="w-5 h-5" />
      <span className="font-medium font-bengali">{label}</span>
    </button>
  );

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col md:flex-row font-sans relative">
      
      {/* Modal Overlay */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4 backdrop-blur-sm animate-fade-in-up" style={{animationDuration: '0.2s'}}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto animate-scale-in">
            <div className="p-6 border-b flex justify-between items-center sticky top-0 bg-white z-10">
              <h3 className="text-xl font-bold font-bengali text-gray-800">
                 {editingItem ? 'তথ্য হালনাগাদ করুন' : 'নতুন যোগ করুন'}
              </h3>
              <button onClick={handleCloseModal} className="text-gray-500 hover:text-red-500 hover:bg-red-50 p-1 rounded-full transition-colors"><X /></button>
            </div>
            <form onSubmit={handleFormSubmit} className="p-6 space-y-4">
               
               {/* Blog Fields */}
               {modalType === 'blog' && (
                 <>
                   <Input label="শিরোনাম" name="title" required defaultValue={editingItem?.title} />
                   <div className="grid grid-cols-2 gap-4">
                      <Input label="তারিখ" name="date" type="date" required defaultValue={editingItem?.date} />
                      <Input label="ক্যাটাগরি" name="category" placeholder="ex: Health" required defaultValue={editingItem?.category} />
                   </div>
                   <Input label="লোকেশন" name="location" required defaultValue={editingItem?.location} />
                   <Input label="ছবির লিংক (URL)" name="image" placeholder="Leave empty for random" defaultValue={editingItem?.image} />
                   <div className="mb-5 group">
                     <label className="block text-sm font-semibold text-gray-600 mb-2 font-bengali transition-colors group-focus-within:text-brand-green">বিবরণ</label>
                     <textarea name="description" rows={4} className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg shadow-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-green/20 focus:border-brand-green transition-all duration-300 font-bengali" required defaultValue={editingItem?.description}></textarea>
                   </div>
                 </>
               )}

               {/* Impact Story Fields */}
               {modalType === 'story' && (
                 <>
                   <Input label="শিরোনাম" name="title" required defaultValue={editingItem?.title} />
                   <Input label="উপকারভোগীর নাম" name="beneficiary" required defaultValue={editingItem?.beneficiary} />
                   <Input label="তারিখ" name="date" type="date" required defaultValue={editingItem?.date} />
                   <Input label="ছবির লিংক (URL)" name="image" placeholder="Leave empty for random" defaultValue={editingItem?.image} />
                   <div className="mb-5 group">
                     <label className="block text-sm font-semibold text-gray-600 mb-2 font-bengali transition-colors group-focus-within:text-brand-green">গল্প</label>
                     <textarea name="story" rows={3} className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg shadow-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-green/20 focus:border-brand-green transition-all duration-300 font-bengali" required defaultValue={editingItem?.story}></textarea>
                   </div>
                   <div className="mb-5 group">
                     <label className="block text-sm font-semibold text-gray-600 mb-2 font-bengali transition-colors group-focus-within:text-brand-green">ফলাফল (Outcome)</label>
                     <textarea name="outcome" rows={2} className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg shadow-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-green/20 focus:border-brand-green transition-all duration-300 font-bengali" required defaultValue={editingItem?.outcome}></textarea>
                   </div>
                 </>
               )}

               {/* Member Fields */}
               {modalType === 'member' && (
                 <>
                   <Input label="নাম" name="name" required defaultValue={editingItem?.name} />
                   <div className="grid grid-cols-2 gap-4">
                      <Input label="ফোন" name="phone" required defaultValue={editingItem?.phone} />
                      <Input label="রক্তের গ্রুপ" name="bloodGroup" required defaultValue={editingItem?.bloodGroup} />
                   </div>
                   <Input label="ঠিকানা" name="address" required defaultValue={editingItem?.address} />
                   <div className="grid grid-cols-2 gap-4">
                     <Input label="যোগদানের তারিখ" name="joinedDate" type="date" defaultValue={editingItem?.joinedDate} />
                     <div className="mb-5 group">
                       <label className="block text-sm font-semibold text-gray-600 mb-2 font-bengali transition-colors group-focus-within:text-brand-green">স্ট্যাটাস</label>
                       <select name="status" className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg shadow-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-green/20 focus:border-brand-green transition-all duration-300" defaultValue={editingItem?.status || 'active'}>
                         <option value="active">Active</option>
                         <option value="pending">Pending</option>
                       </select>
                     </div>
                   </div>
                   <Input label="ছবির লিংক (URL)" name="photo" placeholder="Leave empty for random" defaultValue={editingItem?.photo} />
                 </>
               )}

               {/* Notice Fields */}
               {modalType === 'notice' && (
                 <>
                   <Input label="নোটিশ শিরোনাম" name="title" required defaultValue={editingItem?.title} />
                   <Input label="তারিখ" name="date" type="date" required defaultValue={editingItem?.date} />
                   <div className="mb-5 group">
                     <label className="block text-sm font-semibold text-gray-600 mb-2 font-bengali transition-colors group-focus-within:text-brand-green">বিস্তারিত</label>
                     <textarea name="content" rows={4} className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg shadow-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-green/20 focus:border-brand-green transition-all duration-300 font-bengali" required defaultValue={editingItem?.content}></textarea>
                   </div>
                   <div className="flex flex-col gap-3 mt-4 bg-gray-50 p-4 rounded-lg border border-gray-100">
                     <label className="flex items-center gap-3 cursor-pointer group">
                        <input type="checkbox" name="isImportant" defaultChecked={editingItem?.isImportant} className="w-5 h-5 text-brand-green rounded focus:ring-brand-green accent-brand-green" />
                        <span className="text-sm font-medium text-gray-700 group-hover:text-brand-green transition-colors">গুরুত্বপূর্ণ নোটিশ (Important)</span>
                     </label>
                     <label className="flex items-center gap-3 cursor-pointer group">
                        <input type="checkbox" name="showOnHome" defaultChecked={editingItem?.showOnHome} className="w-5 h-5 text-brand-green rounded focus:ring-brand-green accent-brand-green" />
                        <span className="text-sm font-medium text-gray-700 group-hover:text-brand-green transition-colors">হোমপেজে দেখান (Show on Home Banner)</span>
                     </label>
                   </div>
                 </>
               )}

               <div className="pt-6 flex gap-3">
                 <Button type="button" variant="outline" className="w-full" onClick={handleCloseModal}>বাতিল</Button>
                 <Button type="submit" className="w-full shadow-lg">সংরক্ষণ করুন</Button>
               </div>
            </form>
          </div>
        </div>
      )}

      {/* Sidebar */}
      <aside className="bg-white w-full md:w-64 border-r border-gray-200 flex flex-col h-auto md:h-screen sticky top-0 z-10">
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-xl font-bold text-gray-800">Admin Panel</h2>
          <p className="text-xs text-gray-500">Oxygen Poribar</p>
        </div>
        <div className="p-4 flex-grow overflow-y-auto">
          <SidebarItem id="overview" icon={LayoutDashboard} label="ড্যাশবোর্ড" />
          <SidebarItem id="blogs" icon={FileText} label="ব্লগ / কার্যক্রম" />
          <SidebarItem id="impact" icon={BookOpen} label="সাফল্যের গল্প" />
          <SidebarItem id="members" icon={Users} label="সদস্য" />
          <SidebarItem id="volunteers" icon={Star} label="স্বেচ্ছাসেবী" />
          <SidebarItem id="donations" icon={Heart} label="অনুদান" />
          <SidebarItem id="events" icon={Calendar} label="ইভেন্ট" />
          <SidebarItem id="notices" icon={Bell} label="নোটিশ" />
        </div>
        <div className="p-4 border-t border-gray-100">
          <button onClick={logout} className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-600 hover:bg-red-50 transition-colors">
            <LogOut className="w-5 h-5" />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow p-6 md:p-10 overflow-y-auto">
        
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 animate-fade-in-up">
             <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <p className="text-gray-500 text-sm">মোট অনুদান</p>
                <h3 className="text-3xl font-bold text-brand-green">৳{stats.totalDonations}</h3>
             </div>
             <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <p className="text-gray-500 text-sm">সদস্য আবেদন</p>
                <h3 className="text-3xl font-bold text-orange-500">{stats.pendingMembers}</h3>
             </div>
             <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <p className="text-gray-500 text-sm">স্বেচ্ছাসেবী আবেদন</p>
                <h3 className="text-3xl font-bold text-blue-500">{stats.pendingVolunteers}</h3>
             </div>
             <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <p className="text-gray-500 text-sm">মোট গল্প</p>
                <h3 className="text-3xl font-bold text-gray-800">{stats.impactStories}</h3>
             </div>
          </div>
        )}

        {/* --- NOTICES TAB --- */}
        {activeTab === 'notices' && (
           <div className="bg-white p-6 rounded-xl shadow-sm animate-fade-in-up">
             <div className="flex justify-between items-center mb-6">
               <h3 className="text-xl font-bold font-bengali">নোটিশ বোর্ড</h3>
               <Button onClick={() => handleOpenModal('notice')} size="sm" icon={Plus}>নতুন নোটিশ</Button>
             </div>
             
             <div className="space-y-4">
               {notices.length === 0 ? (
                 <div className="text-center py-10 text-gray-500">কোন নোটিশ নেই</div>
               ) : (
                 notices.map((notice) => (
                   <div key={notice.id} className={`p-4 rounded-lg border flex flex-col md:flex-row justify-between items-start md:items-center gap-4 ${notice.isImportant ? 'bg-red-50 border-red-200' : 'bg-white border-gray-100'}`}>
                     <div>
                       <div className="flex items-center gap-2 mb-1">
                         {notice.isImportant && <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded font-bold">Important</span>}
                         {notice.showOnHome && <span className="bg-blue-500 text-white text-xs px-2 py-0.5 rounded font-bold">Home Banner</span>}
                         <span className="text-xs text-gray-500">{notice.date}</span>
                       </div>
                       <h4 className="font-bold text-lg font-bengali text-gray-800">{notice.title}</h4>
                       <p className="text-gray-600 text-sm font-bengali mt-1">{notice.content}</p>
                     </div>
                     <div className="flex gap-2">
                       <button onClick={() => handleOpenModal('notice', notice)} className="p-2 text-blue-500 hover:bg-blue-50 rounded"><Edit2 size={18}/></button>
                       <button onClick={() => deleteNotice(notice.id)} className="p-2 text-red-500 hover:bg-red-50 rounded"><Trash2 size={18}/></button>
                     </div>
                   </div>
                 ))
               )}
             </div>
           </div>
        )}

        {/* --- MEMBERS TAB --- */}
        {activeTab === 'members' && (
           <div className="space-y-8 animate-fade-in-up">
             {/* Pending Requests */}
             {stats.pendingMembers > 0 && (
               <div className="bg-orange-50 p-6 rounded-xl border border-orange-200">
                 <h3 className="text-lg font-bold text-orange-800 mb-4 font-bengali">অপেক্ষমান সদস্য আবেদন ({stats.pendingMembers})</h3>
                 <div className="grid grid-cols-1 gap-4">
                   {members.filter(m => m.status === 'pending').map(m => (
                     <div key={m.id} className="bg-white p-4 rounded-lg shadow-sm flex items-center justify-between">
                       <div className="flex items-center gap-4">
                         <img src={m.photo} className="w-12 h-12 rounded-full" alt="" />
                         <div>
                           <p className="font-bold">{m.name}</p>
                           <p className="text-xs text-gray-500">{m.phone} | {m.bloodGroup}</p>
                         </div>
                       </div>
                       <div className="flex gap-2">
                         <button onClick={() => updateMemberStatus(m.id, 'active')} className="p-2 bg-green-100 text-green-600 rounded hover:bg-green-200"><Check size={18} /></button>
                         <button onClick={() => deleteMember(m.id)} className="p-2 bg-red-100 text-red-600 rounded hover:bg-red-200"><X size={18} /></button>
                       </div>
                     </div>
                   ))}
                 </div>
               </div>
             )}

             {/* Active Members */}
             <div className="bg-white p-6 rounded-xl shadow-sm">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-bold font-bengali">সকল সদস্য</h3>
                  <Button size="sm" icon={Plus} onClick={() => handleOpenModal('member')}>নতুন সদস্য</Button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm text-gray-600">
                    <thead className="bg-gray-50 border-b">
                      <tr>
                        <th className="p-3">নাম</th>
                        <th className="p-3">ফোন</th>
                        <th className="p-3">রক্তের গ্রুপ</th>
                        <th className="p-3">ঠিকানা</th>
                        <th className="p-3">একশন</th>
                      </tr>
                    </thead>
                    <tbody>
                      {members.filter(m => m.status === 'active').map(m => (
                        <tr key={m.id} className="border-b hover:bg-gray-50">
                          <td className="p-3 font-medium text-gray-800">{m.name}</td>
                          <td className="p-3">{m.phone}</td>
                          <td className="p-3">{m.bloodGroup}</td>
                          <td className="p-3">{m.address}</td>
                          <td className="p-3 flex gap-2">
                            <button onClick={() => handleOpenModal('member', m)} className="text-blue-500 hover:text-blue-700"><Edit2 size={16} /></button>
                            <button onClick={() => deleteMember(m.id)} className="text-red-500 hover:text-red-700"><Trash2 size={16} /></button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
             </div>
           </div>
        )}

        {/* --- VOLUNTEERS TAB --- */}
        {activeTab === 'volunteers' && (
           <div className="space-y-8 animate-fade-in-up">
             {/* Pending Volunteers */}
             {stats.pendingVolunteers > 0 && (
               <div className="bg-blue-50 p-6 rounded-xl border border-blue-200">
                 <h3 className="text-lg font-bold text-blue-800 mb-4 font-bengali">নতুন স্বেচ্ছাসেবী আবেদন ({stats.pendingVolunteers})</h3>
                 <div className="grid grid-cols-1 gap-4">
                   {volunteers.filter(v => v.status === 'pending').map(v => (
                     <div key={v.id} className="bg-white p-4 rounded-lg shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                       <div>
                         <p className="font-bold text-lg">{v.name}</p>
                         <p className="text-sm text-gray-600">{v.email} | {v.phone}</p>
                         <div className="mt-1 flex flex-wrap gap-1">
                            {v.interests.map(i => <span key={i} className="text-xs bg-gray-100 px-2 py-1 rounded">{i}</span>)}
                         </div>
                         <p className="text-xs text-gray-500 mt-1">সময়: {v.availability}</p>
                       </div>
                       <div className="flex gap-2">
                         <Button size="sm" onClick={() => updateVolunteerStatus(v.id, 'approved')} icon={Check}>Approve</Button>
                         <Button size="sm" variant="danger" onClick={() => updateVolunteerStatus(v.id, 'rejected')} icon={X}>Reject</Button>
                       </div>
                     </div>
                   ))}
                 </div>
               </div>
             )}

             {/* Approved Volunteers List */}
             <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="text-lg font-bold mb-4 font-bengali">স্বেচ্ছাসেবী তালিকা</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm text-gray-600">
                    <thead className="bg-gray-50 border-b">
                      <tr>
                        <th className="p-3">নাম</th>
                        <th className="p-3">ইমেইল/ফোন</th>
                        <th className="p-3">আগ্রহ</th>
                        <th className="p-3">অবস্থা</th>
                      </tr>
                    </thead>
                    <tbody>
                      {volunteers.filter(v => v.status !== 'pending').map(v => (
                        <tr key={v.id} className="border-b hover:bg-gray-50">
                          <td className="p-3 font-medium text-gray-800">{v.name}</td>
                          <td className="p-3">{v.email}<br/>{v.phone}</td>
                          <td className="p-3 text-xs">{v.interests.join(', ')}</td>
                          <td className="p-3">
                            <span className={`px-2 py-1 rounded text-xs font-bold uppercase ${v.status === 'approved' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>{v.status}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
             </div>
           </div>
        )}

        {/* --- DONATIONS TAB --- */}
        {activeTab === 'donations' && (
           <div className="bg-white p-6 rounded-xl shadow-sm animate-fade-in-up">
              <h3 className="text-lg font-bold mb-4 font-bengali">অনুদান ইতিহাস</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm text-gray-600">
                  <thead className="bg-gray-50 border-b">
                    <tr>
                      <th className="p-3">তারিখ</th>
                      <th className="p-3">দাতা</th>
                      <th className="p-3">ধরণ</th>
                      <th className="p-3 text-right">পরিমাণ</th>
                    </tr>
                  </thead>
                  <tbody>
                    {donations.map(d => (
                      <tr key={d.id} className="border-b hover:bg-gray-50">
                        <td className="p-3">{d.date}</td>
                        <td className="p-3 font-medium">{d.donorName}</td>
                        <td className="p-3 capitalize">{d.frequency}</td>
                        <td className="p-3 text-right font-bold text-gray-800">৳{d.amount}</td>
                      </tr>
                    ))}
                    {donations.length === 0 && (
                      <tr><td colSpan={4} className="p-4 text-center text-gray-400">কোন তথ্য পাওয়া যায়নি</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
           </div>
        )}

        {/* --- IMPACT STORIES TAB --- */}
        {activeTab === 'impact' && (
          <div className="space-y-6 animate-fade-in-up">
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-bold font-bengali">সাফল্যের গল্প</h3>
              <Button onClick={() => handleOpenModal('story')} size="sm" icon={Plus}>নতুন যোগ করুন</Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {impactStories.map(story => (
                <div key={story.id} className="bg-white rounded-lg shadow-sm border p-4 relative group">
                  <div className="flex gap-4">
                    <img src={story.image} className="w-24 h-24 object-cover rounded" alt="" />
                    <div>
                      <h4 className="font-bold">{story.title}</h4>
                      <p className="text-xs text-gray-500 mb-1">Beneficiary: {story.beneficiary}</p>
                      <p className="text-sm text-gray-600 line-clamp-2">{story.story}</p>
                    </div>
                  </div>
                  <button onClick={() => deleteImpactStory(story.id)} className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded opacity-0 group-hover:opacity-100 transition-opacity">
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* --- BLOGS TAB --- */}
        {activeTab === 'blogs' && (
          <div className="space-y-6 animate-fade-in-up">
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-bold font-bengali">কার্যক্রম তালিকা</h3>
              <Button onClick={() => handleOpenModal('blog')} size="sm" icon={Plus}>নতুন যোগ করুন</Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {blogs.map(blog => (
                <div key={blog.id} className="bg-white rounded-lg shadow-sm border overflow-hidden relative group">
                  <img src={blog.image} className="w-full h-32 object-cover" alt="" />
                  <div className="p-4">
                    <h4 className="font-bold truncate">{blog.title}</h4>
                    <p className="text-xs text-gray-500 mb-2">{blog.date}</p>
                    <button onClick={() => deleteBlog(blog.id)} className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded opacity-0 group-hover:opacity-100 transition-opacity">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* --- EVENTS TAB --- */}
        {activeTab === 'events' && (
           <div className="bg-white p-6 rounded-xl shadow-sm text-center py-20 animate-fade-in-up">
             <div className="mx-auto w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4 text-gray-400">
               <Calendar />
             </div>
             <h3 className="text-lg font-bold text-gray-800 mb-2">Manage Events</h3>
             <Button onClick={() => {
                  addEvent({ id: Date.now().toString(), title: 'New Event', date: '2024-12-01', location: 'Sherpur', status: 'Upcoming', description: 'Sample Event' });
             }}>Add Mock Event</Button>
             
             <div className="mt-8 text-left max-w-lg mx-auto space-y-2">
                {events.map((item: any) => (
                  <div key={item.id} className="p-3 border rounded flex justify-between items-center">
                    <span>{item.title}</span>
                    <button onClick={() => deleteEvent(item.id)} className="text-red-500"><Trash2 size={16}/></button>
                  </div>
                ))}
             </div>
           </div>
        )}

      </main>
    </div>
  );
};

export default AdminDashboard;