"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.venueRatingsRouter = void 0;
const express_1 = require("express");
const client_1 = require("@prisma/client");
const auth_middleware_1 = require("../middleware/auth.middleware");
// import { CreateVenueRatingRequest, UpdateVenueRatingRequest } from '../../../shared/src/types/venue';
const router = (0, express_1.Router)();
exports.venueRatingsRouter = router;
const prisma = new client_1.PrismaClient();
// Get all ratings for a venue
router.get('/venues/:venueId/ratings', async (req, res) => {
    try {
        const venueId = parseInt(req.params.venueId);
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page - 1) * limit;
        // Check if venue exists
        const venue = await prisma.venue.findUnique({
            where: { id: venueId }
        });
        if (!venue) {
            return res.status(404).json({ error: 'Venue not found' });
        }
        // Get ratings with user info
        const ratings = await prisma.venueRating.findMany({
            where: { venueId },
            include: {
                user: {
                    select: {
                        id: true,
                        username: true,
                        firstName: true,
                        lastName: true
                    }
                }
            },
            orderBy: { createdAt: 'desc' },
            skip,
            take: limit
        });
        // Get total count
        const total = await prisma.venueRating.count({
            where: { venueId }
        });
        // Calculate average rating
        const avgResult = await prisma.venueRating.aggregate({
            where: { venueId },
            _avg: { rating: true }
        });
        // Get rating distribution
        const ratingDistribution = await prisma.venueRating.groupBy({
            by: ['rating'],
            where: { venueId },
            _count: { rating: true }
        });
        const distribution = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
        ratingDistribution.forEach(item => {
            distribution[item.rating] = item._count.rating;
        });
        res.json({
            ratings: ratings.map(rating => ({
                ...rating,
                user: rating.isAnonymous ? undefined : rating.user
            })),
            total,
            averageRating: avgResult._avg.rating || 0,
            ratingDistribution: distribution
        });
    }
    catch (error) {
        console.error('Error fetching venue ratings:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});
// Create a new rating
router.post('/venues/:venueId/ratings', auth_middleware_1.authenticate, async (req, res) => {
    try {
        const venueId = parseInt(req.params.venueId);
        const userId = req.user.id;
        const { rating, comment, isAnonymous = false } = req.body;
        // Validate rating
        if (!rating || rating < 1 || rating > 5) {
            return res.status(400).json({ error: 'Rating must be between 1 and 5' });
        }
        // Check if venue exists
        const venue = await prisma.venue.findUnique({
            where: { id: venueId }
        });
        if (!venue) {
            return res.status(404).json({ error: 'Venue not found' });
        }
        // Check if user already rated this venue
        const existingRating = await prisma.venueRating.findUnique({
            where: { venueId_userId: { venueId, userId } }
        });
        if (existingRating) {
            return res.status(400).json({ error: 'You have already rated this venue' });
        }
        // Create the rating
        const newRating = await prisma.venueRating.create({
            data: {
                venueId,
                userId,
                rating,
                comment,
                isAnonymous
            },
            include: {
                user: {
                    select: {
                        id: true,
                        username: true,
                        firstName: true,
                        lastName: true
                    }
                }
            }
        });
        // Update venue's average rating and review count
        await updateVenueRating(venueId);
        res.status(201).json({
            ...newRating,
            user: newRating.isAnonymous ? undefined : newRating.user
        });
    }
    catch (error) {
        console.error('Error creating venue rating:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});
// Update a rating
router.put('/venues/:venueId/ratings/:ratingId', auth_middleware_1.authenticate, async (req, res) => {
    try {
        const venueId = parseInt(req.params.venueId);
        const ratingId = parseInt(req.params.ratingId);
        const userId = req.user.id;
        const { rating, comment, isAnonymous } = req.body;
        // Find the rating
        const existingRating = await prisma.venueRating.findFirst({
            where: {
                id: ratingId,
                venueId,
                userId
            }
        });
        if (!existingRating) {
            return res.status(404).json({ error: 'Rating not found or unauthorized' });
        }
        // Validate rating if provided
        if (rating !== undefined && (rating < 1 || rating > 5)) {
            return res.status(400).json({ error: 'Rating must be between 1 and 5' });
        }
        // Update the rating
        const updatedRating = await prisma.venueRating.update({
            where: { id: ratingId },
            data: {
                ...(rating !== undefined && { rating }),
                ...(comment !== undefined && { comment }),
                ...(isAnonymous !== undefined && { isAnonymous })
            },
            include: {
                user: {
                    select: {
                        id: true,
                        username: true,
                        firstName: true,
                        lastName: true
                    }
                }
            }
        });
        // Update venue's average rating
        await updateVenueRating(venueId);
        res.json({
            ...updatedRating,
            user: updatedRating.isAnonymous ? undefined : updatedRating.user
        });
    }
    catch (error) {
        console.error('Error updating venue rating:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});
// Delete a rating
router.delete('/venues/:venueId/ratings/:ratingId', auth_middleware_1.authenticate, async (req, res) => {
    try {
        const venueId = parseInt(req.params.venueId);
        const ratingId = parseInt(req.params.ratingId);
        const userId = req.user.id;
        // Find the rating
        const existingRating = await prisma.venueRating.findFirst({
            where: {
                id: ratingId,
                venueId,
                userId
            }
        });
        if (!existingRating) {
            return res.status(404).json({ error: 'Rating not found or unauthorized' });
        }
        // Delete the rating
        await prisma.venueRating.delete({
            where: { id: ratingId }
        });
        // Update venue's average rating
        await updateVenueRating(venueId);
        res.status(204).send();
    }
    catch (error) {
        console.error('Error deleting venue rating:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});
// Helper function to update venue's average rating and review count
async function updateVenueRating(venueId) {
    const stats = await prisma.venueRating.aggregate({
        where: { venueId },
        _avg: { rating: true },
        _count: { rating: true }
    });
    await prisma.venue.update({
        where: { id: venueId },
        data: {
            rating: stats._avg.rating || 0,
            reviewCount: stats._count.rating
        }
    });
}
