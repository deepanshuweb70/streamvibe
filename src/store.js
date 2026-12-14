import { create } from 'zustand';

export const useAppStore = create((set) => ({
  theme: localStorage.getItem('streamvibe-theme') || 'dark',
  saved: [],
  liked: [],
  toggleTheme: () => set((state) => {
    const theme = state.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('streamvibe-theme', theme);
    return { theme };
  }),
  toggleSaved: (id) => set((state) => ({ saved: state.saved.includes(id) ? state.saved.filter((x) => x !== id) : [...state.saved, id] })),
  toggleLiked: (id) => set((state) => ({ liked: state.liked.includes(id) ? state.liked.filter((x) => x !== id) : [...state.liked, id] })),
}));
