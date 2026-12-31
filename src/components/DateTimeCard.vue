<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const props = defineProps({
  locale: {
    type: String,
    default: 'th-TH',
  },
  timezone: {
    type: String,
    default: 'Asia/Bangkok',
  },
  showDate: {
    type: Boolean,
    default: true,
  },
  showTime: {
    type: Boolean,
    default: true,
  },
  showSeconds: {
    type: Boolean,
    default: true,
  },
  hour12: {
    type: Boolean,
    default: false,
  },
  interval: {
    type: Number,
    default: 1000,
  },
})

const currentDateTime = ref(new Date())

let timer = null

const updateDateTime = () => {
  currentDateTime.value = new Date()
}

const formattedDate = () => {
  return new Intl.DateTimeFormat(props.locale, {
    timeZone: props.timezone,
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'long',
  }).format(currentDateTime.value)
}

const formattedTime = () => {
  return new Intl.DateTimeFormat(props.locale, {
    timeZone: props.timezone,
    hour: '2-digit',
    minute: '2-digit',
    second: props.showSeconds ? '2-digit' : undefined,
    hour12: props.hour12,
  }).format(currentDateTime.value)
}

onMounted(() => {
  updateDateTime()

  timer = setInterval(updateDateTime, Math.max(250, props.interval))
})

onUnmounted(() => {
  clearInterval(timer)
})
</script>

<template>
  <div class="datetime">
    <span v-if="showDate" class="date">
      {{ formattedDate() }}
    </span>

    <span v-if="showDate && showTime"> | </span>

    <span v-if="showTime" class="time">
      {{ formattedTime() }}
    </span>
  </div>
</template>

<style scoped>
.datetime {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  font-size: 14px;
}

.date {
  color: #64748b;
}

.time {
  color: #0f172a;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}
</style>
