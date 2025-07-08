import { PrismaClient, Event, Prisma, Category, Tag } from '@prisma/client';
import { EventQuery } from '@yourskopje/shared';
import prisma from '../config/prisma';

export interface CreateEventRequest {
  title: string;
  description: string;
  categoryId: number;
  locationId: number;
  venueId?: number;
  price?: number;
  currency: string;
  websiteUrl?: string;
  startDate: Date;
  endDate: Date;
  isFeatured: boolean;
  isActive: boolean;
}

export interface UpdateEventRequest extends Partial<CreateEventRequest> {}

export interface EventsResponse {
  events: Event[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export class EventService {
  constructor() {
    // Using shared prisma instance
  }

  /**
   * Get paginated list of events with filters
   */
  async getEvents(query: EventQuery): Promise<EventsResponse> {
    const { page = 1, limit = 12, category, featured, q: search } = query;
    
    const where: Prisma.EventWhereInput = {
      isActive: true,
      ...(category && { 
        category: { 
          name: category 
        } 
      }),
      ...(featured && { isFeatured: true }),
      ...(search && {
        OR: [
          { title: { contains: search } },
          { description: { contains: search } },
          { venue: { location: { name: { contains: search } } } }
        ]
      })
    };

    const [events, total] = await Promise.all([
      prisma.event.findMany({
        where,
        include: {
          category: true,
          tags: { include: { tag: true } },
          venue: {
            include: {
              location: true
            }
          },
          location: true, // Include direct event location
          creator: {
            select: {
              id: true,
              username: true,
              firstName: true,
              lastName: true
            }
          }
        },
        orderBy: { startDate: 'asc' },
        skip: (page - 1) * limit,
        take: limit
      }),
      prisma.event.count({ where })
    ]);

    return {
      events,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit)
    };
  }

  /**
   * Get event by slug
   */
  async getEventBySlug(slug: string) {
    return await prisma.event.findFirst({
      where: { 
        slug: slug,
        isActive: true 
      },
      include: {
        category: true,
        tags: { include: { tag: true } },
        venue: true,
        creator: {
          select: {
            id: true,
            username: true,
            firstName: true,
            lastName: true
          }
        }
      }
    });
  }

  /**
   * Get related events
   */
  async getRelatedEvents(eventId: number, limit: number = 6) {
    const event = await prisma.event.findUnique({
      where: { id: eventId },
      select: { categoryId: true }
    });

    if (!event) return [];

    return await prisma.event.findMany({
      where: {
        id: { not: eventId },
        categoryId: event.categoryId,
        isActive: true
      },
      include: {
        category: true,
        tags: { include: { tag: true } },
        venue: {
          include: {
            location: true
          }
        },
        location: true // Include direct event location
      },
      orderBy: { startDate: 'asc' },
      take: limit
    });
  }

  /**
   * Get all categories
   */
  async getCategories() {
    return await prisma.category.findMany({
      orderBy: { name: 'asc' }
    });
  }

  /**
   * Get popular tags
   */
  async getPopularTags(limit: number = 10) {
    return await prisma.tag.findMany({
      orderBy: { name: 'asc' },
      take: limit
    });
  }

  /**
   * Get all tags
   */
  async getTags() {
    return await prisma.tag.findMany({
      orderBy: { name: 'asc' }
    });
  }

  /**
   * Find by ID
   */
  async findById(id: number) {
    return await prisma.event.findUnique({
      where: { id },
      include: {
        category: true,
        tags: { include: { tag: true } },
        venue: {
          include: {
            location: true
          }
        },
        location: true, // Include direct event location
        creator: {
          select: {
            id: true,
            username: true,
            firstName: true,
            lastName: true
          }
        }
      }
    });
  }

  /**
   * Find by slug (alias for getEventBySlug)
   */
  async findBySlug(slug: string) {
    return this.getEventBySlug(slug);
  }

  /**
   * Find many with query (alias for getEvents but returns just events array)
   */
  async findMany(query: EventQuery) {
    const result = await this.getEvents(query);
    return result.events;
  }

  /**
   * Create event
   */
  async create(data: CreateEventRequest, creatorId: number) {
    const slug = this.generateSlug(data.title);
    
    return prisma.event.create({
      data: {
        ...data,
        slug,
        creatorId,
        startDate: new Date(data.startDate),
        endDate: new Date(data.endDate),
      },
      include: {
        category: true,
        tags: { include: { tag: true } }
      }
    });
  }

  /**
   * Update event
   */
  async update(id: number, data: UpdateEventRequest) {
    const updateData: any = { ...data };
    
    if (data.startDate) updateData.startDate = new Date(data.startDate);
    if (data.endDate) updateData.endDate = new Date(data.endDate);
    if (data.title) updateData.slug = this.generateSlug(data.title);

    return prisma.event.update({
      where: { id },
      data: updateData,
      include: {
        category: true,
        tags: { include: { tag: true } }
      }
    });
  }

  /**
   * Delete event
   */
  async delete(id: number) {
    return prisma.event.delete({
      where: { id }
    });
  }

  /**
   * Get featured events
   */
  async getFeatured(limit = 6) {
    return prisma.event.findMany({
      where: {
        isFeatured: true,
        isActive: true,
        startDate: { gte: new Date() }
      },
      include: {
        category: true,
        venue: {
          include: {
            location: true
          }
        },
        location: true // Include direct event location
      },
      orderBy: { startDate: 'asc' },
      take: limit
    });
  }

  /**
   * Generate slug from title
   */
  private generateSlug(title: string): string {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  }
}
