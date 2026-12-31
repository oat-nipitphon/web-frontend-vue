
<script setup>
import { ref, watch, onBeforeUnmount } from 'vue'

const props = defineProps({
  modelValue: {
    type: [File, Object],
    default: null,
  },
  maxSize: {
    type: Number,
    default: 2,
  },
})

const emit = defineEmits([
  'update:modelValue',
  'error',
])

const fileInput = ref(null)
const imagePreview = ref(null)

const revokePreview = () => {
  if (imagePreview.value?.startsWith('blob:')) {
    URL.revokeObjectURL(imagePreview.value)
  }

  imagePreview.value = null
}

const openFileInput = () => {
  fileInput.value?.click()
}

const handleFileChange = (event) => {
  const file = event.target.files?.[0]

  if (!file) return

  const allowedTypes = [
    'image/jpeg',
    'image/png',
    'image/gif',
    'image/webp',
  ]

  if (!allowedTypes.includes(file.type)) {
    emit('error', 'Invalid image format.')
    event.target.value = ''
    return
  }

  if (file.size > props.maxSize * 1024 * 1024) {
    emit('error', `Image size must not exceed ${props.maxSize} MB.`)
    event.target.value = ''
    return
  }

  revokePreview()

  imagePreview.value = URL.createObjectURL(file)

  emit('update:modelValue', file)
  emit('error', '')
}

const removeImage = () => {
  revokePreview()

  emit('update:modelValue', null)

  if (fileInput.value) {
    fileInput.value.value = ''
  }
}

watch(
  () => props.modelValue,
  (value) => {
    if (!value) {
      revokePreview()
    }
  }
)

onBeforeUnmount(() => {
  revokePreview()
})
</script>

<template>
  <div class="post-image-upload">

    <label class="form-label fw-semibold">
      Post Image
    </label>

    <div v-if="imagePreview" class="mb-3">
      <img
        :src="imagePreview"
        alt="Image Preview"
        class="img-thumbnail"
        style="width: 250px; height: 180px; object-fit: cover"
      />
    </div>

    <input
      ref="fileInput"
      type="file"
      accept="image/jpeg,image/png,image/gif,image/webp"
      class="d-none"
      @change="handleFileChange"
    />

    <div class="d-flex gap-2">
      <button
        type="button"
        class="btn btn-outline-primary btn-sm"
        @click="openFileInput"
      >
        Choose Image
      </button>

      <button
        v-if="imagePreview"
        type="button"
        class="btn btn-outline-danger btn-sm"
        @click="removeImage"
      >
        Remove
      </button>
    </div>

    <small class="text-muted d-block mt-2">
      JPEG, PNG, GIF, WEBP (Maximum {{ maxSize }} MB)
    </small>

  </div>
</template>
