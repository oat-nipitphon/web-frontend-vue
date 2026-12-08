<script setup>
import { ref, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import api from '@/services/api'

const userStatus = ref([])

const getUserStatus = async () => {
  try {
    const response = await api.get('/user-status')

    userStatus.value = response.data.userStatus
  } catch (error) {
    console.error(error.response?.data || error.message)
  }
}

onMounted(async () => {
  await getUserStatus()
  console.log(userStatus.value)
})
</script>

<template>
  <div class="min-h-screen bg-slate-100 flex flex-col items-center justify-center">
    <h1 class="text-3xl font-bold text-blue-600">Index View</h1>

    <p class="mt-3 text-gray-600">Welcome to Index Page</p>

    <div class="grid grid-cols-2 gap-4 mt-5">
      <div v-for="row in userStatus" :key="row.id" class="flex justify-center">
        <p
          :class="{
            'text-red-600 font-bold': row.name === 'admin',
            'text-green-600 font-bold': row.name === 'member',
            'text-gray-500': !['admin', 'member'].includes(row.name),
          }"
        >
          {{ row.name }}
        </p>
      </div>
    </div>

    <RouterLink
      to="/home"
      class="mt-5 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
    >
      Go to Home
    </RouterLink>
  </div>
</template>
