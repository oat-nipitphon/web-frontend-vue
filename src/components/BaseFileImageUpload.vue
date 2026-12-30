<script setup>
import { reactive, ref } from 'vue'

const imageUrlPreview = ref()
const form = reactive({
    imageFile: null,
})

// ============== File Change ===================== //
const handleFileChange = (event) => {
  const file = event.target.files?.[0]
  if (!file) return
  if (!file.type.startsWith('image/')) {
    event.target.value = ''
    form.filePhoto = null
    imageUrlPreview.value = null
    return
  }
  form.imageFile = file
  imageUrlPreview.value = URL.createObjectURL(file)
}

// ============== Input File Upload ===================== //
const openFileInput = () => {
  fileInput.value.click()
}


// ============== Upload Image Requert API ===================== //
const onImageUpload = async () => {
  const formData = new FormData()
  formData.append('imageFile', form.imageFile)
  for (const [key, value] of formData.entries()) {
    console.log(`Function onImageUpload Log FormData :: ${key}:`, value)
  }
}

</script>

<template>
  <div class="flex-container">
    <form @submit.prevent="onImageUpload(form)">
      <div class="ibox-file-photo">
        <div class="row">
          <img
            :src="
              imageUrlPreview ||
              '/src/assets/images/keyboard.jpg'
            "
            alt="Image Preview"
            style="width: 250px; height: 150px"
          />
        </div>
        <div class="row">
          <input ref="fileInput" type="file" @change="handleFileChange" accept="image/*" hidden />
          <button type="button" class="btn btn-sm btn-primary" @click="openFileInput">
            Choose File
          </button>
        </div>
        <div class="row" style="margin-top: 50px">
          <button type="submit" class="btn btn-sm btn-success">Upload</button>
        </div>
      </div>
    </form>
  </div>
</template>

<style>
.flex-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 300px;
}

.flex-container img {
  display: block;
  margin: 0 auto;
}

.row {
  margin-bottom: 20px;
}
</style>
