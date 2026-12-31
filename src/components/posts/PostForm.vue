
<script setup>
import { reactive, ref } from 'vue'

import PostImageUpload from './PostImageUpload.vue'
import PostTypeSelector from './PostTypeSelector.vue'

const props = defineProps({
  postTypes: {
    type: Array,
    default: () => [],
  },
  loading: {
    type: Boolean,
    default: false,
  },
  errorMessage: {
    type: String,
    default: '',
  },
  successMessage: {
    type: String,
    default: '',
  },
})

const emit = defineEmits([
  'submit',
  'cancel',
])

const form = reactive({
  title: '',
  content: '',
  typeId: '',
  newType: '',
  image: null,
})

const typeMode = ref('existing')
const imageError = ref('')

const resetForm = () => {
  form.title = ''
  form.content = ''
  form.typeId = ''
  form.newType = ''
  form.image = null

  typeMode.value = 'existing'
  imageError.value = ''
}

const handleSubmit = () => {

  if (!form.title.trim() || !form.content.trim()) {
    return
  }

  if (typeMode.value === 'existing' && !form.typeId) {
    return
  }

  if (typeMode.value === 'new' && !form.newType.trim()) {
    return
  }

  const payload = {
    title: form.title.trim(),
    content: form.content.trim(),
    typeId: typeMode.value === 'existing'
      ? form.typeId
      : null,
    newType: typeMode.value === 'new'
      ? form.newType.trim()
      : null,
    image: form.image,
  }

  emit('submit', payload)
}

defineExpose({
  resetForm,
})
</script>

<template>
  <form @submit.prevent="handleSubmit">

    <!-- Title -->
    <div class="mb-3">

      <label class="form-label fw-semibold">
        Post Title <span class="text-danger">*</span>
      </label>

      <input
        v-model="form.title"
        type="text"
        class="form-control"
        placeholder="Enter post title"
        required
        :disabled="loading"
      />

    </div>

    <!-- Content -->
    <div class="mb-3">

      <label class="form-label fw-semibold">
        Content <span class="text-danger">*</span>
      </label>

      <textarea
        v-model="form.content"
        class="form-control"
        rows="6"
        placeholder="Write your post..."
        required
        :disabled="loading"
      ></textarea>

    </div>

    <!-- Post Type -->
    <div class="mb-3">

      <PostTypeSelector
        v-model:type-mode="typeMode"
        v-model:type-id="form.typeId"
        v-model:new-type="form.newType"
        :post-types="postTypes"
      />

    </div>

    <!-- Image -->
    <div class="mb-3">

      <PostImageUpload
        v-model="form.image"
        :max-size="2"
        @error="imageError = $event"
      />

      <small
        v-if="imageError"
        class="text-danger"
      >
        {{ imageError }}
      </small>

    </div>

    <!-- Error -->
    <div
      v-if="errorMessage"
      class="alert alert-danger"
    >
      {{ errorMessage }}
    </div>

    <!-- Success -->
    <div
      v-if="successMessage"
      class="alert alert-success"
    >
      {{ successMessage }}
    </div>

    <!-- Actions -->
    <div class="d-flex gap-2 mt-4">

      <button
        type="submit"
        class="btn btn-success"
        :disabled="loading || !!imageError"
      >
        {{ loading ? 'Saving...' : 'Create Post' }}
      </button>

      <button
        type="button"
        class="btn btn-secondary"
        :disabled="loading"
        @click="emit('cancel')"
      >
        Cancel
      </button>

    </div>

  </form>
</template>
