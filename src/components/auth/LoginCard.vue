<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'
import Swal from 'sweetalert2'
const authStore = useAuthStore()
const { storeLogin } = authStore
const router = useRouter()
const form = reactive({
  emailUsername: '',
  password: '',
})

const emit = defineEmits(['switch-modal', 'close'])

const submitLogin = async () => {
  try {

    const payload = {
      emailUsername: form.emailUsername,
      password: form.password,
    }

    const result = await storeLogin(payload)

    if (!result.success) {
      Swal.fire({
        title: 'Login false!',
        text: 'You check username email or password align.',
        icon: 'error',
      })
      return
    }

    Swal.fire({
      title: 'Login success.',
      text: 'Welcome to my world.',
      icon: 'success',
      timer: 1500,
    })

    // ตรวจสอบสิทธิ์
    if (Number(result.user.status_id) === 1) {

      await router.push({
        name: 'managerDashboard',
      })

    } else if (Number(result.user.status_id) === 2) {

      await router.push({
        name: 'home',
      })

    } else {

      await router.push({
        name: 'index',
      })

    }

  } catch (error) {
    console.error('function login error ', error)
  }
}
</script>

<template>
  <form @submit.prevent="submitLogin()" class="space-y-4">
    <div>
      <label class="mb-1 block text-sm font-medium"> Email or Username </label>

      <input
        v-model="form.emailUsername"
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
