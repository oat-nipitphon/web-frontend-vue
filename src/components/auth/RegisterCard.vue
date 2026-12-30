<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useAuthStore } from '@/stores/authStore'
import { useAlertStore } from '@/stores/alertStore'
import { useTxtSupport } from '@/stores/txtSupport'
import UserStatusSelect from '@/components/auth/UserStatusSelect.vue'

const router = useRouter()
const alertStore = useAlertStore()
const authStore = useAuthStore()

const { storeRegister, storeUserStatus } = authStore
const { userStatus } = storeToRefs(authStore)

const txtSupport = useTxtSupport()
const { checkEmail, checkUsername, checkPassword, checkConfirmPassword } = storeToRefs(txtSupport)
const { storeCheckEmail, storeCheckUsername, storeCheckPassword, storeCheckConfirmPassword } =
  txtSupport

const fnCheckEmail = async () => {
  await storeCheckEmail(form.email)
}

const fnCheckUsername = async () => {
  await storeCheckUsername(form.username)
}

const fnClearCheckEmail = () => {
  checkEmail.value = ''
}

const form = reactive({
  email: '',
  username: '',
  password: '',
  confirmPassword: '',
  statusId: '',
})

const emit = defineEmits(['switch-modal', 'close'])

const submitRegister = async () => {
  const result = await authStore.storeRegister(form)
  console.log('submit register ', result)
  if (!result?.success) {
    alertStore.error(result?.message || 'Registration failed.')
    return
  }

  // Register success
  const username = result.user?.username || 'User'

  // Welcome alert
  await alertStore.success(`Welcome, ${username}! Your account has been created successfully.`)

  // Close Register Modal
  emit('close')
}

onMounted(async () => {
  await storeUserStatus()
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
        @input="fnClearCheckEmail"
        @blur="fnCheckEmail"
      />
      <p
        v-if="checkEmail"
        class="mt-1 text-sm"
        :class="checkEmail === 'This email can be used.' ? 'text-green-600' : 'text-red-600'"
      >
        {{ checkEmail }}
      </p>
    </div>

    <div>
      <label class="mb-1 block text-sm font-medium"> Username </label>

      <input
        v-model="form.username"
        type="text"
        class="w-full rounded-lg border px-3 py-2"
        placeholder="Enter username"
        @blur="fnCheckUsername"
      />
      <p
        v-if="checkUsername"
        class="mt-1 text-sm"
        :class="checkUsername === 'This username can be used' ? 'text-green-600' : 'text-red-600'"
      >
        {{ checkUsername }}
      </p>
    </div>

    <div>
      <label class="mb-1 block text-sm font-medium"> Password </label>

      <input
        v-model="form.password"
        type="password"
        class="w-full rounded-lg border px-3 py-2"
        placeholder="Enter password"
        @blur="storeCheckPassword(form.password)"
      />
      <p
        v-if="checkPassword"
        :class="checkPassword.includes('can be used') ? 'text-green-600' : 'text-red-600'"
      >
        {{ checkPassword }}
      </p>
    </div>

    <div>
      <label class="mb-1 block text-sm font-medium"> Confirm Password </label>

      <input
        v-model="form.confirmPassword"
        type="password"
        class="w-full rounded-lg border px-3 py-2"
        placeholder="Confirm password"
        @blur="storeCheckConfirmPassword(form.password, form.confirmPassword)"
      />
      <p
        v-if="checkConfirmPassword"
        :class="checkConfirmPassword.includes('correct') ? 'text-green-600' : 'text-red-600'"
      >
        {{ checkConfirmPassword }}
      </p>
    </div>
    <div>
      <UserStatusSelect
        id="statusId"
        label="Status"
        v-model="form.statusId"
        :options="userStatus ?? []"
        option-key="id"
        option-label="name"
        placeholder="Select Status"
      />
      <p class="text-sm mt-2" :class="!form.statusId ? 'text-red-600' : 'text-green-600'">
        {{
          !form.statusId
            ? 'Please select an account status.'
            : 'Account status selected successfully.'
        }}
      </p>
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
