<script setup>
import { onMounted } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useAuthStore } from '@/stores/authStore'
import { usePostStore } from '@/stores/postStore'
import api from '@/services/api'

const router = useRouter()

const authStore = useAuthStore()
const { storeLogout } = useAuthStore()
const { userId } = storeToRefs(authStore)

const postStore = usePostStore()
const { storePosts } = postStore
const { posts } = storeToRefs(postStore)

const onLogout = async () => {
  const result = await storeLogout()
  if (!result.success) return
  router.push({
    name: 'index',
  })
  return
}

onMounted(async () => {
  await storePosts()
  console.log('Home View ', posts.value)
})
</script>

<template>
  <div class="min-h-screen bg-gray-100 flex flex-col items-center justify-center">
    <h1 class="text-3xl font-bold mt-3 text-gray-600">Welcome to Home Page</h1>
    <div
      :class="[
        'flex justify-center items-center-safe',
        posts?.length ? 'font-medium text-2xl m-auto' : 'bg-red-600',
      ]"
    >
      <template v-if="posts?.length">
        <p v-for="post in posts" :key="post.id">
          {{ post?.title }}
          <img
            v-for="image in post?.postImage"
            :key="image.id"
            :src="`data:image/jpeg;base64,${image?.imageData}`"
            class="w-full h-40 object-cover rounded-lg"
            alt="Post Image"
          />
        </p>
      </template>
      <p v-else class="m-auto font-bold text-5xl">Post Not Found.</p>
    </div>
  </div>
</template>
