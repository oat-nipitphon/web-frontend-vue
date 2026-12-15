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
      if (!localStorage.getItem('token', this.authToken)) return false
      try {
        const response = await api.get('/user', {
          headers: {
            Authorization: `Bearer ${this.authToken}`,
          },
        })
        if (response.status === 200) {
          this.user = response.data?.user
          return true
        }
        console.log('store auth false ', response)
      } catch (error) {
        console.error(error)
        return false
      } finally {
        this.loading = false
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

    async storeLogin(formData) {
      this.loading = true
      try {
        for (const [key, value] of formData.entries()) {
          console.log(`login form data ${key}`, value)
        }
        const response = await api.post('/login', formData)
        const resData = response.data
        if (response.status === 200) {
          this.authToken = localStorage.setItem('token', resData.token)
          console.log('success ', resData.user, this.authToken)
          return true
        }
        console.log('false ', response)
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
        const response = await api.post('/logout', {
          headers: {
            Authorization: `Bearer ${this.authToken}`,
          },
        })
        if (response.status === 200) {
          const token = localStorage.removeItem(this.authToken)
          this.user = response.data.user
          this.profile = null
          this.wallet = null
          this.authToen = token
          console.log('success', token, this.authToken, this.user)
          return true
        }
        console.log('false ', response)
      } catch (error) {
        console.error(error)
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
          console.log('auth store ', this.userStatus)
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
