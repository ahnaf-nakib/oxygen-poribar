import { BlogPost, Event, Member, Notice, ImpactStory, Volunteer, Donation } from '../types';

export const LOGO_URL = 'https://i.ibb.co/7JWtT4d6/183197091-3991565474270990-8294491340823583003-n-1.jpg';

export const INITIAL_BLOGS: BlogPost[] = [
  {
    id: '1',
    title: 'শীতবস্ত্র বিতরণ ২০২৩',
    date: '2023-12-15',
    location: 'শেরপুর সদর',
    category: 'Relief',
    description: 'আমরা ৫০০ এর অধিক দরিদ্র পরিবারের মাঝে শীতবস্ত্র বিতরণ করেছি। এই শীতে কেউ যেন কষ্টে না থাকে।',
    image: 'https://picsum.photos/seed/relief/800/600'
  },
  {
    id: '2',
    title: 'বিনামূল্যে রক্তদান কর্মসূচি',
    date: '2024-01-20',
    location: 'জেলা হাসপাতাল প্রাঙ্গণ',
    category: 'Health',
    description: 'আমাদের স্বেচ্ছাসেবকদের মাধ্যমে ১০০ ব্যাগ রক্ত সংগ্রহ করা হয়েছে। মানবতার সেবায় রক্তদান মহৎ কাজ।',
    image: 'https://picsum.photos/seed/blood/800/600'
  },
  {
    id: '3',
    title: 'শিক্ষা সামগ্রী বিতরণ',
    date: '2024-02-10',
    location: 'নালিতাবাড়ী স্কুল',
    category: 'Education',
    description: 'সুবিধাবঞ্চিত শিশুদের মাঝে খাতা, কলম এবং স্কুলব্যাগ বিতরণ করা হয়। শিক্ষাই জাতির মেরুদণ্ড।',
    image: 'https://picsum.photos/seed/edu/800/600'
  }
];

export const INITIAL_MEMBERS: Member[] = [
  {
    id: 'm1',
    name: 'আব্দুর রহিম',
    photo: 'https://picsum.photos/seed/m1/200/200',
    address: 'শেরপুর টাউন',
    phone: '01700000001',
    bloodGroup: 'B+',
    status: 'active',
    joinedDate: '2022-01-01'
  },
  {
    id: 'm2',
    name: 'করিম শেখ',
    photo: 'https://picsum.photos/seed/m2/200/200',
    address: 'নকলা',
    phone: '01700000002',
    bloodGroup: 'O+',
    status: 'active',
    joinedDate: '2022-03-15'
  },
  {
    id: 'm3',
    name: 'সালমা আক্তার',
    photo: 'https://picsum.photos/seed/m3/200/200',
    address: 'ঝিনাইগাতী',
    phone: '01700000003',
    bloodGroup: 'A-',
    status: 'active',
    joinedDate: '2023-05-10'
  }
];

export const INITIAL_EVENTS: Event[] = [
  {
    id: 'e1',
    title: 'বার্ষিক সাধারণ সভা ২০২৪',
    date: '2024-06-15',
    location: 'অক্সিজেন অফিস',
    status: 'Upcoming',
    description: 'সকল সদস্যদের উপস্থিত থাকার জন্য অনুরোধ করা হলো।'
  },
  {
    id: 'e2',
    title: 'বৃক্ষরোপণ কর্মসূচি',
    date: '2024-07-01',
    location: 'শেরপুর স্টেডিয়াম এলাকা',
    status: 'Upcoming',
    description: 'পরিবেশ রক্ষায় ১০,০০০ বৃক্ষ রোপণ করা হবে।'
  }
];

export const INITIAL_NOTICES: Notice[] = [
  {
    id: 'n1',
    title: 'নতুন সদস্য সংগ্রহ চলছে',
    date: '2024-05-01',
    content: 'আগ্রহী স্বেচ্ছাসেবকদের আগামী ৩০শে মের মধ্যে আবেদন করার জন্য বলা হলো।',
    isImportant: true,
    showOnHome: true
  },
  {
    id: 'n2',
    title: 'রমজানের খাদ্য সামগ্রী বিতরণ',
    date: '2024-03-10',
    content: 'আগামী শুক্রবার সকাল ১০টায় কার্যক্রম শুরু হবে।',
    isImportant: false,
    showOnHome: false
  }
];

export const INITIAL_IMPACT_STORIES: ImpactStory[] = [
  {
    id: 's1',
    title: 'স্বপ্ন জয়ের গল্প - আমিনা',
    beneficiary: 'আমিনা বেগম',
    story: 'বিধবা আমিনা বেগমের সংসারে অভাব ছিল নিত্যসঙ্গী। আমাদের সেলাই মেশিন প্রদান প্রকল্পের মাধ্যমে তিনি এখন স্বাবলম্বী।',
    outcome: 'মাসিক আয় ৫০০০+ টাকা, সন্তানদের স্কুলে পাঠাচ্ছেন।',
    image: 'https://picsum.photos/seed/amina/800/600',
    date: '2023-11-10'
  },
  {
    id: 's2',
    title: 'আলোয় ফেরা রহিম',
    beneficiary: 'রহিম মিয়া',
    story: 'চোখের ছানি অপারেশনের অভাবে অন্ধ হতে বসেছিলেন রহিম মিয়া। আমাদের মেডিকেল ক্যাম্পে বিনামূল্যে অপারেশনের পর তিনি দৃষ্টি ফিরে পেয়েছেন।',
    outcome: 'দৃষ্টিশক্তি পুনরুদ্ধার, কাজে ফিরেছেন।',
    image: 'https://picsum.photos/seed/rahim/800/600',
    date: '2024-01-05'
  }
];

export const INITIAL_VOLUNTEERS: Volunteer[] = [];
export const INITIAL_DONATIONS: Donation[] = [];

// Local Storage Helper
const STORAGE_KEY = 'oxygen_poribar_data';

export const loadData = () => {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    const parsed = JSON.parse(stored);
    return {
      blogs: parsed.blogs || INITIAL_BLOGS,
      members: parsed.members || INITIAL_MEMBERS,
      events: parsed.events || INITIAL_EVENTS,
      notices: parsed.notices || INITIAL_NOTICES,
      impactStories: parsed.impactStories || INITIAL_IMPACT_STORIES,
      volunteers: parsed.volunteers || INITIAL_VOLUNTEERS,
      donations: parsed.donations || INITIAL_DONATIONS
    };
  }
  return {
    blogs: INITIAL_BLOGS,
    members: INITIAL_MEMBERS,
    events: INITIAL_EVENTS,
    notices: INITIAL_NOTICES,
    impactStories: INITIAL_IMPACT_STORIES,
    volunteers: INITIAL_VOLUNTEERS,
    donations: INITIAL_DONATIONS
  };
};

export const saveData = (data: any) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};