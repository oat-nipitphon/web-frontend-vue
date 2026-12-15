<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useAuthStore } from '@/stores/auth'
import { useAlertStore } from '@/stores/alertStore'
import UserStatusSelect from '@/components/user/UserStatusSelect.vue'

const router = useRouter()
const alertStore = useAlertStore()
const { storeRegister, storeUserStatus } = useAuthStore()
const { userStatus } = storeToRefs(useAuthStore())

const form = ref({
  email: '',
  username: '',
  password: '',
  confirm_password: '',
  status_id: '',
})

const emit = defineEmits(['switch-modal', 'close'])

const submitRegister = async () => {
  console.log('Register:', form.value)
  alertStore.success(form.value || 'Success')
}

onMounted(async () => {
  await storeUserStatus()
  console.log(userStatus.value)
})
</script>

<template>
  <form @submit.prevent="submitRegister" class="space-y-4">
    <div>
      <label class="mb-1 block text-sm font-medium"> Email </label>

      <input
        v-model="form.email"
        type="email"
        class="w-full rounded-lg border px-3 py-2"
        placeholder="Enter email"
      />
    </div>

    <div>
      <label class="mb-1 block text-sm font-medium"> Username </label>

      <input
        v-model="form.username"
        type="text"
        class="w-full rounded-lg border px-3 py-2"
        placeholder="Enter username"
      />
    </div>

    <div>
      <label class="mb-1 block text-sm font-medium"> Password </label>

      <input
        v-model="form.password"
        type="password"
        class="w-full rounded-lg border px-3 py-2"
        placeholder="Enter password"
      />
    </div>

    <div>
      <label class="mb-1 block text-sm font-medium"> Confirm Password </label>

      <input
        v-model="form.confirm_password"
        type="password"
        class="w-full rounded-lg border px-3 py-2"
        placeholder="Confirm password"
      />
    </div>
    <div>
      <label class="mb-1 block text-sm font-medium">Status</label>
      <UserStatusSelect
        v-model="form.status_id"
        label="Account Status"
        placeholder="Choose your status"
      />
    </div>

    <button type="submit" class="w-full rounded-lg bg-green-600 py-2 text-white hover:bg-green-700">
      Register
    </button>

    <p class="text-center text-sm text-gray-600">
      Already have an account?

      <button
        type="button"
        @click="emit('switch-modal', 'login')"
        class="font-semibold text-blue-600 hover:underline"
      >
        Login
      </button>
    </p>
  </form>
</template>
