import { create } from 'zustand'

interface RegisterState {
  email: string
  nickname: string
  setEmail: (email: string) => void
  setNickname: (nickname: string) => void
}

const useRegisterStore = create<RegisterState>((set) => ({
  email: '',
  nickname: '',
  setEmail: (email) => set({ email }),
  setNickname: (nickname) => set({ nickname }),
}))

export default useRegisterStore
