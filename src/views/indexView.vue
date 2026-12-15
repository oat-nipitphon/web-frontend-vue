<script setup>
import AuthModal from '@/components/auth/AuthModal.vue'
</script>

<template>
  <section class="bg-white lg:grid lg:h-screen lg:place-content-center">
    <div
      class="mx-auto w-screen max-w-7xl px-4 py-16 sm:px-6 sm:py-24 md:grid md:grid-cols-2 md:items-center md:gap-4 lg:px-8 lg:py-32"
    >
      <div class="max-w-prose text-left">
        <h1 class="text-4xl font-bold text-gray-900 sm:text-5xl">
          Laravel Vue
          <strong class="text-indigo-600"> Web Blog </strong>
        </h1>
        <p class="mt-5 text-2xl font-bold text-gray-900">tailwindcss pinia axios</p>

        <p class="mt-4 text-base text-pretty text-gray-700 sm:text-lg/relaxed">
          Developer. Nipitphon
        </p>
        <div class="flex justify-center items-center mt-5">
          <AuthModal />
        </div>
      </div>
      <div class="m-auto">
        <img
          src="/src/assets/images/keyboard.jpg"
          alt="Keyboard"
          class="mx-auto hidden max-w-md text-gray-900 md:block"
          viewBox="0 0 1024 768"
          aria-hidden="true"
        />
      </div>
    </div>
  </section>
</template>
