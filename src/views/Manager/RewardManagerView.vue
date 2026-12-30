<script setup>
import { onMounted, ref } from 'vue'
import { useRewardStore } from '@/stores/rewardStore'
import { storeToRefs } from 'pinia'
const rewardStore = useRewardStore()

const { storeGetRewards } = rewardStore
const { rewards } = storeToRefs(rewardStore)

onMounted(async () => {
  await storeGetRewards()
  console.log('reward manager view', rewards.value)
})
</script>
<template>
  <div :class="['flex justify-center items-center-safe', rewards?.length ? '' : 'bg-red-600']">
    <template v-if="rewards?.length">
      <p v-for="reward in rewards" :key="reward.id" class="m-auto font-bold text-5xl">
        {{ reward.name }}
      </p>
    </template>
    <p v-else class="m-auto font-bold text-5xl">Reward Not Found.</p>
  </div>
</template>
