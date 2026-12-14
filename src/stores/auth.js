import { defineStore } from 'pinia';
import api from '@/services/api';
export const useAuthStore = defineStore('authStore', {
    state: ()=> ({
        
        errors: {},
        loading: false,
        authToken: null,

        user: null,
        profile: null,

    }),
    actions: {
        async storeRegister (formData) {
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
        async storeLogin (formData) {
            this.loading = true;
            try {
                for (const [key, value] of formData.entries()) {
                    console.log(`login form data ${key}`, value);
                }
                const res = await api.post('/api/login', formData);
                const data = res.data;
                if (res.ok) {
                    this.authToken = localStorage.setItem('token', data.token);
                    console.log('success ', data, this.authToken);
                }
                console.log('false ', res);
            } catch (e) {
                console.error(e);
                return null;
            } finally {
                this.loading = false;
            }
        },
        async storeLogout () {
            this.loading = true;
            try {
                const response = await api.post('/api/logout', {
                    headers: {
                        Authorization: `Bearer ${this.authToken}`
                    },
                });
                const data = response.data;
                if (response.ok) {
                    localStorage.removeItem(this.authToken);
                    console.log('success', data, this.authToken);
                }
                console.log('false ', response);
            } catch (error) {
                console.error(error);
                return null;
            } finally {
                this.loading = false;
            }
        }
    },
});