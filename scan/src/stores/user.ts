import { defineStore } from 'pinia'

export const useUserStore = defineStore('user', {
  state: () => ({
    nickname: '',
    avatarUrl: '',
    phoneNumber: ''
  }),
  actions: {
    setUser(user: Partial<{nickname:string,avatarUrl:string,phoneNumber:string}>) {
      Object.assign(this, user)
    }
  }
})
