import api from './api'

export const assignmentsService = {
  async list(courseId: number) {
    const res = await api.get(`/courses/${courseId}/assignments/`)
    return res.data
  },

  async create(courseId: number, data: { title: string; description: string; deadline: string; max_points: number }) {
    const res = await api.post(`/courses/${courseId}/assignments/`, data)
    return res.data
  },

  async update(assignmentId: number, data: Record<string, unknown>) {
    const res = await api.patch(`/assignments/${assignmentId}/update/`, data)
    return res.data
  },

  async delete(assignmentId: number) {
    const res = await api.delete(`/assignments/${assignmentId}/delete/`)
    return res.data
  },

  async getSubmissions(assignmentId: number) {
    const res = await api.get(`/assignments/${assignmentId}/submissions/`)
    return res.data
  },

  async submit(assignmentId: number, url: string) {
    const res = await api.post(`/assignments/${assignmentId}/submit/`, { url })
    return res.data
  },

  async grade(submissionId: number, data: { score: number; feedback?: string }) {
    const res = await api.post(`/submissions/${submissionId}/grade/`, data)
    return res.data
  },
}
