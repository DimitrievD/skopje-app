import { api } from '../lib/api'
import { 
  Event, 
  Venue, 
  Category, 
  Location, 
  Tag, 
  User, 
  Article, 
  VenueRating,
  ApiResponse,
  PaginatedResponse,
  LoginRequest,
  RegisterRequest,
  AuthResponse,
  CreateEventRequest,
  CreateVenueRequest
} from '../types'

// Auth Service
export const authService = {
  async login(credentials: LoginRequest): Promise<AuthResponse> {
    const response = await api.post('/auth/login', credentials)
    return response.data
  },

  async register(userData: RegisterRequest): Promise<AuthResponse> {
    const response = await api.post('/auth/register', userData)
    return response.data
  },

  async getProfile(): Promise<ApiResponse<User>> {
    const response = await api.get('/auth/profile')
    return response.data
  },

  async logout(): Promise<ApiResponse<null>> {
    const response = await api.post('/auth/logout')
    return response.data
  }
}

// Events Service
export const eventService = {
  async getEvents(params?: {
    page?: number
    limit?: number
    categoryId?: string
    search?: string
    featured?: boolean
    upcoming?: boolean
  }): Promise<PaginatedResponse<Event>> {
    const searchParams = new URLSearchParams()
    if (params?.page) searchParams.set('page', params.page.toString())
    if (params?.limit) searchParams.set('limit', params.limit.toString())
    if (params?.categoryId) searchParams.set('categoryId', params.categoryId)
    if (params?.search) searchParams.set('search', params.search)
    if (params?.featured) searchParams.set('featured', 'true')
    if (params?.upcoming) searchParams.set('upcoming', 'true')
    
    const response = await api.get(`/events?${searchParams}`)
    return response.data
  },

  async getEvent(id: string): Promise<ApiResponse<Event>> {
    const response = await api.get(`/events/${id}`)
    return response.data
  },

  async getEventBySlug(slug: string): Promise<ApiResponse<Event>> {
    const response = await api.get(`/events/slug/${slug}`)
    return response.data
  },

  async getFeaturedEvents(): Promise<ApiResponse<Event[]>> {
    const response = await api.get('/events/featured')
    return response.data
  },

  async getRelatedEvents(id: string): Promise<ApiResponse<Event[]>> {
    const response = await api.get(`/events/${id}/related`)
    return response.data
  },

  async createEvent(eventData: CreateEventRequest): Promise<ApiResponse<Event>> {
    const response = await api.post('/events', eventData)
    return response.data
  },

  async updateEvent(id: string, eventData: Partial<CreateEventRequest>): Promise<ApiResponse<Event>> {
    const response = await api.patch(`/events/${id}`, eventData)
    return response.data
  },

  async deleteEvent(id: string): Promise<ApiResponse<null>> {
    const response = await api.delete(`/events/${id}`)
    return response.data
  },

  async getEventCategories(): Promise<ApiResponse<Category[]>> {
    const response = await api.get('/events/categories')
    return response.data
  },

  async getEventTags(): Promise<ApiResponse<Tag[]>> {
    const response = await api.get('/events/tags')
    return response.data
  }
}

// Categories Service
export const categoryService = {
  async getCategories(): Promise<ApiResponse<Category[]>> {
    const response = await api.get('/categories')
    return response.data
  },

  async getCategory(id: string): Promise<ApiResponse<Category>> {
    const response = await api.get(`/categories/${id}`)
    return response.data
  },

  async createCategory(categoryData: { name: string; description?: string; type: string }): Promise<ApiResponse<Category>> {
    const response = await api.post('/categories', categoryData)
    return response.data
  },

  async updateCategory(id: string, categoryData: Partial<{ name: string; description?: string; type: string }>): Promise<ApiResponse<Category>> {
    const response = await api.patch(`/categories/${id}`, categoryData)
    return response.data
  },

  async deleteCategory(id: string): Promise<ApiResponse<null>> {
    const response = await api.delete(`/categories/${id}`)
    return response.data
  }
}

// Venues Service
export const venueService = {
  async getVenues(params?: {
    page?: number
    limit?: number
    categoryId?: string
    search?: string
    locationId?: string
  }): Promise<PaginatedResponse<Venue>> {
    const searchParams = new URLSearchParams()
    if (params?.page) searchParams.set('page', params.page.toString())
    if (params?.limit) searchParams.set('limit', params.limit.toString())
    if (params?.categoryId) searchParams.set('categoryId', params.categoryId)
    if (params?.search) searchParams.set('search', params.search)
    if (params?.locationId) searchParams.set('locationId', params.locationId)
    
    const response = await api.get(`/venues?${searchParams}`)
    return response.data
  },

  async getVenue(id: string): Promise<ApiResponse<Venue>> {
    const response = await api.get(`/venues/${id}`)
    return response.data
  },

  async createVenue(venueData: CreateVenueRequest): Promise<ApiResponse<Venue>> {
    const response = await api.post('/venues', venueData)
    return response.data
  },

  async updateVenue(id: string, venueData: Partial<CreateVenueRequest>): Promise<ApiResponse<Venue>> {
    const response = await api.patch(`/venues/${id}`, venueData)
    return response.data
  },

  async deleteVenue(id: string): Promise<ApiResponse<null>> {
    const response = await api.delete(`/venues/${id}`)
    return response.data
  },

  async getVenueEvents(id: string): Promise<ApiResponse<Event[]>> {
    const response = await api.get(`/venues/${id}/events`)
    return response.data
  }
}

