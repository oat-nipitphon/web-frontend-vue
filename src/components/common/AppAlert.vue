
<script setup>
import { useAlertStore } from '@/stores/alertStore'

const alertStore = useAlertStore()

const alertStyles = {
    success: {
        title: 'Success',
        icon: '✓',
        class: 'border-green-500 bg-green-50 text-green-700',
    },
    error: {
        title: 'Error',
        icon: '✕',
        class: 'border-red-500 bg-red-50 text-red-700',
    },
    warning: {
        title: 'Warning',
        icon: '!',
        class: 'border-yellow-500 bg-yellow-50 text-yellow-700',
    },
    info: {
        title: 'Information',
        icon: 'i',
        class: 'border-blue-500 bg-blue-50 text-blue-700',
    },
}
</script>

<template>
    <Transition
        enter-active-class="transition duration-300 ease-out"
        enter-from-class="translate-x-5 opacity-0"
        enter-to-class="translate-x-0 opacity-100"
        leave-active-class="transition duration-200 ease-in"
        leave-from-class="translate-x-0 opacity-100"
        leave-to-class="translate-x-5 opacity-0"
    >
        <div
            v-if="alertStore.show"
            class="fixed right-5 top-5 z-100 w-[calc(100%-2.5rem)] max-w-sm"
            role="status"
            aria-live="polite"
        >
            <div
                :class="[
                    'flex items-start gap-3 rounded-xl border-l-4 p-4 shadow-lg',
                    alertStyles[alertStore.type]?.class
                ]"
            >
                <!-- Icon -->
                <div
                    class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white font-bold"
                >
                    {{ alertStyles[alertStore.type]?.icon }}
                </div>

                <!-- Message -->
                <div class="min-w-0 flex-1">
                    <h3 class="font-semibold">
                        {{ alertStyles[alertStore.type]?.title }}
                    </h3>

                    <p class="mt-1 wrap-break-word text-sm">
                        {{ alertStore.message }}
                    </p>
                </div>

                <!-- Close -->
                <button
                    type="button"
                    @click="alertStore.closeAlert"
                    class="text-lg opacity-60 hover:opacity-100"
                    aria-label="Close notification"
                >
                    &times;
                </button>
            </div>
        </div>
    </Transition>
</template>
