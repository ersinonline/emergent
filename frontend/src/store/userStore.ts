import { create } from 'zustand'

type UserState = {
  uid: string | null
  email: string | null
  setUser: (uid: string | null, email: string | null) => void
  logout: () => void
}

export const useUserStore = create<UserState>(set => ({
  uid: null,
  email: null,
  setUser: (uid, email) => set({ uid, email }),
  logout: () => set({ uid: null, email: null })
}))
