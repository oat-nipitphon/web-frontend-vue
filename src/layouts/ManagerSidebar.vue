<template>
  <aside
    class="fixed inset-y-0 left-0 w-64 h-full bg-slate-800 text-white transition-transform duration-300"
    :class="open ? 'translate-x-0' : '-translate-x-full'"
  >
    <!-- Header -->
    <div class="h-16 flex items-center justify-center border-b border-slate-700">
      <span class="font-bold">Manager</span>
    </div>

    <!-- Menu -->
    <nav class="p-4 space-y-2">
      <ManagerSidebarLink to="home" label="Home" />
      <ManagerSidebarLink to="managerReward" label="Reward" />
    </nav>

    <!-- Footer -->
    <div class="mt-auto p-4 border-t border-slate-700"></div>
  </aside>
</template>

<script setup>
import ManagerSidebarLink from './ManagerSidebarLink.vue'

defineProps({
  open: Boolean,
})
</script>
