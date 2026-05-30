import { create } from 'zustand'

interface SignupState {
  email: string
  nickname: string
  password: string
  setEmail: (email: string) => void
  setNickname: (nickname: string) => void
  setPassword: (password: string) => void
}

const useSignupStore = create<SignupState>((set) => ({
  email: '',
  nickname: '',
  password: '',
  setEmail: (email) => set({ email }),
  setNickname: (nickname) => set({ nickname }),
  setPassword: (password) => set({ password }),
}))

export default useSignupStore
