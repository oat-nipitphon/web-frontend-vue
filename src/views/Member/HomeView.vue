<script setup>
import { onMounted } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useAuthStore } from '@/stores/authStore'
import { usePostStore } from '@/stores/postStore'

import api from '@/services/api'
import PostPreviewCard from '@/components/posts/PostPreviewCard.vue'
import Swal from 'sweetalert2'

const router = useRouter()
const authStore = useAuthStore()
const postStore = usePostStore()
const { storePosts, storePostDelete } = postStore
const { posts } = storeToRefs(postStore)

const onPostDelete = async (id) => {
  console.log('onPostDelete post id :: ', id)
  const result = await storePostDelete(id)
  if (result.success) {
    Swal.fire('Success', 'Delete post successfully.', 'success')
    Swal.close()
  }

  return
}

onMounted(async () => {
  await storePosts()
  await authStore.storeAuth()
})
</script>

<template>
  <div class="p-10">
    <PostPreviewCard
      :user="authStore?.user"
      :posts="posts"
      :on-post-delete="onPostDelete"
      v-if="posts"
    />
    <p v-else class="m-auto font-bold text-5xl">Post Not Found.</p>
  </div>
</template>
