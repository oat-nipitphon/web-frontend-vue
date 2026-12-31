<script setup>
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'

import api from '@/services/api'
import PostForm from '@/components/posts/PostForm.vue'

import { storeToRefs } from 'pinia'
import { usePostStore } from '@/stores/postStore'

const router = useRouter()
const postForm = ref(null)
const loading = ref(false)
const errorMessage = ref('')
const successMessage = ref('')

const postStore = usePostStore()
const { storePostTypes, store } = postStore
const { postTypes } = storeToRefs(postStore)

// ================= CREATE POST ================= //
const createPost = async (payload) => {
  try {
    loading.value = true

    errorMessage.value = ''
    successMessage.value = ''

    const formData = new FormData()

    formData.append('title', payload.title)
    formData.append('content', payload.content)

    if (payload.typeId) {
      formData.append('typeId', payload.typeId)
    }

    if (payload.newType) {
      formData.append('newType', payload.newType)
    }

    if (payload.image) {
      formData.append('image', payload.image)
    }

    const response = await api.post('/posts', formData)

    successMessage.value = response.data.message || 'Create post successfully.'

    postForm.value?.resetForm()

    console.log('Create Post:', response.data)

    // เปลี่ยนหน้าเมื่อสร้างสำเร็จ
    // router.push({ name: 'posts.index' })
  } catch (error) {
    console.error('Create Post Error:', error)

    if (error.response?.status === 422) {
      const errors = error.response.data.errors || {}

      errorMessage.value = Object.values(errors).flat().join('\n')
    } else {
      errorMessage.value = error.response?.data?.message || 'Unable to create post.'
    }
  } finally {
    loading.value = false
  }
}

// ================= CANCEL ================= //

const cancelCreate = () => {
  router.back()
}

onMounted(async () => {
  await storePostTypes()
  console.log('post create view ', postTypes.value)
})
</script>

<template>
  <div class="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
    <div class="mx-auto max-w-5xl">
      <!-- Header -->
      <div class="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div class="mb-2 flex items-center gap-2 text-sm text-slate-500">
            <span>Dashboard</span>
            <span>/</span>
            <span class="font-medium text-indigo-600">Posts</span>
            <span>/</span>
            <span>Create</span>
          </div>

          <h1 class="text-3xl font-bold tracking-tight text-slate-800">Create New Post</h1>

          <p class="mt-2 text-sm text-slate-500">
            Share your ideas, stories and experiences with the community.
          </p>
        </div>

        <div>
          <button
            type="button"
            @click="cancelCreate"
            class="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-600 shadow-sm transition hover:border-slate-300 hover:bg-slate-100 hover:text-slate-800"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              stroke-width="2"
            >
              <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
            Back
          </button>
        </div>
      </div>

      <!-- Main Content -->
      <div
        class="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-200/50"
      >
        <!-- Card Header -->
        <div
          class="border-b border-slate-100 bg-linear-to-r from-indigo-50 via-white to-white px-6 py-7 sm:px-10"
        >
          <div class="flex items-center gap-4">
            <div
              class="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-lg shadow-indigo-200"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                stroke-width="1.8"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M12 20h9M16.5 3.5a2.12 2.12 0 013 3L8 18l-4 1 1-4L16.5 3.5z"
                />
              </svg>
            </div>

            <div>
              <h2 class="text-xl font-bold text-slate-800">Post Information</h2>

              <p class="mt-1 text-sm text-slate-500">
                Fill in the details below to create your post.
              </p>
            </div>
          </div>
        </div>

        <!-- Form Content -->
        <div class="px-6 py-8 sm:px-10 sm:py-10">
          <div class="mx-auto max-w-3xl">
            <PostForm
              ref="postForm"
              :post-types="postTypes"
              :loading="loading"
              :error-message="errorMessage"
              :success-message="successMessage"
              @submit="createPost"
              @cancel="cancelCreate"
            />
          </div>
        </div>

        <!-- Footer -->
        <div class="border-t border-slate-100 bg-slate-50/70 px-6 py-4 sm:px-10">
          <div
            class="flex flex-col gap-2 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between"
          >
            <span> Make sure your post information is correct before publishing. </span>

            <span class="font-medium text-slate-500"> Blog Management System </span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
