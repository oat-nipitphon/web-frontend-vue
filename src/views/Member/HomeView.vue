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
const postStore = usePostStore()
const { storePosts } = postStore
const { posts } = storeToRefs(postStore)

onMounted(async () => {
  await storePosts()
  await authStore.storeAuth()

  console.log('Home View ', authStore.user.id)
})
</script>

<template>
  <div class="w-11/12 grid grid-cols-3">
    <PostPreviewCard :posts="posts" :userId="authStore.user.id" v-if="posts" />
    <p v-else class="m-auto font-bold text-5xl">Post Not Found.</p>
  </div>
</template>
