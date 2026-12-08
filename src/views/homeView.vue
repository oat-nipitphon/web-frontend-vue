<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <div class="min-h-screen bg-gray-100 flex flex-col items-center justify-center">
    <h1 class="text-3xl font-bold text-green-600">Home View</h1>

    <p class="mt-3 text-gray-600">Welcome to Home Page</p>

    <RouterLink to="/" class="mt-5 px-6 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-800">
      Back to Index
    </RouterLink>
  </div>
</template>
