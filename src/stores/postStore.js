import { defineStore } from 'pinia'
import api from '@/services/api'
export const usePostStore = defineStore('postStore', {
  state: () => ({
    post: null,
    posts: [],
    errors: {},
    loading: false,
  }),
  actions: {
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

    async storeEditPost(postId) {
      this.loading = true
      try {
        const response = await api.get(`/edit/${postId}`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        })
        const resData = response.data
        if (response.status === 200) {
          this.post = resData.post
          console.log('store edit post ', this.post)
          return true
        }
      } catch (error) {
        console.error('store edit post error', error)
        return false
      } finally {
        this.loading = false
        return false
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
