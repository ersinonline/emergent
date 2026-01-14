import { create } from 'zustand'

type StoreItem = {
  id: string
  provider: string
  status: 'connected' | 'error' | 'pending'
  env: 'PROD' | 'STAGE'
  sellerId: string
}

type StoreState = {
  stores: StoreItem[]
  setStores: (s: StoreItem[]) => void
}

export const useStoreStore = create<StoreState>(set => ({
  stores: [],
  setStores: (s) => set({ stores: s })
}))
