import { defineStore } from 'pinia';
import api from '@/services/api';
export const useAuthStore = defineStore('authStore', {
    state: ()=> ({
        
        user: null,
        profile: null,

        errors: {},
        loading: false,

    }),
    actions: {
        async stoRegister (formData) {
            this.loading = true;
            try {
                for (const [key, value] of formData.entries()) {
                    console.log(`register form data ${key}`, value);
                }
                const res = await api.post('/api/register', formData);
                const data = res.data;
                if (res.ok) {
                    console.log('success ', data);
                }
                console.log('false ', res);
            } catch (e) {
                console.error(e);
                return null;
            } finally {
                this.loading = false;
            }
        },
        async stoLogin (formData) {
            this.loading = true;
            try {
                for (const [key, value] of formData.entries()) {
                    console.log(`login form data ${key}`, value);
                }
                const res = await api.post('/api/login', formData);
                const data = res.data;
                if (res.ok) {
                    console.log('success ', data);
                }
                console.log('false ', res);
            } catch (e) {
                console.error(e);
                return null;
            } finally {
                this.loading = false;
            }
        }
    },
});