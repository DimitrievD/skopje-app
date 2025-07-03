import { PrismaClient, Event, Prisma } from '@prisma/client';

export interface CreateEventRequest {
  title: string;
  description: string;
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
  startDate: Date;
  endDate?: Date;
  startTime?: string;
  endTime?: string;
  isFeatured: boolean;
  isActive: boolean;
}

export interface UpdateEventRequest extends Partial<CreateEventRequest> {}

export interface EventQuery {
  page?: number;
  limit?: number;
  categoryId?: number;
  featured?: boolean;
  search?: string;
  startDate?: string;
  endDate?: string;
}

export class EventService {
  constructor(private prisma: PrismaClient) {}

  async findMany(query: EventQuery) {
    const { page = 1, limit = 10, categoryId, featured, search, startDate, endDate } = query;
    
    const where: Prisma.EventWhereInput = {
      isActive: true,
      ...(categoryId && { categoryId }),
      ...(featured && { isFeatured: true }),
      ...(search && {
        OR: [
          { title: { contains: search } },
          { description: { contains: search } }
        ]
      }),
      ...(startDate && { startDate: { gte: new Date(startDate) } }),
      ...(endDate && { endDate: { lte: new Date(endDate) } }),
    };

    try {
      const [events, total] = await Promise.all([
        this.prisma.event.findMany({
          where,
          include: {
            category: true,
            creator: {
              select: { id: true, email: true, firstName: true, lastName: true }
            }
          },
          skip: (page - 1) * limit,
          take: limit,
          orderBy: { startDate: 'asc' }
        }),
        this.prisma.event.count({ where })
      ]);

      return { 
        data: events, 
        total, 
        page, 
        limit, 
        totalPages: Math.ceil(total / limit) 
      };
    } catch (error) {
      console.error('Error in findMany:', error);
      // Return empty result if there's an issue with includes
      return { 
        data: [], 
        total: 0, 
        page, 
        limit, 
        totalPages: 0 
      };
    }
  }

  async findById(id: number) {
    try {
      return this.prisma.event.findUnique({
        where: { id },
        include: {
          category: true,
          creator: {
            select: { id: true, email: true, firstName: true, lastName: true }
          }
        }
      });
    } catch (error) {
      console.error('Error in findById:', error);
      return null;
    }
  }

  async findBySlug(slug: string) {
    try {
      return this.prisma.event.findUnique({
        where: { slug },
        include: {
          category: true,
          creator: {
            select: { id: true, email: true, firstName: true, lastName: true }
          }
        }
      });
    } catch (error) {
      console.error('Error in findBySlug:', error);
      return null;
    }
  }

  async create(data: CreateEventRequest, creatorId: number) {
    const slug = this.generateSlug(data.title);
    
    return this.prisma.event.create({
      data: {
        ...data,
        slug,
        creatorId,
        startDate: data.startDate ? new Date(data.startDate) : undefined,
        endDate: data.endDate ? new Date(data.endDate) : undefined,
      },
      include: {
        category: true
      }
    });
  }

  async update(id: number, data: UpdateEventRequest) {
    const updateData: any = { ...data };
    
    if (data.startDate) updateData.startDate = new Date(data.startDate);
    if (data.endDate) updateData.endDate = new Date(data.endDate);
    if (data.title) updateData.slug = this.generateSlug(data.title);

    return this.prisma.event.update({
      where: { id },
      data: updateData,
      include: {
        category: true
      }
    });
  }

  async delete(id: number) {
    return this.prisma.event.delete({
      where: { id }
    });
  }

  async getFeatured(limit = 6) {
    try {
      return this.prisma.event.findMany({
        where: {
          isFeatured: true,
          isActive: true,
          startDate: { gte: new Date() }
        },
        include: {
          category: true,
          creator: {
            select: { id: true, email: true, firstName: true, lastName: true }
          }
        },
        orderBy: { startDate: 'asc' },
        take: limit
      });
    } catch (error) {
      console.error('Error in getFeatured:', error);
      return [];
    }
  }

  private generateSlug(title: string): string {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  }
}
