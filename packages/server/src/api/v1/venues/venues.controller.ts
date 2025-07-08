import { Request, Response } from 'express';
import { VenueService } from './venues.service';
import { CreateVenueDto, UpdateVenueDto, VenueQueryDto } from './venues.dto';

// Define AuthenticatedRequest interface locally for now
interface AuthenticatedRequest extends Request {
  user?: {
    id: number;
    email: string;
    role: string;
  };
}

const venueService = new VenueService();

// GET /api/v1/venues
export async function getAllVenues(req: Request, res: Response) {
  try {
    const queryValidation = VenueQueryDto.safeParse({
      categoryId: req.query.categoryId ? Number(req.query.categoryId) : undefined,
      ownerId: req.query.ownerId ? Number(req.query.ownerId) : undefined,
      isActive: req.query.isActive ? req.query.isActive === 'true' : undefined,
      page: req.query.page ? Number(req.query.page) : 1,
      limit: req.query.limit ? Number(req.query.limit) : 10,
    });

    if (!queryValidation.success) {
      return res.status(400).json({
        success: false,
        error: 'Invalid query parameters',
        details: queryValidation.error.issues
      });
    }

    const venues = await venueService.getAllVenues(queryValidation.data);
    
    res.json({
      success: true,
      data: {
        venues,
        total: venues.length
      }
    });
  } catch (error) {
    console.error('Error fetching venues:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch venues'
    });
  }
}

// GET /api/v1/venues/:id
export async function getVenueById(req: Request, res: Response) {
  try {
    const id = parseInt(req.params.id);
    
    if (isNaN(id)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid venue ID'
      });
    }

    const venue = await venueService.getVenueById(id);
    
    if (!venue) {
      return res.status(404).json({
        success: false,
        error: 'Venue not found'
      });
    }

    res.json({
      success: true,
      data: { venue }
    });
  } catch (error) {
    console.error('Error fetching venue:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch venue'
    });
  }
}

// POST /api/v1/venues
export async function createVenue(req: AuthenticatedRequest, res: Response) {
  try {
    const validation = CreateVenueDto.safeParse(req.body);
    
    if (!validation.success) {
      return res.status(400).json({
        success: false,
        error: 'Invalid venue data',
        details: validation.error.issues
      });
    }

    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: 'Authentication required'
      });
    }

    const venue = await venueService.createVenue(validation.data, req.user.id);
    
    res.status(201).json({
      success: true,
      data: { venue }
    });
  } catch (error) {
    console.error('Error creating venue:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to create venue'
    });
  }
}

// PUT /api/v1/venues/:id
export async function updateVenue(req: AuthenticatedRequest, res: Response) {
  try {
    const id = parseInt(req.params.id);
    
    if (isNaN(id)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid venue ID'
      });
    }

    const validation = UpdateVenueDto.safeParse(req.body);
    
    if (!validation.success) {
      return res.status(400).json({
        success: false,
        error: 'Invalid venue data',
        details: validation.error.issues
      });
    }

    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: 'Authentication required'
      });
    }

    const venue = await venueService.updateVenue(
      id, 
      validation.data, 
      req.user.role === 'ADMIN' ? undefined : req.user.id
    );
    
    res.json({
      success: true,
      data: { venue }
    });
  } catch (error) {
    console.error('Error updating venue:', error);
    if (error instanceof Error && error.message.includes('not found')) {
      res.status(404).json({
        success: false,
        error: error.message
      });
    } else if (error instanceof Error && error.message.includes('Unauthorized')) {
      res.status(403).json({
        success: false,
        error: error.message
      });
    } else {
      res.status(500).json({
        success: false,
        error: 'Failed to update venue'
      });
    }
  }
}

// DELETE /api/v1/venues/:id
export async function deleteVenue(req: AuthenticatedRequest, res: Response) {
  try {
    const id = parseInt(req.params.id);
    
    if (isNaN(id)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid venue ID'
      });
    }

    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: 'Authentication required'
      });
    }

    const venue = await venueService.deleteVenue(
      id,
      req.user.role === 'ADMIN' ? undefined : req.user.id
    );
    
    res.json({
      success: true,
      data: { venue }
    });
  } catch (error) {
    console.error('Error deleting venue:', error);
    if (error instanceof Error && error.message.includes('not found')) {
      res.status(404).json({
        success: false,
        error: error.message
      });
    } else if (error instanceof Error && error.message.includes('Unauthorized')) {
      res.status(403).json({
        success: false,
        error: error.message
      });
    } else {
      res.status(500).json({
        success: false,
        error: 'Failed to delete venue'
      });
    }
  }
}

// GET /api/v1/venues/stats
export async function getVenueStats(req: Request, res: Response) {
  try {
    const stats = await venueService.getVenueStats();
    
    res.json({
      success: true,
      data: { stats }
    });
  } catch (error) {
    console.error('Error fetching venue stats:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch venue statistics'
    });
  }
}
