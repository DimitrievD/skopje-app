import { Request, Response } from 'express';
import { EventService } from '../../../services/eventService';
import { VenueService } from '../venues/venues.service';
import { EventQuery } from '@yourskopje/shared';

export class ItemsController {
    private eventService: EventService;
    private venueService: VenueService;

    constructor() {
        this.eventService = new EventService();
        this.venueService = new VenueService();
    }

    async getItems(req: Request, res: Response): Promise<void> {
        try {
            const {
                page = '1',
                limit = '12',
                category,
                tags,
                q,
                featured,
                minRating,
                maxPrice,
                hasLocation,
                startDate,
                endDate,
            } = req.query;

            const parsedPage = Math.max(1, parseInt(page as string) || 1);
            const parsedLimit = Math.min(50, Math.max(1, parseInt(limit as string) || 12));

            const query: EventQuery = {
                page: parsedPage,
                limit: parsedLimit,
            };

            if (category && typeof category === 'string') {
                query.category = category.toLowerCase().trim();
            }

            if (tags) {
                if (typeof tags === 'string') {
                    query.tags = tags.split(',').map(tag => tag.trim().toLowerCase()).filter(Boolean);
                } else if (Array.isArray(tags)) {
                    query.tags = tags.map(tag => String(tag).trim().toLowerCase()).filter(Boolean);
                }
            }

            if (q && typeof q === 'string') {
                query.q = q.trim();
            }

            if (featured !== undefined) {
                query.featured = featured === 'true' || featured === '1';
            }

            if (minRating && typeof minRating === 'string') {
                const rating = parseFloat(minRating);
                if (!isNaN(rating) && rating >= 0 && rating <= 5) {
                    query.minRating = rating;
                }
            }

            if (maxPrice && typeof maxPrice === 'string') {
                const price = parseFloat(maxPrice);
                if (!isNaN(price) && price >= 0) {
                    query.maxPrice = price;
                }
            }

            if (hasLocation !== undefined) {
                query.hasLocation = hasLocation === 'true' || hasLocation === '1';
            }

            if (startDate && typeof startDate === 'string') {
                query.startDate = startDate;
            }

            if (endDate && typeof endDate === 'string') {
                query.endDate = endDate;
            }

            const result = await this.eventService.getEvents(query);

            // Also fetch venues for See & Do page
            const venuesResult = await this.venueService.getAllVenues({
                isActive: true,
                page: parsedPage,
                limit: Math.ceil(parsedLimit / 2) // Split the limit between events and venues
            });

            // Combine events and venues into items array
            const allItems = [
                ...(result.events || []).map((event: any) => ({
                    id: event.id,
                    title: event.title,
                    slug: event.slug,
                    description: event.description,
                    type: 'event' as const,
                    // Ensure consistent field mapping for frontend
                    main_image_url: event.mainImageUrl,
                    category_name: event.category?.name || 'Event',
                    // Handle location data from multiple sources
                    location: event.location?.name || event.venue?.location?.name || event.venue?.name || 'Event Location',
                    address: event.location?.address || event.venue?.location?.address || '',
                    latitude: event.location?.latitude || event.venue?.location?.latitude || 0,
                    longitude: event.location?.longitude || event.venue?.location?.longitude || 0,
                    is_featured: event.isFeatured || false,
                    rating: 0, // Events don't have ratings yet
                    review_count: 0, // Events don't have reviews yet
                    created_at: event.createdAt,
                    // Event-specific fields
                    startDate: event.startDate,
                    endDate: event.endDate,
                    startTime: event.startTime,
                    endTime: event.endTime,
                    price: event.price,
                    currency: event.currency
                })),
                ...venuesResult.map(venue => ({
                    id: venue.id,
                    title: venue.name,
                    slug: venue.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
                    description: venue.description,
                    main_image_url: venue.mainImageUrl,
                    category_name: venue.category?.name || 'Venue',
                    location: venue.location?.name,
                    address: venue.location?.address,
                    latitude: venue.latitude,
                    longitude: venue.longitude,
                    is_featured: false, // Venues don't have featured flag
                    rating: 0, // TODO: Calculate from venue ratings
                    review_count: 0, // TODO: Calculate from venue ratings
                    created_at: venue.createdAt,
                    type: 'venue' as const,
                    // Venue-specific fields
                    phone: venue.phone,
                    email: venue.email,
                    websiteUrl: venue.websiteUrl,
                    openingHours: venue.openingHours
                }))
            ];

            // Ensure the response matches the expected ItemsResponse format
            res.json({
                success: true,
                data: {
                    items: allItems,
                    total: (result.total || 0) + venuesResult.length,
                    totalPages: Math.max(result.totalPages || 1, Math.ceil(venuesResult.length / parsedLimit)),
                    currentPage: result.page || 1,
                    hasNext: (result.page || 1) < (Math.max(result.totalPages || 1, Math.ceil(venuesResult.length / parsedLimit))),
                    hasPrev: (result.page || 1) > 1
                },
                filters: query
            });

        } catch (error) {
            console.error('Error fetching items:', error);
            res.status(500).json({
                success: false,
                error: 'Failed to fetch items',
                details: error instanceof Error ? error.message : 'Unknown error'
            });
        }
    }

    async getItemBySlug(req: Request, res: Response): Promise<void> {
        try {
            const { slug } = req.params;
            
            if (!slug || typeof slug !== 'string') {
                res.status(400).json({
                    success: false,
                    error: 'Invalid slug parameter'
                });
                return;
            }

            const event = await this.eventService.getEventBySlug(slug);
            
            if (!event) {
                res.status(404).json({
                    success: false,
                    error: 'Item not found'
                });
                return;
            }

            res.json({
                success: true,
                data: {
                    item: event
                }
            });

        } catch (error) {
            console.error('Error fetching item by slug:', error);
            res.status(500).json({
                success: false,
                error: 'Failed to fetch item',
                details: error instanceof Error ? error.message : 'Unknown error'
            });
        }
    }

    async getTags(req: Request, res: Response): Promise<void> {
        try {
            const { popular, limit } = req.query;
            
            const popularOnly = popular === 'true' || popular === '1';
            const tagLimit = limit ? parseInt(limit as string) : undefined;

            const tags = await this.eventService.getTags();

            res.json({
                success: true,
                data: {
                    tags: tags || []
                }
            });

        } catch (error) {
            console.error('Error fetching tags:', error);
            res.status(500).json({
                success: false,
                error: 'Failed to fetch tags',
                details: error instanceof Error ? error.message : 'Unknown error'
            });
        }
    }
}
