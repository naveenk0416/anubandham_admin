const request = require('supertest');
const express = require('express');
const authRoutes = require('../routes/authRoutes');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const bodyParser = require('body-parser');

const app = express();
app.use(bodyParser.json());
app.use('/api/auth', authRoutes);

// Mock process.env.JWT_SECRET
process.env.JWT_SECRET = 'testsecret';

let mongoServer;

beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create();
    const mongoUri = mongoServer.getUri();
    await mongoose.connect(mongoUri);
});

afterAll(async () => {
    await mongoose.disconnect();
    await mongoServer.stop();
});

describe('Auth Endpoints', () => {
    it('should register a new user', async () => {
        const res = await request(app)
            .post('/api/auth/signup')
            .send({
                name: 'Test User',
                email: 'test@example.com',
                password: 'password123'
            });
        expect(res.statusCode).toEqual(201);
        expect(res.body).toHaveProperty('token');
    });

    it('should login a user', async () => {
        const res = await request(app)
            .post('/api/auth/login')
            .send({
                email: 'test@example.com',
                password: 'password123'
            });
        expect(res.statusCode).toEqual(200);
        expect(res.body).toHaveProperty('token');
    });
});
