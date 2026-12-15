<script setup>
import { ref, onMounted } from 'vue'
import api from '@/services/api'

const props = defineProps({
  modelValue: {
    type: [Number, String],
    default: '',
  },
  label: {
    type: String,
    default: 'User Status',
  },
  placeholder: {
    type: String,
    default: 'Select user status',
  },
  disabled: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['update:modelValue', 'change'])

// States
const userStatus = ref([])
const loading = ref(false)
const error = ref(null)

// Fetch user status from Laravel API
const fetchUserStatus = async () => {
  loading.value = true
  error.value = null

  try {
    const response = await api.get('/user-status')

    userStatus.value = response.data.userStatus ?? []
  } catch (err) {
    error.value = err.response?.data?.message || 'Unable to load user status.'

    console.error('Fetch user status:', err)
  } finally {
    loading.value = false
  }
}

// Update selected status
const handleChange = (event) => {
  const value = event.target.value
  const statusId = value === '' ? '' : Number(value)
  const selectedStatus = userStatus.value.find(
    (status) => status.id === statusId
  );
  const statusName = selectedStatus?.name ?? '';
  emit('update:modelValue', statusId)
  emit('change', {
    id: statusId,
    name: statusName
  })
}

onMounted(() => {
  fetchUserStatus()
})
</script>

<template>
  <div class="w-full space-y-1.5">
    <!-- Label -->
    <label class="block text-sm font-medium text-gray-700">
      {{ label }}
    </label>

    <!-- Select -->
    <select
      :value="modelValue"
      :disabled="disabled || loading"
      @change="handleChange"
      class="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-gray-100"
    >
      <option value="" disabled>
        {{ loading ? 'Loading...' : placeholder }}
      </option>

      <option v-for="status in userStatus" :key="status.id" :value="status.id">
        {{ status.name }}
      </option>
    </select>

    <!-- Loading -->
    <p v-if="loading" class="text-xs text-gray-500">Loading user statuses...</p>

    <!-- Error -->
    <p v-if="error" class="text-xs text-red-500">
      {{ error }}
    </p>

    <!-- Empty -->
    <p v-if="!loading && !error && userStatus.length === 0" class="text-xs text-gray-500">
      No user statuses available.
    </p>
  </div>
</template>
