<script setup>
import { RouterLink, useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useAuthStore } from '@/stores/authStore'
import api from '@/services/api'
const router = useRouter()
const authStore = useAuthStore()
const { userId } = storeToRefs(authStore)
console.log('Home View Auth User ID :: ', userId)
const { storeLogout } = useAuthStore()
const onLogout = async () => {
  const result = await storeLogout()
  if (!result.success) return
  router.push({
    name: 'index',
  })
  return
}
</script>

<template>
  <div class="min-h-screen bg-gray-100 flex flex-col items-center justify-center">
    <h1 class="text-3xl font-bold text-green-600">Home View</h1>

    <p class="mt-3 text-gray-600">Welcome to Home Page</p>

    <button
      @click="onLogout"
      class="mt-5 px-6 py-2 bg-red-700 text-white rounded-lg hover:bg-red-800"
    >
      Logout
    </button>
  </div>
</template>
