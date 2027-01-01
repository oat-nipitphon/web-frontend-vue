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

    async storePostCreate(form) {
      this.loading = true
      try {
        const formData = new FormData()
        formData.append('title', form.title)
        formData.append('content', form.content)
        formData.append('typeId', form.typeId)
        formData.append('newType', form.newType)
        if (form.image instanceof File) {
          formData.append('image', form.image)
        }

        // for (const [key, value] of formData.entries()) {
        //   console.log(`${key}:`, value)
        // }
        // return
        const response = await api.post('/post/create', formData, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        })

        if (response.status === 201) {
          this.post = response.data.post
          console.log('storePostCreate ', this.post, response)
          return {
            success: response.data.success,
            post: this.post,
            message: response.data.message,
          }
        }
      } catch (error) {
        console.error('storePostCreate:', error.response?.data || error.message)

        return {
          success: false,
          post: null,
          message: error.response?.data?.message || 'Unable to create post.',
          errors: error.response?.data?.errors || null,
        }
      } finally {
        this.loading = false
      }
    },

    async storePostEdit(id) {
      this.loading = true
      try {
        const response = await api.get(`/post/edit/${id}`, {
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

    async storePostUpdate(formData) {
      try {
        const response = await api.post(`/post/update`, formData, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        })
        if (response.status === 200) {
          this.post = response.data.post
          console.log('success', this.post)
          return {
            success: true,
            post: this.post,
          }
        }
      } catch (error) {
        console.error('store update post error ', error)
        return {
          success: false,
          post: null,
          error: error.response?.data?.message,
        }
      } finally {
        this.loading = false
      }
    },

    async storePostDelete(id) {
      try {
        this.loading = true
        const response = await api.delete(`/post/delete/${id}`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        })
        if (response.status === 200) {
          this.posts = this.posts.filter((post) => post.id !== id)
          return {
            success: true,
          }
        }
      } catch (error) {
        console.error(error.response?.data?.message)
        return {
          success: false,
          error: error.repsonse?.data?.message,
        }
      } finally {
        this.loading = false
      }
    },
  },
})
