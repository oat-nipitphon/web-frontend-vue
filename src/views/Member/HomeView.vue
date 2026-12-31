<script setup>
import { onMounted } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useAuthStore } from '@/stores/authStore'
import { usePostStore } from '@/stores/postStore'

import api from '@/services/api'
import PostPreviewCard from '@/components/posts/PostPreviewCard.vue'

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
  <div class="w-11/12 grid grid-cols-3">
    <PostPreviewCard :posts="posts" v-if="posts" />
    <p v-else class="m-auto font-bold text-5xl">Post Not Found.</p>
  </div>
</template>