// Locations Service
export const locationService = {
  async getLocations(): Promise<ApiResponse<Location[]>> {
    const response = await api.get('/locations')
    return response.data
  },

  async getLocation(id: string): Promise<ApiResponse<Location>> {
    const response = await api.get(`/locations/${id}`)
    return response.data
  },

  async createLocation(locationData: { name?: string; address?: string; latitude?: number; longitude?: number }): Promise<ApiResponse<Location>> {
    const response = await api.post('/locations', locationData)
    return response.data
  },

  async updateLocation(id: string, locationData: Partial<{ name?: string; address?: string; latitude?: number; longitude?: number }>): Promise<ApiResponse<Location>> {
    const response = await api.patch(`/locations/${id}`, locationData)
    return response.data
  },

  async deleteLocation(id: string): Promise<ApiResponse<null>> {
    const response = await api.delete(`/locations/${id}`)
    return response.data
  }
}

// Tags Service
export const tagService = {
  async getTags(): Promise<ApiResponse<Tag[]>> {
    const response = await api.get('/tags')
    return response.data
  },

  async getTag(id: string): Promise<ApiResponse<Tag>> {
    const response = await api.get(`/tags/${id}`)
    return response.data
  },

  async createTag(tagData: { name: string }): Promise<ApiResponse<Tag>> {
    const response = await api.post('/tags', tagData)
    return response.data
  },

  async updateTag(id: string, tagData: { name: string }): Promise<ApiResponse<Tag>> {
    const response = await api.patch(`/tags/${id}`, tagData)
    return response.data
  },

  async deleteTag(id: string): Promise<ApiResponse<null>> {
    const response = await api.delete(`/tags/${id}`)
    return response.data
  }
}

// Users Service
export const userService = {
  async getUsers(params?: { page?: number; limit?: number; search?: string }): Promise<PaginatedResponse<User>> {
    const searchParams = new URLSearchParams()
    if (params?.page) searchParams.set('page', params.page.toString())
    if (params?.limit) searchParams.set('limit', params.limit.toString())
    if (params?.search) searchParams.set('search', params.search)
    
    const response = await api.get(`/users?${searchParams}`)
    return response.data
  },

  async getUser(id: string): Promise<ApiResponse<User>> {
    const response = await api.get(`/users/${id}`)
    return response.data
  },

  async updateUser(id: string, userData: Partial<User>): Promise<ApiResponse<User>> {
    const response = await api.patch(`/users/${id}`, userData)
    return response.data
  },

  async deleteUser(id: string): Promise<ApiResponse<null>> {
    const response = await api.delete(`/users/${id}`)
    return response.data
  }
}

// Articles Service
export const articleService = {
  async getArticles(params?: { page?: number; limit?: number; search?: string; status?: string }): Promise<PaginatedResponse<Article>> {
    const searchParams = new URLSearchParams()
    if (params?.page) searchParams.set('page', params.page.toString())
    if (params?.limit) searchParams.set('limit', params.limit.toString())
    if (params?.search) searchParams.set('search', params.search)
    if (params?.status) searchParams.set('status', params.status)
    
    const response = await api.get(`/articles?${searchParams}`)
    return response.data
  },

  async getArticle(id: string): Promise<ApiResponse<Article>> {
    const response = await api.get(`/articles/${id}`)
    return response.data
  },

  async getArticleBySlug(slug: string): Promise<ApiResponse<Article>> {
    const response = await api.get(`/articles/slug/${slug}`)
    return response.data
  },

  async createArticle(articleData: { 
    title: string; 
    slug: string; 
    content: string; 
    mainImageUrl?: string; 
    status?: string; 
    authorId: string 
  }): Promise<ApiResponse<Article>> {
    const response = await api.post('/articles', articleData)
    return response.data
  },

  async updateArticle(id: string, articleData: Partial<{
    title: string; 
    content: string; 
    mainImageUrl?: string; 
    status?: string; 
  }>): Promise<ApiResponse<Article>> {
    const response = await api.patch(`/articles/${id}`, articleData)
    return response.data
  },

  async deleteArticle(id: string): Promise<ApiResponse<null>> {
    const response = await api.delete(`/articles/${id}`)
    return response.data
  }
}

// Venue Ratings Service
export const venueRatingService = {
  async getVenueRatings(venueId: string, params?: { page?: number; limit?: number }): Promise<PaginatedResponse<VenueRating>> {
    const searchParams = new URLSearchParams()
    if (params?.page) searchParams.set('page', params.page.toString())
    if (params?.limit) searchParams.set('limit', params.limit.toString())
    
    const response = await api.get(`/venues/${venueId}/ratings?${searchParams}`)
    return response.data
  },

  async createVenueRating(venueId: string, ratingData: { rating: number; comment?: string }): Promise<ApiResponse<VenueRating>> {
    const response = await api.post(`/venues/${venueId}/ratings`, ratingData)
    return response.data
  },

  async updateVenueRating(venueId: string, ratingId: string, ratingData: { rating: number; comment?: string }): Promise<ApiResponse<VenueRating>> {
    const response = await api.patch(`/venues/${venueId}/ratings/${ratingId}`, ratingData)
    return response.data
  },

  async deleteVenueRating(venueId: string, ratingId: string): Promise<ApiResponse<null>> {
    const response = await api.delete(`/venues/${venueId}/ratings/${ratingId}`)
    return response.data
  }
}

// API Health Service
export const healthService = {
  async checkHealth(): Promise<ApiResponse<{ message: string; timestamp: string; version: string; service: string }>> {
    const response = await api.get('/health')
    return response.data
  },

  async getApiInfo(): Promise<ApiResponse<Record<string, unknown>>> {
    const response = await api.get('/info')
    return response.data
  }
}
