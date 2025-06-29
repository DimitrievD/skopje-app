import { useQuery } from '@tanstack/react-query';
import axiosInstance from '@/lib/axios';

export interface Event {
  id: number;
  title: string;
  description: string;
  slug: string;
  mainImageUrl?: string;
  categoryId: number;
  location?: string;
  address?: string;
  latitude?: number;
  longitude?: number;
  price?: number;
  currency: string;
  websiteUrl?: string;
  phone?: string;
  email?: string;
  openingHours?: string;
  rating?: number;
  reviewCount: number;
  isFeatured: boolean;
  isActive: boolean;
  startDate?: string;
  endDate?: string;
  startTime?: string;
  endTime?: string;
  createdAt: string;
  updatedAt: string;
  category: {
    id: number;
    name: string;
    description?: string;
    icon?: string;
    color?: string;
  };
  images?: Array<{
    id: number;
    imageUrl: string;
    altText?: string;
    sortOrder: number;
  }>;
  tags?: Array<{
    tag: {
      id: number;
      name: string;
    };
  }>;
}

export interface EventsResponse {
  success: boolean;
  data: {
    events: Event[];
    pagination: {
      page: number;
      limit: number;
      total: number;
      totalPages: number;
    };
  };
}

export interface EventQuery {
  page?: number;
  limit?: number;
  categoryId?: number;
  featured?: boolean;
  search?: string;
}

const getEvents = async (query: EventQuery = {}): Promise<EventsResponse> => {
  const params = new URLSearchParams();
  
  if (query.page) params.append('page', query.page.toString());
  if (query.limit) params.append('limit', query.limit.toString());
  if (query.categoryId) params.append('categoryId', query.categoryId.toString());
  if (query.featured) params.append('featured', 'true');
  if (query.search) params.append('search', query.search);

  const { data } = await axiosInstance.get(`/events?${params.toString()}`);
  return data;
};

export const useEvents = (query: EventQuery = {}) => {
  return useQuery({
    queryKey: ['events', query],
    queryFn: () => getEvents(query),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

export const useFeaturedEvents = () => {
  return useEvents({ featured: true, limit: 6 });
};
