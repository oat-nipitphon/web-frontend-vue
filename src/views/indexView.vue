<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <div class="min-h-screen bg-slate-100 flex flex-col items-center justify-center">
    <h1 class="text-3xl font-bold text-blue-600">Index View</h1>

    <p class="mt-3 text-gray-600">Welcome to Index Page</p>

    <RouterLink
      to="/home"
      class="mt-5 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
    >
      Go to Home
    </RouterLink>
  </div>
</template>
