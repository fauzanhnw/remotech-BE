import api from './api'

export const coursesService = {
  async list() {
    const res = await api.get('/courses/')
    return res.data
  },

  async getBySlug(slug: string) {
    const res = await api.get(`/courses/${slug}/`)
    return res.data
  },

  async create(data: Record<string, unknown>) {
    const res = await api.post('/courses/create/', data)
    return res.data
  },

  async update(slug: string, data: Record<string, unknown>) {
    const res = await api.patch(`/courses/${slug}/update/`, data)
    return res.data
  },

  async delete(slug: string) {
    const res = await api.delete(`/courses/${slug}/delete/`)
    return res.data
  },

  async getMyCourses() {
    const res = await api.get('/courses/my-courses/')
    return res.data
  },

  async getCategories() {
    const res = await api.get('/categories/')
    return res.data
  },

  async createCategory(data: Record<string, unknown>) {
    const res = await api.post('/categories/create/', data)
    return res.data
  },

  async enroll(courseId: number) {
    const res = await api.post(`/courses/${courseId}/enroll/`)
    return res.data
  },

  async getMyEnrollments() {
    const res = await api.get('/my-enrollments/')
    return res.data
  },

  async getLeaderboard(courseId: number) {
    const res = await api.get(`/courses/${courseId}/leaderboard/`)
    return res.data
  },

  async getProgress(courseId: number) {
    const res = await api.get(`/courses/${courseId}/progress/`)
    return res.data
  },

  async updateProgress(courseId: number, data: Record<string, unknown>) {
    const res = await api.patch(`/courses/${courseId}/progress/`, data)
    return res.data
  },

  // Module Categories
  async getModuleCategories(courseId: number) {
    const res = await api.get(`/courses/${courseId}/module-categories/`)
    return res.data
  },

  async createModuleCategory(courseId: number, data: Record<string, unknown>) {
    const res = await api.post(`/courses/${courseId}/module-categories/`, data)
    return res.data
  },

  async updateModuleCategory(id: number, data: Record<string, unknown>) {
    const res = await api.patch(`/module-categories/${id}/update/`, data)
    return res.data
  },

  async deleteModuleCategory(id: number) {
    const res = await api.delete(`/module-categories/${id}/delete/`)
    return res.data
  },

  // Modules
  async getModules(categoryId: number) {
    const res = await api.get(`/module-categories/${categoryId}/modules/`)
    return res.data
  },

  async createModule(categoryId: number, data: Record<string, unknown>) {
    const res = await api.post(`/module-categories/${categoryId}/modules/`, data)
    return res.data
  },

  async updateModule(id: number, data: Record<string, unknown>) {
    const res = await api.patch(`/modules/${id}/update/`, data)
    return res.data
  },

  async deleteModule(id: number) {
    const res = await api.delete(`/modules/${id}/delete/`)
    return res.data
  },

  // Module Contents
  async getContents(moduleId: number) {
    const res = await api.get(`/modules/${moduleId}/contents/`)
    return res.data
  },

  async createContent(moduleId: number, data: Record<string, unknown>) {
    const res = await api.post(`/modules/${moduleId}/contents/`, data)
    return res.data
  },

  async updateContent(id: number, data: Record<string, unknown>) {
    const res = await api.patch(`/contents/${id}/update/`, data)
    return res.data
  },

  async deleteContent(id: number) {
    const res = await api.delete(`/contents/${id}/delete/`)
    return res.data
  },
}
