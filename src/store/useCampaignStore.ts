import { create } from 'zustand';

export interface LinkItem {
  id: string;
  title: string;
  url: string;
  isVisible: boolean;
}

export interface ProfileInfo {
  name: string;
  bio: string;
  contactEmail: string;
  imageUrl: string;
}

interface CampaignState {
  campaignName: string;
  goal: string;
  mainCta: {
    text: string;
    url: string;
  };
  links: LinkItem[];
  profile: ProfileInfo;
  theme: string;
  
  setCampaignName: (name: string) => void;
  setGoal: (goal: string) => void;
  setMainCta: (text: string, url: string) => void;
  addLink: (link: Omit<LinkItem, 'id'>) => void;
  updateLink: (id: string, data: Partial<LinkItem>) => void;
  reorderLinks: (newLinks: LinkItem[]) => void;
  removeLink: (id: string) => void;
  setProfile: (data: Partial<ProfileInfo>) => void;
  setTheme: (theme: string) => void;
}

export const useCampaignStore = create<CampaignState>((set) => ({
  campaignName: '',
  goal: '',
  mainCta: { text: '', url: '' },
  links: [],
  profile: { name: '', bio: '', contactEmail: '', imageUrl: '' },
  theme: 'minimal',

  setCampaignName: (name) => set({ campaignName: name }),
  setGoal: (goal) => set({ goal }),
  setMainCta: (text, url) => set({ mainCta: { text, url } }),
  addLink: (link) => set((state) => ({ 
    links: [...state.links, { ...link, id: crypto.randomUUID() }] 
  })),
  updateLink: (id, data) => set((state) => ({
    links: state.links.map(l => l.id === id ? { ...l, ...data } : l)
  })),
  reorderLinks: (newLinks) => set({ links: newLinks }),
  removeLink: (id) => set((state) => ({
    links: state.links.filter(l => l.id !== id)
  })),
  setProfile: (data) => set((state) => ({ profile: { ...state.profile, ...data } })),
  setTheme: (theme) => set({ theme }),
}));
