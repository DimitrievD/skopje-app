"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.venuesRouter = void 0;
const express_1 = require("express");
const client_1 = require("@prisma/client");
const auth_middleware_1 = require("../middleware/auth.middleware");
const router = (0, express_1.Router)();
exports.venuesRouter = router;
const prisma = new client_1.PrismaClient();
// Get all venues
router.get('/venues', async (req, res) => {
    try {
        const venues = await prisma.venue.findMany({
            where: { isActive: true },
            orderBy: { createdAt: 'desc' }
        });
        res.json(venues);
    }
    catch (error) {
        console.error('Error fetching venues:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});
// Get single venue
router.get('/venues/:id', async (req, res) => {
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
    }
    catch (error) {
        console.error('Error fetching venue:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});
// Create venue (authenticated)
router.post('/venues', auth_middleware_1.authenticate, async (req, res) => {
    try {
        const { name, description, address, latitude, longitude, phone, email, websiteUrl, category, openingHours, mainImageUrl } = req.body;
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
                ownerId: req.user.id
            }
        });
        res.status(201).json(venue);
    }
    catch (error) {
        console.error('Error creating venue:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});
