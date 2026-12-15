import { defineStore } from 'pinia'
import api from '@/services/api'
export const useTxtSupport = defineStore('txtSupport', {
  state: () => ({
    checkEmail: 'Please enter your email.',
    checkUsername: 'Please enter your username',
    checkPassword: 'Please enter your password.',
    checkConfirmPassword: 'Please enter your password confirmation.',
    checkUserStatus: 'Please enter your status.',

    loading: false,
  }),
  actions: {
    // Check Email
    async storeCheckEmail(email) {
      // Reset message
      this.checkEmail = 'Please enter your email.'

      // Validate empty
      if (!email?.trim()) {
        this.checkEmail = 'Please enter your email.'
        return {
          success: false,
          exists: null,
        }
      }

      this.loading = true

      try {
        const res = await api.post('/register/check-email', {
          email: email.trim(),
        })

        const exists = res.data.exists

        this.checkEmail = exists ? 'This email is already taken.' : 'This email can be used.'

        return {
          success: true,
          exists,
        }
      } catch (error) {
        console.error('Check Email Error:', error)

        this.checkEmail = 'Unable to verify email.'

        return {
          success: false,
          exists: null,
        }
      } finally {
        this.loading = false
      }
    },

    async storeCheckUsername(username) {
      this.loading = true
      try {
        if (!username) {
          this.checkUsername = 'please enter your username'
        }
        const response = await api.post('/register/check-username', { username })
        this.checkUsername = response.data.exists
          ? 'This username is already taken'
          : 'This username can be used'
      } catch (error) {
        console.error(error)
        return false
      } finally {
        this.loading = false
      }
    },
    storeCheckPassword(password) {
      this.checkPassword = ''

      try {
        if (!password) {
          this.checkPassword = 'Please enter your password.'
          return false
        }

        // At least 6 characters
        if (password.length < 6) {
          this.checkPassword = 'Password must be at least 6 characters long.'
          return false
        }

        // At least one English letter
        if (!/[a-zA-Z]/.test(password)) {
          this.checkPassword = 'Password must include at least one letter.'
          return false
        }

        this.checkPassword = 'This password can be used.'
        return true
      } catch (error) {
        console.error('Check Password Error:', error)
        this.checkPassword = 'Unable to validate password.'
        return false
      }
    },

    storeCheckConfirmPassword(password, confirmPassword) {
      this.checkConfirmPassword = ''

      try {
        if (!confirmPassword) {
          this.checkConfirmPassword = 'Please enter your password confirmation.'
          return false
        }

        if (confirmPassword.length < 6) {
          this.checkConfirmPassword = 'Password confirmation must be at least 6 characters.'
          return false
        }

        if (!/[a-zA-Z]/.test(confirmPassword)) {
          this.checkConfirmPassword = 'Password confirmation must include at least one letter.'
          return false
        }

        if (password !== confirmPassword) {
          this.checkConfirmPassword = 'Passwords do not match.'
          return false
        }

        this.checkConfirmPassword = 'Password correct. You may proceed.'
        return true
      } catch (error) {
        console.error('Check Confirm Password Error:', error)
        this.checkConfirmPassword = 'Unable to validate password.'
        return false
      }
    },
    storeCheckUserStatus(userStatus) {
      try {
        this.checkUserStatus = userStatus ? true : false
        console.log('store user status ', this.checkUserStatus)
      } catch (error) {
        console.error(error)
      }
    },
  },
})
