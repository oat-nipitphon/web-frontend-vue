<script setup>
import { onMounted, ref, reactive } from 'vue'
import { useRouter } from 'vue-router'

import Swal from 'sweetalert2'
import PostFormCreate from '@/components/posts/PostFormCreate.vue'
import BaseInput from '@/components/BaseInput.vue'
import BaseLabel from '@/components/BaseLabel.vue'
import BaseTextArea from '@/components/BaseTextArea.vue'
import BaseSelect from '@/components/BaseSelect.vue'
import PostImageUpload from '@/components/posts/PostImageUpload.vue'

import { storeToRefs } from 'pinia'
import { usePostStore } from '@/stores/postStore'

import DateTimeCard from '@/components/DateTimeCard.vue'

const postStore = usePostStore()
const { storePostTypes, storePostCreate } = postStore
const { postTypes } = storeToRefs(postStore)

const router = useRouter()
const loading = ref(false)

const isSelectType = ref(true)
const isButtonSelect = ref(false)
const isNewType = ref(false)
const imageError = ref('')

const formCreate = ref(null)
const form = reactive({
  title: '',
  content: '',
  typeId: '',
  newType: null,
  image: null,
})

const resetForm = () => {
  form.title = ''
  form.content = ''
  form.typeId = ''
  form.newType = ''
  form.image = null
}

const onSelectType = () => {
  if (form.typeId === 'new') {
    isSelectType.value = false
    isNewType.value = true
    isButtonSelect.value = true
    form.typeId = ''
  } else {
    form.newType = ''
  }
}

const onSelectAgain = () => {
  isSelectType.value = true
  isNewType.value = false
  isButtonSelect.value = false
}

// ================= CREATE POST ================= //
const onCreate = async (form) => {
  try {
    loading.value = true

    const result = await storePostCreate(form)
    if (!result?.success) {
      Swal.fire({
        title: 'Error',
        text: result?.message,
        icon: 'error',
        showConfirmButton: true,
      })
      return
    }

    Swal.fire({
      title: 'Success',
      text: result?.message,
      icon: 'success',
      timer: 1500,
    }).then(() => {
      router.push({ name: 'home' })
    })
  } catch (error) {
    console.error('Create Post Error:', error || error.response.data.errors)
  } finally {
    loading.value = false
  }
}

// ================= CANCEL ================= //

const onCance = () => {
  router.back()
}

onMounted(async () => {
  await storePostTypes()
})
</script>

<template>
  <div class="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
    <div class="mx-auto max-w-5xl">
      <!-- Main Content -->
      <div
        class="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-200/50"
      >
        <!-- Card Header -->
        <div
          class="border-b border-slate-100 bg-linear-to-r from-indigo-50 via-white to-white px-6 py-7 sm:px-10"
        >
          <div class="flex items-center gap-4">
            <div
              class="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-lg shadow-indigo-200"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                stroke-width="1.8"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M12 20h9M16.5 3.5a2.12 2.12 0 013 3L8 18l-4 1 1-4L16.5 3.5z"
                />
              </svg>
            </div>

            <div>
              <h2 class="text-xl font-bold text-slate-800">Create Post</h2>

              <p class="mt-1 text-sm text-slate-500">
                <DateTimeCard />
              </p>
            </div>
          </div>
        </div>

        <!-- Form Content -->
        <div class="px-6 py-8 sm:px-10 sm:py-10">
          <div class="mx-auto max-w-3xl">
            <!-- <PostFormCreate
              ref="formCreate"
              :post-types="postTypes"
              :loading="loading"
              :error-message="errorMessage"
              :success-message="successMessage"
              @submit="onCreate"
              @cancel="onCance"
            /> -->
            <form @submit.prevent="onCreate(form)">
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
                  @click="onCance"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>

        <!-- Footer -->
        <div class="border-t border-slate-100 bg-slate-50/70 px-6 py-4 sm:px-10">
          <div
            class="flex flex-col gap-2 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between"
          >
            <span> Make sure your post information is correct before publishing. </span>

            <span class="font-medium text-slate-500"> Blog Management System </span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
