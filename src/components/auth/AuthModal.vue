<script setup>
import { ref } from 'vue'
import { Dialog, DialogPanel, DialogTitle, TransitionRoot, TransitionChild } from '@headlessui/vue'
import LoginCard from './LoginCard.vue'
import RegisterCard from './RegisterCard.vue'

const isOpen = ref(false)
const modalType = ref('login')

const openModal = (type) => {
  modalType.value = type
  isOpen.value = true
}

const closeModal = () => {
  isOpen.value = false
}

const switchModal = (type) => {
  modalType.value = type
}
</script>
<template>
  <div class="flex gap-3">
    <button
      @click="openModal('login')"
      class="rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
    >
      Login
    </button>
    <button
      @click="openModal('register')"
      class="rounded-lg bg-green-600 px-5 py-2 text-white hover:bg-green-700"
    >
      Register
    </button>
  </div>
  <TransitionRoot appear :show="isOpen" as="template">
    <Dialog as="div" class="relative z-50" @click="closeModal">
      <!-- Background overlay -->
      <TransitionChild
        as="template"
        enter="duration-300 ease-out"
        enter-from="opacity-0"
        enter-to="opacity-100"
        leave="duration-200 ease-in"
        leave-from="opacity-100"
        leave-to="opacity-0"
      >
        <div class="fixed inset-0 bg-black/50" />
      </TransitionChild>

      <!-- Modal Container -->
      <div class="fixed inset-0 overflow-y-auto">
        <div class="flex min-h-full items-center justify-center p-4">
          <TransitionChild
            as="template"
            enter="duration-300 ease-out"
            enter-from="opacity-0 scale-95"
            enter-to="opacity-100 scale-100"
            leave="duration-200 ease-in"
            leave-from="opacity-100 scale-100"
            leave-to="opacity-0 scale-95"
          >
          <DialogPanel class="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">

            <!-- Header -->
             <div class="md-5 flex items-center justify-between">
                <DialogTitle class="text-xl font-bold text-gray-800">
                    {{ modalType === 'login' ? 'Login' : 'Register' }}
                </DialogTitle>
                <button
                    @click="closeModal"
                    class="text-2xl text-gray-500 hover:text-red-500"
                    aria-label="Close modal"
                >
                    &times;
                </button>
             </div>

             <!-- Dymamic Card Switct -->
              <LoginCard 
                v-if="modalType === 'login'"
                @switch-modal="switchModal"
                @close="closeModal"
              />

              <RegisterCard 
                v-else-if="modalType === 'register'"
                @switch-modal="switchModal"
                @close="closeModal"
              />

          </DialogPanel>
          </TransitionChild>
        </div>
      </div>
    </Dialog>
  </TransitionRoot>
</template>
