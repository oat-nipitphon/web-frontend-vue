import { defineStore } from 'pinia'
import api from '@/services/api'
export const useAuthStore = defineStore('authStore', {
  state: () => ({
    errors: {},
    loading: false,
    authToken: null,

    user: null,
    userStatus: null,
    profile: null,
  }),
  actions: {
    async storeAuth() {
      this.loading = true
      try {
        const token = localStorage.getItem('token')
        if (!token) {
          console.log('token false', token)
        }
        const response = await api.get('/user', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
        const resData = response.data
        console.log('store auth res data ', resData)
        if (response.status === 200) {
          this.user = resData.user
          console.log('store auth success', this.user, resData)
          return {
            success: true,
            user: this.user,
          }
        }
        this.user = null
        console.log('store auth success', this.user, response)
        return {
          success: false,
          user: this.user,
        }
      } catch (error) {
        console.error(error)
      }
    },

    async storeRegister(form) {
      this.loading = true
      this.errors = {}

      try {
        const payload = {
          email: form.email,
          username: form.username,
          password: form.password,
          confirm_password: form.confirmPassword,
          status_id: form.statusId,
        }

        const response = await api.post('/register', payload)
        const resData = response.data?.user ?? null
        if (response.status === 201) {
          this.user = resData ?? null
          console.log('store register ', this.user)
          return {
            success: true,
            message: response.data?.message,
            user: this.user ?? null,
          }
        }
      } catch (error) {
        console.error('Register error:', error)

        this.errors = error.response?.data?.errors ?? {}

        return {
          success: false,
          message: error.response?.data?.message || 'Registration failed.',
          errors: this.errors,
          user: null,
        }
      } finally {
        this.loading = false
      }
    },

    async storeLogin(payload) {
      this.loading = true
      try {
        const response = await api.post('/login', payload)
        const resData = response.data
        if (response.status === 200) {
          this.user = resData.user
          localStorage.setItem('token', resData.token)
          return {
            success: true,
            user: this.user,
            token: resData.token,
          }
        }
      } catch (error) {
        console.error(error)
        return false
      } finally {
        this.loading = false
      }
    },

    async storeLogout() {
      this.loading = true

      try {
        const token = localStorage.getItem('token')

        if (!token) {
          this.user = null
          this.profile = null
          this.wallet = null
          return false
        }

        const response = await api.post(
          '/logout',
          {},
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        )

        if (response.status === 200) {
          // Remove Authentication Token
          localStorage.removeItem('token')

          // Reset Pinia State
          this.user = null
          this.profile = null
          this.wallet = null

          

          return {
            success: true,
          }
        }

        return {
          success: false
        }
      } catch (error) {
        console.error('Logout error:', error.response?.data || error)

        return false
      } finally {
        this.loading = false
      }
    },

    async storeUserStatus() {
      this.loading = true
      try {
        const response = await api.get('/user-status')
        if (response.status === 200) {
          this.userStatus = response.data.userStatus
          return true
        }
      } catch (error) {
        console.error(error)
        return false
      } finally {
        this.loading = false
      }
    },
  },
})
