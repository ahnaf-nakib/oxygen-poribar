export interface BlogPost {
  id: string;
  title: string;
  date: string;
  location?: string;
  description: string;
  image: string;
  category: string;
}

export interface Member {
  id: string;
  name: string;
  photo: string;
  address: string;
  phone: string;
  bloodGroup: string;
  status: 'active' | 'pending';
  joinedDate: string;
}

export interface Event {
  id: string;
  title: string;
  date: string;
  location: string;
  status: 'Upcoming' | 'Completed';
  description?: string;
}

export interface Notice {
  id: string;
  title: string;
  date: string;
  content: string;
  isImportant: boolean;
  showOnHome: boolean;
}

export interface ImpactStory {
  id: string;
  title: string;
  beneficiary: string;
  story: string;
  outcome: string;
  image: string;
  date: string;
}

export interface Volunteer {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  interests: string[];
  availability: string;
  status: 'pending' | 'approved' | 'rejected';
  date: string;
}

export interface Donation {
  id: string;
  donorName: string;
  amount: number;
  frequency: 'one-time' | 'monthly';
  date: string;
}

export interface StatCount {
  blogs: number;
  members: number;
  requests: number;
  notices: number;
  events: number;
  impactStories: number;
  volunteers: number;
  donations: number;
}