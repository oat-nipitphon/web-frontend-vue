<script setup>
import { onMounted, ref, reactive, watch } from 'vue'
import { useRouter, useRoute, RouterLink } from 'vue-router'
import { storeToRefs } from 'pinia'
import { usePostStore } from '@/stores/postStore'

import Swal from 'sweetalert2'
import FileImageUploadCover from '@/components/posts/FileImageUploadCover.vue'
import BaseInput from '@/components/BaseInput.vue'
import BaseLabel from '@/components/BaseLabel.vue'
import BaseTextArea from '@/components/BaseTextArea.vue'
import BaseSelect from '@/components/BaseSelect.vue'
import PostImageUpload from '@/components/posts/PostImageUpload.vue'
import DateTimeCard from '@/components/DateTimeCard.vue'

const route = useRoute()
const router = useRouter()
const loading = ref(false)

const postStore = usePostStore()
const { storePostTypes, storePostEdit, storePostUpdate } = postStore
const { postTypes } = storeToRefs(postStore)

const isSelectType = ref(true)
const isButtonSelect = ref(false)
const isNewType = ref(false)

const imageError = ref('')
const imagePreviewUrl = ref(null)
const imageFile = ref(null)

const formPostEdit = ref(null)
const form = reactive({
  id: '',
  title: '',
  content: '',
  typeId: '',
  typeName: '',
  newType: '',
  image: null,
})

const onUpdate = async () => {
  try {
    loading.value = true
    const swalFire = await Swal.fire({
      title: 'Confirm Edit!',
      text: 'Do you want to edit post yes or no ',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Update',
      cancelButtonText: 'Cancel',
    })

    if (!swalFire.isConfirmed) return

    const formData = new FormData()

    formData.append('id', form.id)
    formData.append('title', form.title)
    formData.append('content', form.content)
    formData.append('typeId', form.typeId)
    formData.append('newType', form.newType)

    if (!imageFile.value) {
      formData.append('imageFile', formPostEdit.value.post?.postImage)
      console.log('formData append ', formPostEdit.value.post?.postImage)
    } else {
      formData.append('imageFile', imageFile.value)
    }

    formData.append("_method", "PUT")

    for (const [key, value] of formData.entries()) {
      console.log(`${key} :: `, value)
    }
    const result = await storePostUpdate(formData)

    if (!result.success) {
      console.log('update post false ', result?.error)
      return 
    }
    Swal.fire({
      title: 'Success',
      icon: 'success',
      showConfirmButton: true,
    }).then((isConfirmed) => {
      if (!isConfirmed) return
      router.push({
        name: 'home'
      })
    })
  } catch (error) {
    console.error('Post Edit View Function onUpdate ', error)
  } finally {
    loading.value = false
  }
}

onMounted(async () => {

  // ====== Get Post Types =========
  await storePostTypes()

  // ====== Get Post Edit And Post map data ===========
  formPostEdit.value = await storePostEdit(route.params.id)
  onPostMapData(formPostEdit.value.post)
  
})

function onPostMapData (post) {
  try {
    if (!post) {
      Swal.fire('onPostMapData', 'Post not found.', 'warning')
    }
    form.id = post?.id
    form.title = post?.title
    form.content = post?.content
    form.newType = ""
    form.typeId = post?.postType?.id
    form.typeName = post?.postType?.name
    
    if (!post?.postImage?.imageData) {
      Swal.fire('onPostMapData', 'post image data not found.', 'error')
    }
    
    imagePreviewUrl.value = `data:image/png;base64,${post?.postImage?.imageData}`

  } catch (error) {
    console.error('onPostMapData Error :: ', error)
  }
}

watch(imageFile, (newFile) => {
  if (!newFile) return
  if (!newFile instanceof File) return
  const reader = new FileReader()
  reader.onload = (e) => {
    imagePreviewUrl.value = e.target.result
  }
  reader.readAsDataURL(newFile)
})

const onSelectType = () => {
  if (form.typeId !== "addType") return
  isSelectType.value = false
  isNewType.value = true
  isButtonSelect.value = true
}
const onSelectAgain = () => {
  isSelectType.value = true
  isNewType.value = false
  isButtonSelect.value = false
}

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
              <h2 class="text-xl font-bold text-slate-800">Post Edit</h2>

              <p class="mt-1 text-sm text-slate-500">
                <DateTimeCard />
              </p>
            </div>
          </div>
        </div>

        <!-- Form Content -->
        <div class="px-6 py-8 sm:px-10 sm:py-10">
          <div class="mx-auto max-w-3xl">
            <form @submit.prevent="onUpdate(form)">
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
                    placeholder="--- Select type post ---"
                  >
                    <option value="addType">Add type post.</option>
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
                <!-- <PostImageUpload
                  class="mt-3"
                  v-model="form.image"
                  :max-size="2"
                  @error="imageError = $event"
                />

                <small v-if="imageError" class="text-danger">
                  {{ imageError }}
                </small> -->
                <FileImageUploadCover label="Upload Image" input-id="cover-upload" :initial-image="imagePreviewUrl" @update:file="imageFile = $event"/>
              </div>

              <!-- Actions -->
              <div class="grid grid-cols-2 mt-5">
                <button
                  type="submit"
                  class="w-1/2 m-auto px-5 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-medium shadow-sm hover:bg-blue-700 active:scale-95 transition-all duration-200"
                  :disabled="loading"
                >
                  {{ loading ? 'Updated...' : 'Update' }}
                </button>

                <RouterLink
                  type="button"
                  class="w-1/2 m-auto px-5 py-2.5 rounded-xl bg-red-600 text-white text-sm font-medium shadow-sm hover:bg-red-700 active:scale-95 transition-all duration-200"
                  :disabled="loading"
                  to="home"
                >
                  Cancel
                </RouterLink>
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
