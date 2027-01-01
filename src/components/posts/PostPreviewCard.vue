<script setup>
import { RouterLink } from 'vue-router'
const props = defineProps({
  posts: {
    type: Object,
    required: true,
  },
  user: {
    type: Object,
    required: true,
  },
  onPostDelete: {
    type: Function,
    required: true,
  },
})
const formatDateTime = {
  formatDate(dateTime) {
    if (!dateTime) return
    const date = new Date(dateTime)
    const year = date.getFullYear() + 543
    const month = date.getMonth()
    const day = date.getDate()

    const thaiMonths = [
      'มกราคม',
      'กุมภาพันธ์',
      'มีนาคม',
      'เมษายน',
      'พฤษภาคม',
      'มิถุนายน',
      'กรกฎาคม',
      'สิงหาคม',
      'กันยายน',
      'ตุลาคม',
      'พฤศจิกายน',
      'ธันวาคม',
    ]

    return `${day} ${thaiMonths[month]} ${year}`
  },
  formatTime(dateTime) {
    if (!dateTime) return

    const date = new Date(dateTime)
    const hour = date.getHours().toString().padStart(2, '0')
    const minute = date.getMinutes().toString().padStart(2, '0')
    const second = date.getSeconds().toString().padStart(2, '0')

    return `เวลา ${hour}:${minute}:${second} น.`
  },
}

const handleDelete = (postId) => {
  props.onPostDelete(postId)
  console.log('handleDelete', postId)
}
</script>
<template>
  <!-- Responsive Grid -->
  <div
    class="grid w-full grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-4"
  >
    <article
      v-for="post in props.posts"
      :key="post.id"
      class="group relative flex h-full min-w-0 flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:ring-indigo-200"
    >
      <!-- Post Image -->
      <div class="relative w-full overflow-hidden bg-gray-100">
        <img
          v-for="imgPost in post?.postImage"
          :key="imgPost.id"
          :src="`data:image/png;base64,${imgPost?.imageData}`"
          :alt="post?.title || 'Post Image'"
          loading="lazy"
          decoding="async"
          class="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        <!-- Default image when no image -->
        <div
          v-if="!post?.postImage?.length"
          class="flex aspect-video w-full items-center justify-center bg-linear-to-br from-indigo-100 to-purple-100"
        >
          <svg
            class="size-14 text-indigo-300"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.5"
          >
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <circle cx="8.5" cy="8.5" r="1.5" />
            <path d="m21 15-5-5L5 21" />
          </svg>
        </div>

        <!-- Edit / Delete Actions -->
        <div
          v-if="post?.user?.id === props.user?.id"
          class="absolute right-3 top-3 z-10 flex items-center gap-2"
        >
          <!-- Edit -->
          <RouterLink
            :to="{
              name: 'post.edit',
              params: { id: post.id },
            }"
            class="flex size-9 items-center justify-center rounded-xl bg-white/95 text-indigo-600 shadow-md backdrop-blur-sm transition-all duration-200 hover:scale-110 hover:bg-indigo-600 hover:text-white active:scale-95"
            title="Edit Post"
            aria-label="Edit Post"
          >
            <svg
              class="size-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="m15 5 4 4" />
              <path d="M4 20h4l11-11a2.8 2.8 0 0 0-4-4L4 16z" />
            </svg>
          </RouterLink>

          <!-- Delete -->
          <button
            type="button"
            @click.stop="handleDelete(post.id)"
            class="flex size-9 items-center justify-center rounded-xl bg-white/95 text-red-500 shadow-md backdrop-blur-sm transition-all duration-200 hover:scale-110 hover:bg-red-500 hover:text-white active:scale-95"
            title="Delete Post"
            aria-label="Delete Post"
          >
            <svg
              class="size-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M3 6h18" />
              <path d="M8 6V4h8v2" />
              <path d="m19 6-1 14H6L5 6" />
              <path d="M10 11v6" />
              <path d="M14 11v6" />
            </svg>
          </button>
        </div>
      </div>

      <!-- Post Content -->
      <div class="flex flex-1 flex-col p-4 sm:p-5">
        <!-- Title -->
        <h3
          class="line-clamp-2 min-h-12 text-base font-bold leading-6 text-gray-900 transition-colors group-hover:text-indigo-600 sm:text-lg"
        >
          {{ post?.title }}
        </h3>

        <!-- Description -->
        <p class="mt-2 line-clamp-3 flex-1 text-sm leading-6 text-gray-600">
          {{ post?.content }}
        </p>

        <!-- Divider -->
        <div class="my-4 border-t border-gray-100"></div>

        <!-- User Profile -->
        <div class="flex min-w-0 items-center gap-3">
          <img
            :src="
              post?.user?.profile?.profileImage?.imageData
                ? `data:image/png;base64,${post.user.profile.profileImage.imageData}`
                : 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=160&h=160'
            "
            alt="User Profile"
            loading="lazy"
            class="size-10 shrink-0 rounded-full object-cover ring-2 ring-gray-100"
          />

          <div class="min-w-0 flex-1">
            <p class="truncate text-sm font-semibold text-gray-900">
              {{ post?.user?.email }}
            </p>

            <p class="mt-1 truncate text-xs text-gray-500">
              {{ formatDateTime.formatDate(post?.updatedAt) }}
            </p>
          </div>
        </div>
      </div>
    </article>
  </div>
</template>
