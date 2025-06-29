import { api } from '../lib/api'

export const eventService = {
  async getEvents(params?: {
    page?: number
    limit?: number
    categoryId?: string
    search?: string
  }) {
    const searchParams = new URLSearchParams()
    if (params?.page) searchParams.set('page', params.page.toString())
    if (params?.limit) searchParams.set('limit', params.limit.toString())
    if (params?.categoryId) searchParams.set('categoryId', params.categoryId)
    if (params?.search) searchParams.set('search', params.search)
    
    const response = await api.get(`/events?${searchParams}`)
    return response.data
  },

  async getEvent(id: string) {
    const response = await api.get(`/events/${id}`)
    return response.data
  },

  async getFeaturedEvents() {
    const response = await api.get('/events?featured=true&limit=6')
    return response.data
  },

  async getUpcomingEvents() {
    const response = await api.get('/events?upcoming=true&limit=10')
    return response.data
  }
}

export const categoryService = {
  async getCategories() {
    const response = await api.get('/categories')
    return response.data
  },

  async getCategory(id: string) {
    const response = await api.get(`/categories/${id}`)
    return response.data
  }
}
