import { create } from 'zustand'

interface FindPasswordState {
  email: string
  setEmail: (email: string) => void
  reset: () => void
}

const initialState = {
  email: '',
}

const useFindPasswordStore = create<FindPasswordState>((set) => ({
  ...initialState,
  setEmail: (email) => set({ email }),
  reset: () => set(initialState),
}))

export default useFindPasswordStore
