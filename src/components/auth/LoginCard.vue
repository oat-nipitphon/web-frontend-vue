<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'

const form = ref({
  email: '',
  password: '',
})

const emit = defineEmits(['switch-modal', 'close'])

const submitLogin = async () => {
  console.log('Login:', form.value)
  
  // Connect Login API here
}
</script>

<template>
  <form @submit.prevent="submitLogin" class="space-y-4">
    <div>
      <label class="mb-1 block text-sm font-medium"> Email or Username </label>

      <input
        v-model="form.email"
        type="text"
        placeholder="Enter email or username"
        class="w-full rounded-lg border px-3 py-2 outline-none focus:border-blue-500"
      />
    </div>

    <div>
      <label class="mb-1 block text-sm font-medium"> Password </label>

      <input
        v-model="form.password"
        type="password"
        placeholder="Enter password"
        class="w-full rounded-lg border px-3 py-2 outline-none focus:border-blue-500"
      />
    </div>

    <button type="submit" class="w-full rounded-lg bg-blue-600 py-2 text-white hover:bg-blue-700">
      Login
    </button>

    <p class="text-center text-sm text-gray-600">
      Don't have an account?

      <button
        type="button"
        @click="emit('switch-modal', 'register')"
        class="font-semibold text-blue-600 hover:underline"
      >
        Register
      </button>
    </p>
  </form>
</template>
