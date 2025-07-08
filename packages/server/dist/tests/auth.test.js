"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const supertest_1 = __importDefault(require("supertest"));
const app_1 = __importDefault(require("../src/app"));
const prisma_1 = __importDefault(require("../src/config/prisma"));
const bcryptjs_1 = __importDefault(require("bcryptjs"));
describe('Authentication API Tests', () => {
    let testUserId;
    let userToken;
    beforeAll(async () => {
        // Clean up test data
        await prisma_1.default.user.deleteMany({
            where: {
                email: {
                    in: ['test@example.com', 'register@test.com', 'forgot@test.com']
                }
            }
        });
    });
    afterAll(async () => {
        // Clean up test data
        await prisma_1.default.user.deleteMany({
            where: {
                email: {
                    in: ['test@example.com', 'register@test.com', 'forgot@test.com']
                }
            }
        });
        await prisma_1.default.$disconnect();
    });
    describe('POST /api/v1/auth/register', () => {
        it('should register a new user successfully', async () => {
            const userData = {
                email: 'register@test.com',
                password: 'testpassword123',
                firstName: 'Test',
                lastName: 'User'
            };
            const response = await (0, supertest_1.default)(app_1.default)
                .post('/api/v1/auth/register')
                .send(userData)
                .expect(201);
            expect(response.body.success).toBe(true);
            expect(response.body.data).toHaveProperty('message');
            expect(response.body.data.message).toContain('check your email');
            // Verify user was created in database
            const user = await prisma_1.default.user.findUnique({
                where: { email: userData.email }
            });
            expect(user).toBeTruthy();
            expect(user?.email).toBe(userData.email);
            expect(user?.firstName).toBe(userData.firstName);
            expect(user?.lastName).toBe(userData.lastName);
        });
        it('should fail with invalid email', async () => {
            const userData = {
                email: 'invalid-email',
                password: 'testpassword123',
                firstName: 'Test',
                lastName: 'User'
            };
            const response = await (0, supertest_1.default)(app_1.default)
                .post('/api/v1/auth/register')
                .send(userData)
                .expect(400);
            expect(response.body.success).toBe(false);
            expect(response.body.error).toBe('Invalid registration data');
        });
        it('should fail with short password', async () => {
            const userData = {
                email: 'test2@example.com',
                password: '123',
                firstName: 'Test',
                lastName: 'User'
            };
            const response = await (0, supertest_1.default)(app_1.default)
                .post('/api/v1/auth/register')
                .send(userData)
                .expect(400);
            expect(response.body.success).toBe(false);
            expect(response.body.error).toBe('Invalid registration data');
        });
        it('should fail with duplicate email', async () => {
            const userData = {
                email: 'register@test.com', // Already registered above
                password: 'testpassword123',
                firstName: 'Test',
                lastName: 'User'
            };
            const response = await (0, supertest_1.default)(app_1.default)
                .post('/api/v1/auth/register')
                .send(userData)
                .expect(409);
            expect(response.body.success).toBe(false);
            expect(response.body.error).toContain('already');
        });
    });
    describe('POST /api/v1/auth/login', () => {
        beforeAll(async () => {
            // Create a verified user for login tests
            const hashedPassword = await bcryptjs_1.default.hash('testpassword123', 10);
            const user = await prisma_1.default.user.create({
                data: {
                    email: 'test@example.com',
                    password: hashedPassword,
                    firstName: 'Test',
                    lastName: 'User',
                    role: 'USER',
                    isEmailVerified: true
                }
            });
            testUserId = user.id;
        });
        it('should login successfully with valid credentials', async () => {
            const credentials = {
                email: 'test@example.com',
                password: 'testpassword123'
            };
            const response = await (0, supertest_1.default)(app_1.default)
                .post('/api/v1/auth/login')
                .send(credentials)
                .expect(200);
            expect(response.body.success).toBe(true);
            expect(response.body.data).toHaveProperty('token');
            expect(response.body.data).toHaveProperty('user');
            expect(response.body.data.user.email).toBe(credentials.email);
            expect(response.body.data.user).not.toHaveProperty('password');
            userToken = response.body.data.token;
        });
        it('should fail with invalid email', async () => {
            const credentials = {
                email: 'nonexistent@example.com',
                password: 'testpassword123'
            };
            const response = await (0, supertest_1.default)(app_1.default)
                .post('/api/v1/auth/login')
                .send(credentials)
                .expect(401);
            expect(response.body.success).toBe(false);
            expect(response.body.error).toContain('Invalid');
        });
        it('should fail with invalid password', async () => {
            const credentials = {
                email: 'test@example.com',
                password: 'wrongpassword'
            };
            const response = await (0, supertest_1.default)(app_1.default)
                .post('/api/v1/auth/login')
                .send(credentials)
                .expect(401);
            expect(response.body.success).toBe(false);
            expect(response.body.error).toContain('Invalid');
        });
        it('should fail with unverified email', async () => {
            // Create unverified user
            const hashedPassword = await bcryptjs_1.default.hash('testpassword123', 10);
            await prisma_1.default.user.create({
                data: {
                    email: 'unverified@example.com',
                    password: hashedPassword,
                    firstName: 'Unverified',
                    lastName: 'User',
                    role: 'USER',
                    isEmailVerified: false
                }
            });
            const credentials = {
                email: 'unverified@example.com',
                password: 'testpassword123'
            };
            const response = await (0, supertest_1.default)(app_1.default)
                .post('/api/v1/auth/login')
                .send(credentials)
                .expect(401);
            expect(response.body.success).toBe(false);
            expect(response.body.error).toContain('verify your email');
            // Clean up
            await prisma_1.default.user.delete({
                where: { email: 'unverified@example.com' }
            });
        });
    });
    describe('GET /api/v1/auth/profile', () => {
        it('should get user profile with valid token', async () => {
            const response = await (0, supertest_1.default)(app_1.default)
                .get('/api/v1/auth/profile')
                .set('Authorization', `Bearer ${userToken}`)
                .expect(200);
            expect(response.body.success).toBe(true);
            expect(response.body.data).toHaveProperty('user');
            expect(response.body.data.user.email).toBe('test@example.com');
            expect(response.body.data.user).not.toHaveProperty('password');
        });
        it('should fail without token', async () => {
            const response = await (0, supertest_1.default)(app_1.default)
                .get('/api/v1/auth/profile')
                .expect(401);
            expect(response.body.success).toBe(false);
            expect(response.body.error).toContain('No token');
        });
        it('should fail with invalid token', async () => {
            const response = await (0, supertest_1.default)(app_1.default)
                .get('/api/v1/auth/profile')
                .set('Authorization', 'Bearer invalid-token')
                .expect(401);
            expect(response.body.success).toBe(false);
            expect(response.body.error).toContain('Invalid token');
        });
    });
    describe('GET /api/v1/auth/me', () => {
        it('should get user profile (alias endpoint)', async () => {
            const response = await (0, supertest_1.default)(app_1.default)
                .get('/api/v1/auth/me')
                .set('Authorization', `Bearer ${userToken}`)
                .expect(200);
            expect(response.body.success).toBe(true);
            expect(response.body.data).toHaveProperty('user');
            expect(response.body.data.user.email).toBe('test@example.com');
        });
    });
    describe('PUT /api/v1/auth/profile', () => {
        it('should update user profile successfully', async () => {
            const updateData = {
                firstName: 'Updated',
                lastName: 'Name'
            };
            const response = await (0, supertest_1.default)(app_1.default)
                .put('/api/v1/auth/profile')
                .set('Authorization', `Bearer ${userToken}`)
                .send(updateData)
                .expect(200);
            expect(response.body.success).toBe(true);
            expect(response.body.data.user.firstName).toBe('Updated');
            expect(response.body.data.user.lastName).toBe('Name');
            // Verify update in database
            const user = await prisma_1.default.user.findUnique({
                where: { id: testUserId }
            });
            expect(user?.firstName).toBe('Updated');
            expect(user?.lastName).toBe('Name');
        });
        it('should fail without token', async () => {
            const updateData = {
                firstName: 'Updated',
                lastName: 'Name'
            };
            const response = await (0, supertest_1.default)(app_1.default)
                .put('/api/v1/auth/profile')
                .send(updateData)
                .expect(401);
            expect(response.body.success).toBe(false);
        });
    });
    describe('POST /api/v1/auth/change-password', () => {
        it('should change password successfully', async () => {
            const passwordData = {
                currentPassword: 'testpassword123',
                newPassword: 'newtestpassword123'
            };
            const response = await (0, supertest_1.default)(app_1.default)
                .post('/api/v1/auth/change-password')
                .set('Authorization', `Bearer ${userToken}`)
                .send(passwordData)
                .expect(200);
            expect(response.body.success).toBe(true);
            expect(response.body.data.message).toContain('Password changed');
            // Test login with new password
            const loginResponse = await (0, supertest_1.default)(app_1.default)
                .post('/api/v1/auth/login')
                .send({
                email: 'test@example.com',
                password: 'newtestpassword123'
            })
                .expect(200);
            expect(loginResponse.body.success).toBe(true);
        });
        it('should fail with wrong current password', async () => {
            const passwordData = {
                currentPassword: 'wrongcurrentpassword',
                newPassword: 'newtestpassword123'
            };
            const response = await (0, supertest_1.default)(app_1.default)
                .post('/api/v1/auth/change-password')
                .set('Authorization', `Bearer ${userToken}`)
                .send(passwordData)
                .expect(400);
            expect(response.body.success).toBe(false);
            expect(response.body.error).toContain('Current password is incorrect');
        });
        it('should fail without token', async () => {
            const passwordData = {
                currentPassword: 'newtestpassword123',
                newPassword: 'anothernewpassword123'
            };
            const response = await (0, supertest_1.default)(app_1.default)
                .post('/api/v1/auth/change-password')
                .send(passwordData)
                .expect(401);
            expect(response.body.success).toBe(false);
        });
    });
    describe('POST /api/v1/auth/forgot-password', () => {
        it('should send forgot password email for existing user', async () => {
            const response = await (0, supertest_1.default)(app_1.default)
                .post('/api/v1/auth/forgot-password')
                .send({ email: 'test@example.com' })
                .expect(200);
            expect(response.body.success).toBe(true);
            expect(response.body.data.message).toContain('reset link');
        });
        it('should return success even for non-existent email (security)', async () => {
            const response = await (0, supertest_1.default)(app_1.default)
                .post('/api/v1/auth/forgot-password')
                .send({ email: 'nonexistent@example.com' })
                .expect(200);
            expect(response.body.success).toBe(true);
            expect(response.body.data.message).toContain('reset link');
        });
        it('should fail with invalid email format', async () => {
            const response = await (0, supertest_1.default)(app_1.default)
                .post('/api/v1/auth/forgot-password')
                .send({ email: 'invalid-email' })
                .expect(400);
            expect(response.body.success).toBe(false);
        });
    });
    describe('POST /api/v1/auth/logout', () => {
        it('should logout successfully', async () => {
            const response = await (0, supertest_1.default)(app_1.default)
                .post('/api/v1/auth/logout')
                .set('Authorization', `Bearer ${userToken}`)
                .expect(200);
            expect(response.body.success).toBe(true);
            expect(response.body.data.message).toContain('Logged out');
        });
        it('should logout without token (always succeeds)', async () => {
            const response = await (0, supertest_1.default)(app_1.default)
                .post('/api/v1/auth/logout')
                .expect(200);
            expect(response.body.success).toBe(true);
        });
    });
});
