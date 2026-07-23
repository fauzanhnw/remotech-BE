import api from './api'

export const badgesService = {
  async list() {
    const res = await api.get('/badges/')
    return res.data
  },

  async getMyBadges() {
    const res = await api.get('/my-badges/')
    return res.data
  },
}
