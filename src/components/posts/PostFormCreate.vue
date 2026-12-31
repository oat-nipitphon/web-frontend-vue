<script setup>
import { reactive, ref } from 'vue'

import PostImageUpload from './PostImageUpload.vue'
import PostTypeSelector from './PostTypeSelector.vue'

import BaseInput from '../BaseInput.vue'
import BaseLabel from '../BaseLabel.vue'
import BaseTextArea from '../BaseTextArea.vue'
import BaseSelect from '../BaseSelect.vue'
import BaseFileImageUpload from '../BaseFileImageUpload.vue'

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

const emit = defineEmits(['submit', 'cancel'])

const form = reactive({
  title: '',
  content: '',
  typeId: '',
  newType: null,
  image: null,
})

const imageError = ref('')

const isSelectType = ref(true)
const isButtonSelect = ref(false)
const isNewType = ref(false)

const onSelectType = () => {
  if (form.value.typeId === 'new') {
    isSelectType.value = false
    isNewType.value = true
    isButtonSelect.value = true
    form.value.typeId = ''
  } else {
    form.value.newType = ''
  }
}

const onSelectAgain = () => {
  isSelectType.value = true
  isNewType.value = false
  isButtonSelect.value = false
}

const resetForm = () => {
  form.title = ''
  form.content = ''
  form.typeId = ''
  form.newType = ''
  form.image = null
}

const handleSubmit = () => {
  const title = form.title?.trim() || null
  const content = form.content?.trim() || null
  const typeId = form.typeId?.trim() || null
  const newType = form.newType?.trim() || null

  const payload = {
    title,
    content,
    typeId,
    newType,
    image: form.image || null,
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
      <BaseInput
        id="formTitle"
        v-model="form.title"
        label="หัวข้อ"
        type="text"
        placeholder="หัวข้อเรื่อง..."
        :disabled="loading"
      />
    </div>

    <!-- Content -->
    <div class="mb-3">
      <BaseTextArea
        id="formContent"
        v-model="form.content"
        label="เนื้อหา"
        placeholder="เขียนบทความ..."
        :disabled="loading"
      ></BaseTextArea>
    </div>

    <!-- Post Type -->
    <div class="mb-3">
      <div class="grid" v-if="isSelectType">
        <BaseLabel for-id="labelSeleteType" text="Select type" />
        <BaseSelect
          id="postTypes"
          @change="onSelectType"
          v-model="form.typeId"
          :options="postTypes"
          optionKey="id"
          optionLabel="name"
          placeholder="Please select a type"
        >
          <option value="new">add type +</option>
        </BaseSelect>
      </div>

      <div class="grid grid-rows-2" v-if="isNewType">
        <div class="grid grid-cols-2">
          <div>
            <BaseLabel for-id="labelNewType" text="Add type" />
          </div>
          <div v-if="isButtonSelect" class="flex justify-end mt-auto mb-auto">
            <button @click="onSelectAgain" class="btn btn-sm">
              <BaseLabel for-id="labelNewType" text="Select type again" />
            </button>
          </div>
        </div>
        <BaseInput
          id="postNewType"
          type="text"
          v-model="form.newType"
          placeholder="input new type .."
        />
      </div>
    </div>

    <!-- Image -->
    <div class="mt-3">
      <BaseLabel class="mb-3" for-id="postImage" text="Image Preview" />
      <PostImageUpload
        class="mt-3"
        v-model="form.image"
        :max-size="2"
        @error="imageError = $event"
      />

      <small v-if="imageError" class="text-danger">
        {{ imageError }}
      </small>
      <!-- <BaseFileImageUpload /> -->
    </div>

    <!-- Error -->
    <!-- <div v-if="errorMessage" class="alert alert-danger">
      {{ errorMessage }}
    </div> -->

    <!-- Success -->
    <!-- <div v-if="successMessage" class="alert alert-success">
      {{ successMessage }}
    </div> -->

    <!-- Actions -->
    <div class="grid grid-cols-2 mt-5">
      <button
        type="submit"
        class="w-1/2 m-auto px-5 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-medium shadow-sm hover:bg-blue-700 active:scale-95 transition-all duration-200"
        :disabled="loading"
      >
        {{ loading ? 'Saving...' : 'Save' }}
      </button>

      <button
        type="button"
        class="w-1/2 m-auto px-5 py-2.5 rounded-xl bg-red-600 text-white text-sm font-medium shadow-sm hover:bg-red-700 active:scale-95 transition-all duration-200"
        :disabled="loading"
        @click="emit('cancel')"
      >
        Cancel
      </button>
    </div>
  </form>
</template>
