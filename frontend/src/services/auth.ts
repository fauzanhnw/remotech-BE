import api from './api'

export interface LoginData {
  email: string
  password: string
}

export interface RegisterData {
  username: string
  email: string
  password: string
  password_confirm: string
}

export const authService = {
  async login(data: LoginData) {
    const res = await api.post('/auth/login/', data)
    localStorage.setItem('access_token', res.data.access)
    localStorage.setItem('refresh_token', res.data.refresh)
    return res.data
  },

  async register(data: RegisterData) {
    const res = await api.post('/auth/register/', data)
    return res.data
  },

  async getProfile() {
    const res = await api.get('/profile/')
    return res.data
  },

  logout() {
    localStorage.removeItem('access_token')
    localStorage.removeItem('refresh_token')
    window.location.href = '/login'
  },
}
