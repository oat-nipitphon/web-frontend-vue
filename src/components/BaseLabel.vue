<template>
  <label :for="forId" class="class">
    {{ text }}
  </label>
</template>

<script setup>
defineProps({
  forId: String,
  text: String
})
</script>
