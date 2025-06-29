import { PrismaClient } from '@prisma/client';

export interface CreateCategoryRequest {
  name: string;
  description?: string;
  icon?: string;
  color?: string;
}

export interface UpdateCategoryRequest extends Partial<CreateCategoryRequest> {}

export class CategoryService {
  constructor(private prisma: PrismaClient) {}

  async findAll() {
    return this.prisma.category.findMany({
      orderBy: { name: 'asc' }
    });
  }

  async findById(id: number) {
    return this.prisma.category.findUnique({
      where: { id },
      include: {
        events: {
          where: { isActive: true },
          take: 5,
          orderBy: { startDate: 'asc' }
        }
      }
    });
  }

  async create(data: CreateCategoryRequest) {
    return this.prisma.category.create({
      data
    });
  }

  async update(id: number, data: UpdateCategoryRequest) {
    return this.prisma.category.update({
      where: { id },
      data
    });
  }

  async delete(id: number) {
    return this.prisma.category.delete({
      where: { id }
    });
  }
}
