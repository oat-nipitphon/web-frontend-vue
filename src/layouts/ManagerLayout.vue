<script setup>
import { ref } from 'vue'
import { RouterView } from 'vue-router'
import ManagerSidebar from '@/layouts/ManagerSidebar.vue'
const sidebarOpen = ref(true)
const toggleSidebar = () => {
  sidebarOpen.value != sidebarOpen.value
}
</script>
<template>
  <div class="min-h-screen flex bg-white">
    <!-- ManagerSidebar -->
    <ManagerSidebar :open="sidebarOpen" />

    <!-- Main -->
    <div class="flex-1 transition-all duration-300" :class="sidebarOpen ? 'ml-64' : 'ml-0'">
      <!-- Topbar -->
      <header
        class="fixed top-0 right-0 z-30 h-16 flex items-center gap-3 px-4 bg-white border-b dark:border-slate-700"
        :class="sidebarOpen ? 'left-64' : 'left-0'"
      >
        <button @click="toggleSidebar" class="px-3 py-2 rounded bg-white">☰</button>
        <h1 class="font-semibold text-gray-900">Admin Dashboard</h1>
      </header>

      <!-- Page -->
      <main class="pt-20 p-6">
        <RouterView />
      </main>
    </div>
  </div>
</template>
