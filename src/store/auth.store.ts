import create from 'zustand';

type User = { id: string; email?: string; full_name?: string } | null;

type AuthState = {
  user: User;
  setUser: (u: User) => void;
  clearUser: () => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  setUser: (u) => set({ user: u }),
  clearUser: () => set({ user: null })
}));
