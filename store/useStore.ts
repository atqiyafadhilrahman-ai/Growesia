
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User, UserRole } from '../types';
import { Language } from '../translations';

type ViewState = 'landing' | 'about' | 'privacy' | 'help';

interface AppState {
  // UI State
  theme: 'light' | 'dark';
  lang: Language;
  view: ViewState;
  activeTab: string;
  
  // Auth State
  currentUser: User | null;

  // Actions
  toggleTheme: () => void;
  setLang: (lang: Language) => void;
  setView: (view: ViewState) => void;
  setActiveTab: (tab: string) => void;
  login: (role: UserRole) => void;
  logout: () => void;
}

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      theme: 'light',
      lang: 'id',
      view: 'landing',
      activeTab: 'overview',
      currentUser: null,

      toggleTheme: () => set((state) => {
        const next = state.theme === 'light' ? 'dark' : 'light';
        document.documentElement.classList.toggle('dark', next === 'dark');
        return { theme: next };
      }),

      setLang: (lang) => set({ lang }),
      
      setView: (view) => set({ view, currentUser: null }),
      
      setActiveTab: (activeTab) => set({ activeTab }),

      login: (role) => set({
        currentUser: {
          id: '1',
          email: `${role}@growesia.com`,
          role,
          fullName: role === UserRole.MSME ? 'Budi Santoso' : 'Andi Pratama',
          avatarUrl: `https://picsum.photos/seed/${role}/100`
        },
        view: 'landing'
      }),

      logout: () => set({ 
        currentUser: null, 
        view: 'landing', 
        activeTab: 'overview' 
      }),
    }),
    {
      name: 'growesia-storage',
      partialize: (state) => ({ 
        theme: state.theme, 
        lang: state.lang 
      }),
    }
  )
);
