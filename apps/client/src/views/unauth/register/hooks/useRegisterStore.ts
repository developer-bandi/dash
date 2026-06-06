import { create } from 'zustand'

interface RegisterState {
  email: string
  nickname: string
  setEmail: (email: string) => void
  setNickname: (nickname: string) => void
  reset: () => void
}

const initialState = {
  email: '',
  nickname: '',
}

const useRegisterStore = create<RegisterState>((set) => ({
  ...initialState,
  setEmail: (email) => set({ email }),
  setNickname: (nickname) => set({ nickname }),
  reset: () => set(initialState),
}))

export default useRegisterStore
