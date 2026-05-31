import { create } from 'zustand'

interface FindPasswordState {
  email: string
  setEmail: (email: string) => void
}

const useFindPasswordStore = create<FindPasswordState>((set) => ({
  email: '',
  setEmail: (email) => set({ email }),
}))

export default useFindPasswordStore
