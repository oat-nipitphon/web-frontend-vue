<template>
  <RouterLink
    :to="{ name: to }"
    class="block px-4 py-2 rounded hover:bg-slate-700"
    active-class="bg-slate-700"
  >
    {{ label }}
  </RouterLink>
</template>

<script setup>
defineProps({
  to: String,
  label: String,
})
</script>
