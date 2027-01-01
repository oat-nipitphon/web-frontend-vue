<script setup>
import { RouterLink } from 'vue-router';
const props = defineProps({
  posts: {
    type: Object,
    required: true,
  },
  userId: {
    type: Object,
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
</script>
<template>
  <div class="m-auto shadow-full rounded-full p-5" v-for="post in props.posts" :key="post.id">
    <article
      class="relative overflow-hidden rounded-xl bg-white shadow-xs ring-1 ring-gray-200 transition-shadow hover:shadow-lg has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-indigo-600"
    >
      <img
        alt="ImagePreview"
        v-for="imgPost in post?.postImage"
        :key="imgPost.id"
        :src="`data:image/png;base64,${imgPost?.imageData}`"
        class="aspect-video w-full object-cover"
      />
      <div class="p-5">
        <p class="flex justify-end-safe items-end-safe text-sm font-medium text-indigo-600">
          <RouterLink
            v-if="post.user.id === props.userId"
            :to="{
              name: 'post.edit',
              params: {
                id: post.id
              }
            }"
            type="button"
            class="absolute top-3 right-3 z-10 flex items-center justify-center w-9 h-9 rounded-full hover:scale-110 active:scale-95 transition-all duration-200"
            <!-- 
            title="Remove image"
            aria-label="Remove image"
            @click.stop="removeImage" 
            -->
          >
          <img src="https://cdn-icons-png.flaticon.com/128/10747/10747218.png" alt="ButtonEditPost">
            <!-- <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="2"
              stroke="currentColor"
              class="w-5 h-5"
            >
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
            </svg> -->
          </RouterLink>
        </p>
        <h3 class="mt-1 text-lg font-semibold text-gray-900">
          <a href="#" class="after:absolute after:inset-0 focus-visible:outline-none">{{
            post?.title
          }}</a>
        </h3>
        <p class="mt-2 line-clamp-3 text-sm/relaxed text-gray-600">
          {{ post?.content }}
        </p>
        <div class="mt-5">
          <div class="flex items-center gap-3">
            <img
              alt="PhotoAccount"
              :src="
                post?.user?.profile?.profileImage?.imageData
                  ? `data:image/png;base64,${post?.user?.profile?.profileImage?.imageData}`
                  : 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=160&h=160'
              "
              class="size-8 rounded-full object-cover"
            />
            <div class="text-sm">
              <p class="font-medium text-gray-900">{{ post?.user?.email }}</p>
              <p class="text-gray-500">
                {{ formatDateTime.formatDate(post?.createdAt) }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </article>
  </div>
</template>
