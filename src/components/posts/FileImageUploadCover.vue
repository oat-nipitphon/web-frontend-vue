<template>
  <div class="w-full">
    <div class="mt-2 flex justify-center rounded-lg border-2 border-dashed px-6 py-10">
      <div class="text-center">
        <!-- Preview Image -->
        <div v-if="props.initialImage" class="relative group w-32 mx-auto">
          <img :src="props.initialImage" class="mb-2 h-32 w-32 object-cover rounded-md shadow" loading="lazy" />
          <button type="button"
            class="absolute top-1 right-1 bg-red-500 text-white text-xs rounded-full px-2 py-1 opacity-0 group-hover:opacity-100 transition"
            @click="removeImage">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
              stroke="#ff0000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M18 6 6 18"></path>
              <path d="m6 6 12 12"></path>
            </svg>
          </button>
        </div>

        <!-- Empty State -->
        <div v-else>
          <svg class="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48">
            <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 
                01-4 4H12a4 4 0 01-4-4v-4m32-4l-8.586-8.586a2 2 0 
                00-2.828 0L18 32l-6-6-6 6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <div class="mt-4 text-sm text-gray-600">
            <label :for="inputId" class="cursor-pointer text-indigo-600 font-semibold">
              File Image Upload
            </label>
            <span> or drag and drop</span>
          </div>
          <p class="text-xs text-gray-600">PNG, JPG, GIF up to 10 MB</p>
        </div>

        <!-- Hidden File Input -->
        <input :id="inputId" ref="fileInput" type="file" accept="image/*" class="mt-3 block w-full text-sm text-gray-500
         file:mr-4 file:py-2 file:px-4
         file:rounded-full file:border-0
         file:text-sm file:font-semibold
         file:bg-indigo-50 file:text-indigo-700
         hover:file:bg-indigo-100" @change="handleFileChange" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";

const props = defineProps({
  label: String,
  inputId: { type: String, default: "file-upload" },
  initialImage: { type: [String, Object], default: null },
});
const emit = defineEmits(["update:file"]);

const previewUrl = ref(null);
const fileInput = ref(null);


function handleFileChange(e) {
  const file = e.target.files[0];
  if (file) {
    previewUrl.value = e.target.files[0];
  } else {
    previewUrl.value = props.initialImage;
  }
  emit("update:file", file);
}

function removeImage() {
  previewUrl.value = null;
  emit("update:file", null);
}
</script>
