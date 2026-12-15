import { defineStore } from 'pinia';
import api from '@/services/api';
export const useAuthStore = defineStore('authStore', {
    state: ()=> ({
        
        errors: {},
        loading: false,
        authToken: null,

        user: null,
        userStatus: null,
        profile: null,
        
    }),
    actions: {
        async storeAuth () {
            this.loading = true;
            if(
                !localStorage.getItem('token', this.authToken)
            ) return false;
            try {
                const response = await api.get('/api/user', {
                    headers: {
                        Authorization: `Bearer ${this.authToken}`
                    }
                });
                if (response.status === 200) {
                   this.user = response.data?.user;
                   return true; 
                }
                console.log('store auth false ', response);
            } catch (error) {
                console.error(error);
                return false;
            } finally {
                this.loading = false;
            }
        },
        async storeRegister (formData) {
            this.loading = true;
            try {
                for (const [key, value] of formData.entries()) {
                    console.log(`register form data ${key}`, value);
                }
                const response = await api.post('/api/register', formData);
                const resData = response.data;
                if (response.status === 201) {
                    this.user = resData.user;
                    console.log('success ', this.user);
                    return true;
                }
                console.log('false ', response);
            } catch (error) {
                console.error(error);
                return false;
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
                const response = await api.post('/api/login', formData);
                const resData = response.data;
                if (response.status === 200) {
                    this.authToken = localStorage.setItem('token', resData.token);
                    console.log('success ', resData.user, this.authToken);
                    return true;
                }
                console.log('false ', response);
            } catch (error) {
                console.error(error);
                return false;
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
                if (response.status === 200) {
                    const token = localStorage.removeItem(this.authToken);
                    this.user = response.data.user;
                    this.profile = null;
                    this.wallet = null;
                    this.authToen = token;
                    console.log('success', token, this.authToken, this.user);
                    return true;
                }
                console.log('false ', response);
            } catch (error) {
                console.error(error);
                return false;
            } finally {
                this.loading = false;
            }
        },
        async storeUserStatus () {
            this.loading = true;
            try {
                const response = await api.get('/api/user-status');
                if (response.status === 200) {
                    this.userStatus = response.data.userStatus;
                    console.log(this.userStatus);
                    return true;
                }
            } catch (error) {
                console.error(error);
                return false;
            } finally {
                this.loading = false;
            }
        },
    },
});