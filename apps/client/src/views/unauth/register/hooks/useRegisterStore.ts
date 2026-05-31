import { create } from 'zustand'

interface SignupState {
  email: string
  nickname: string
  setEmail: (email: string) => void
  setNickname: (nickname: string) => void
}

const useSignupStore = create<SignupState>((set) => ({
  email: '',
  nickname: '',
  setEmail: (email) => set({ email }),
  setNickname: (nickname) => set({ nickname }),
}))

export default useSignupStore
