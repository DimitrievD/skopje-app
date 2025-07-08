"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const supertest_1 = __importDefault(require("supertest"));
const app_1 = __importDefault(require("../src/app"));
const prisma_1 = __importDefault(require("../src/config/prisma"));
const bcryptjs_1 = __importDefault(require("bcryptjs"));
describe('Admin API Tests', () => {
    let adminToken;
    let adminUserId;
    let testLocationId;
    let testCategoryId;
    let testVenueId;
    let testEventId;
    let testUserId;
    beforeAll(async () => {
        // Clean up test data
        await prisma_1.default.event.deleteMany({});
        await prisma_1.default.venue.deleteMany({});
        await prisma_1.default.location.deleteMany({});
        await prisma_1.default.category.deleteMany({});
        await prisma_1.default.user.deleteMany({
            where: {
                email: {
                    in: ['admin@test.com', 'testuser@test.com', 'venueowner@test.com']
                }
            }
        });
        // Create admin user
        const hashedPassword = await bcryptjs_1.default.hash('adminpassword123', 10);
        const adminUser = await prisma_1.default.user.create({
            data: {
                email: 'admin@test.com',
                password: hashedPassword,
                role: 'ADMIN',
                firstName: 'Admin',
                lastName: 'User',
                isEmailVerified: true
            }
        });
        adminUserId = adminUser.id;
        // Login as admin to get token
        const loginResponse = await (0, supertest_1.default)(app_1.default)
            .post('/api/v1/auth/login')
            .send({
            email: 'admin@test.com',
            password: 'adminpassword123'
        });
        expect(loginResponse.status).toBe(200);
        expect(loginResponse.body.success).toBe(true);
        adminToken = loginResponse.body.data.token;
        // Create test location
        const location = await prisma_1.default.location.create({
            data: {
                name: 'Test Location',
                address: '123 Test Street, Skopje',
                latitude: 41.9973,
                longitude: 21.4280
            }
        });
        testLocationId = location.id;
        // Create test category
        const category = await prisma_1.default.category.create({
            data: {
                name: 'Test Category',
                description: 'Test category for events',
                type: 'EVENT'
            }
        });
        testCategoryId = category.id;
    });
    afterAll(async () => {
        // Clean up test data
        await prisma_1.default.event.deleteMany({});
        await prisma_1.default.venue.deleteMany({});
        await prisma_1.default.location.deleteMany({});
        await prisma_1.default.category.deleteMany({});
        await prisma_1.default.user.deleteMany({
            where: {
                email: {
                    in: ['admin@test.com', 'testuser@test.com', 'venueowner@test.com']
                }
            }
        });
        await prisma_1.default.$disconnect();
    });
    describe('Admin Users Management', () => {
        it('should create a new user as admin', async () => {
            const response = await (0, supertest_1.default)(app_1.default)
                .post('/api/admin/users')
                .set('Authorization', `Bearer ${adminToken}`)
                .send({
                email: 'testuser@test.com',
                username: 'testuser',
                password: 'password123',
                firstName: 'Test',
                lastName: 'User',
                role: 'USER',
                isEmailVerified: true
            });
            expect(response.status).toBe(201);
            expect(response.body.success).toBe(true);
            expect(response.body.data.user.email).toBe('testuser@test.com');
            expect(response.body.data.user.role).toBe('USER');
            testUserId = response.body.data.user.id;
        });
        it('should fail to create user with short password', async () => {
            const response = await (0, supertest_1.default)(app_1.default)
                .post('/api/admin/users')
                .set('Authorization', `Bearer ${adminToken}`)
                .send({
                email: 'shortpass@test.com',
                password: 'short',
                firstName: 'Short',
                lastName: 'Pass',
                role: 'USER'
            });
            expect(response.status).toBe(400);
            expect(response.body.success).toBe(false);
            expect(response.body.error).toBe('Validation error');
        });
        it('should get all users as admin', async () => {
            const response = await (0, supertest_1.default)(app_1.default)
                .get('/api/admin/users')
                .set('Authorization', `Bearer ${adminToken}`);
            expect(response.status).toBe(200);
            expect(response.body.success).toBe(true);
            expect(Array.isArray(response.body.data.users)).toBe(true);
        });
    });
    describe('Admin Locations Management', () => {
        it('should create a new location as admin', async () => {
            const response = await (0, supertest_1.default)(app_1.default)
                .post('/api/admin/locations')
                .set('Authorization', `Bearer ${adminToken}`)
                .send({
                name: 'New Test Location',
                address: '456 New Street, Skopje',
                latitude: 41.9999,
                longitude: 21.4333
            });
            expect(response.status).toBe(201);
            expect(response.body.success).toBe(true);
            expect(response.body.data.name).toBe('New Test Location');
        });
        it('should get all locations as admin', async () => {
            const response = await (0, supertest_1.default)(app_1.default)
                .get('/api/admin/locations')
                .set('Authorization', `Bearer ${adminToken}`);
            expect(response.status).toBe(200);
            expect(response.body.success).toBe(true);
            expect(Array.isArray(response.body.data.locations)).toBe(true);
        });
        it('should update a location as admin', async () => {
            const response = await (0, supertest_1.default)(app_1.default)
                .put(`/api/admin/locations/${testLocationId}`)
                .set('Authorization', `Bearer ${adminToken}`)
                .send({
                name: 'Updated Test Location'
            });
            expect(response.status).toBe(200);
            expect(response.body.success).toBe(true);
            expect(response.body.data.name).toBe('Updated Test Location');
        });
    });
    describe('Admin Categories Management', () => {
        it('should create a new category as admin', async () => {
            const response = await (0, supertest_1.default)(app_1.default)
                .post('/api/admin/categories')
                .set('Authorization', `Bearer ${adminToken}`)
                .send({
                name: 'Music Events',
                description: 'Music and concert events',
                type: 'EVENT'
            });
            expect(response.status).toBe(201);
            expect(response.body.success).toBe(true);
            expect(response.body.data.name).toBe('Music Events');
        });
        it('should get all categories as admin', async () => {
            const response = await (0, supertest_1.default)(app_1.default)
                .get('/api/admin/categories')
                .set('Authorization', `Bearer ${adminToken}`);
            expect(response.status).toBe(200);
            expect(response.body.success).toBe(true);
            expect(Array.isArray(response.body.data.categories)).toBe(true);
        });
        it('should fail to create duplicate category', async () => {
            const response = await (0, supertest_1.default)(app_1.default)
                .post('/api/admin/categories')
                .set('Authorization', `Bearer ${adminToken}`)
                .send({
                name: 'Test Category', // This already exists
                type: 'EVENT'
            });
            expect(response.status).toBe(400);
            expect(response.body.success).toBe(false);
            expect(response.body.error).toBe('Category with this name already exists');
        });
    });
    describe('Admin Venues Management', () => {
        beforeAll(async () => {
            // Create venue category
            const venueCategory = await prisma_1.default.category.create({
                data: {
                    name: 'Venue Category',
                    type: 'VENUE'
                }
            });
            // Create venue owner
            const hashedPassword = await bcryptjs_1.default.hash('venuepass123', 10);
            const venueOwner = await prisma_1.default.user.create({
                data: {
                    email: 'venueowner@test.com',
                    password: hashedPassword,
                    role: 'VENUE_OWNER',
                    firstName: 'Venue',
                    lastName: 'Owner',
                    isEmailVerified: true
                }
            });
        });
        it('should create a new venue as admin', async () => {
            const venueOwner = await prisma_1.default.user.findUnique({
                where: { email: 'venueowner@test.com' }
            });
            const venueCategory = await prisma_1.default.category.findFirst({
                where: { type: 'VENUE' }
            });
            const response = await (0, supertest_1.default)(app_1.default)
                .post('/api/admin/venues')
                .set('Authorization', `Bearer ${adminToken}`)
                .send({
                name: 'Test Venue',
                description: 'A great test venue',
                phone: '+38970123456',
                email: 'venue@test.com',
                websiteUrl: 'https://testvenue.com',
                openingHours: '9:00-23:00',
                ownerId: venueOwner.id,
                locationId: testLocationId,
                categoryId: venueCategory.id
            });
            expect(response.status).toBe(201);
            expect(response.body.success).toBe(true);
            expect(response.body.data.name).toBe('Test Venue');
            testVenueId = response.body.data.id;
        });
        it('should get all venues as admin', async () => {
            const response = await (0, supertest_1.default)(app_1.default)
                .get('/api/admin/venues')
                .set('Authorization', `Bearer ${adminToken}`);
            expect(response.status).toBe(200);
            expect(response.body.success).toBe(true);
            expect(Array.isArray(response.body.data.venues)).toBe(true);
        });
        it('should update a venue as admin', async () => {
            const response = await (0, supertest_1.default)(app_1.default)
                .put(`/api/admin/venues/${testVenueId}`)
                .set('Authorization', `Bearer ${adminToken}`)
                .send({
                name: 'Updated Test Venue'
            });
            expect(response.status).toBe(200);
            expect(response.body.success).toBe(true);
            expect(response.body.data.name).toBe('Updated Test Venue');
        });
    });
    describe('Admin Events Management', () => {
        it('should create a new event as admin', async () => {
            const response = await (0, supertest_1.default)(app_1.default)
                .post('/api/admin/events')
                .set('Authorization', `Bearer ${adminToken}`)
                .send({
                title: 'Admin Created Event',
                description: 'An event created by admin',
                categoryId: testCategoryId,
                locationId: testLocationId,
                price: 15.99,
                currency: 'EUR',
                websiteUrl: 'https://adminevent.com',
                startDate: '2025-12-25T20:00:00Z',
                endDate: '2025-12-25T23:00:00Z',
                isFeatured: true,
                isActive: true,
                venueId: testVenueId,
                creatorId: testUserId
            });
            expect(response.status).toBe(201);
            expect(response.body.success).toBe(true);
            expect(response.body.data.title).toBe('Admin Created Event');
            expect(response.body.data.isFeatured).toBe(true);
            testEventId = response.body.data.id;
        });
        it('should get all events as admin', async () => {
            const response = await (0, supertest_1.default)(app_1.default)
                .get('/api/admin/events')
                .set('Authorization', `Bearer ${adminToken}`);
            expect(response.status).toBe(200);
            expect(response.body.success).toBe(true);
            expect(Array.isArray(response.body.data.events)).toBe(true);
        });
        it('should update an event as admin', async () => {
            const response = await (0, supertest_1.default)(app_1.default)
                .put(`/api/admin/events/${testEventId}`)
                .set('Authorization', `Bearer ${adminToken}`)
                .send({
                title: 'Updated Admin Event',
                price: 25.99,
                isFeatured: false
            });
            expect(response.status).toBe(200);
            expect(response.body.success).toBe(true);
            expect(response.body.data.title).toBe('Updated Admin Event');
            expect(response.body.data.price).toBe(25.99);
            expect(response.body.data.isFeatured).toBe(false);
        });
        it('should soft delete an event as admin', async () => {
            const response = await (0, supertest_1.default)(app_1.default)
                .delete(`/api/admin/events/${testEventId}`)
                .set('Authorization', `Bearer ${adminToken}`);
            expect(response.status).toBe(200);
            expect(response.body.success).toBe(true);
            expect(response.body.data.message).toBe('Event deleted successfully');
            // Verify event is soft deleted
            const event = await prisma_1.default.event.findUnique({
                where: { id: testEventId }
            });
            expect(event?.isActive).toBe(false);
        });
        it('should fail to create event with invalid location', async () => {
            const response = await (0, supertest_1.default)(app_1.default)
                .post('/api/admin/events')
                .set('Authorization', `Bearer ${adminToken}`)
                .send({
                title: 'Invalid Event',
                description: 'Event with invalid location',
                categoryId: testCategoryId,
                locationId: 99999, // Non-existent location
                startDate: '2025-12-25T20:00:00Z',
                endDate: '2025-12-25T23:00:00Z'
            });
            expect(response.status).toBe(400);
            expect(response.body.success).toBe(false);
            expect(response.body.error).toBe('Location not found');
        });
    });
    describe('Admin Authorization', () => {
        let userToken;
        beforeAll(async () => {
            // Create a regular user for testing authorization
            await (0, supertest_1.default)(app_1.default)
                .post('/api/admin/users')
                .set('Authorization', `Bearer ${adminToken}`)
                .send({
                email: 'testuser@test.com',
                username: 'testuser',
                password: 'password123',
                firstName: 'Test',
                lastName: 'User',
                role: 'USER',
                isEmailVerified: true
            });
            // Login as regular user
            const loginResponse = await (0, supertest_1.default)(app_1.default)
                .post('/api/auth/login')
                .send({
                email: 'testuser@test.com',
                password: 'password123'
            });
            userToken = loginResponse.body.data.token;
        });
        it('should deny access to admin endpoints for non-admin users', async () => {
            const endpoints = [
                { method: 'get', path: '/api/admin/users' },
                { method: 'post', path: '/api/admin/users' },
                { method: 'get', path: '/api/admin/events' },
                { method: 'post', path: '/api/admin/events' },
                { method: 'get', path: '/api/admin/venues' },
                { method: 'post', path: '/api/admin/venues' },
                { method: 'get', path: '/api/admin/locations' },
                { method: 'post', path: '/api/admin/locations' },
                { method: 'get', path: '/api/admin/categories' },
                { method: 'post', path: '/api/admin/categories' }
            ];
            for (const endpoint of endpoints) {
                let response;
                if (endpoint.method === 'get') {
                    response = await (0, supertest_1.default)(app_1.default)
                        .get(endpoint.path)
                        .set('Authorization', `Bearer ${userToken}`);
                }
                else {
                    response = await (0, supertest_1.default)(app_1.default)
                        .post(endpoint.path)
                        .set('Authorization', `Bearer ${userToken}`)
                        .send({});
                }
                expect(response.status).toBe(403);
                expect(response.body.message).toBe('Admin access required');
            }
        });
        it('should deny access to admin endpoints without token', async () => {
            const response = await (0, supertest_1.default)(app_1.default)
                .get('/api/admin/users');
            expect(response.status).toBe(401);
            expect(response.body.message).toBe('Access denied. No token provided.');
        });
    });
    describe('Admin Data Integrity', () => {
        it('should prevent deletion of categories in use', async () => {
            // Create an event that uses the test category
            const event = await prisma_1.default.event.create({
                data: {
                    title: 'Test Event for Category',
                    description: 'Event using test category',
                    slug: 'test-event-category',
                    categoryId: testCategoryId,
                    locationId: testLocationId,
                    startDate: new Date('2025-12-31T20:00:00Z'),
                    endDate: new Date('2025-12-31T23:00:00Z'),
                    creatorId: adminUserId
                }
            });
            const response = await (0, supertest_1.default)(app_1.default)
                .delete(`/api/admin/categories/${testCategoryId}`)
                .set('Authorization', `Bearer ${adminToken}`);
            expect(response.status).toBe(400);
            expect(response.body.success).toBe(false);
            expect(response.body.error).toBe('Cannot delete category that is being used by events or venues');
            // Clean up
            await prisma_1.default.event.delete({ where: { id: event.id } });
        });
        it('should prevent deletion of locations in use', async () => {
            const response = await (0, supertest_1.default)(app_1.default)
                .delete(`/api/admin/locations/${testLocationId}`)
                .set('Authorization', `Bearer ${adminToken}`);
            expect(response.status).toBe(400);
            expect(response.body.success).toBe(false);
            expect(response.body.error).toBe('Cannot delete location that is being used by events or venues');
        });
    });
});
