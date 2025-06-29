import { Request, Response } from 'express';
import { CategoryService } from '../../../services/category.service';
import { prisma } from '../../../config/prisma';
import { asyncHandler } from '../../../middleware/error.middleware';

const categoryService = new CategoryService(prisma);

export const getCategories = asyncHandler(async (req: Request, res: Response) => {
  const categories = await categoryService.findAll();
  
  res.json({
    success: true,
    data: categories
  });
});

export const getCategory = asyncHandler(async (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const category = await categoryService.findById(id);
  
  if (!category) {
    return res.status(404).json({
      success: false,
      error: 'Category not found'
    });
  }

  res.json({
    success: true,
    data: category
  });
});

export const createCategory = asyncHandler(async (req: Request, res: Response) => {
  const category = await categoryService.create(req.body);
  
  res.status(201).json({
    success: true,
    data: category
  });
});

export const updateCategory = asyncHandler(async (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const category = await categoryService.update(id, req.body);
  
  res.json({
    success: true,
    data: category
  });
});

export const deleteCategory = asyncHandler(async (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  await categoryService.delete(id);
  
  res.json({
    success: true,
    message: 'Category deleted successfully'
  });
});
