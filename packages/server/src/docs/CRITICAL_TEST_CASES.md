# Critical Test Cases for Refactored Backend

## Prerequisites for Testing

### Authentication Setup
Before running these tests, you'll need to obtain JWT tokens for different user roles:

1. **Admin User**: `admin@yourskopje.com` / `admin123`
2. **Owner User**: `owner@yourskopje.com` / `ownerpassword123`  
3. **Writer User**: `writer@yourskopje.com` / `writerpassword123`
4. **Regular User**: `user@yourskopje.com` / `userpassword123`

### How to Get JWT Tokens
```bash
POST /api/v1/auth/login
Content-Type: application/json

{
  "email": "admin@yourskopje.com",
  "password": "admin123"
}
```

Use the returned `token` in the Authorization header: `Bearer <token>`

---

## Test Cases Checklist

### 1. User Creation and Soft Delete Verification

#### ✅ Test 1.1: Successful User Creation
- [ ] **Method**: `POST /api/v1/auth/register`
- [ ] **Body**: 
  ```json
  {
    "email": "newuser@test.com",
    "password": "password123",
    "firstName": "Test",
    "lastName": "User"
  }
  ```
- [ ] **Expected**: 201 status, user created with default USER role
- [ ] **Verify**: User appears in database with `isDeleted: false`

#### ✅ Test 1.2: Soft Delete User
- [ ] **Method**: `DELETE /api/v1/admin/users/{userId}`
- [ ] **Auth**: Admin token required
- [ ] **Expected**: 200 status, user marked as deleted
- [ ] **Verify**: User still exists in database but `isDeleted: true`

#### ✅ Test 1.3: Failure to Retrieve Soft-Deleted User
- [ ] **Method**: `GET /api/v1/admin/users/{deletedUserId}`
- [ ] **Auth**: Admin token required  
- [ ] **Expected**: 404 status (user not found due to soft delete middleware)
- [ ] **Verify**: Soft delete middleware working correctly

---

### 2. Role-Based Access Control

#### ✅ Test 2.1: USER Fails to Create Venue
- [ ] **Method**: `POST /api/v1/venues`
- [ ] **Auth**: Regular user token (`user@yourskopje.com`)
- [ ] **Body**:
  ```json
  {
    "name": "Test Venue",
    "description": "Test Description",
    "address": "Test Address",
    "latitude": 42.0,
    "longitude": 21.0,
    "category": "restaurant"
  }
  ```
- [ ] **Expected**: 403 status (Insufficient Permissions)
- [ ] **Error Message**: Should indicate required roles: OWNER, ADMIN

#### ✅ Test 2.2: OWNER Successfully Creates Venue
- [ ] **Method**: `POST /api/v1/venues`
- [ ] **Auth**: Owner token (`owner@yourskopje.com`)
- [ ] **Body**: Same as above
- [ ] **Expected**: 201 status, venue created successfully
- [ ] **Verify**: Venue appears in database with correct owner association

---

### 3. Venue-less Event Creation

#### ✅ Test 3.1: Create Venue-less Event (e.g., Hiking Trip)
- [ ] **Method**: `POST /api/v1/events`
- [ ] **Auth**: Admin or Owner token
- [ ] **Body**:
  ```json
  {
    "title": "Mountain Hiking Adventure",
    "description": "Guided hiking trip to Matka Canyon with scenic views and wildlife spotting",
    "categoryId": 1,
    "location": "Matka Canyon Entrance",
    "address": "Matka Canyon, Saraj Municipality",
    "latitude": 41.9644,
    "longitude": 21.3894,
    "price": 15.00,
    "currency": "EUR",
    "startDate": "2025-08-15T08:00:00Z",
    "endDate": "2025-08-15T16:00:00Z",
    "isFeatured": false,
    "isActive": true
  }
  ```
- [ ] **Expected**: 201 status, event created without venue association
- [ ] **Verify**: Event has location but `venueId` is null
- [ ] **Note**: This tests events that don't happen at venues

---

### 4. Article Creation by WRITER

