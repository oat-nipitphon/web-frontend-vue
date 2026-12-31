import { defineStore } from 'pinia'
import api from '@/services/api'
export const usePostStore = defineStore('postStore', {
  state: () => ({
    post: null,
    posts: [],
    postTypes: [],
    errors: {},
    loading: false,
  }),
  actions: {
    async storePostTypes() {
      this.loading = true
      try {
        const response = await api.get('/post/types', {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        })
        if (response.status === 200) {
          this.postTypes = response.data.postTypes
          console.log('storePostTypes ', this.postTypes)
          return {
            success: true,
          }
        }
      } catch (error) {
        console.error('storePostType ', error)
        return {
          success: false,
        }
      } finally {
        this.loading = false
      }
    },

    async storePosts() {
      this.loading = true
      try {
        const response = await api.get('/posts', {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        })
        if (response.status === 200) {
          this.posts = response.data.posts
          console.log('store posts ', this.posts)
          return {
            success: true,
          }
        }
      } catch (error) {
        console.error('storePosts ', error)
        return {
          success: false,
        }
      } finally {
        this.loading = false
      }
    },

    async storePostCreate(formData) {
      this.loading = true
      try {
        const response = await api.post('/posts', {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
          data: formData,
        })

        if (response.status === 200) {
          this.post = response.data.post
          return {
            success: true,
            post: this.post,
          }
        }
      } catch (error) {
        console.error('storePostCreate ', error || error.response?.data?.message)
        return {
          success: false,
          post: null,
        }
      } finally {
        this.loading = false
      }
    },

    async storePostEdit(postId) {
      this.loading = true
      try {
        const response = await api.get(`/edit/${postId}`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        })

        if (response.status === 200) {
          this.post = response.data.post
          console.log('storePostEdit ', this.post)
          return {
            success: true,
            post: this.post,
          }
        }
      } catch (error) {
        console.error('storePostEdit ', error || error.response?.data?.message)
        return {
          success: false,
          post: null,
        }
      } finally {
        this.loading = false
      }
    },

    async storeUpdatePost(payload) {
      this.loading = true
      try {
        const response = await api.post(`/update/${postId}`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
          data: payload,
        })
        const resData = response.data
        if (response.status === 201) {
          this.post = resData.post
          console.log('success', this.post)
          return true
        }
      } catch (error) {
        console.error('store update post error ', error)
        return false
      } finally {
        this.loading = false
      }
    },
  },
})
