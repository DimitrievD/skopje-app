const request = require('supertest');
const jwt = require('jsonwebtoken');

// Create a test app
const express = require('express');
const app = express();

app.use(express.json());

// Simple mock of the middleware
const requireAdmin = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return res.status(401).json({ message: 'Access denied. No token provided.' });
  }

  const token = authHeader.substring(7);
  try {
    const decoded = jwt.verify(token, 'test-secret');
    req.user = decoded;
    
    if (req.user.role !== 'ADMIN') {
      return res.status(403).json({ 
        error: 'Insufficient permissions',
        required: ['ADMIN'],
        current: req.user.role
      });
    }
    
    next();
  } catch (error) {
    return res.status(401).json({ message: 'Invalid token' });
  }
};

app.get('/api/admin/users', requireAdmin, (req, res) => {
  res.json({ users: [] });
});

// Test
async function testAuth() {
  // Create a non-admin token
  const userToken = jwt.sign(
    { 
      id: 1, 
      email: 'user@test.com', 
      role: 'USER' 
    }, 
    'test-secret'
  );

  const response = await request(app)
    .get('/api/admin/users')
    .set('Authorization', `Bearer ${userToken}`);

  console.log('Status:', response.status);
  console.log('Body:', response.body);
  console.log('Message:', response.body.message);
  console.log('Error:', response.body.error);
}

testAuth().catch(console.error);