#### ✅ Test 4.1: WRITER Successfully Creates Article
- [ ] **Method**: `POST /api/v1/articles`
- [ ] **Auth**: Writer token (`writer@yourskopje.com`)
- [ ] **Body**:
  ```json
  {
    "title": "Discovering Skopje's Hidden Cultural Gems",
    "content": "Skopje offers numerous cultural venues beyond the main attractions. The Riverside Cultural Center, for example, hosts intimate performances and art exhibitions that showcase local talent...",
    "venueIds": [999],
    "status": "PUBLISHED",
    "mainImageUrl": "https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?w=800"
  }
  ```
- [ ] **Expected**: 201 status, article created and linked to venue
- [ ] **Verify**: Article exists with correct author and venue associations

#### ✅ Test 4.2: Article-Venue Many-to-Many Relationship
- [ ] **Method**: `GET /api/v1/articles/{articleId}`
- [ ] **Auth**: Any authenticated user
- [ ] **Expected**: 200 status, article includes venue information
- [ ] **Verify**: Response includes `venues` array with venue details

#### ✅ Test 4.3: USER Fails to Create Article
- [ ] **Method**: `POST /api/v1/articles`
- [ ] **Auth**: Regular user token (`user@yourskopje.com`)
- [ ] **Body**: Same as Test 4.1
- [ ] **Expected**: 403 status (Insufficient Permissions)
- [ ] **Error Message**: Should indicate required roles: WRITER, ADMIN

---

### 5. Additional Edge Cases

#### ✅ Test 5.1: Article Update by Non-Author
- [ ] **Method**: `PATCH /api/v1/articles/{articleId}`
- [ ] **Auth**: Different writer token (not the author)
- [ ] **Expected**: 403 status (Not authorized to update this article)

#### ✅ Test 5.2: Soft Delete Article
- [ ] **Method**: `DELETE /api/v1/articles/{articleId}`
- [ ] **Auth**: Author or Admin token
- [ ] **Expected**: 200 status, article soft deleted
- [ ] **Verify**: Article still in database but `isDeleted: true`

#### ✅ Test 5.3: Published Articles Public Access
- [ ] **Method**: `GET /api/v1/articles/published`
- [ ] **Auth**: Any authenticated user
- [ ] **Expected**: 200 status, only published articles returned
- [ ] **Verify**: No draft or archived articles in response

---

## Quick Testing Script

You can use this curl script template for quick testing:

```bash
# Get admin token
ADMIN_TOKEN=$(curl -s -X POST http://localhost:8000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@yourskopje.com","password":"admin123"}' \
  | jq -r '.token')

# Test user creation
curl -X POST http://localhost:8000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"testuser@test.com","password":"password123","firstName":"Test","lastName":"User"}'

# Test venue creation failure with regular user
USER_TOKEN=$(curl -s -X POST http://localhost:8000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@yourskopje.com","password":"userpassword123"}' \
  | jq -r '.token')

curl -X POST http://localhost:8000/api/v1/venues \
  -H "Authorization: Bearer $USER_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"name":"Test Venue","description":"Test","address":"Test Address","latitude":42.0,"longitude":21.0,"category":"restaurant"}'
```

---

## Expected Results Summary

| Test Case | Expected HTTP Status | Expected Behavior |
|-----------|---------------------|------------------|
| User Creation | 201 | User created successfully |
| User Soft Delete | 200 | User marked as deleted |
| Retrieve Deleted User | 404 | User not found (middleware) |
| USER Creates Venue | 403 | Insufficient permissions |
| OWNER Creates Venue | 201 | Venue created successfully |
| Venue-less Event | 201 | Event without venue association |
| WRITER Creates Article | 201 | Article with venue links |
| USER Creates Article | 403 | Insufficient permissions |

---

## Notes for Testing

1. **Database State**: Run the seed script first: `npm run seed`
2. **Server**: Ensure server is running on port 8000
3. **Authentication**: All protected routes require valid JWT tokens
4. **Soft Deletes**: Verify items still exist in database but are filtered out
5. **Role Hierarchy**: ADMIN can do everything, OWNER can manage venues, WRITER can create articles
6. **Many-to-Many**: Articles can be linked to multiple venues and vice versa
