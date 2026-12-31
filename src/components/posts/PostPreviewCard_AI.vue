<script setup>
import { computed } from 'vue'
import DateTimeCard from '../DateTimeCard.vue'

const props = defineProps({
  post: {
    type: Object,
    required: true,
  },
})

// Post data
const postData = computed(() => props.post ?? {})

// Image
const postImage = computed(() => {
  return (
    postData.value.image_url ||
    postData.value.image?.image_url ||
    'https://placehold.co/1160x650?text=No+Image'
  )
})

// Category
const postType = computed(() => {
  return postData.value.post_type?.name || 'General'
})

// Author
const authorName = computed(() => {
  return (
    postData.value.user?.profile?.full_name || postData.value.user?.username || 'Unknown Author'
  )
})

// Author image
const authorImage = computed(() => {
  return (
    postData.value.user?.profile?.image_url ||
    'https://ui-avatars.com/api/?name=User&background=e5e7eb&color=374151'
  )
})

// Title
const postTitle = computed(() => {
  return postData.value.title || 'Untitled Post'
})

// Content
const postContent = computed(() => {
  return postData.value.content || 'No content available.'
})

// Post ID
const postId = computed(() => postData.value.id)

// Debug
console.log('Post Preview Card:', props.post)
</script>

<template>
  <article
    class="group relative overflow-hidden rounded-xl bg-white shadow-xs ring-1 ring-gray-200 transition-shadow hover:shadow-lg has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-indigo-600"
  >
    <!-- Post Image -->
    <img
      :src="postImage"
      :alt="postTitle"
      loading="lazy"
      class="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-105"
    />

    <div class="p-5">
      <!-- Post Type -->
      <p class="text-sm font-medium text-indigo-600">
        {{ postType }}
      </p>

      <!-- Post Title -->
      <h3 class="mt-1 text-lg font-semibold text-gray-900">
        <RouterLink
          :to="{ name: 'PostDetail', params: { id: postId } }"
          class="after:absolute after:inset-0 focus-visible:outline-none"
        >
          {{ postTitle }}
        </RouterLink>
      </h3>

      <!-- Post Content -->
      <p class="mt-2 line-clamp-3 text-sm/relaxed text-gray-600">
        {{ postContent }}
      </p>

      <!-- Author Information -->
      <div class="mt-5">
        <div class="flex items-center gap-3">
          <img
            :src="authorImage"
            :alt="authorName"
            loading="lazy"
            class="size-8 rounded-full object-cover"
          />

          <div class="text-sm">
            <p class="font-medium text-gray-900">
              {{ authorName }}
            </p>

            <p class="text-gray-500">
              <DateTimeCard :date="postData.created_at" />
            </p>
          </div>
        </div>
      </div>
    </div>
  </article>
</template>
