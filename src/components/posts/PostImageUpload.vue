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

const emit = defineEmits(['update:modelValue', 'error'])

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

  const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp']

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
  },
)

onBeforeUnmount(() => {
  revokePreview()
})
</script>

<template>
  <div class="w-full">
    <!-- Image Preview Container -->
    <div
      class="relative flex items-center justify-center w-full aspect-video overflow-hidden rounded-2xl border-2 border-dashed border-gray-300 bg-gray-50 transition-all duration-300 hover:border-blue-400 hover:bg-blue-50/30"
      :class="imagePreview ? 'border-solid border-gray-200 bg-gray-100' : 'cursor-pointer'"
      @click="!imagePreview && openFileInput()"
    >
      <!-- Image Preview -->
      <img
        v-if="imagePreview"
        :src="imagePreview"
        alt="Image Preview"
        class="w-full h-full object-cover"
      />

      <!-- Upload Button -->
      <div v-else class="flex flex-col items-center justify-center gap-3 text-center px-4">
        <div
          class="flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 text-blue-600 transition-transform duration-300 hover:scale-110"
        >
          <img src="https://img.icons8.com/color/1200/add-image.jpg" width="100%" />
          <!-- <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="1.8"
            stroke="currentColor"
            class="w-8 h-8"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M3 16.5v2.25A2.25 2.25 0 0 0
                 5.25 21h13.5A2.25 2.25 0 0 0
                 21 18.75V16.5m-4.5-9L12 3m0 0
                 4.5 4.5M12 3v13.5"
            />
          </svg> -->
        </div>

        <div>
          <p class="text-sm font-semibold text-gray-700">Upload your image</p>

          <p class="mt-1 text-xs text-gray-500">Click to browse or select an image</p>
        </div>

        <!-- Helper Text -->
        <div class="flex items-center justify-between">
          <div class="grid grid-cols-2">
            <p class="text-xs text-gray-600">JPEG, PNG, GIF, WEBP</p>
            <p class="text-xs text-gray-600">Maximum {{ maxSize }} MB</p>
          </div>
        </div>

        <!-- <button
          type="button"
          class="px-5 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-medium shadow-sm hover:bg-blue-700 active:scale-95 transition-all duration-200"
          @click.stop="openFileInput"
        >
          Choose Image
        </button> -->
      </div>

      <!-- Remove Button -->
      <button
        v-if="imagePreview"
        type="button"
        title="Remove image"
        aria-label="Remove image"
        class="absolute top-3 right-3 z-10 flex items-center justify-center w-9 h-9 rounded-full bg-white/90 text-red-500 shadow-lg backdrop-blur-sm hover:bg-red-500 hover:text-white hover:scale-110 active:scale-95 transition-all duration-200"
        @click.stop="removeImage"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke-width="2"
          stroke="currentColor"
          class="w-5 h-5"
        >
          <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
        </svg>
      </button>
    </div>

    <!-- Hidden File Input -->
    <input
      ref="fileInput"
      type="file"
      accept="image/jpeg,image/png,image/gif,image/webp"
      class="hidden"
      @change="handleFileChange"
    />
  </div>
</template>
