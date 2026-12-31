<template>
  <!-- Header -->
  <div class="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
    <div>
      <div class="mb-2 flex items-center gap-2 text-sm text-slate-500">
        <span>Dashboard</span>
        <span>/</span>
        <span class="font-medium text-indigo-600">Posts</span>
        <span>/</span>
        <span>Create</span>
      </div>

      <h1 class="text-3xl font-bold tracking-tight text-slate-800">Create New Post</h1>

      <p class="mt-2 text-sm text-slate-500">
        Share your ideas, stories and experiences with the community.
      </p>
    </div>

    <div>
      <button
        type="button"
        @click=""
        class="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-600 shadow-sm transition hover:border-slate-300 hover:bg-slate-100 hover:text-slate-800"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="h-4 w-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          stroke-width="2"
        >
          <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
        Back
      </button>
    </div>
  </div>
</template>
