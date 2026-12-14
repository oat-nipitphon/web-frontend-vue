import { defineStore } from 'pinia'
import api from '@/services/api'
export const useTxtSupport = defineStore('txtSupport', {
  state: () => ({
    success: false,
    loading: false,

    txtRegisterEmail: '',
    txtRegisterUsername: '',
    txtRegisterPassword: '',
    txtRegisterPasswordConfirm: '',
    txtRegisterUserStatus: '',
  }),
  actions: {
    async storeCheckEmail(email) {
      this.loading = true
      try {
        if (!email) {
          this.txtRegisterEmail = 'please enter your email hello@example.com'
        }
        const res = await api.post('/api/register/check-email', { email })
        if (res.ok) {
          this.txtRegisterEmail = res.data.exists
            ? 'this email is already taken'
            : 'this email can be used'
        }
      } catch (e) {
        console.error(e)
      } finally {
        this.loading = false
      }
    },
    async storeCheckUsername(username) {
      this.loading = true
      try {
        if (!username) {
          this.txtRegisterUsername = 'please enter your username'
        }
        const res = await api.post('/api/register/check-username', { username })
        if (res.ok) {
          this.txtRegisterUsername = res.data.exists
            ? 'this username is already taken'
            : 'this username can be used'
        }
      } catch (e) {
        console.error(e)
        return null
      } finally {
        this.loading = false
      }
    },
    storeCheckPassword(password) {
      this.loading = true
      try {
        if (!password) {
          this.txtRegisterPassword = 'please enter your password'
        }
        if (password.length < 3 && !/[a-zA-Z]/.text(password)) {
          this.txtRegisterPassword =
            'the password must be at least 6 characters long and include at least one letter'
        }
        this.txtRegisterPassword = 'this password can be used'
      } catch (e) {
        console.error(e)
        return null
      } finally {
        this.loading = false
      }
    },
    storeCheckPasswordConfigmed(password, passwordConfirm) {
      this.loading = true
      try {
        if (!passwordConfirm) {
          this.txtRegisterPasswordConfirm = 'please enter your password confirm'
        }
        if (!passwordConfirm.length < 3 && !/[a-zA-Z]/.text(passwordConfirm)) {
          this.txtRegisterPasswordConfirm =
            'the password confirm must be at least 6 characters long and include at least one letter'
        }
        if (password !== passwordConfirm) {
          this.txtRegisterPasswordConfirm = 'passwords do not match'
        }
        this.txtRegisterPasswordConfirm = 'password correct you may proceed'
      } catch (e) {
        console.error(e)
        return null
      } finally {
        this.loading = false
      }
    },
  },
})
