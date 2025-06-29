import { useQuery, useInfiniteQuery } from '@tanstack/react-query'
import { eventService, categoryService } from '../services/api'

export const useEvents = (params?: {
  page?: number
  limit?: number
  categoryId?: string
  search?: string
}) => {
  return useQuery({
    queryKey: ['events', params],
    queryFn: () => eventService.getEvents(params),
    staleTime: 1000 * 60 * 5, // 5 minutes
  })
}

export const useEvent = (id: string) => {
  return useQuery({
    queryKey: ['event', id],
    queryFn: () => eventService.getEvent(id),
    enabled: !!id,
  })
}

export const useFeaturedEvents = () => {
  return useQuery({
    queryKey: ['featured-events'],
    queryFn: () => eventService.getFeaturedEvents(),
    staleTime: 1000 * 60 * 10, // 10 minutes
  })
}

export const useUpcomingEvents = () => {
  return useQuery({
    queryKey: ['upcoming-events'],
    queryFn: () => eventService.getUpcomingEvents(),
    staleTime: 1000 * 60 * 5, // 5 minutes
  })
}

export const useInfiniteEvents = (params?: {
  limit?: number
  categoryId?: string
  search?: string
}) => {
  return useInfiniteQuery({
    queryKey: ['infinite-events', params],
    queryFn: ({ pageParam = 1 }) =>
      eventService.getEvents({ ...params, page: pageParam }),
    getNextPageParam: (lastPage) => {
      const { currentPage, totalPages } = lastPage.pagination
      return currentPage < totalPages ? currentPage + 1 : undefined
    },
    initialPageParam: 1,
  })
}

export const useCategories = () => {
  return useQuery({
    queryKey: ['categories'],
    queryFn: () => categoryService.getCategories(),
    staleTime: 1000 * 60 * 30, // 30 minutes
  })
}

export const useCategory = (id: string) => {
  return useQuery({
    queryKey: ['category', id],
    queryFn: () => categoryService.getCategory(id),
    enabled: !!id,
  })
}
