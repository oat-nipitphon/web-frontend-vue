import { defineStore } from 'pinia'
import api from '@/services/api'
export const useRewardStore = defineStore('rewardStore', {
    state: () => ({
        rewards: null,
        loading: false,
        errors: {}
    }),
    actions: {
        async storeGetReward () {
            try {
                const response = await api.get('/manager/reward', {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem('token')}`
                    }
                });
                if (response.status === 200) {
                    this.rewards = response.data.rewards;
                    console.log(this.rewards);
                    return {
                        success: true
                    }
                }
                this.rewards = null;
                return {
                    success: false,
                }
            } catch (error) {
                console.error(error);
            }
        },
    },
});