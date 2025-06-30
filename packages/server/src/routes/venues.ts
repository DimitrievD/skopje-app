import { Router, Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { authenticate, AuthenticatedRequest } from '../middleware/auth.middleware';

const router: Router = Router();
const prisma = new PrismaClient();

// Get all venues
router.get('/venues', async (req: Request, res: Response) => {
  try {
    const venues = await prisma.venue.findMany({
      where: { isActive: true },
      orderBy: { createdAt: 'desc' }
    });
    res.json(venues);
  } catch (error) {
    console.error('Error fetching venues:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get single venue
router.get('/venues/:id', async (req: Request, res: Response) => {
  try {
    const venueId = parseInt(req.params.id);
    const venue = await prisma.venue.findUnique({
      where: { id: venueId },
      include: {
        events: {
          where: { isActive: true },
          orderBy: { startDate: 'asc' }
        }
      }
    });

    if (!venue) {
      return res.status(404).json({ error: 'Venue not found' });
    }

    res.json(venue);
  } catch (error) {
    console.error('Error fetching venue:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Create venue (authenticated)
router.post('/venues', authenticate, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const {
      name,
      description,
      address,
      latitude,
      longitude,
      phone,
      email,
      websiteUrl,
      category,
      openingHours,
      mainImageUrl
    } = req.body;

    const venue = await prisma.venue.create({
      data: {
        name,
        description,
        address,
        latitude,
        longitude,
        phone,
        email,
        websiteUrl,
        category,
        openingHours,
        mainImageUrl,
        ownerId: req.user!.id
      }
    });

    res.status(201).json(venue);
  } catch (error) {
    console.error('Error creating venue:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export { router as venuesRouter };
