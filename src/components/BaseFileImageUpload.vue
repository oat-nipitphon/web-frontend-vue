
<script setup>
import { reactive, ref, onBeforeUnmount } from 'vue'

const fileInput = ref(null)
const imageUrlPreview = ref(null)
const isUploading = ref(false)
const errorMessage = ref('')

const form = reactive({
  imageFile: null,
})

// ============== File Change ===================== //
const handleFileChange = (event) => {
  const file = event.target.files?.[0]

  if (!file) return

  // Validate Image Type
  if (!file.type.startsWith('image/')) {
    errorMessage.value = 'Please select an image file.'
    event.target.value = ''
    form.imageFile = null

    if (imageUrlPreview.value) {
      URL.revokeObjectURL(imageUrlPreview.value)
      imageUrlPreview.value = null
    }

    return
  }

  // Validate Image Size (5 MB)
  if (file.size > 5 * 1024 * 1024) {
    errorMessage.value = 'Image size must not exceed 5 MB.'
    event.target.value = ''
    form.imageFile = null
    return
  }

  errorMessage.value = ''

  // Remove Previous Preview URL
  if (imageUrlPreview.value) {
    URL.revokeObjectURL(imageUrlPreview.value)
  }

  form.imageFile = file
  imageUrlPreview.value = URL.createObjectURL(file)
}

// ============== Input File Upload ===================== //
const openFileInput = () => {
  fileInput.value?.click()
}

// ============== Upload Image Request API ===================== //
const onImageUpload = async () => {

  if (!form.imageFile) {
    errorMessage.value = 'Please choose an image first.'
    return
  }

  try {

    isUploading.value = true
    errorMessage.value = ''

    const formData = new FormData()
    formData.append('imageFile', form.imageFile)

    // Debug FormData
    for (const [key, value] of formData.entries()) {
      console.log(key, value)
    }


  } catch (error) {

    console.error('Upload Error:', error)
    // error.response?.data || error

  } finally {
    isUploading.value = false
  }
}

// ============== Cleanup ===================== //
onBeforeUnmount(() => {
  if (imageUrlPreview.value) {
    URL.revokeObjectURL(imageUrlPreview.value)
  }
})

</script>

<template>
  <div class="flex-container">
    <form @submit.prevent="onImageUpload">

      <div class="ibox-file-photo">

        <div class="row">
          <img
            :src="
              imageUrlPreview ||
              'https://scontent.fkkc3-1.fna.fbcdn.net/v/t39.30808-6/498246709_3904508883132309_1516510750281351434_n.jpg?stp=dst-jpg_tt6&cstp=mx2048x1152&ctp=s2048x1152&_nc_cat=103&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=cc71e4&_nc_eui2=AeGmzlCvyocb97g4eJSFo94RkEcDmektVoqQRwOZ6S1Wim41xZZJZM2upgJWaIRRskRwSEXLjrxG0Q5Oi9-DXAf7&_nc_ohc=0mQEVsvPvMcQ7kNvwEhrFZy&_nc_oc=Adrn8aUABwwP5RZQUamZNXFlQT2Z2P1A-qkGKv4072X9ise1ueg4YQAA0c1kWtOlVH3-M69dtopslIbtTU4go0wi&_nc_zt=23&_nc_ht=scontent.fkkc3-1.fna&_nc_gid=RTVX7rjF8akHxAtxya3Mew&_nc_ss=7b3a8&oh=00_AQZaiso46z5Yzgwsctp6O6gS7B-cL7Qvfg6Yd3Ht-Xzznw&oe=6B3B6EDD'
            "
            alt="Image Preview"
            style="width: 250px; height: 150px; object-fit: cover"
          />
        </div>

        <div class="row">
          <input
            ref="fileInput"
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            @change="handleFileChange"
            hidden
          />

          <button
            type="button"
            class="btn btn-sm btn-primary"
            @click="openFileInput"
          >
            Choose File
          </button>
        </div>

        <p v-if="errorMessage" class="text-danger">
          {{ errorMessage }}
        </p>

        <div class="row" style="margin-top: 50px">

          <button
            type="submit"
            class="btn btn-sm btn-success"
            :disabled="isUploading || !form.imageFile"
          >
            {{ isUploading ? 'Uploading...' : 'Upload' }}
          </button>

        </div>

      </div>

    </form>
  </div>
</template>
