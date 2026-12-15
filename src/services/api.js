import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:8000/api',

  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
})

// Request Interceptor
api.interceptors.request.use(
  (config) => {
    // ตรวจสอบว่าเป็น FormData หรือไม่
    if (config.data instanceof FormData) {
      // ให้ Browser กำหนด Content-Type และ Boundary เอง
      delete config.headers['Content-Type']
    } else {
      // ข้อมูลทั่วไปใช้ JSON
      config.headers['Content-Type'] = 'application/json'
    }

    return config
  },
  (error) => Promise.reject(error)
)

export default api

// API Data Text Json *******************
// const response = await api.post('/register', {
//   username: 'testuser',
//   email: 'test@gmail.com',
//   password: '12345678',
// })

// API Data Image FormData() **************
// const formData = new FormData()
// formData.append('image', imageFile)
// formData.append('profile_id', profileId)
// const response = await api.post('/profile/upload-image', formData)
