<script setup>
import {
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
  Menu,
  MenuButton,
  MenuItem,
  MenuItems,
} from '@headlessui/vue'
import { useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useAuthStore } from '@/stores/authStore'
import { onMounted } from 'vue'

const router = useRouter()

const authStore = useAuthStore()

const navigation = [
  { name: 'Home', href: 'home', current: true },
  { name: 'Reward', href: 'reward', current: false },
  { name: 'Profile', href: 'profile', current: false },
]

const onLogout = async () => {
  try {
    await authStore.storeLogout()
    router.push({
      name: 'index',
    })
  } catch (error) {
    console.error(error)
  }
}
</script>
<template>
  <Disclosure as="nav" class="sticky top-0 z-50 bg-gray-900 shadow-md" v-slot="{ open }">
    <div class="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
      <!-- Navbar -->
      <div class="flex h-16 items-center justify-between gap-3">
        <!-- Left: Mobile Menu + Logo + Navigation -->
        <div class="flex min-w-0 items-center gap-3">
          <!-- Mobile Menu -->
          <DisclosureButton
            class="inline-flex shrink-0 items-center justify-center rounded-lg p-2 text-gray-300 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-indigo-500 sm:hidden"
            aria-label="Toggle navigation"
          >
            <svg
              v-if="!open"
              class="size-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              stroke-width="2"
            >
              <path stroke-linecap="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>

            <svg
              v-else
              class="size-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              stroke-width="2"
            >
              <path stroke-linecap="round" d="m6 6 12 12M18 6 6 18" />
            </svg>
          </DisclosureButton>

          <!-- Logo -->
          <RouterLink :to="{ name: 'home' }" class="flex shrink-0 items-center gap-2">
            <img
              class="size-8"
              src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=500"
              alt="Logo"
            />

            <span class="hidden text-lg font-bold tracking-wide text-white sm:block">
              My Blog
            </span>
          </RouterLink>

          <!-- Desktop Navigation -->
          <div class="hidden sm:ml-5 sm:flex sm:items-center sm:gap-1">
            <RouterLink
              v-for="item in navigation"
              :key="item.name"
              :to="item.href"
              class="rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-200"
              :class="
                item.current
                  ? 'bg-indigo-600 text-white'
                  : 'text-gray-300 hover:bg-white/10 hover:text-white'
              "
            >
              {{ item.name }}
            </RouterLink>
          </div>
        </div>

        <!-- Right: Actions -->
        <div class="flex shrink-0 items-center gap-2 sm:gap-3">
          <!-- New Post -->
          <RouterLink
            :to="{ name: 'post.create' }"
            class="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-2 text-xs font-semibold text-white shadow-sm transition-all hover:bg-indigo-500 active:scale-95 sm:px-4 sm:text-sm"
          >
            <svg
              class="size-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
            >
              <path d="M12 5v14M5 12h14" />
            </svg>

            <span class="hidden xs:inline">New Post</span>
            <span class="xs:hidden">Post</span>
          </RouterLink>

          <!-- Notification -->
          <button
            type="button"
            aria-label="Notifications"
            class="relative flex size-9 shrink-0 items-center justify-center rounded-full text-gray-300 hover:bg-white/10 hover:text-white"
          >
            <svg
              class="size-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.8"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"
              />
              <path stroke-linecap="round" d="M10 21h4" />
            </svg>

            <!-- Notification Badge -->
            <span
              class="absolute right-1 top-1 size-2 rounded-full bg-red-500 ring-2 ring-gray-900"
            ></span>
          </button>

          <!-- Profile Dropdown -->
          <Menu as="div" class="relative shrink-0">
            <MenuButton
              class="flex items-center gap-2 rounded-full focus-visible:outline-2 focus-visible:outline-indigo-500"
            >
              <img
                :src="
                  authStore.user?.profile?.profileImage?.imageData
                    ? `data:image/png;base64,${authStore.user.profile.profileImage.imageData}`
                    : 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=96&h=96&q=80'
                "
                alt="Profile"
                class="size-9 rounded-full object-cover ring-2 ring-white/20"
              />

              <span class="hidden max-w-24 truncate text-sm font-medium text-white lg:block">
                {{ authStore.user?.username }}
              </span>
            </MenuButton>

            <transition
              enter-active-class="transition duration-100 ease-out"
              enter-from-class="scale-95 opacity-0"
              enter-to-class="scale-100 opacity-100"
              leave-active-class="transition duration-75 ease-in"
              leave-from-class="scale-100 opacity-100"
              leave-to-class="scale-95 opacity-0"
            >
              <MenuItems
                class="absolute right-0 z-50 mt-3 w-56 origin-top-right rounded-xl bg-gray-800 p-1.5 shadow-xl ring-1 ring-white/10 focus:outline-none"
              >
                <div class="border-b border-white/10 px-3 py-3">
                  <p class="truncate text-sm font-semibold text-white">
                    {{ authStore.user?.username }}
                  </p>
                  <p class="truncate text-xs text-gray-400">
                    {{ authStore.user?.email }}
                  </p>
                </div>

                <MenuItem v-slot="{ active }">
                  <RouterLink
                    :to="{ name: '' }"
                    class="mt-1 flex items-center rounded-lg px-3 py-2 text-sm text-gray-300"
                    :class="active && 'bg-white/10 text-white'"
                  >
                    <span>Profile</span>
                  </RouterLink>
                </MenuItem>

                <MenuItem v-slot="{ active }">
                  <RouterLink
                    :to="{ name: '' }"
                    class="flex items-center rounded-lg px-3 py-2 text-sm text-gray-300"
                    :class="active && 'bg-white/10 text-white'"
                  >
                    <span>Reward</span>
                  </RouterLink>
                </MenuItem>

                <MenuItem v-slot="{ active }">
                  <button
                    type="button"
                    @click="onLogout"
                    class="flex w-full items-center rounded-lg px-3 py-2 text-sm text-red-400"
                    :class="active && 'bg-red-500/10 text-red-300'"
                  >
                    Logout
                  </button>
                </MenuItem>
              </MenuItems>
            </transition>
          </Menu>
        </div>
      </div>
    </div>

    <!-- Mobile Navigation Panel -->
    <DisclosurePanel class="border-t border-white/10 sm:hidden">
      <div class="space-y-1 px-3 py-3">
        <DisclosureButton v-for="item in navigation" :key="item.name" as="template">
          <RouterLink
            :to="item.href"
            class="block rounded-lg px-3 py-3 text-sm font-medium"
            :class="
              item.current
                ? 'bg-indigo-600 text-white'
                : 'text-gray-300 hover:bg-white/10 hover:text-white'
            "
          >
            {{ item.name }}
          </RouterLink>
        </DisclosureButton>
      </div>
    </DisclosurePanel>
  </Disclosure>

  <!-- Main Content -->
  <main class="min-h-screen w-full">
    <RouterView />
  </main>
</template>
